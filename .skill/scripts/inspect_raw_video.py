"""
Layer 4A Deterministic Raw Video Inspector & Bottleneck Auditor (TUTORIAL 2 & TUTORIAL 3).
Normalizes input video(s) to a deterministic 30fps 9:16 timeline (matching render_pre_done.py 1:1!),
then automatically:
  1. Concatenates multiple clips cleanly if >1 video is passed.
  2. Extracts cropped 9:16 0.5s contact sheets (`contact_seg_1.png`, ...) for visual inspection.
  3. Detects exact hard-cut frame numbers via low-RAM 108x192 NumPy frame-diff.
  4. Audits audio peak spikes (> -3 dBFS) and silent/cut drops for the TUTORIAL 3 /plan bottleneck report.
  5. Writes structured `inspection_report.json`.

Usage:
  python inspect_raw_video.py <RAW_VIDEO_OR_RENDER_DIR> <OUT_INSPECT_DIR>
"""
import os
import re
import sys
import json
import wave
import shutil
import tempfile
import subprocess
import numpy as np
from PIL import Image, ImageDraw

VIDEO_EXTS = (".mp4", ".mov", ".mkv", ".webm", ".avi")


def get_ffmpeg_exe():
    skill_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    for cand in (
        os.path.join(skill_dir, "tools", "bin", "ffmpeg.exe"),
        os.path.join(skill_dir, "tools", "bin", "ffmpeg"),
    ):
        if os.path.exists(cand):
            return cand
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except ImportError:
        pass
    sys_ff = shutil.which("ffmpeg")
    if sys_ff:
        return sys_ff
    raise RuntimeError("FFmpeg not found. Install system ffmpeg or `pip install imageio-ffmpeg`.")


def probe_video(ff, path):
    res = subprocess.run([ff, "-i", path], stderr=subprocess.PIPE, text=True, errors="ignore")
    w, h, fps, has_audio, dur_s = 1080, 1920, 30.0, False, 0.0
    for line in res.stderr.splitlines():
        if "Duration:" in line:
            m = re.search(r"Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)", line)
            if m:
                dur_s = int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3))
        if "Video:" in line:
            md = re.search(r"(\d{3,4})x(\d{3,4})", line)
            if md:
                w, h = int(md.group(1)), int(md.group(2))
            mf = re.search(r"(\d+(?:\.\d+)?)\s*fps", line)
            if mf:
                fps = float(mf.group(1))
        if "Audio:" in line:
            has_audio = True
    return {"width": w, "height": h, "fps": fps, "has_audio": has_audio, "duration_sec": round(dur_s, 2)}


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")

    if len(sys.argv) < 3:
        print("Usage: python inspect_raw_video.py <RAW_VIDEO_OR_RENDER_DIR> <OUT_INSPECT_DIR>", flush=True)
        sys.exit(2)

    ff = get_ffmpeg_exe()
    target = os.path.abspath(sys.argv[1])
    out_dir = os.path.abspath(sys.argv[2])
    os.makedirs(out_dir, exist_ok=True)

    # Collect 1 or more raw videos
    if os.path.isdir(target):
        vids = [
            os.path.join(target, f) for f in sorted(os.listdir(target))
            if f.lower().endswith(VIDEO_EXTS) and f.lower() != "pre_done.mp4" and not f.startswith((".", "~$"))
        ]
    else:
        vids = [target]

    if not vids:
        print("[INSPECT] ERROR: Khong tim thay file video goc!", flush=True)
        sys.exit(1)

    tmp = tempfile.mkdtemp(prefix="inspect_vid_")
    try:
        # If multiple clips exist, concatenate them cleanly into a single normalized timeline
        if len(vids) > 1:
            concat_txt = os.path.join(tmp, "concat.txt")
            with open(concat_txt, "w", encoding="utf-8") as cf:
                for vp in vids:
                    escaped = vp.replace("\\", "/").replace("'", "'\\''")
                    cf.write(f"file '{escaped}'\n")
            merged_path = os.path.join(os.path.dirname(vids[0]), ".merged_raw_source.mp4")
            subprocess.run([ff, "-y", "-f", "concat", "-safe", "0", "-i", concat_txt, "-c:v", "libx264", "-crf", "16", "-preset", "veryfast", "-r", "30", "-c:a", "aac", "-b:a", "192k", merged_path], check=True, stderr=subprocess.DEVNULL)
            primary_vid = merged_path
        else:
            primary_vid = vids[0]

        meta = probe_video(ff, primary_vid)
        vw, vh = meta["width"], meta["height"]
        if vw > vh:
            crop_w = int(round(vh * 9.0 / 16.0))
            crop_w += crop_w % 2
            crop_x = (vw - crop_w) // 2
            vf_crop = f"crop={crop_w}:{vh}:{crop_x}:0"
        else:
            vf_crop = "null"

        # 1. Detect hard cuts on deterministic 30fps 108x192 stream (identical to render_pre_done.py frame grid!)
        sw, sh = 108, 192
        p = subprocess.Popen(
            [ff, "-i", primary_vid, "-vf", f"{vf_crop},fps=30,scale={sw}:{sh}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
            stdout=subprocess.PIPE, stderr=subprocess.DEVNULL
        )
        raw = p.stdout.read()
        p.wait()
        frames = np.frombuffer(raw, dtype=np.uint8).reshape((-1, sh, sw, 3)).astype(np.float32)
        total_30fps_frames = len(frames)

        hard_cuts = []
        if total_30fps_frames > 2:
            diffs = np.mean(np.abs(frames[1:] - frames[:-1]), axis=(1, 2, 3))
            top_idx = np.argsort(diffs)[::-1][:15]
            for idx in top_idx:
                d_val = float(diffs[idx])
                if d_val >= 28.0:
                    f_num = int(idx + 1)
                    hard_cuts.append({"frame_30fps": f_num, "time_sec": round(f_num / 30.0, 3), "diff_score": round(d_val, 2)})
            hard_cuts.sort(key=lambda x: x["frame_30fps"])

        # 2. Extract 0.5s cropped 9:16 contact sheets (30 frames per 15s sheet: 6x5 grid)
        f_dir = os.path.join(tmp, "half_sec")
        os.makedirs(f_dir, exist_ok=True)
        subprocess.run(
            [ff, "-y", "-i", primary_vid, "-vf", f"{vf_crop},fps=2,scale=270:480", os.path.join(f_dir, "f_%04d.png")],
            check=True, stderr=subprocess.DEVNULL
        )
        f_list = sorted([f for f in os.listdir(f_dir) if f.endswith(".png")])
        sheet_paths = []
        n_sheets = max(1, (len(f_list) + 29) // 30)
        for s_idx in range(n_sheets):
            sub = f_list[s_idx * 30:(s_idx + 1) * 30]
            if not sub:
                continue
            grid = Image.new("RGB", (270 * 6, 480 * 5), (13, 17, 23))
            draw = ImageDraw.Draw(grid)
            for k, fn in enumerate(sub):
                im = Image.open(os.path.join(f_dir, fn))
                c, r = k % 6, k // 6
                grid.paste(im, (c * 270, r * 480))
                t_s = s_idx * 15.0 + k * 0.5
                draw.rectangle([c * 270 + 6, r * 480 + 6, c * 270 + 96, r * 480 + 32], fill=(0, 0, 0))
                draw.text((c * 270 + 10, r * 480 + 11), f"{t_s:04.1f}s (f{int(t_s*30)})", fill=(250, 204, 21))
            sp = os.path.join(out_dir, f"contact_sheet_{s_idx+1}.png")
            grid.save(sp)
            sheet_paths.append(sp)

        # 3. Audit raw audio peaks / spikes per second
        audio_audit = {"has_audio": meta["has_audio"], "peak_dbfs": None, "spike_seconds": []}
        if meta["has_audio"]:
            awav = os.path.join(tmp, "audit.wav")
            subprocess.run([ff, "-y", "-i", primary_vid, "-ac", "1", "-ar", "22050", awav], stderr=subprocess.DEVNULL)
            if os.path.exists(awav) and os.path.getsize(awav) > 100:
                with wave.open(awav, "rb") as w:
                    arr = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
                if len(arr) > 0:
                    pk = float(np.max(np.abs(arr)))
                    audio_audit["peak_dbfs"] = round(20.0 * np.log10(max(pk, 1e-6)), 2)
                    sec_n = int(len(arr) // 22050)
                    for s in range(sec_n):
                        seg_pk = float(np.max(np.abs(arr[s * 22050:(s + 1) * 22050])))
                        if seg_pk > 0.72:  # > -2.8 dBFS sudden spike
                            audio_audit["spike_seconds"].append({"sec": s, "peak_dbfs": round(20.0 * np.log10(seg_pk), 2)})

        report = {
            "primary_video": primary_vid,
            "source_videos": vids,
            "meta": meta,
            "normalized_30fps_frames": total_30fps_frames,
            "normalized_duration_sec": round(total_30fps_frames / 30.0, 2),
            "hard_cuts_30fps": hard_cuts,
            "audio_audit": audio_audit,
            "contact_sheets": sheet_paths,
        }
        rp = os.path.join(out_dir, "inspection_report.json")
        with open(rp, "w", encoding="utf-8") as f:
            json.dump(report, f, indent=2, ensure_ascii=False)

        print(f"[INSPECT] Video: {os.path.basename(primary_vid)} | {vw}x{vh} -> 30fps normalized: {total_30fps_frames} frames ({report['normalized_duration_sec']}s)", flush=True)
        print(f"[INSPECT] Hard cuts detected: {len(hard_cuts)} | Sheets: {len(sheet_paths)} | Audio peak: {audio_audit['peak_dbfs']} dBFS", flush=True)
        print("JSON_RESULT:" + json.dumps(report, ensure_ascii=False), flush=True)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    main()
