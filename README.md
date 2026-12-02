# `@Duyvibecoding` — Skill GenVideo `v6.0` (Forensic Tech Zine × Remotion 9:16 Engine)

Remotion 9:16 vertical-video engine (`1080×1920 @ 30fps`), Vietnamese female voice, warm-parchment "Forensic Tech Zine" style. Pipeline: harvest web evidence → Gemini/Edge TTS voice → VAD word timeline → QA audit → Remotion render + `-14 LUFS` master to `<Project>/RENDER/PRE_DONE.mp4`.

**Canonical spec: [`.skill/SkillDesignerVideo.md`](.skill/SkillDesignerVideo.md)** — this README is only a pointer. If any number below disagrees with that file, the canonical file wins.

## Quick start

```bash
git clone https://github.com/duyzoz/skill-genvideo-.git
cd skill-genvideo-
python3 setup.py   # Windows: python setup.py
.venv/bin/python .skill/scripts/doctor.py --smoke      # macOS/Linux
.venv\Scripts\python.exe .skill\scripts\doctor.py --smoke  # Windows
python .skill/scripts/qa_audit.py --project <slug>
```

Optional Gemini voice: `cp .skill/.env.example .skill/.env` and paste `GEMINI_API_KEY` from https://aistudio.google.com/apikey. Without a key, the engine falls back to free `edge-tts` (`vi-VN-HoaiMyNeural`).

## v6.0 standards (single source of truth in the canonical spec)

- Style: warm parchment `#F3EBD3 → #E6DAC0`, 10fps double-ink boil, torn-paper collage, red-pen markup. **Zero mascots** (`DuyGem` permanently banned — the mascot components were deleted from this repo), pure-text credit `Duyvibecoding / @duyvibecoding`, zero Unicode/system emojis in video UI.
- Sound: **52** Analog Foley SFX + **1** BGM (`bgm_forensic_clockwork.wav`, `volume={0.13}` ≈ `-26.5 dB`); master `-14 LUFS` (`loudnorm=I=-14:TP=-1.5:LRA=11`).
- Voice tiers: Tier 1 `gemini-3.8-flash-tts` / `vi-vn-tutor-8` (voice ID unverified — see canonical spec), Tier 2 `gemini-3.8-flash-lite-tts` / `Aoede`, Tier 3 free `edge-tts` `vi-VN-HoaiMyNeural`.
- Export: strictly vertical 9:16 `1080×1920 @ 30fps` → `<Project>/RENDER/PRE_DONE.mp4`.
- Studio version: `6.0.0` (`.skill/remotion_studio/package.json`).

## Layout

- `.skill/SkillDesignerVideo.md` — canonical skill doc; `.skill/references/` — layered references; `.skill/scripts/` — 9 Python CLI scripts (voice, VAD timeline, SFX synth, harvest, render, QA, doctor).
- `.skill/remotion_studio/` — Remotion studio (`src/MainVideo.tsx` template + kept projects `riemann`, `v5demo`). `src/timeline.json` is the generic 12-scene template; per-project timelines live under `src/projects/<slug>/timeline.json`.

## License

MIT — see [LICENSE](LICENSE).
