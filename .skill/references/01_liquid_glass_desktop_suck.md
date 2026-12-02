# Layer 1 (v6.0) — 10fps Double-Ink Stop-Motion Parchment Canvas, 6 Breakthrough Mechanics & Pure-Text Brand Locks

> **Component Sources**: `TactileStage.tsx` (`FullBleedTactileStage`, `LiveInkGroundLine`, `NakedSubtitleBar`, `CornerBrandMark`, `TornPaperPolaroid`, `TactileBubble`, `PaperTearCodeOdometer`, `WoodStampSlam`, `TearOffCalendar`, `BigPunchWord`, `PagePeelTransition`) & `SketchProps.tsx` (`SketchBoilDefs`, `SketchArrow`, `ForensicRedPenCircle`, `ForensicMarginBracket`, `PinboardRedString`, `SketchPillTag`, `SketchShockBurst`, `SketchMegaphone`, `SketchSingularityVortex`, `SketchPadlockBreak`, `SketchPrizeCheque`, `SketchBookStack`, `SketchServerRack`, `SketchQuestionBurst`, `SketchCrossOutBadge`).

---

## 1. Unified Continuous 10fps Stop-Motion Parchment Canvas (`1080 × 1920 @ 30fps`)
- **HARD LOCK — NEVER SWITCH BACKGROUND COLOR**: Entire video stays on ONE unified Warm Parchment canvas (`#F3EBD3 → #EEE5CA → #E6DAC0`) with fine notebook hairline rules, warm vignette, **animated 10fps boiling paper grain**, parallax faint `0 / 1` sketch marks, and **Live Ink Ground Waveform (`Y = 1468px`)**.
- **HARD LOCK — 10fps DOUBLE-INK STOP-MOTION BOIL (`step = 3 frames`)**:
  - `<SketchBoilDefs />` steps `boilSeed = (Math.floor(frame / 3) % 7) + 1` → lively **10fps** hand-drawn stop-motion jitter (*Spider-Verse* × handmade zine)!
  - Defines 4 global SVG primitives:
    1. `#sketch-boil`: Strong `scale="4.0"` organic ink displacement for props, arrows, red-pen circles, ground wave.
    2. `#sketch-boil-ghost`: Offset secondary seed (`seed + 19`, `scale="4.8"`) for **Double-Ink Ghost Pencil Trace** behind frames!
    3. `#torn-edge`: High-frequency `baseFrequency="0.055"` `scale="9.5"` ragged fiber displacement for **Torn-Paper Collage & Paper-Tear X-Ray Code cutouts**!
    4. `#cross-hatch` SVG `<pattern>`: Diagonal hand-drawn pencil cross-hatch shading replacing generic soft CSS drop shadows!
- **HARD LOCK — ZERO MASCOTS & PURE-TEXT CREDIT**:
  - **NEVER render `DuyGem` / `DuyGemProfessor` or ANY character mascot!**
  - `CornerBrandMark` (`top: 38px, right: 36px`) renders **boiling hand-drawn text ONLY** (`Duyvibecoding` / `@duyvibecoding`) — ZERO Gemini icon, ZERO star badge!
- **HARD LOCK — ABSOLUTE ZERO SYSTEM/UNICODE EMOJIS**:
  - Exclusively custom boiling-ink SVG props, `lucide-react` stroke icons, and verified official Iconify SVGs.

---

## 2. The 6 v6.0 Visual Breakthroughs
1. **10fps Double-Ink Boil + Cross-Hatch Shadow + Boiling Paper Grain**: Every card/prop uses dual offset strokes + `#cross-hatch` pencil shadow + subtle stepped wobble.
2. **Torn-Paper Real-Photo Collage (`TornPaperPolaroid`)**: Real HD photos sit inside hand-torn ragged paper masks pinned onto parchment with angled translucent **Washi Masking Tape** (`washi_tape` SFX) and boiling **Paperclips**.
3. **Paper-Tear X-Ray Code Window (`PaperTearCodeOdometer`)**: Code/GitHub screens appear torn right through the parchment sheet (`paper_rip` SFX) — jagged boiling torn paper edge outside × crisp 30fps live code cascading beneath!
4. **Live Forensic Red-Pen Markup (`ForensicRedPenCircle` + `ForensicMarginBracket`)**: Animated hand-drawn red pen circles key figures (`red_pen_circle` SFX), draws double squiggly underlines, and writes angled margin brackets `}` directly over `0.0px` CDP DOM screenshots.
5. **Detective Red-String Pinboard Camera + Page-Peel Fold Transitions**: Connect real evidence cards with taut **Red String & Brass Thumbtacks (`PinboardRedString` + `pin_tack` SFX)** as camera pans across parchment (`reel_rewind` SFX), and transition between major acts via physical **Page-Peel Corner Fold (`PagePeelTransition` + `page_peel` SFX)** or clipped **Smooth Vertical Parchment Scroll** (`top: 2020px`, strictly clipped above `groundY = 1468px` so ZERO element ever peeks into subtitles!).
6. **Live Ink Ground Waveform (`LiveInkGroundLine`)**: The boiling ink line at `Y = 1468px` pulses organically into a hand-drawn ink audio waveform synced directly to active VAD words (`words[i].startFrame..endFrame`).
