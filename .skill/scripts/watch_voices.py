"""
Zero-token event-driven terminal watcher for TUTORIAL 2 -> TUTORIAL 3 transition.
Modes:
  - Default / --on-change:
      Polls <voice_dir> with 0 token usage while idle.
      The INSTANT any file is added, renamed, or triggers a format warning (compared against
      <voice_dir>/.watcher_state.json), waits 1.2s for write stabilization, validates audio
      magic bytes, prints the live [✅]/[⬜] table + [⚠️] rename warnings, and EXITS:
        * exit 0  -> ALL_READY (100% voice1..N.mp3 valid -> advance to TUTORIAL 3)
        * exit 10 -> CHANGED_OR_WARNING (Agent posts live checklist/warning in chat & re-launches watcher!)
  - --once:
      Instant single snapshot check (useful for manual recovery after server restart).
"""
import os
import re
import sys
import time
import json

VALID_RE = re.compile(r"^(?:voice|sound)(\d+)\.mp3$", re.IGNORECASE)
IGNORE_EXTS = (".tmp", ".crdownload", ".part", ".ini", ".ds_store", ".json")
IGNORE_NAME_TOKENS = ("mẫu", "mau", "sample", "ref", "reference")


def is_valid_audio_file(path):
    """Checks size >= 1024 bytes and verifies valid audio container header (MP3/ID3/WAV/M4A/OGG/FLAC)."""
    try:
        sz = os.path.getsize(path)
        if sz < 1024:
            return False, f"file qua nho / rong ({sz} bytes)"
        with open(path, "rb") as f:
            hdr = f.read(16)
        if len(hdr) < 4:
            return False, "header bi hong"
        # Valid audio signatures: ID3, MPEG frame sync (0xFF 0xE0..FF), RIFF (WAV), ftyp (M4A/MP4), OggS, fLaC
        is_mp3_id3 = hdr[:3] == b"ID3"
        is_mp3_sync = hdr[0] == 0xFF and (hdr[1] & 0xE0) == 0xE0
        is_wav = hdr[:4] == b"RIFF"
        is_mp4 = len(hdr) >= 8 and hdr[4:8] == b"ftyp"
        is_ogg = hdr[:4] == b"OggS"
        is_flac = hdr[:4] == b"fLaC"
        if not (is_mp3_id3 or is_mp3_sync or is_wav or is_mp4 or is_ogg or is_flac):
            return False, "khong phai du lieu audio hop le (file hong hoac sai dinh dang)"
        return True, "OK"
    except OSError as e:
        return False, str(e)


def inspect_voice_dir(voice_dir, expected_n):
    valid_ready = {}
    warnings = []

    if not os.path.isdir(voice_dir):
        return valid_ready, warnings

    for fname in sorted(os.listdir(voice_dir)):
        full = os.path.join(voice_dir, fname)
        if not os.path.isfile(full):
            continue
        low = fname.lower()
        if low.endswith(IGNORE_EXTS) or fname.startswith((".", "~$")):
            continue
        if not VALID_RE.match(fname) and any(tok in low for tok in IGNORE_NAME_TOKENS):
            continue

        m = VALID_RE.match(fname)
        if m:
            idx = int(m.group(1))
            if idx < 1 or idx > expected_n:
                warnings.append(f"'{fname}' vuot qua so luong can thiet (chi can voice1.mp3..voice{expected_n}.mp3)")
            else:
                ok, reason = is_valid_audio_file(full)
                if not ok:
                    warnings.append(f"'{fname}' bi loi ({reason}) -> vui long xuat lai")
                else:
                    valid_ready[idx] = {
                        "filename": fname,
                        "path": full,
                        "size_kb": round(os.path.getsize(full) / 1024.0, 1),
                    }
        else:
            stem = os.path.splitext(fname)[0]
            num_m = re.search(r"(\d+)", stem)
            if num_m and 1 <= int(num_m.group(1)) <= expected_n:
                cand_idx = int(num_m.group(1))
                warnings.append(f"SAI DINH DANG/TEN FILE: '{fname}' -> hay doi ten thanh 'voice{cand_idx}.mp3'")
            else:
                warnings.append(f"SAI DINH DANG/TEN FILE: '{fname}' -> phai dat ten 'voice1.mp3'..'voice{expected_n}.mp3'")

    return valid_ready, warnings


def render_table(valid_ready, warnings, expected_n):
    lines = [f"=== VOICE CHECKLIST ({len(valid_ready)}/{expected_n}) ==="]
    for i in range(1, expected_n + 1):
        if i in valid_ready:
            lines.append(f"  [✅] voice{i}.mp3 ({valid_ready[i]['size_kb']} KB)")
        else:
            lines.append(f"  [⬜] voice{i}.mp3 (dang cho...)")
    if warnings:
        lines.append("--- CANH BAO (KHONG DUNG QUET - VUI LONG DOI TEN) ---")
        for w in warnings:
            lines.append(f"  [⚠️] {w}")
    return "\n".join(lines)


def load_prev_state(state_path):
    if not os.path.exists(state_path):
        return None
    try:
        with open(state_path, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return None


def save_state(state_path, ready_keys, warnings):
    try:
        with open(state_path, "w", encoding="utf-8") as f:
            json.dump({"ready": ready_keys, "warnings": warnings}, f, ensure_ascii=False)
    except Exception:
        pass


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")

    if len(sys.argv) < 3:
        print("Usage: python watch_voices.py <VOICE_DIR> <EXPECTED_COUNT> [--on-change | --once] [poll_sec]", flush=True)
        sys.exit(2)

    voice_dir = os.path.abspath(sys.argv[1])
    expected_n = int(sys.argv[2])
    once_mode = "--once" in sys.argv[3:]
    on_change = "--on-change" in sys.argv[3:]
    poll_sec = 2.0
    for arg in sys.argv[3:]:
        if arg not in ("--once", "--on-change"):
            try:
                poll_sec = float(arg)
            except ValueError:
                pass

    os.makedirs(voice_dir, exist_ok=True)
    state_path = os.path.join(voice_dir, ".watcher_state.json")
    prev_state = load_prev_state(state_path) if on_change else None
    if prev_state is None:
        prev_state = {"ready": [], "warnings": []}

    while True:
        valid_ready, warnings = inspect_voice_dir(voice_dir, expected_n)
        ready_keys = sorted(valid_ready.keys())
        cur_state = {"ready": ready_keys, "warnings": warnings}

        # Complete -> exit 0
        if len(valid_ready) == expected_n:
            if not once_mode:
                time.sleep(1.2)
                valid_check, _ = inspect_voice_dir(voice_dir, expected_n)
                if len(valid_check) != expected_n:
                    continue
            if os.path.exists(state_path):
                try:
                    os.remove(state_path)
                except OSError:
                    pass
            print(render_table(valid_ready, warnings, expected_n), flush=True)
            result = {
                "status": "ALL_READY",
                "count": expected_n,
                "voice_dir": voice_dir,
                "files": [valid_ready[i]["path"] for i in range(1, expected_n + 1)],
                "warnings": warnings,
            }
            print("[WATCH_VOICES] DA DU 100% VOICE! CHUYEN SANG TUTORIAL 3.", flush=True)
            print("JSON_RESULT:" + json.dumps(result, ensure_ascii=False), flush=True)
            sys.exit(0)

        # Single snapshot mode
        if once_mode:
            print(render_table(valid_ready, warnings, expected_n), flush=True)
            result = {
                "status": "INCOMPLETE",
                "ready": ready_keys,
                "missing": [i for i in range(1, expected_n + 1) if i not in valid_ready],
                "warnings": warnings,
            }
            print("JSON_RESULT:" + json.dumps(result, ensure_ascii=False), flush=True)
            sys.exit(1)

        # Event-driven mode: wake agent with exit 10 whenever a new file or warning appears
        if on_change and cur_state != prev_state:
            time.sleep(1.2)
            valid_ready, warnings = inspect_voice_dir(voice_dir, expected_n)
            ready_keys = sorted(valid_ready.keys())
            cur_state = {"ready": ready_keys, "warnings": warnings}
            if len(valid_ready) == expected_n:
                continue  # Next loop tick exits 0 cleanly
            save_state(state_path, ready_keys, warnings)
            print(render_table(valid_ready, warnings, expected_n), flush=True)
            result = {
                "status": "PROGRESS_OR_WARNING",
                "ready": ready_keys,
                "missing": [i for i in range(1, expected_n + 1) if i not in valid_ready],
                "warnings": warnings,
            }
            print("JSON_RESULT:" + json.dumps(result, ensure_ascii=False), flush=True)
            sys.exit(10)

        time.sleep(poll_sec)


if __name__ == "__main__":
    main()
