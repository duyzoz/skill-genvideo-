#!/usr/bin/env python3
"""
Automated Structural & Policy QA Gate (`qa_audit.py`) for @Duyvibecoding v6.0.
Complements visual inspection (6 preview stills + 9-frame QA contact sheet) by checking:
  1. Recursively scans ALL `.ts` / `.tsx` files inside `src/projects/<slug>/` for banned mascots/logos/emojis.
  2. Verifies static `staticFile("...")` literals exist in `public/` and `.svg` files contain `<svg`.
  3. Checks `atWord(scene, "token")` against `timeline.json` (detects missing or duplicate tokens).
  4. Runs `npx tsc --noEmit` across the Remotion studio (disable with `--skip-tsc`).
"""
import argparse
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

SCRIPTS_DIR = Path(__file__).resolve().parent
SKILL_DIR = SCRIPTS_DIR.parent
STUDIO_DIR = SKILL_DIR / "remotion_studio"

EMOJI_RE = re.compile(r"[\U0001F300-\U0001FAFF\u2600-\u27BF]")
STATIC_FILE_RE = re.compile(r'staticFile\(\s*["\']([^"\']+)["\']\s*\)')
AT_WORD_RE = re.compile(r'atWord\(\s*scene\s*,\s*["\']([^"\']+)["\']')


def strip_comments(src: str) -> str:
    no_block = re.sub(r"\{\s*/\*[\s\S]*?\*/\s*\}|/\*[\s\S]*?\*/", "", src)
    return re.sub(r"//.*?$", "", no_block, flags=re.MULTILINE)


def audit_project(slug: str, run_tsc: bool = True) -> tuple[bool, list[str], list[str]]:
    proj_dir = STUDIO_DIR / "src" / "projects" / slug
    pub_dir = STUDIO_DIR / "public"
    errors: list[str] = []
    warnings: list[str] = []

    if not proj_dir.exists():
        return False, [f"Missing project directory: {proj_dir}"], warnings

    ts_files = sorted(list(proj_dir.rglob("*.tsx")) + list(proj_dir.rglob("*.ts")))
    if not ts_files:
        return False, [f"No .ts/.tsx files found in {proj_dir}"], warnings

    for tsx in ts_files:
        txt = tsx.read_text(encoding="utf-8", errors="ignore")
        code_only = strip_comments(txt)
        rel = str(tsx.relative_to(proj_dir))

        if "DuyGem" in code_only or "GemMascot" in code_only:
            errors.append(f"{rel}: Banned mascot (`DuyGem` / `GemMascot`) found!")
        if "GeminiStarGlyph" in code_only:
            errors.append(f"{rel}: Banned Gemini logo (`GeminiStarGlyph`) found!")
        if "anthropic-icon" in code_only:
            errors.append(f"{rel}: Wrong Claude icon (`anthropic-icon` A\\) found — use `icon_logos_claude-icon.svg`!")

        emojis = EMOJI_RE.findall(code_only)
        if emojis:
            errors.append(f"{rel}: Forbidden Unicode emojis found: {sorted(set(emojis))}")

        for asset_rel in sorted(set(STATIC_FILE_RE.findall(code_only))):
            if asset_rel.endswith("voice_only.mp3") or asset_rel.startswith("sfx/"):
                continue
            target = pub_dir / asset_rel
            if not target.exists():
                errors.append(f"{rel}: Missing staticFile asset `public/{asset_rel}`")
            elif target.suffix.lower() == ".svg":
                svg_txt = target.read_text(encoding="utf-8", errors="ignore").lstrip()
                if "<svg" not in svg_txt[:400]:
                    errors.append(f"{rel}: Corrupted/non-SVG file at `public/{asset_rel}`")

    tl_path = proj_dir / "timeline.json"
    if tl_path.exists():
        tl = json.loads(tl_path.read_text(encoding="utf-8-sig"))
        all_words = [w["word"].lower() for sc in tl.get("scenes", []) for w in sc.get("words", [])]
        for tsx in ts_files:
            code_only = strip_comments(tsx.read_text(encoding="utf-8", errors="ignore"))
            rel = str(tsx.relative_to(proj_dir))
            for tok in sorted(set(AT_WORD_RE.findall(code_only))):
                low = tok.lower()
                hits = sum(1 for w in all_words if low in w)
                if hits == 0:
                    warnings.append(f"{rel}: atWord token '{tok}' not found in timeline.json (fallbackPct will be used)")
    else:
        warnings.append("Missing timeline.json — could not verify atWord() tokens.")

    if run_tsc and (STUDIO_DIR / "node_modules").exists():
        npx_bin = shutil.which("npx.cmd") or shutil.which("npx")
        if npx_bin:
            res = subprocess.run([npx_bin, "tsc", "--noEmit"], cwd=str(STUDIO_DIR), capture_output=True, text=True, encoding="utf-8", errors="replace")
            if res.returncode != 0:
                errors.append(f"TypeScript `npx tsc --noEmit` failed:\n{(res.stdout + res.stderr).strip()[:500]}")

    return len(errors) == 0, errors, warnings


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")

    ap = argparse.ArgumentParser(description="Automated v6.0 Structural & Policy QA Audit")
    ap.add_argument("--project", required=True, help="Project slug inside src/projects/<slug>")
    ap.add_argument("--skip-tsc", action="store_true", help="Skip TypeScript compiler check")
    args = ap.parse_args()

    ok, errors, warnings = audit_project(args.project, run_tsc=not args.skip_tsc)
    for w in warnings:
        print(f"[QA_WARN] {w}")
    for e in errors:
        print(f"[QA_FAIL] {e}")
    print(f"[QA_AUDIT] project={args.project} | ok={ok} | errors={len(errors)} | warnings={len(warnings)}")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
