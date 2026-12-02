# Layer 3 (v6.0) — Zero-Mascot Policy, Exact Product-Level Brand SVG Gate, Scrapling Harvester & 0.0px CDP DOM Evidence

> **Script & Tool Sources**: `harvest_web_evidence.py` (Scrapling-powered), `.agents/skills/scrapling-official`, `.agents/skills/rea-video`.

---

## 1. ZERO MASCOTS & PURE-TEXT CHANNEL IDENTITY (`CẤM TUYỆT DUYGEM & LOGO GEMINI!`)
- **PERMANENTLY BANNED**: NEVER import or render `DuyGem`, `DuyGemProfessor`, `GemMascot`, Claude crab, AI robots, or cartoon people in ANY scene or template!
- **PURE-TEXT CREDIT**: Top-right credit (`CornerBrandMark`) displays **pure boiling hand-drawn text ONLY** (`Duyvibecoding` / `@duyvibecoding`) — ZERO Gemini star glyph, ZERO icon box.
- **Ground-Line Replacement**: Use `LiveInkGroundLine` (boiling ink waveform synced to VAD narration) + dense hand-drawn forensic tech props (`SketchServerRack`, `SketchBookStack`, `SketchPrizeCheque`, `SketchPadlockBreak`, `TearOffCalendar`, `PinboardRedString`).

---

## 2. CRITICAL: Exact Product-Level Brand Logo Accuracy Gate (NEVER Wrong Logo!)
- **HARD RULE**: When the voice or on-screen card names a **specific AI model or tech product**, NEVER substitute the parent company's generic monogram or invent an abstract icon! ALWAYS fetch the **exact product SVG** via Scrapling (`https://api.iconify.design/<set>/<name>.svg`) or `harvest_web_evidence.py --icons` AND **visually inspect the rendered icon via `read_file`** before rendering!
- **Mandatory Verified Product Logo Mapping**:
  - **Claude AI** → **`logos:claude-icon`** (iconic `#D97757` terracotta radial starburst — **NEVER use `logos:anthropic-icon` `A\` when referring to Claude AI!**)
  - **Anthropic (company only)** → `logos:anthropic-icon` (ONLY when explicitly referring to Anthropic corporate, paired alongside `logos:claude-icon` if Claude is mentioned)
  - **OpenAI / ChatGPT** → `logos:openai-icon`
  - **GitHub** → `logos:github-icon`
  - **X (Twitter)** → `logos:x`
  - **Rust / Python / React / Docker / Linux / Windows / Cloudflare / Meta** → `logos:rust`, `logos:python`, `logos:react`, `logos:docker-icon`, `logos:linux-tux`, `logos:microsoft-windows-icon`, `logos:cloudflare-icon`, `logos:meta-icon`
  - **Minimal UI Stroke Icons** → **`lucide-react`** ONLY (NEVER Unicode emojis!).

---

## 3. Scrapling Harvester + 0.0px CDP DOM Evidence (`harvest_web_evidence.py` v4.0)
- **Scrapling Primary Scraping Engine (`.agents/skills/scrapling-official`)**: Use `scrapling.fetchers.Fetcher` (TLS-impersonated `curl_cffi`) to pull live GitHub stars, repo metadata, official brand SVGs, and real high-res portrait/evidence imagery without 403/anti-bot blocks.
- **0.0px CDP DOM Highlight Capture**:
  ```powershell
  python ".skill/scripts/harvest_web_evidence.py" "<PRIMARY_URL>" "<Project>/ASSET" `
    --icons "logos:claude-icon,logos:github-icon,logos:x" `
    --highlight-targets "<DEEP_ARTICLE_URL>||<EXACT CLAIM PHRASE>||<tag>"
  ```
  - Always verify `matched: true` in `evidence_manifest.json`, pass matching `1280:780` aspect ratio to `KineticWebCard`, and layer **`ForensicRedPenCircle` + `ForensicMarginBracket`** directly on top for signature v6.0 Forensic Zine impact!
- **Reference Video Reverse-Engineering**: Use installed `.agents/skills/rea-video` (`JuneYaooo/rea-video`) whenever dissecting a viral reference video.
