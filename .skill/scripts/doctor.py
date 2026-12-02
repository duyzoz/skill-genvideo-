#!/usr/bin/env python3
"""
Cross-Agent Environment & Real End-to-End Pipeline Smoke Tester (`doctor.py`).
Checks ALL dependencies in `requirements.txt`, FFmpeg, Node/npm, Chrome/Edge, SFX bank,
TypeScript, QA Audit, and when `--smoke` is passed:
  1. Synthesizes real audio via Zero-Key Edge Neural TTS (`auto_voice_gemini.py --engine edge`)
  2. Builds real VAD word-aligned timeline (`build_voice_timeline.py --skip-root-timeline`, cleaned afterward)
  3. Renders a real 1080x1920 Remotion frame via Chromium/Edge (`npx remotion still ... V5PeakDemo`)
"""
import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

SCRIPTS_DIR = Path(__file__).resolve().parent
SKILL_DIR = SCRIPTS_DIR.parent
STUDIO_DIR = SKILL_DIR / "remotion_studio"

sys.path.insert(0, str(SCRIPTS_DIR))
from inspect_raw_video import get_ffmpeg_exe
from finalize_render import ensure_runtime_paths, find_edge


def check(label: str, ok: bool, detail: str = "") -> bool:
    tag = "PASS" if ok else "FAIL"
    print(f"[{tag}] {label}" + (f" -> {detail}" if detail else ""), flush=True)
    return ok


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")

    ap = argparse.ArgumentParser(description="Verify @Duyvibecoding v6.0 environment and E2E pipeline")
    ap.add_argument("--smoke", action="store_true", help="Run real Edge TTS + VAD timeline + 1-frame Remotion render still")
    args = ap.parse_args()

    all_ok = True

    # 1. ALL Python packages from requirements.txt
    req_mods = [
        ("google.genai", "required if using Gemini TTS (Edge TTS works without it)"),
        ("dotenv", "python-dotenv"),
        ("edge_tts", "edge-tts"),
        ("numpy", "numpy"),
        ("PIL", "pillow"),
        ("websocket", "websocket-client"),
        ("imageio_ffmpeg", "imageio-ffmpeg"),
        ("scrapling", "scrapling[fetchers]"),
        ("yaml", "pyyaml"),
        ("cv2", "opencv-python-headless"),
        ("videomd", "videomd"),
    ]
    for mod, note in req_mods:
        try:
            __import__(mod)
            check(f"Python module `{mod}`", True)
        except Exception as e:
            if mod == "google.genai":
                print(f"[WARN] Optional Gemini module `{mod}` missing ({note}): {e}", flush=True)
            else:
                all_ok &= check(f"Python module `{mod}`", False, f"{note}: {e}")

    # 2. FFmpeg & Runtime PATH
    ff = ""
    try:
        ff = get_ffmpeg_exe()
        check("FFmpeg binary", True, ff)
        ensure_runtime_paths(ff, str(STUDIO_DIR))
    except Exception as e:
        all_ok &= check("FFmpeg binary", False, str(e))

    # 3. Node + npm
    node_bin = shutil.which("node")
    npm_bin = shutil.which("npm.cmd") or shutil.which("npm")
    npx_bin = shutil.which("npx.cmd") or shutil.which("npx")
    all_ok &= check("Node.js", bool(node_bin), node_bin or "not found")
    all_ok &= check("npm", bool(npm_bin), npm_bin or "not found")

    # 4. Headless browser (Chrome / Edge)
    browser = find_edge()
    all_ok &= check("Chrome/Edge browser", bool(browser), browser or "not found")

    # 5. SFX + BGM bank
    sfx_dir = STUDIO_DIR / "public" / "sfx"
    wavs = list(sfx_dir.glob("*.wav")) if sfx_dir.exists() else []
    has_bgm = (sfx_dir / "bgm_forensic_clockwork.wav").exists()
    all_ok &= check("52 Foley SFX + 1 BGM WAV", len(wavs) >= 53 and has_bgm, f"{len(wavs)} wavs in {sfx_dir}")

    # 6. Remotion node_modules + TypeScript check
    has_nm = (STUDIO_DIR / "node_modules").exists()
    all_ok &= check("Remotion node_modules", has_nm, str(STUDIO_DIR / "node_modules"))
    if has_nm and npx_bin:
        res = subprocess.run([npx_bin, "tsc", "--noEmit"], cwd=str(STUDIO_DIR), capture_output=True, text=True, encoding="utf-8", errors="replace")
        all_ok &= check("TypeScript `npx tsc --noEmit`", res.returncode == 0, res.stderr.strip()[:200] if res.returncode != 0 else "0 errors")

    # 7. Automated Recursive QA Audit on reference projects
    qa_script = SCRIPTS_DIR / "qa_audit.py"
    if qa_script.exists():
        for proj in ("riemann", "v5demo"):
            res = subprocess.run([sys.executable, str(qa_script), "--project", proj, "--skip-tsc"], capture_output=True, text=True, encoding="utf-8", errors="replace")
            all_ok &= check(f"QA Audit `{proj}`", res.returncode == 0, res.stdout.strip().splitlines()[-1] if res.stdout.strip() else "")

    # 8. Real E2E Smoke Test: Edge TTS -> VAD Timeline -> 1-frame Remotion still render!
    if args.smoke:
        smoke_slug = "__doctor_smoke__"
        smoke_src_dir = STUDIO_DIR / "src" / "projects" / smoke_slug
        smoke_pub_dir = STUDIO_DIR / "public" / smoke_slug
        try:
            with tempfile.TemporaryDirectory(prefix="v6_smoke_") as td:
                td_p = Path(td)
                sj = td_p / "script.json"
                sj.write_text(json.dumps({"scenes": [{"id": 1, "chapter": "Hook", "text": "Xin chào, đây là kiểm tra toàn trình tự động!"}]}, ensure_ascii=False), encoding="utf-8-sig")
                vdir = td_p / "VOICE"

                # 8a. Edge TTS
                r1 = subprocess.run([sys.executable, str(SCRIPTS_DIR / "auto_voice_gemini.py"), "--script-json", str(sj), "--out-dir", str(vdir), "--engine", "edge"], capture_output=True, text=True, encoding="utf-8", errors="replace")
                mp3_ok = (vdir / "voice1.mp3").exists() and (vdir / "voice1.mp3").stat().st_size > 2000
                all_ok &= check("Smoke 1/3: Edge TTS synthesis", r1.returncode == 0 and mp3_ok, r1.stderr.strip() if r1.returncode != 0 else f"{(vdir / 'voice1.mp3').stat().st_size} bytes")

                # 8b. VAD single-word alignment + headroom voice_only.mp3
                r2 = subprocess.run([sys.executable, str(SCRIPTS_DIR / "build_voice_timeline.py"), "--project", smoke_slug, "--voice-dir", str(vdir), "--script-json", str(sj), "--skip-root-timeline"], capture_output=True, text=True, encoding="utf-8", errors="replace")
                tl_ok = (smoke_src_dir / "timeline.json").exists() and (smoke_pub_dir / "voice_only.mp3").exists()
                all_ok &= check("Smoke 2/3: VAD timeline & audio merge", r2.returncode == 0 and tl_ok, r2.stderr.strip() if r2.returncode != 0 else (r2.stdout.strip().splitlines()[-1] if r2.stdout.strip() else "OK"))

                # 8c. Real 1-frame headless Remotion render still
                if has_nm and npx_bin and (STUDIO_DIR / "src" / "projects" / "v5demo").exists():
                    still_png = td_p / "smoke_still.png"
                    cmd = [npx_bin, "remotion", "still", "src/index.ts", "V5PeakDemo", str(still_png), "--frame=220", "--log=error"]
                    if browser:
                        cmd.append(f"--browser-executable={browser}")
                    r3 = subprocess.run(cmd, cwd=str(STUDIO_DIR), capture_output=True, text=True, encoding="utf-8", errors="replace")
                    still_ok = still_png.exists() and still_png.stat().st_size > 80000
                    all_ok &= check("Smoke 3/3: Real Remotion still render (9:16)", r3.returncode == 0 and still_ok, r3.stderr.strip()[:220] if not still_ok else f"{still_png.stat().st_size // 1024} KB")
        finally:
            shutil.rmtree(smoke_src_dir, ignore_errors=True)
            shutil.rmtree(smoke_pub_dir, ignore_errors=True)

    print(f"\n[DOCTOR] OVERALL: {'READY' if all_ok else 'ISSUES_FOUND'}")
    sys.exit(0 if all_ok else 1)


if __name__ == "__main__":
    main()
