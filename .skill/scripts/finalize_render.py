#!/usr/bin/env python3
"""
One-Command Remotion 9:16 Render + Broadcast -14 LUFS Mastering + 9-Frame QA Sheet (@Duyvibecoding).

Guarantees:
  - Strictly vertical 9:16 (1080x1920 @ 30fps) saved to <Project>/RENDER/PRE_DONE.mp4
  - Lossless-video (-c:v copy) EBU R128 broadcast audio mastering (-14 LUFS, True Peak <= -1.5 dBTP)
    so overlapping voice + micro-SFX NEVER distort on mobile speakers
  - Automatic 9-frame 3x3 QA contact sheet + JSON probe/audio verification report

Usage:
  python finalize_render.py --out "<ABS_PROJECT_DIR>/RENDER/PRE_DONE.mp4" [--composition MainVideo] [--qa-dir <dir>]
"""
import os
import sys
import json
import shutil
import argparse
import subprocess
import numpy as np
from PIL import Image

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from inspect_raw_video import probe_video, get_ffmpeg_exe


def find_edge():
    for c in (
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
        "/usr/bin/google-chrome",
        "/usr/bin/chromium",
        "/usr/bin/chromium-browser",
    ):
        if os.path.exists(c):
            return c
    return shutil.which("msedge") or shutil.which("chrome") or shutil.which("google-chrome") or shutil.which("chromium") or ""


def ensure_runtime_paths(ff_exe: str, studio_dir: str):
    """Prepend full static ffmpeg + Remotion compositor binary dir so any agent runs cleanly without manual PATH hacks."""
    extra = []
    if ff_exe and os.path.dirname(ff_exe):
        extra.append(os.path.dirname(ff_exe))
    remotion_root = os.path.join(studio_dir, "node_modules", "@remotion")
    if os.path.isdir(remotion_root):
        for name in os.listdir(remotion_root):
            if name.startswith("compositor-"):
                comp_dir = os.path.join(remotion_root, name)
                if os.path.isdir(comp_dir):
                    extra.append(comp_dir)
    if extra:
        os.environ["PATH"] = os.pathsep.join(extra) + os.pathsep + os.environ.get("PATH", "")


def detect_safe_concurrency() -> int:
    """Chooses conservative Remotion browser concurrency based on FREE available RAM & CPU cores."""
    cores = os.cpu_count() or 4
    avail_gb = 6.0  # conservative default if OS probe is unavailable
    try:
        if os.name == "nt":
            import ctypes
            class MEMORYSTATUSEX(ctypes.Structure):
                _fields_ = [
                    ("dwLength", ctypes.c_ulong), ("dwMemoryLoad", ctypes.c_ulong),
                    ("ullTotalPhys", ctypes.c_ulonglong), ("ullAvailPhys", ctypes.c_ulonglong),
                    ("ullTotalPageFile", ctypes.c_ulonglong), ("ullAvailPageFile", ctypes.c_ulonglong),
                    ("ullTotalVirtual", ctypes.c_ulonglong), ("ullAvailVirtual", ctypes.c_ulonglong),
                    ("sullAvailExtendedVirtual", ctypes.c_ulonglong),
                ]
            stat = MEMORYSTATUSEX()
            stat.dwLength = ctypes.sizeof(stat)
            if ctypes.windll.kernel32.GlobalMemoryStatusEx(ctypes.byref(stat)):
                avail_gb = stat.ullAvailPhys / (1024 ** 3)
        elif os.path.exists("/proc/meminfo"):
            with open("/proc/meminfo", "r", encoding="utf-8") as mf:
                for line in mf:
                    if line.startswith("MemAvailable:"):
                        kb = float(line.split()[1])
                        avail_gb = kb / (1024 ** 2)
                        break
    except Exception:
        pass
    if avail_gb <= 6.5 or cores <= 4:
        return 2
    if avail_gb <= 12.0:
        return min(3, cores)
    return min(4, max(2, cores // 2))


def run_ffmpeg_checked(cmd, desc: str):
    """Runs FFmpeg cleanly while surfacing the tail of stderr on failure instead of swallowing errors."""
    res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, errors="replace")
    if res.returncode != 0:
        tail = "\n".join((res.stderr or "").splitlines()[-20:])
        raise RuntimeError(f"FFmpeg failed during `{desc}` (exit {res.returncode}):\n{tail}")
    return res


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")

    default_studio = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "remotion_studio"))
    ap = argparse.ArgumentParser(description="Render 9:16 Remotion video + -14 LUFS audio master + 9-frame QA")
    ap.add_argument("--out", required=True, help="Output path (MUST end with RENDER/PRE_DONE.mp4)")
    ap.add_argument("--composition", default="MainVideo", help="Remotion composition ID")
    ap.add_argument("--studio-dir", default=default_studio)
    ap.add_argument("--concurrency", default="auto", help="Concurrency count or 'auto' (RAM-aware)")
    ap.add_argument("--crf", type=int, default=18)
    ap.add_argument("--qa-dir", default="", help="Directory for 9-frame QA contact sheet")
    ap.add_argument("--skip-render", action="store_true", help="Only run -14 LUFS master + QA on existing file")
    args = ap.parse_args()

    conc = detect_safe_concurrency() if str(args.concurrency).lower() == "auto" else int(args.concurrency)
    out_mp4 = os.path.abspath(args.out)
    os.makedirs(os.path.dirname(out_mp4), exist_ok=True)
    ff = get_ffmpeg_exe()
    ensure_runtime_paths(ff, os.path.abspath(args.studio_dir))

    if not args.skip_render:
        browser = find_edge()
        npx = shutil.which("npx.cmd") or shutil.which("npx") or "npx"
        cmd = [
            npx,
            "remotion",
            "render",
            "src/index.ts",
            args.composition,
            out_mp4,
            f"--concurrency={conc}",
            f"--crf={args.crf}",
            "--log=info",
        ]
        if browser:
            cmd.append(f"--browser-executable={browser}")
        print("[FINALIZE_RENDER] Launching Remotion render:", " ".join(cmd), flush=True)
        subprocess.run(cmd, cwd=args.studio_dir, check=True)

    # Verify raw render actually contains video 9:16 + audio track BEFORE running loudnorm!
    pre_info = probe_video(ff, out_mp4)
    if pre_info["width"] != 1080 or pre_info["height"] != 1920:
        raise RuntimeError(f"VERTICAL 9:16 LOCK VIOLATED before mastering: {pre_info}")
    if not pre_info["has_audio"]:
        raise RuntimeError(f"Rendered MP4 `{out_mp4}` has NO audio track! Check <Audio> tags and public/ audio files.")

    # Lossless-video broadcast EBU R128 -14 LUFS / -1.5 dBTP mastering pass (1-2s, zero video re-encode)
    tmp_mp4 = out_mp4 + ".mastering.mp4"
    print("[FINALIZE_RENDER] Mastering audio to TikTok broadcast -14 LUFS / -1.5 dBTP (lossless video copy)...", flush=True)
    run_ffmpeg_checked(
        [
            ff,
            "-y",
            "-i",
            out_mp4,
            "-c:v",
            "copy",
            "-af",
            "loudnorm=I=-14:TP=-1.5:LRA=11:linear=true",
            "-c:a",
            "aac",
            "-b:a",
            "192k",
            "-movflags",
            "+faststart",
            tmp_mp4,
        ],
        "EBU R128 -14 LUFS audio master",
    )
    shutil.move(tmp_mp4, out_mp4)

    # Probe final video + audio stats
    info = probe_video(ff, out_mp4)
    info["size_mb"] = round(os.path.getsize(out_mp4) / (1024 * 1024), 2)
    p = subprocess.run(
        [ff, "-i", out_mp4, "-f", "f32le", "-ac", "1", "-ar", "24000", "-"],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        check=False,
    )
    if p.returncode != 0 or not p.stdout:
        tail = "\n".join((p.stderr.decode("utf-8", errors="replace")).splitlines()[-15:])
        raise RuntimeError(f"Failed to decode audio PCM from `{out_mp4}`:\n{tail}")
    arr = np.frombuffer(p.stdout, dtype=np.float32)
    info["audio_rms_db"] = round(float(20 * np.log10(np.sqrt(np.mean(arr ** 2)) + 1e-9)), 1)
    info["audio_peak_db"] = round(float(20 * np.log10(np.max(np.abs(arr)) + 1e-9)), 2)
    win = 480
    n = len(arr) // win
    env = np.sqrt(np.mean(arr[: n * win].reshape(n, win) ** 2, axis=1) + 1e-9)
    info["sharp_sfx_transients"] = int(np.sum(np.diff(20 * np.log10(env)) > 10.0))

    assert info["width"] == 1080 and info["height"] == 1920, f"VERTICAL 9:16 LOCK VIOLATED: {info}"
    assert info["has_audio"], "MISSING AUDIO TRACK!"

    # Build 9-frame 3x3 QA contact sheet
    qa_dir = args.qa_dir or os.path.join(os.path.dirname(out_mp4), ".qa_frames")
    os.makedirs(qa_dir, exist_ok=True)
    dur = float(info["duration_sec"])
    times = [round(dur * f, 2) for f in (0.04, 0.13, 0.22, 0.33, 0.42, 0.52, 0.64, 0.78, 0.94)]
    imgs = []
    for i, t in enumerate(times, 1):
        fp = os.path.join(qa_dir, f"qa_{i}.png")
        run_ffmpeg_checked(
            [ff, "-y", "-ss", str(t), "-i", out_mp4, "-frames:v", "1", "-q:v", "2", fp],
            f"QA frame extraction t={t}s",
        )
        imgs.append(Image.open(fp).resize((360, 640), Image.LANCZOS))

    sheet = Image.new("RGB", (360 * 3, 640 * 3), (18, 18, 20))
    for idx, im in enumerate(imgs):
        r, c = divmod(idx, 3)
        sheet.paste(im, (c * 360, r * 640))
    sheet_fp = os.path.join(qa_dir, "qa_sheet_9frames.png")
    sheet.save(sheet_fp)
    info["qa_sheet"] = sheet_fp

    print("[FINALIZE_RENDER] VERIFIED_OK:", json.dumps(info, indent=2, ensure_ascii=False), flush=True)


if __name__ == "__main__":
    main()
