# Layer 4 (v6.0) — 1-of-1 Analog Forensic Sound Engine (52 Foley SFX + Clockwork BGM), VAD Sync & `-14 LUFS` Master

> **Script & Component Sources**: `auto_voice_gemini.py`, `build_voice_timeline.py`, `build_studio_sfx.py`, `Sfx.tsx`, `finalize_render.py`.

---

## 1. 3-Tier Zero-MCP Vietnamese Female Voice Engine (`auto_voice_gemini.py`)
- Works identically on **Claude Code, Codex, Cursor, Windsurf, Gemini CLI, OpenCode, or standalone CLI** — **NO Antigravity MCP required!**
- Command:
  ```powershell
  python ".skill/scripts/auto_voice_gemini.py" --script-json "<Project>/ASSET/script.json" --out-dir "<Project>/VOICE"
  ```
- **3-Tier Autonomous Cascade (`--engine auto`, default)**:
  1. **Tier 1 (Gemini Interactions TTS)**: `gemini-3.8-flash-tts` / `vi-vn-tutor-8` (via `GEMINI_API_KEY` in `.skill/.env`).
  2. **Tier 2 (Standard Google AI Studio Fallback)**: `gemini-3.8-flash-lite-tts` / `generate_content(AUDIO)` (works on standard AI Studio keys). (`gemini-2.5-flash-preview-tts` was retired by Google on 2026-12-18 — do NOT use it.)
  3. **Tier 3 (Zero-Key Free Neural Fallback)**: Microsoft Neural Edge TTS (`vi-VN-HoaiMyNeural` via `edge-tts`) — automatically activates if `GEMINI_API_KEY` is missing, quota-exhausted, or unsupported on client key (`--engine edge` forces zero-key mode directly!).
  4. **Manual Voice Drop (`watch_voices.py`)**: Creators can also drop external/cloned `voice1..N.mp3` files directly into `<Project>/VOICE`.
- Align every spoken word via `build_voice_timeline.py` v3.0 (speech-band VAD pause locking + Vietnamese syllable weighting + spectral-flux onset snapping → `-17.0 dBFS` headroom-safe `voice_only.mp3`).
- **CRITICAL TIMING RULE**: In Remotion scenes, pass **strictly unique Vietnamese tokens** into `atWord(scene, "unique_word", fallbackPct)` so common substrings (`"lời"`, `"năm"`, `"ngày"`) NEVER accidentally match an earlier phrase!

---

## 2. 1-of-1 Signature Analog Forensic Sound Engine (ZERO Generic TikTok Pop/Lo-Fi!)
Synthesized natively in `build_studio_sfx.py` (`48kHz stereo 16-bit WAV` → `.skill/remotion_studio/public/sfx/`):

### 12 Signature v6.0 Analog Zine Foley SFX (Total Catalog: 52 SFX)
| SFX Name | Physical Acoustic Model | Trigger Event |
| :--- | :--- | :--- |
| `paper_rip` | Multi-grain cotton rag fiber tear (`1.1–6.8 kHz`) | **Paper-Tear X-Ray Code Window** & torn photo reveals |
| `washi_tape` | Sticky masking-tape adhesive crackle + finger press | **TornPaperPolaroid** Washi-tape sticker landing |
| `red_pen_circle` | Fountain/felt nib circling fast on rough paper (`2.2–7.4 kHz`) | **ForensicRedPenCircle** & margin brackets |
| `pin_tack` | Brass thumbtack cork-press + taut red-string harmonic pluck | **PinboardRedString** thumbtack pinning |
| `page_peel` | Heavy sketchbook page corner fold arc + paper settle | **PagePeelTransition** scene flip |
| `scissor_snip` | High-carbon steel shear blades sliding & snapping shut | **Boiling Scissors** compressing bloat (`17.4M → 300K`) |
| `dot_matrix_print` | Retro mechanical receipt/dot-matrix printer log rattle | Code waterfall / server rack telemetry burst |
| `clockwork_tick` | Swiss mechanical escapement jewel tick | Dates, year counters, mechanical odometer beats |
| `ink_scratch_short` | Crisp ink pen nib scratch (`110ms`) | Every self-drawing `SketchArrow` & doodle |
| `brass_bell_ping` | Warm damped Rhodes/desk-bell harmonic chime w/ tape shimmer | Verified milestone / padlock unlock |
| `reel_rewind` | Smooth analog magnetic tape reel whip-pan scrub | Continuous Horizontal Camera Pan / Vertical Scroll |
| `sub_ink_drop` | Deep warm felt-mallet sub-pulse (`68→36Hz`) + paper rustle | Giant headline slams (`167 NĂM`, `100% VERIFIED`) |

### Bespoke 1-of-1 BGM Bed (`bgm_forensic_clockwork.wav`, `volume={0.13}` ≈ `-26.5 dB`)
- **Minimalist 96 BPM D-Dorian Investigative Pulse**: Warm felt-piano + woody kalimba ostinato + subtle Swiss clockwork brushed rim percussion + analog vinyl-paper room air.
- **Surgical `-12 dB` Vocal Pocket (`300 Hz – 3.4 kHz`)**: Guarantees the female `vi-vn-tutor-8` narration sits ultra-crisp in front while giving `@Duyvibecoding` an instantly recognizable acoustic trademark unlike any CapCut or Lo-Fi channel!

---

## 3. One-Command Vertical 9:16 Render & Broadcast `-14 LUFS` Master
```powershell
python ".skill/scripts/finalize_render.py" --out "<ABS_PROJECT_DIR>\RENDER\PRE_DONE.mp4" --composition <CompId>
```
- Exports strictly vertical **9:16 (`1080×1920 @ 30fps`, H.264 `CRF 18`)** — **NEVER 16:9**.
- Masters audio via lossless-video EBU R128 (`loudnorm=I=-14:TP=-1.5:LRA=11`, AAC `192k`) targeting `-14.0 dB` RMS + exports `qa_sheet_9frames.png` for mandatory visual inspection via `read_file`.
