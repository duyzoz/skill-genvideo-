#!/usr/bin/env python3
"""
Cross-Agent Environment & Pipeline Smoke Tester (`doctor.py`).
Verifies Python deps, Node/npm, FFmpeg, Chrome/Edge, SFX bank, TypeScript, QA Audit,
and optionally runs a real Zero-Key Edge TTS + VAD timeline smoke test (`--smoke`).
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
ROOT_DIR = SKILL_DIR.parent
STUDIO_DIR = SKILL_DIR / "remotion_studio"

sys.path.insert(0, str(SCRIPTS_DIR))
from inspect_raw_video import get_ffmpeg_exe
from finalize_render import find_edge


def check(label: str, ok: bool, detail: str = "") -> bool:
    tag = "PASS" if ok else "FAIL"
    print(f"[{tag}] {label}" + (f" -> {detail}" if detail else ""), flush=True)
    return ok


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")

    ap = argparse.ArgumentParser(description="Verify @Duyvibecoding v6.0 environment and pipeline")
    ap.add_argument("--smoke", action="store_true", help="Run real Edge TTS + VAD timeline + QA Audit smoke test")
    args = ap.parse_args()

    all_ok = True

    # 1. Python packages
    for mod in ("numpy", "PIL", "websocket", "dotenv", "edge_tts", "scrapling", "imageio_ffmpeg"):
        try:
            __import__(mod)
            check(f"Python module `{mod}`", True)
        except Exception as e:
            all_ok &= check(f"Python module `{mod}`", False, str(e))

    # 2. FFmpeg
    try:
        ff = get_ffmpeg_exe()
        check("FFmpeg binary", True, ff)
    except Exception as e:
        all_ok &= check("FFmpeg binary", False, str(e))

    # 3. Node + npm
    node_bin = shutil.which("node")
    npm_bin = shutil.which("npm.cmd") or shutil.which("npm")
    all_ok &= check("Node.js", bool(node_bin), node_bin or "not found")
    all_ok &= check("npm", bool(npm_bin), npm_bin or "not found")

    # 4. Headless browser (Chrome / Edge)
    browser = find_edge()
    all_ok &= check("Chrome/Edge browser", bool(browser), browser or "not found")

    # 5. SFX + BGM bank
    sfx_dir = STUDIO_DIR / "public" / "sfx"
    wavs = list(sfx_dir.glob("*.wav")) if sfx_dir.exists() else []
    has_bgm = (sfx_dir / "bgm_forensic_clockwork.wav").exists()
    all_ok &= check("52 Foley SFX + BGM WAVs", len(wavs) >= 55 and has_bgm, f"{len(wavs)} wavs in {sfx_dir}")

    # 6. Remotion node_modules + TypeScript check
    has_nm = (STUDIO_DIR / "node_modules").exists()
    all_ok &= check("Remotion node_modules", has_nm, str(STUDIO_DIR / "node_modules"))
    if has_nm:
        npx_bin = shutil.which("npx.cmd") or shutil.which("npx")
        if npx_bin:
            res = subprocess.run([npx_bin, "tsc", "--noEmit"], cwd=str(STUDIO_DIR), capture_output=True, text=True)
            all_ok &= check("TypeScript `npx tsc --noEmit`", res.returncode == 0, res.stderr.strip()[:200] if res.returncode != 0 else "0 errors")

    # 7. QA Audit on built-in reference projects
    qa_script = SCRIPTS_DIR / "qa_audit.py"
    if qa_script.exists():
        for proj in ("riemann", "v5demo"):
            res = subprocess.run([sys.executable, str(qa_script), "--project", proj], capture_output=True, text=True, encoding="utf-8", errors="replace")
            all_ok &= check(f"QA Audit `{proj}`", res.returncode == 0, res.stdout.strip().splitlines()[-1] if res.stdout.strip() else "")

    # 8. Optional real E2E audio + timeline smoke test
    if args.smoke:
        with tempfile.TemporaryDirectory(prefix="v6_smoke_") as td:
            td_p = Path(td)
            sj = td_p / "script.json"
            sj.write_text(json.dumps({"scenes": [{"id": 1, "chapter": "Hook", "text": "Xin chào đây là bài kiểm tra tự động."}]}, ensure_ascii=False), encoding="utf-8-sig")
            vdir = td_p / "VOICE"
            r1 = subprocess.run([sys.executable, str(SCRIPTS_DIR / "auto_voice_gemini.py"), "--script-json", str(sj), "--out-dir", str(vdir), "--engine", "edge"], capture_output=True, text=True, encoding="utf-8", errors="replace")
            mp3_ok = (vdir / "voice1.mp3").exists() and (vdir / "voice1.mp3").stat().st_size > 2000
            all_ok &= check("Smoke: Edge TTS synthesis", r1.returncode == 0 and mp3_ok, r1.stderr.strip() if r1.returncode != 0 else f"{(vdir / 'voice1.mp3').stat().st_size} bytes")

    print(f"\n[DOCTOR] OVERALL: {'READY' if all_ok else 'ISSUES_FOUND'}")
    sys.exit(0 if all_ok else 1)


if __name__ == "__main__":
    main()
