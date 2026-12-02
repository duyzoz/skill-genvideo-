#!/usr/bin/env python3
"""
One-Command Cross-Agent Bootstrap for @Duyvibecoding v6.0 Forensic Tech Zine Engine.
Installs Python deps, Remotion Node deps, and synthesizes all 52 Analog Foley SFX + 3 BGM beds.
"""
import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SKILL_DIR = ROOT / ".skill"
STUDIO_DIR = SKILL_DIR / "remotion_studio"


def run(cmd, cwd=ROOT):
    print(f"[SETUP] $ {' '.join(map(str, cmd))}", flush=True)
    subprocess.run(list(map(str, cmd)), cwd=str(cwd), check=True)


def main():
    print("=== @Duyvibecoding v6.0 Forensic Tech Zine Setup ===")
    req = ROOT / "requirements.txt"
    if req.exists():
        run([sys.executable, "-m", "pip", "install", "-r", str(req)])

    npm_bin = shutil.which("npm.cmd") or shutil.which("npm")
    if not npm_bin:
        raise RuntimeError("Node.js / npm is required for Remotion. Install Node 18+ first.")
    run([npm_bin, "install"], cwd=STUDIO_DIR)

    # Synthesize 52 stereo 48kHz Foley SFX + bgm_forensic_clockwork.wav
    sfx_script = SKILL_DIR / "scripts" / "build_studio_sfx.py"
    run([sys.executable, str(sfx_script)])

    env_file = SKILL_DIR / ".env"
    env_example = SKILL_DIR / ".env.example"
    if not env_file.exists() and env_example.exists():
        print("[SETUP] Note: `.skill/.env` not found. Copy `.skill/.env.example` -> `.skill/.env` and add GEMINI_API_KEY, OR auto_voice_gemini.py will automatically use Zero-Key Edge Neural TTS (vi-VN-HoaiMyNeural)!")
    print("\n[SETUP] ALL READY! Any AI Agent can now run the full 9:16 v6.0 pipeline.")


if __name__ == "__main__":
    main()
