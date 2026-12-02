"""
Auto-Voice Generator for SkillDesignerVideo v6.0 (@Duyvibecoding) — 100% Zero-MCP Portable!
Works inside ANY AI Agent environment (Claude Code, Codex, Cursor, Gemini CLI, Antigravity, standalone CLI):

3-Tier Autonomous Vietnamese Female Voice Cascade (`--engine auto|gemini|edge`):
  Tier 1 (Primary): Gemini Interactions TTS (`gemini-3.8-flash-tts` / `vi-vn-tutor-8` or GEMINI_TTS_VOICE) via `GEMINI_API_KEY`.
  Tier 2 (Standard AI Studio Fallback): `gemini-3.8-flash-lite-tts` / `generate_content(AUDIO)` via `GEMINI_API_KEY`.
  (NOTE: `gemini-2.5-flash-preview-tts` was retired by Google on 2026-12-18 and
  must NOT be used; `gemini-3.8-flash-tts` / `gemini-3.8-flash-lite-tts` are its
  GA replacements. `vi-vn-tutor-8` is the configured Interactions voice ID and
  could NOT be verified against a public voice list — verify it with
  `--list-vi-female` on a real API key if Tier 1 ever 404s.)
  Tier 3 (Zero-Key Free Neural Fallback): Microsoft Neural Edge TTS (`vi-VN-HoaiMyNeural` via `edge-tts`) —
          requires ZERO API key, ZERO MCP, and ZERO paid quota!

Also supports `--skip-existing` and manual external MP3 drop via `watch_voices.py`.
"""
import argparse
import asyncio
import base64
import json
import os
import re
import subprocess
import sys
import time
from pathlib import Path

from dotenv import load_dotenv

SKILL_DIR = Path(__file__).resolve().parent.parent
load_dotenv(SKILL_DIR / ".env")
sys.path.insert(0, str(Path(__file__).resolve().parent))
from inspect_raw_video import get_ffmpeg_exe


def strip_vocal_tags(text: str) -> str:
    """Removes inline Gemini vocal markup (<breath>, <short pause>) for clean Edge TTS synthesis."""
    cleaned = re.sub(r"<[^>]+>", " ", text)
    return " ".join(cleaned.split()).strip()


def inject_natural_vocal_tags(text: str, is_hook: bool = False) -> str:
    """Adds subtle `<breath>` / `<short pause>` between major sentences for human TikTok cadence."""
    t = text.strip()
    parts = re.split(r"(?<=[.!?])\s+", t)
    if len(parts) <= 1:
        return t
    out = [parts[0]]
    for i, part in enumerate(parts[1:], 1):
        out.append(f"{'<breath>' if i == 1 else '<short pause>'} {part}")
    return " ".join(out)


def style_for_scene(idx: int, total: int, chapter: str) -> str:
    base = (
        "Young, bright Vietnamese female tech TikTok creator, natural human conversational cadence, "
        "crisp Vietnamese diacritics and clean English tech terms, expressive pitch variation, warm and engaging"
    )
    ch_low = chapter.lower()
    if idx == 1 or "hook" in ch_low:
        return f"{base}, energetic excited hook opening, punchy upbeat pace"
    if idx == total or "cta" in ch_low or "tổng kết" in ch_low:
        return f"{base}, confident upbeat wrap-up and friendly call to action"
    if any(k in ch_low for k in ("ảo thuật", "magic", "cực dị", "đỉnh", "bùng nổ", "sốc")):
        return f"{base}, intrigued and amazed storytelling tone, lively emphasis"
    return f"{base}, clear enthusiastic explainer pacing"


def get_gemini_client():
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key or "PASTE_YOUR" in api_key:
        return None
    try:
        from google import genai
        return genai.Client(api_key=api_key, http_options={"api_version": "v1beta", "timeout": 45000})
    except Exception:
        return None


def list_vi_female_voices():
    client = get_gemini_client()
    if client:
        try:
            resp = client.voices.list(language_code=["vi-VN"], gender=["female"], page_size=50)
            voices = resp.voices or []
            print(f"[GEMINI VI-VN FEMALE VOICES] Found {len(voices)} voices:")
            for v in voices:
                print(f"  {v.id} | {v.display_name} ({v.language_code}, {v.accent}, pitch={v.pitch}): {v.description}")
        except Exception as e:
            print(f"[GEMINI VOICES] Unavailable on current key ({e}); checking Edge TTS...")
    print("[EDGE TTS ZERO-KEY VIETNAMESE VOICES] vi-VN-HoaiMyNeural (Female, natural), vi-VN-NamMinhNeural (Male)")


def _encode_clean_mp3(src_audio: Path, out_mp3: Path, ffmpeg_bin: str):
    subprocess.run(
        [ffmpeg_bin, "-y", "-i", str(src_audio), "-ar", "44100", "-ac", "1", "-b:a", "192k", str(out_mp3)],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        check=True,
    )


def synthesize_gemini_interactions(client, text: str, voice: str, style: str, model: str, out_mp3: Path, ffmpeg_bin: str):
    interaction = client.interactions.create(
        model=model,
        input=[{
            "type": "user_input",
            "content": [{
                "type": "text",
                "text": text,
                "annotations": [{"type": "speech_metadata", "style": style}],
            }],
        }],
        response_format={"type": "audio"},
        generation_config={"speech_config": [{"voice": voice}]},
    )
    audio_block = interaction.output_audio
    if not audio_block or not getattr(audio_block, "data", None):
        raise RuntimeError("Empty audio returned from Gemini Interactions API")
    tmp_wav = out_mp3.with_suffix(".tmp.wav")
    tmp_wav.write_bytes(base64.b64decode(audio_block.data))
    _encode_clean_mp3(tmp_wav, out_mp3, ffmpeg_bin)
    tmp_wav.unlink(missing_ok=True)


def synthesize_gemini_generate_content(client, text: str, prebuilt_voice: str, model: str, out_mp3: Path, ffmpeg_bin: str):
    from google.genai import types
    response = client.models.generate_content(
        model=model,
        contents=f"Read aloud naturally in Vietnamese with expressive creator pacing: {strip_vocal_tags(text)}",
        config=types.GenerateContentConfig(
            response_modalities=["AUDIO"],
            speech_config=types.SpeechConfig(
                voice_config=types.VoiceConfig(
                    prebuilt_voice_config=types.PrebuiltVoiceConfig(voice_name=prebuilt_voice)
                )
            ),
        ),
    )
    raw = None
    for part in getattr(response, "parts", None) or []:
        if getattr(part, "inline_data", None) and getattr(part.inline_data, "data", None):
            raw = part.inline_data.data
            break
    if not raw:
        raise RuntimeError("Empty audio returned from Gemini generate_content TTS")
    tmp_wav = out_mp3.with_suffix(".tmp.wav")
    tmp_wav.write_bytes(raw if isinstance(raw, (bytes, bytearray)) else base64.b64decode(raw))
    _encode_clean_mp3(tmp_wav, out_mp3, ffmpeg_bin)
    tmp_wav.unlink(missing_ok=True)


def synthesize_edge_tts(text: str, edge_voice: str, out_mp3: Path, ffmpeg_bin: str):
    import edge_tts

    clean_text = strip_vocal_tags(text)
    tmp_mp3 = out_mp3.with_suffix(".edge.mp3")

    async def _run():
        comm = edge_tts.Communicate(clean_text, voice=edge_voice, rate="+3%")
        await comm.save(str(tmp_mp3))

    asyncio.run(_run())
    if not tmp_mp3.exists() or tmp_mp3.stat().st_size < 1024:
        raise RuntimeError("edge-tts generated empty audio")
    _encode_clean_mp3(tmp_mp3, out_mp3, ffmpeg_bin)
    tmp_mp3.unlink(missing_ok=True)


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")

    parser = argparse.ArgumentParser(description="Zero-MCP Autonomous Vietnamese Female TTS (Gemini + Edge TTS Fallback)")
    parser.add_argument("--script-json", help="Path to <Project>/ASSET/script.json")
    parser.add_argument("--out-dir", help="Output VOICE directory (writes voice1.mp3..voiceN.mp3)")
    parser.add_argument("--voice", default=os.getenv("GEMINI_TTS_VOICE", "vi-vn-tutor-8"), help="Gemini voice ID (default: vi-vn-tutor-8)")
    parser.add_argument("--edge-voice", default=os.getenv("EDGE_TTS_VOICE", "vi-VN-HoaiMyNeural"), help="Zero-key fallback Edge Neural voice (default: vi-VN-HoaiMyNeural)")
    parser.add_argument("--model", default=os.getenv("GEMINI_TTS_MODEL", "gemini-3.8-flash-tts"), help="Gemini TTS model")
    parser.add_argument("--engine", choices=("auto", "gemini", "edge"), default="auto", help="Voice engine: auto (Gemini -> Edge fallback), gemini only, or edge only")
    parser.add_argument("--only", type=int, default=0, help="Generate only scene N")
    parser.add_argument("--skip-existing", action="store_true", help="Skip existing voiceN.mp3 (>10KB)")
    parser.add_argument("--list-vi-female", action="store_true", help="List available Vietnamese female voices")
    args = parser.parse_args()

    if args.list_vi_female:
        list_vi_female_voices()
        return

    if not args.script_json or not args.out_dir:
        parser.error("--script-json and --out-dir are required unless --list-vi-female is used.")

    script = json.loads(Path(args.script_json).read_text(encoding="utf-8-sig"))
    scenes = script.get("scenes", [])
    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    ffmpeg_bin = get_ffmpeg_exe()
    client = None if args.engine == "edge" else get_gemini_client()

    if args.engine == "gemini" and not client:
        print("[AUTO_VOICE] ERROR: --engine gemini requires GEMINI_API_KEY in `.skill/.env` or env.", file=sys.stderr)
        sys.exit(2)
    if args.engine == "auto" and not client:
        print(f"[AUTO_VOICE] No GEMINI_API_KEY found -> switching cleanly to Zero-Key Edge Neural TTS ({args.edge_voice})!", flush=True)

    total = len(scenes)
    t0 = time.time()
    for sc in scenes:
        sid = int(sc["id"])
        if args.only and sid != args.only:
            continue
        raw_text = sc["text"].strip()
        chapter = sc.get("chapter", "")
        expressive_text = inject_natural_vocal_tags(raw_text, is_hook=(sid == 1))
        style = style_for_scene(sid, total, chapter)
        out_mp3 = out_dir / f"voice{sid}.mp3"

        if args.skip_existing and out_mp3.exists() and out_mp3.stat().st_size > 10000:
            print(f"[AUTO_VOICE] [{sid}/{total}] Skip existing {out_mp3.name} ({out_mp3.stat().st_size / 1024:.1f} KB)", flush=True)
            continue

        succeeded = False
        last_err = None

        if client and args.engine in ("auto", "gemini"):
            # Tier 1: Gemini Interactions TTS
            for m_name in ([args.model] + (["gemini-3.8-flash-lite-tts"] if args.model == "gemini-3.8-flash-tts" else [])):
                for attempt in range(1, 3):
                    try:
                        print(f"[AUTO_VOICE] [{sid}/{total}] Gemini Interactions ({m_name}, {args.voice})...", flush=True)
                        synthesize_gemini_interactions(client, expressive_text, args.voice, style, m_name, out_mp3, ffmpeg_bin)
                        succeeded = True
                        break
                    except Exception as e:
                        last_err = e
                        err_s = str(e)
                        print(f"  Tier 1 ({m_name}) err: {err_s[:140]}", flush=True)
                        if "429" in err_s or "RESOURCE_EXHAUSTED" in err_s or "404" in err_s:
                            break
                        time.sleep(1.5 * attempt)
                if succeeded:
                    break

            # Tier 2: Standard Google AI Studio generate_content Audio fallback
            # (gemini-2.5-flash-preview-tts retired 2026-12-18 — do NOT re-add it)
            if not succeeded:
                for fb_model, fb_voice in [("gemini-3.8-flash-tts", "Aoede"), ("gemini-3.8-flash-lite-tts", "Aoede")]:
                    try:
                        print(f"[AUTO_VOICE] [{sid}/{total}] Tier 2 Gemini generate_content ({fb_model}, {fb_voice})...", flush=True)
                        synthesize_gemini_generate_content(client, expressive_text, fb_voice, fb_model, out_mp3, ffmpeg_bin)
                        succeeded = True
                        break
                    except Exception as e:
                        last_err = e
                        print(f"  Tier 2 ({fb_model}) err: {str(e)[:140]}", flush=True)

        # Tier 3: Zero-Key Free Edge Neural TTS Fallback (`vi-VN-HoaiMyNeural`)
        if not succeeded and args.engine in ("auto", "edge"):
            try:
                print(f"[AUTO_VOICE] [{sid}/{total}] Edge Neural TTS ({args.edge_voice})...", flush=True)
                synthesize_edge_tts(expressive_text, args.edge_voice, out_mp3, ffmpeg_bin)
                succeeded = True
            except Exception as e:
                last_err = e

        if not succeeded:
            raise last_err or RuntimeError(f"All voice engines failed on scene {sid}")

        print(f"  -> OK {out_mp3.name} ({out_mp3.stat().st_size / 1024.0:.1f} KB)", flush=True)

    print(f"[AUTO_VOICE] ALL_DONE in {time.time() - t0:.1f}s -> {out_dir}")


if __name__ == "__main__":
    main()
