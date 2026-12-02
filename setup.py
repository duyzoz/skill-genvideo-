#!/usr/bin/env python3
"""
One-Command Cross-Agent Bootstrap for @Duyvibecoding v6.0 Forensic Tech Zine Engine.
Creates `.venv` cleanly (never pollutes global Python unless `--global` is passed),
installs Python + Remotion deps, synthesizes 52 Analog Foley SFX + 3 BGM WAVs,
and runs `doctor.py` to verify every tool end-to-end.
"""
import argparse
import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SKILL_DIR = ROOT / ".skill"
STUDIO_DIR = SKILL_DIR / "remotion_studio"
VENV_DIR = ROOT / ".venv"


def run(cmd, cwd=ROOT):
    print(f"[SETUP] $ {' '.join(map(str, cmd))}", flush=True)
    subprocess.run(list(map(str, cmd)), cwd=str(cwd), check=True)


def get_venv_python() -> Path:
    if os.name == "nt":
        return VENV_DIR / "Scripts" / "python.exe"
    return VENV_DIR / "bin" / "python"


def main():
    ap = argparse.ArgumentParser(description="Bootstrap @Duyvibecoding v6.0 Video Engine")
    ap.add_argument("--global", dest="use_global", action="store_true", help="Install into current Python instead of `.venv`")
    ap.add_argument("--skip-doctor", action="store_true", help="Skip final environment check")
    args = ap.parse_args()

    print("=== @Duyvibecoding v6.0 Forensic Tech Zine Setup ===")
    py_bin = Path(sys.executable)

    if not args.use_global:
        if not VENV_DIR.exists():
            run([sys.executable, "-m", "venv", str(VENV_DIR)])
        py_bin = get_venv_python()
        if not py_bin.exists():
            raise RuntimeError(f"Virtualenv python not found at {py_bin}")

    req = ROOT / "requirements.txt"
    if req.exists():
        run([py_bin, "-m", "pip", "install", "--upgrade", "pip"])
        run([py_bin, "-m", "pip", "install", "-r", str(req)])

    npm_bin = shutil.which("npm.cmd") or shutil.which("npm")
    if not npm_bin:
        raise RuntimeError("Node.js 18+ / npm is required for Remotion. Install Node 18+ first.")
    if not STUDIO_DIR.exists():
        raise RuntimeError(f"Missing Remotion studio directory: {STUDIO_DIR}")
    run([npm_bin, "install"], cwd=STUDIO_DIR)

    # Synthesize 52 stereo 48kHz Foley SFX + bgm_forensic_clockwork.wav
    run([py_bin, str(SKILL_DIR / "scripts" / "build_studio_sfx.py")])

    env_file = SKILL_DIR / ".env"
    env_example = SKILL_DIR / ".env.example"
    if not env_file.exists() and env_example.exists():
        print("[SETUP] Note: `.skill/.env` not found -> Zero-Key Edge Neural TTS (vi-VN-HoaiMyNeural) will be used automatically unless you add GEMINI_API_KEY.")

    if not args.skip_doctor:
        run([py_bin, str(SKILL_DIR / "scripts" / "doctor.py")])

    print(f"\n[SETUP] ALL READY! Use Python: {py_bin}")


if __name__ == "__main__":
    main()
