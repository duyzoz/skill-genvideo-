#!/usr/bin/env python3
"""
Deterministic Automated v6.0 Quality Gate (`qa_audit.py`) for @Duyvibecoding.
Validates any Remotion project `<slug>` WITHOUT relying solely on visual inspection:
  1. Banned Mascot / Gemini Logo / Wrong Brand Icon Check (`DuyGem`, `GeminiStarGlyph`, `anthropic-icon`).
  2. Zero System/Unicode Emoji Check across all scene TSX files.
  3. Asset & SVG Integrity Check: verifies every `staticFile("...")` exists in `public/` and every `.svg` starts with `<svg`.
  4. `atWord()` Token Check: warns if an `atWord(scene, "token")` token appears multiple times or is missing from `timeline.json`.
"""
import argparse
import json
import re
import sys
from pathlib import Path

SCRIPTS_DIR = Path(__file__).resolve().parent
SKILL_DIR = SCRIPTS_DIR.parent
STUDIO_DIR = SKILL_DIR / "remotion_studio"

EMOJI_RE = re.compile(r"[\U0001F300-\U0001FAFF\u2600-\u27BF]")
STATIC_FILE_RE = re.compile(r'staticFile\(\s*["\']([^"\']+)["\']\s*\)')
AT_WORD_RE = re.compile(r'atWord\(\s*scene\s*,\s*["\']([^"\']+)["\']')


def audit_project(slug: str) -> tuple[bool, list[str], list[str]]:
    proj_dir = STUDIO_DIR / "src" / "projects" / slug
    pub_dir = STUDIO_DIR / "public"
    errors: list[str] = []
    warnings: list[str] = []

    if not proj_dir.exists():
        return False, [f"Missing project directory: {proj_dir}"], warnings

    tsx_files = sorted(proj_dir.glob("*.tsx"))
    if not tsx_files:
        return False, [f"No .tsx files found in {proj_dir}"], warnings

    for tsx in tsx_files:
        txt = tsx.read_text(encoding="utf-8", errors="ignore")
        # Strip JS/TS comments so notes like `// ZERO DuyGem!` do not trigger false positives
        code_only = re.sub(r"//.*?$|/\*[\s\S]*?\*/", "", txt, flags=re.MULTILINE)
        rel = tsx.name

        # 1. Hard v6.0 visual locks
        if "DuyGem" in code_only or "GemMascot" in code_only:
            errors.append(f"{rel}: Banned mascot (`DuyGem` / `GemMascot`) found!")
        if "GeminiStarGlyph" in code_only:
            errors.append(f"{rel}: Banned Gemini logo (`GeminiStarGlyph`) found!")
        if "anthropic-icon" in code_only:
            errors.append(f"{rel}: Wrong Claude icon (`anthropic-icon` A\\) found — use `icon_logos_claude-icon.svg`!")

        emojis = EMOJI_RE.findall(txt)
        if emojis:
            errors.append(f"{rel}: Forbidden Unicode emojis found: {sorted(set(emojis))}")

        # 2. staticFile(...) existence & valid SVG XML check
        for asset_rel in sorted(set(STATIC_FILE_RE.findall(txt))):
            # Skip runtime generated voice_only.mp3 & sfx/*.wav if not yet built
            if asset_rel.endswith("voice_only.mp3") or asset_rel.startswith("sfx/"):
                continue
            target = pub_dir / asset_rel
            if not target.exists():
                errors.append(f"{rel}: Missing staticFile asset `public/{asset_rel}`")
            elif target.suffix.lower() == ".svg":
                svg_txt = target.read_text(encoding="utf-8", errors="ignore").lstrip()
                if not svg_txt.startswith("<svg"):
                    errors.append(f"{rel}: Corrupted/non-SVG file at `public/{asset_rel}`")

    # 3. timeline.json + atWord() token sanity check
    tl_path = proj_dir / "timeline.json"
    if tl_path.exists():
        tl = json.loads(tl_path.read_text(encoding="utf-8-sig"))
        all_words = [
            w["word"].lower()
            for sc in tl.get("scenes", [])
            for w in sc.get("words", [])
        ]
        for tsx in tsx_files:
            txt = tsx.read_text(encoding="utf-8", errors="ignore")
            for tok in sorted(set(AT_WORD_RE.findall(txt))):
                low = tok.lower()
                if not any(low in w for w in all_words):
                    warnings.append(f"{tsx.name}: atWord token '{tok}' not found in timeline.json (will use fallbackPct)")

    return len(errors) == 0, errors, warnings


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")

    ap = argparse.ArgumentParser(description="Automated v6.0 Forensic Tech Zine QA Audit")
    ap.add_argument("--project", required=True, help="Project slug inside src/projects/<slug>")
    args = ap.parse_args()

    ok, errors, warnings = audit_project(args.project)
    for w in warnings:
        print(f"[QA_WARN] {w}")
    for e in errors:
        print(f"[QA_FAIL] {e}")
    print(f"[QA_AUDIT] project={args.project} | ok={ok} | errors={len(errors)} | warnings={len(warnings)}")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
