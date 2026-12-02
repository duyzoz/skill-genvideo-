# `@Duyvibecoding` — Skill GenVideo `v6.0` (Forensic Tech Zine × Remotion 9:16 Engine)

> **Tương thích mọi AI Agent** (**Claude Code, Codex CLI, Cursor, Windsurf, Gemini CLI, OpenCode, Antigravity**) trên **Windows / macOS / Linux** — **KHÔNG phụ thuộc Antigravity MCP!**

Chỉ cần đưa **1 link GitHub repo, bài blog, tên công cụ, hoặc tin công nghệ**, AI Agent sẽ tự động:
1. Cào dữ liệu thật + chụp chứng cứ web chuẩn **0.0px CDP DOM** + tải SVG logo **đúng cấp sản phẩm** qua **`Scrapling` (`harvest_web_evidence.py`)**.
2. Tạo giọng nữ tiếng Việt tự nhiên `1.0x` qua **3 tầng Zero-MCP (`auto_voice_gemini.py`)** + khớp từng từ bằng VAD (`build_voice_timeline.py`).
3. Dựng video **Remotion 9:16 (`1080×1920 @ 30fps`)** chuẩn **v6.0 Forensic Tech Zine** kèm **52 Analog Foley SFX + BGM `bgm_forensic_clockwork.wav`** và xuất `-14 LUFS` ra `<Project>/RENDER/PRE_DONE.mp4`.

---

## 1. Tại sao chạy được ngoài Antigravity (Không cần MCP)?

| Thành phần | Cơ chế chạy độc lập (Zero-MCP) | Nếu thiếu API Key / Quota? |
| :--- | :--- | :--- |
| **Voice TTS (`auto_voice_gemini.py`)** | Gọi trực tiếp Python SDK **`google-genai`** bằng `GEMINI_API_KEY` trong `.skill/.env` (**Tier 1**: `gemini-3.8-flash-tts` `vi-vn-tutor-8`, **Tier 2**: `gemini-2.5-flash-preview-tts` `Aoede`). | **Tier 3 tự động**: Chuyển mượt sang **`edge-tts` (`vi-VN-HoaiMyNeural`)** — **0 API Key, 0 MCP, miễn phí 100%**! Hoặc thả file `.mp3` thủ công vào `VOICE/` với `watch_voices.py`. |
| **Web Scrape & DOM Highlight** | Chạy trực tiếp **`Scrapling` (`curl_cffi`) + Edge/Chrome CDP WebSocket cục bộ** (`harvest_web_evidence.py`). | Fallback thẳng sang `urllib` + Chromium/Chrome có sẵn trên máy. |
| **Foley SFX & BGM Độc Bản** | Tổng hợp bằng toán học sóng âm **NumPy** (`build_studio_sfx.py`) → 52 Foley Analog + `bgm_forensic_clockwork.wav`. | Không phụ thuộc mạng hay thư viện trả phí ngoài. |
| **Render & Master `-14 LUFS`** | `finalize_render.py` tự tìm FFmpeg (`imageio-ffmpeg` / hệ thống) + Chrome/Edge trên Windows/macOS/Linux. | Tự cấu hình `PATH`, không cần chỉnh tay môi trường. |

---

## 2. Cài đặt nhanh trong 1 lệnh (Cho máy mới / Agent mới)

```bash
git clone https://github.com/duyzoz/skill-genvideo-.git
cd skill-genvideo-
python3 setup.py   # trên Windows dùng: python setup.py
```

*(Kiểm tra toàn bộ hệ thống + chạy smoke-test thực tế)*:
```bash
.venv/bin/python .skill/scripts/doctor.py --smoke      # macOS/Linux
.venv\Scripts\python.exe .skill\scripts\doctor.py --smoke  # Windows
```

*(Kiểm tra tự động chuẩn v6.0 trước khi render bất kỳ project nào)*:
```bash
python .skill/scripts/qa_audit.py --project <slug>
```

*(Tùy chọn để dùng giọng Gemini `vi-vn-tutor-8`)*:
```bash
cp .skill/.env.example .skill/.env
# Mở .skill/.env và dán GEMINI_API_KEY của bạn từ https://aistudio.google.com/apikey
```
*(Nếu không tạo `.env`, hệ thống vẫn tự chạy mượt bằng giọng nữ `edge-tts` `vi-VN-HoaiMyNeural`!)*

---

## 3. 6 Đột Phá & Luật Bất Biến `v6.0 Forensic Tech Zine`

Mọi AI Agent đọc repo này đều bị khóa cứng bởi `CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, `.cursorrules`, `.agents/skills/skill-designer-video/SKILL.md` và `.claude/skills/skill-designer-video/SKILL.md`:

1. **ZERO Mascots (`CẤM TUYỆT DUYGEM!`)**: Không `DuyGem`, không cua Claude, không nhân vật hoạt hình — thay đường mặt đất bằng **Sóng Âm Nét Mực Sống (`LiveInkGroundLine`)** nhấp nhô theo từng từ giọng đọc.
2. **Credit Góc Phải Trên Thuần Text**: Chỉ hiện chữ vẽ tay giật nhẹ `Duyvibecoding / @duyvibecoding` — **Cấm tuyệt logo Gemini**.
3. **Đúng Logo Từng Sản Phẩm**: Fetch SVG chính hãng và kiểm tra bằng mắt trước khi render (ví dụ **Claude AI = `logos:claude-icon` tia nắng `#D97757`**, cấm thay bằng chữ `A\` của `anthropic-icon`).
4. **6 Đột Phá Hình Ảnh trên 1 Nền Warm Parchment (`#F3EBD3 → #E6DAC0`)**:
   - Nét mực kép giật tay **10fps** (`#sketch-boil` + `#sketch-boil-ghost`) + bóng gạch chéo bút chì (`#cross-hatch`) + hạt giấy động.
   - Ảnh thật viền **giấy xé răng cưa (`#torn-edge`)** + băng keo **Washi Tape** + kẹp giấy.
   - Cửa sổ code **Paper-Tear X-Ray** (giấy rách ngoài giật 10fps × code trong nét 30fps).
   - **Bút bi đỏ sống** khoanh tròn & viết ghi chú lề ngay trên ảnh web `0.0px CDP DOM`.
   - Chuyển cảnh **Dây chỉ đỏ ghim đinh tán** & **Lật góc giấy Page-Peel Fold** (cấm vỡ pixel, cấm macOS chrome/Suck/Dock).
   - **Cấm tuyệt 100% System/Unicode Emojis**.
5. **Sound Độc Bản 1-of-1**: 52 Analog Foley (`paper_rip`, `washi_tape`, `red_pen_circle`, `pin_tack`, `page_peel`, `scissor_snip`, `dot_matrix_print`, `clockwork_tick`, `ink_scratch_short`, `brass_bell_ping`, `reel_rewind`, `sub_ink_drop`) + **`bgm_forensic_clockwork.wav`** (`96 BPM` D-Dorian felt-piano & đồng hồ cơ).
6. **Chạy pipeline chuẩn 5 bước**:
   ```bash
   python .skill/scripts/harvest_web_evidence.py "<URL>" "<Project>/ASSET" --icons "logos:claude-icon,logos:github-icon"
   python .skill/scripts/auto_voice_gemini.py --script-json "<Project>/ASSET/script.json" --out-dir "<Project>/VOICE"
   python .skill/scripts/build_voice_timeline.py --project "<slug>" --voice-dir "<Project>/VOICE" --script-json "<Project>/ASSET/script.json"
   python .skill/scripts/qa_audit.py --project "<slug>"
   python .skill/scripts/finalize_render.py --out "<Project>/RENDER/PRE_DONE.mp4" --composition "<CompId>" --concurrency auto
   ```
   *(Ghi chú: `--concurrency auto` tự đo RAM khả dụng; nếu mở nhiều app nặng hoặc máy yếu hãy truyền `--concurrency 1` hoặc `--concurrency 2`. Thêm `--allow-partial` cho `harvest_web_evidence.py` nếu muốn chạy tiếp dù một trang chặn ảnh.)*

---

## 4. Mẫu tham khảo sẵn trong Repo
- **Full 9-Chapter Project**: `.skill/remotion_studio/src/projects/riemann/` (`RiemannScenesA.tsx`, `RiemannScenesB.tsx`, `RiemannVideo.tsx`, `timeline.json`) + ảnh chứng cứ tham khảo trong `public/riemann/`.
- **Compact 2-Act Demo**: `.skill/remotion_studio/src/projects/v5demo/` (`V5DemoScenes.tsx`, `V5DemoVideo.tsx`).
