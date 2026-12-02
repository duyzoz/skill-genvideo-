#!/usr/bin/env python3
"""
Studio Tactile Foley SFX Synthesizer for Zero-Slop Dual-Style Remotion (@Duyvibecoding).
Generates 28 crisp, physical-modeled stereo 48kHz WAV micro-SFX into `.skill/remotion_studio/public/sfx/`
so Remotion can mount every SFX frame-accurately via <Sequence from={frame}><Audio ... /></Sequence>.
"""
import os
import sys
import wave
import math
import numpy as np

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

SR = 48000
OUT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "remotion_studio", "public", "sfx"))
os.makedirs(OUT_DIR, exist_ok=True)
RNG = np.random.default_rng(42)


def _fft_bandpass(x: np.ndarray, f_lo: float, f_hi: float) -> np.ndarray:
    n = len(x)
    freqs = np.fft.rfftfreq(n, 1.0 / SR)
    spec = np.fft.rfft(x)
    # Smooth cosine-rolled edges to prevent ringing
    mask = np.ones_like(freqs)
    if f_lo > 0:
        w = max(20.0, f_lo * 0.35)
        lo_ramp = np.clip((freqs - (f_lo - w)) / (2 * w), 0.0, 1.0)
        mask *= 0.5 - 0.5 * np.cos(np.pi * lo_ramp)
    if f_hi < SR / 2:
        w = max(40.0, f_hi * 0.25)
        hi_ramp = np.clip(((f_hi + w) - freqs) / (2 * w), 0.0, 1.0)
        mask *= 0.5 - 0.5 * np.cos(np.pi * hi_ramp)
    return np.fft.irfft(spec * mask, n=n)


def _save_stereo(name: str, left: np.ndarray, right: np.ndarray = None, peak: float = 0.88):
    if right is None:
        right = left.copy()
    n = max(len(left), len(right))
    L = np.zeros(n, dtype=np.float64)
    R = np.zeros(n, dtype=np.float64)
    L[: len(left)] = left
    R[: len(right)] = right
    # Remove DC + tiny fade in/out to avoid clicks
    L -= np.mean(L)
    R -= np.mean(R)
    fade = min(96, n // 8)
    if fade > 4:
        ramp = np.linspace(0.0, 1.0, fade)
        L[:fade] *= ramp
        R[:fade] *= ramp
        L[-fade:] *= ramp[::-1]
        R[-fade:] *= ramp[::-1]
    mx = max(np.max(np.abs(L)), np.max(np.abs(R)), 1e-9)
    L = np.clip(L / mx * peak, -0.98, 0.98)
    R = np.clip(R / mx * peak, -0.98, 0.98)
    interleaved = np.empty(n * 2, dtype=np.int16)
    interleaved[0::2] = (L * 32767.0).astype(np.int16)
    interleaved[1::2] = (R * 32767.0).astype(np.int16)
    path = os.path.join(OUT_DIR, f"{name}.wav")
    with wave.open(path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(interleaved.tobytes())
    return path


def make_bubble_pop(f0=260.0, f1=680.0, dur=0.105):
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    # Exponential pitch sweep like a water/UI bubble
    freq = f0 * (f1 / f0) ** (1.0 - np.exp(-t * 36.0))
    phase = 2 * np.pi * np.cumsum(freq) / SR
    env = (1.0 - np.exp(-t * 420.0)) * np.exp(-t * 34.0)
    body = np.sin(phase) * env + 0.28 * np.sin(phase * 2.01) * np.exp(-t * 60.0)
    # Soft wooden transient tap
    click = _fft_bandpass(RNG.normal(0, 1, len(t)), 900, 3200) * np.exp(-t * 160.0) * 0.25
    sig = body + click
    # Slight stereo Haas shimmer (0.5ms)
    shift = int(0.0005 * SR)
    R = np.roll(sig, shift)
    R[:shift] = 0
    return sig, R


def make_musical_pop(note_hz: float, dur=0.15):
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    # Pitch starts 18% below and snaps up cleanly into musical marimba/glass pop
    freq = note_hz * (0.82 + 0.18 * (1.0 - np.exp(-t * 95.0)))
    phase = 2 * np.pi * np.cumsum(freq) / SR
    env = (1.0 - np.exp(-t * 600.0)) * np.exp(-t * 24.0)
    tone = (
        np.sin(phase) * env
        + 0.35 * np.sin(phase * 2.0) * np.exp(-t * 44.0)
        + 0.14 * np.sin(phase * 3.98) * np.exp(-t * 75.0)
    )
    tap = _fft_bandpass(RNG.normal(0, 1, len(t)), 1400, 4800) * np.exp(-t * 220.0) * 0.22
    sig = tone + tap
    shift = int(0.0004 * SR)
    R = np.roll(sig, shift)
    R[:shift] = 0
    return sig, R


def make_whoosh(dur=0.27, f_peak=2200.0, pan_dir=1.0):
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    # Layered silky filtered noise bands with staggered bell envelopes
    noise_l = RNG.normal(0, 1, len(t))
    noise_r = RNG.normal(0, 1, len(t))
    bell = np.sin(np.pi * (t / dur)) ** 1.7
    low_band = _fft_bandpass(noise_l, 180, 620) * (np.sin(np.pi * (t / dur)) ** 1.3) * 0.75
    mid_band_l = _fft_bandpass(noise_l, 550, f_peak) * bell * 0.9
    mid_band_r = _fft_bandpass(noise_r, 550, f_peak) * bell * 0.9
    air_l = _fft_bandpass(noise_l, f_peak * 0.7, 5200) * (np.sin(np.pi * np.clip((t - 0.03) / (dur - 0.03), 0, 1)) ** 2.2) * 0.45
    air_r = _fft_bandpass(noise_r, f_peak * 0.7, 5200) * (np.sin(np.pi * np.clip((t - 0.03) / (dur - 0.03), 0, 1)) ** 2.2) * 0.45
    # Subtle tonal air core
    f_sw = 240.0 + 380.0 * np.sin(np.pi * t / dur)
    core = np.sin(2 * np.pi * np.cumsum(f_sw) / SR) * bell * 0.16
    pan = np.linspace(0.5 - 0.25 * pan_dir, 0.5 + 0.25 * pan_dir, len(t))
    L = (low_band + mid_band_l + air_l + core) * (1.0 - pan * 0.45)
    R = (low_band + mid_band_r + air_r + core) * (0.55 + pan * 0.45)
    return L, R


def make_card_pop(heavy=False):
    dur = 0.17 if heavy else 0.13
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    f0 = 145.0 if heavy else 190.0
    f1 = 72.0 if heavy else 105.0
    freq = f1 + (f0 - f1) * np.exp(-t * 38.0)
    sub = np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-t * (22.0 if heavy else 30.0))
    # Crisp wood/acrylic snap at attack
    snap_f = 950.0 if heavy else 1350.0
    snap = np.sin(2 * np.pi * snap_f * t) * np.exp(-t * 90.0) * 0.42
    air = _fft_bandpass(RNG.normal(0, 1, len(t)), 1500, 5200) * np.exp(-t * 75.0) * 0.28
    sig = sub * 0.85 + snap + air
    return sig, sig * 0.97


def make_card_slide():
    dur = 0.21
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n1 = RNG.normal(0, 1, len(t))
    n2 = RNG.normal(0, 1, len(t))
    env = np.sin(np.pi * (t / dur)) ** 1.5
    L = _fft_bandpass(n1, 800, 4600) * env * 0.65
    R = _fft_bandpass(n2, 800, 4600) * env * 0.65
    # Soft landing velvet thump at 65%
    t0 = 0.115
    dt = np.maximum(0.0, t - t0)
    thump = (t >= t0) * np.sin(2 * np.pi * 175.0 * dt) * np.exp(-dt * 45.0) * 0.55
    return L + thump, R + thump


def make_card_dismiss():
    dur = 0.15
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    freq = 640.0 * (210.0 / 640.0) ** (t / dur)
    phase = 2 * np.pi * np.cumsum(freq) / SR
    tone = np.sin(phase) * np.exp(-t * 24.0) * 0.6
    air = _fft_bandpass(RNG.normal(0, 1, len(t)), 600, 3200) * np.sin(np.pi * t / dur) * 0.45
    sig = tone + air
    return sig, sig


def make_mouse_click():
    dur = 0.065
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    # Press click at 0ms + subtle switch release at 24ms
    c1 = _fft_bandpass(RNG.normal(0, 1, len(t)), 1800, 6800) * np.exp(-t * 360.0)
    body1 = np.sin(2 * np.pi * 2450.0 * t) * np.exp(-t * 280.0) * 0.55 + np.sin(2 * np.pi * 520.0 * t) * np.exp(-t * 210.0) * 0.35
    dt = np.maximum(0.0, t - 0.024)
    c2 = (t >= 0.024) * _fft_bandpass(RNG.normal(0, 1, len(t)), 2400, 7500) * np.exp(-dt * 420.0) * 0.42
    sig = c1 * 0.85 + body1 + c2
    return sig, sig


def make_tab_switch():
    dur = 0.08
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    # Clean tactile dry woodblock + glass tap
    w = np.sin(2 * np.pi * 880.0 * t) * np.exp(-t * 78.0) * 0.6 + np.sin(2 * np.pi * 1760.0 * t) * np.exp(-t * 140.0) * 0.3
    ck = _fft_bandpass(RNG.normal(0, 1, len(t)), 1600, 5400) * np.exp(-t * 280.0) * 0.4
    sig = w + ck
    return sig, sig


def make_key_thock(pitch_mul=1.0, heavy=False):
    dur = 0.095 if heavy else 0.055
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    # Lubed PBT mechanical switch thock: resonant low cavity + bright stem click
    f_body = (185.0 if heavy else 265.0) * pitch_mul
    f_mid = (720.0 if heavy else 1120.0) * pitch_mul
    body = np.sin(2 * np.pi * f_body * t) * np.exp(-t * (55.0 if heavy else 95.0)) * 0.72
    mid = np.sin(2 * np.pi * f_mid * t) * np.exp(-t * 170.0) * 0.38
    stem = _fft_bandpass(RNG.normal(0, 1, len(t)), 2200, 7200) * np.exp(-t * 320.0) * (0.65 if heavy else 0.55)
    sig = body + mid + stem
    if heavy:
        dt = np.maximum(0.0, t - 0.018)
        sig += (t >= 0.018) * np.sin(2 * np.pi * 150.0 * dt) * np.exp(-dt * 65.0) * 0.45
    return sig, sig


def make_alert_double():
    dur = 0.24
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    def hit(start, f):
        dt = np.maximum(0.0, t - start)
        m = (t >= start).astype(np.float64)
        return m * (np.sin(2 * np.pi * f * dt) + 0.32 * np.sin(2 * np.pi * f * 2 * dt)) * np.exp(-dt * 34.0)
    sig = hit(0.0, 740.0) * 0.75 + hit(0.075, 1046.5) * 0.95
    return sig, sig


def make_lock_clack():
    dur = 0.16
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    # Low solid stop + metallic shackle clink
    thud = np.sin(2 * np.pi * 135.0 * t) * np.exp(-t * 42.0) * 0.8
    dt = np.maximum(0.0, t - 0.022)
    latch = (t >= 0.022) * (
        np.sin(2 * np.pi * 1920.0 * dt) * 0.45
        + np.sin(2 * np.pi * 2890.0 * dt) * 0.32
        + _fft_bandpass(RNG.normal(0, 1, len(t)), 2000, 6500) * 0.35
    ) * np.exp(-dt * 88.0)
    sig = thud + latch
    return sig, sig


def make_slash_strike():
    dur = 0.24
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    # Sharp downward blade/marker slash
    n_l = RNG.normal(0, 1, len(t))
    n_r = RNG.normal(0, 1, len(t))
    env = (1.0 - np.exp(-t * 250.0)) * np.exp(-t * 16.0)
    hi = _fft_bandpass(n_l, 2200, 7200) * np.exp(-t * 28.0) * 0.8
    mid = _fft_bandpass(n_r, 600, 2600) * env * 0.75
    freq = 1600.0 * (240.0 / 1600.0) ** (t / dur)
    whip = np.sin(2 * np.pi * np.cumsum(freq) / SR) * env * 0.45
    return hi + mid * 0.7 + whip, hi * 0.7 + mid + whip


def make_brush_stroke():
    dur = 0.36
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    # Felt-tip highlighter / marker sweeping on matte paper
    n_l = RNG.normal(0, 1, len(t))
    n_r = RNG.normal(0, 1, len(t))
    env = np.sin(np.pi * t / dur) ** 0.85
    # Textured grain modulation
    grain = 0.78 + 0.22 * np.sin(2 * np.pi * 42.0 * t)
    L = _fft_bandpass(n_l, 1100, 3800) * env * grain
    R = _fft_bandpass(n_r, 1250, 4100) * env * grain
    # Slight stereo left-to-right movement like drawing left -> right
    pan = np.linspace(0.25, 0.75, len(t))
    return L * (1.0 - pan * 0.4), R * (0.6 + pan * 0.4)


def make_meter_rev():
    dur = 0.46
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    # Smooth rising gauge rev
    freq = 155.0 * (460.0 / 155.0) ** (t / dur)
    phase = 2 * np.pi * np.cumsum(freq) / SR
    env = np.sin(np.pi * t / dur) ** 1.1
    tone = (np.sin(phase) * 0.65 + np.sin(phase * 2.0) * 0.22) * env
    air = _fft_bandpass(RNG.normal(0, 1, len(t)), 500, 2400) * env * 0.35
    sig = tone + air
    return sig, sig


def make_counter_tick():
    dur = 0.032
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    sig = (
        np.sin(2 * np.pi * 2650.0 * t) * 0.55
        + np.sin(2 * np.pi * 1320.0 * t) * 0.35
        + _fft_bandpass(RNG.normal(0, 1, len(t)), 2500, 7000) * 0.4
    ) * np.exp(-t * 210.0)
    return sig, sig


def make_wire_pulse():
    dur = 0.19
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    freq = 440.0 * (1320.0 / 440.0) ** (1.0 - np.exp(-t * 16.0))
    phase = 2 * np.pi * np.cumsum(freq) / SR
    env = (1.0 - np.exp(-t * 320.0)) * np.exp(-t * 18.0)
    sig = (np.sin(phase) * 0.7 + np.sin(phase * 2.0) * 0.25) * env
    shift = int(0.0008 * SR)
    R = np.roll(sig, shift)
    R[:shift] = 0
    return sig, R


def make_impact_pill():
    dur = 0.26
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    # Punchy sub drop + clean bright glass fifth chord
    f_sub = 130.0 * np.exp(-t * 18.0) + 68.0
    sub = np.sin(2 * np.pi * np.cumsum(f_sub) / SR) * np.exp(-t * 16.0) * 0.8
    chord = (
        np.sin(2 * np.pi * 523.25 * t) * 0.4
        + np.sin(2 * np.pi * 783.99 * t) * 0.35
        + np.sin(2 * np.pi * 1046.5 * t) * 0.2
    ) * np.exp(-t * 14.0)
    snap = _fft_bandpass(RNG.normal(0, 1, len(t)), 1400, 5200) * np.exp(-t * 140.0) * 0.35
    L = sub + chord + snap
    R = sub + np.roll(chord, 16) + snap * 0.9
    return L, R


def make_success_chime():
    dur = 0.38
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    def bell(start, f):
        dt = np.maximum(0.0, t - start)
        m = (t >= start).astype(np.float64)
        return m * (np.sin(2 * np.pi * f * dt) + 0.3 * np.sin(2 * np.pi * f * 2 * dt) + 0.1 * np.sin(2 * np.pi * f * 3 * dt)) * np.exp(-dt * 11.0)
    L = bell(0.0, 659.25) * 0.6 + bell(0.075, 987.77) * 0.85
    R = bell(0.002, 659.25) * 0.55 + bell(0.077, 987.77) * 0.9
    return L, R


def make_sparkle_ding():
    dur = 0.45
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    def note(st, f, amp):
        dt = np.maximum(0.0, t - st)
        m = (t >= st).astype(np.float64)
        return m * (np.sin(2 * np.pi * f * dt) + 0.25 * np.sin(2 * np.pi * f * 2 * dt)) * np.exp(-dt * 9.5) * amp
    L = note(0.0, 1046.5, 0.55) + note(0.045, 1318.5, 0.5) + note(0.09, 1567.98, 0.65)
    R = note(0.003, 1046.5, 0.5) + note(0.048, 1318.5, 0.55) + note(0.094, 1567.98, 0.65)
    return L, R


def make_heart_pop():
    dur = 0.28
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    # Bubble up + cute bright twinkle
    f = 392.0 * (880.0 / 392.0) ** (1.0 - np.exp(-t * 28.0))
    pop = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 22.0) * 0.75
    dt = np.maximum(0.0, t - 0.055)
    tw = (t >= 0.055) * np.sin(2 * np.pi * 1174.66 * dt) * np.exp(-dt * 14.0) * 0.55
    return pop + tw, pop * 0.95 + np.roll(tw, 12)


def make_suck_in():
    """464ms Apple-grade Liquid Glass macOS Genie Suck minimize:
    silky 3-formant resonant air glide + crystalline glass-harp harmonic sweep + velvet sub-slide + liquid-drop Dock tuck pop!"""
    dur = 0.464
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    u = t / dur
    n_l = RNG.normal(0, 1, len(t))
    n_r = RNG.normal(0, 1, len(t))

    # 1. Silky smooth bell envelope peaking gracefully mid-suck
    env = (np.sin(np.pi * u) ** 1.15) * (1.0 - 0.18 * u)

    # 2. Velvet downward harmonic liquid-glass sweep (D6 -> A4 -> D4 pentatonic glide!)
    f1 = 1174.66 * (293.66 / 1174.66) ** (u ** 1.25)
    f2 = 1760.00 * (440.00 / 1760.00) ** (u ** 1.20)
    f3 = 2349.32 * (587.33 / 2349.32) ** (u ** 1.15)
    ph1 = 2 * np.pi * np.cumsum(f1) / SR
    ph2 = 2 * np.pi * np.cumsum(f2) / SR
    ph3 = 2 * np.pi * np.cumsum(f3) / SR
    glass_glide = (
        0.48 * np.sin(ph1)
        + 0.24 * np.sin(ph2)
        + 0.12 * np.sin(ph3)
    ) * env * np.exp(-u * 0.6)

    # 3. Warm low sub-air suction whoosh (silky, zero harsh hiss!)
    sub_f = 220.0 * (88.0 / 220.0) ** u
    sub_air = np.sin(2 * np.pi * np.cumsum(sub_f) / SR) * (np.sin(np.pi * u) ** 1.4) * 0.42

    # 4. Dual-band filtered velvet air rushing downward with gentle stereo sweep
    air_lo_l = _fft_bandpass(n_l, 280, 1400) * env * 0.48
    air_lo_r = _fft_bandpass(n_r, 320, 1550) * env * 0.48
    air_hi_l = _fft_bandpass(n_l, 1600, 4200) * (np.sin(np.pi * np.clip((u - 0.08) / 0.85, 0, 1)) ** 1.8) * 0.28
    air_hi_r = _fft_bandpass(n_r, 1750, 4500) * (np.sin(np.pi * np.clip((u - 0.08) / 0.85, 0, 1)) ** 1.8) * 0.28

    # 5. Luscious liquid-glass marble tuck-pop right as window lands into Dock (388ms)
    dt = np.maximum(0.0, t - 0.388)
    m = (t >= 0.388).astype(np.float64)
    pop_f = 420.0 * (250.0 / 420.0) ** (1.0 - np.exp(-dt * 45.0))
    pop_ph = 2 * np.pi * np.cumsum(pop_f) / SR
    tuck = m * (
        0.65 * np.sin(pop_ph) * np.exp(-dt * 48.0)
        + 0.34 * np.sin(2 * np.pi * 1046.5 * dt) * np.exp(-dt * 68.0)
    )

    L = glass_glide + sub_air + air_lo_l + air_hi_l + tuck
    R = np.roll(glass_glide, 14) + sub_air + air_lo_r + air_hi_r + np.roll(tuck, 8)
    return L, R


def make_suck_out():
    """464ms Apple-grade Liquid Glass macOS Genie Expand:
    crisp Dock launch bubble-pop + ascending crystalline glass-harp bloom + airy stereo lift!"""
    dur = 0.464
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    u = t / dur
    n_l = RNG.normal(0, 1, len(t))
    n_r = RNG.normal(0, 1, len(t))

    # 1. Elastic Dock icon launch pop right at 0-70ms!
    launch_f = 280.0 * (660.0 / 280.0) ** (1.0 - np.exp(-t * 42.0))
    launch = np.sin(2 * np.pi * np.cumsum(launch_f) / SR) * (1.0 - np.exp(-t * 450.0)) * np.exp(-t * 36.0) * 0.62

    # 2. Ascending luminous liquid-glass chord bloom (D4 -> A5 -> D6)
    env = np.sin(np.pi * u) ** 1.1
    f1 = 310.0 * (1046.5 / 310.0) ** (u ** 0.78)
    f2 = 465.0 * (1567.98 / 465.0) ** (u ** 0.82)
    ph1 = 2 * np.pi * np.cumsum(f1) / SR
    ph2 = 2 * np.pi * np.cumsum(f2) / SR
    bloom = (0.44 * np.sin(ph1) + 0.22 * np.sin(ph2)) * env

    # 3. Silky stereo air bloom
    air_l = _fft_bandpass(n_l, 480, 3800) * env * 0.44
    air_r = _fft_bandpass(n_r, 560, 4100) * env * 0.44

    # 4. Soft crystal glass settle chime at 350ms when window snaps open cleanly
    dt = np.maximum(0.0, t - 0.345)
    m = (t >= 0.345).astype(np.float64)
    settle = m * (
        0.38 * np.sin(2 * np.pi * 1046.5 * dt)
        + 0.26 * np.sin(2 * np.pi * 1318.5 * dt)
        + 0.16 * np.sin(2 * np.pi * 1567.98 * dt)
    ) * np.exp(-dt * 28.0)

    L = launch + bloom + air_l + settle
    R = np.roll(launch, 8) + np.roll(bloom, 16) + air_r + np.roll(settle, 18)
    return L, R


def make_dock_hop():
    """Bouncy tactile Liquid Glass marimba-bubble hop synced to Dock tile elastic leap."""
    dur = 0.175
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    f = 370.0 + 440.0 * np.sin(np.pi * np.clip(t / 0.125, 0.0, 1.0))
    phase = 2 * np.pi * np.cumsum(f) / SR
    env = (1.0 - np.exp(-t * 420.0)) * np.exp(-t * 21.0)
    body = (np.sin(phase) * 0.72 + 0.30 * np.sin(phase * 2.0) + 0.14 * np.sin(phase * 3.0)) * env
    shimmer = _fft_bandpass(RNG.normal(0, 1, len(t)), 1500, 4800) * np.exp(-t * 170.0) * 0.18
    sig = body + shimmer
    shift = int(0.00045 * SR)
    R = np.roll(sig, shift)
    R[:shift] = 0
    return sig, R


def make_pen_tap():
    """Crisp editorial wooden-pointer tap when Professor DuyGem points at an insight."""
    dur = 0.095
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    wood = np.sin(2 * np.pi * 510.0 * t) * np.exp(-t * 68.0) * 0.62
    tip = np.sin(2 * np.pi * 1580.0 * t) * np.exp(-t * 125.0) * 0.48
    crisp = _fft_bandpass(RNG.normal(0, 1, len(t)), 1800, 5600) * np.exp(-t * 260.0) * 0.35
    sig = wood + tip + crisp
    return sig, sig * 0.96


def make_stamp_thud():
    """Heavy wooden-rubber ink stamp slamming onto parchment paper (CỘP!)."""
    dur = 0.28
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    f_sub = 94.0 * np.exp(-t * 18.0) + 46.0
    sub = np.sin(2 * np.pi * np.cumsum(f_sub) / SR) * (1.0 - np.exp(-t * 500.0)) * np.exp(-t * 19.0) * 0.92
    wood = np.sin(2 * np.pi * 540.0 * t) * np.exp(-t * 52.0) * 0.42 + np.sin(2 * np.pi * 880.0 * t) * np.exp(-t * 78.0) * 0.24
    paper_slap = _fft_bandpass(RNG.normal(0, 1, len(t)), 700, 3400) * np.exp(-t * 85.0) * 0.55
    sig = sub + wood + paper_slap
    R = np.roll(sig, 10)
    return sig, R


def make_odometer_click():
    """Crisp mechanical split-flap / odometer digit roll click."""
    dur = 0.06
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    body = np.sin(2 * np.pi * 430.0 * t) * np.exp(-t * 95.0) * 0.48
    tick = np.sin(2 * np.pi * 1950.0 * t) * np.exp(-t * 170.0) * 0.52
    snap = _fft_bandpass(RNG.normal(0, 1, len(t)), 1600, 6200) * np.exp(-t * 240.0) * 0.36
    sig = body + tick + snap
    return sig, sig * 0.96


def make_shatter_hit():
    """Crisp pixel/glass block shatter transition hit."""
    dur = 0.34
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    sub = np.sin(2 * np.pi * (88.0 * np.exp(-t * 12.0) + 42.0) * t) * np.exp(-t * 16.0) * 0.72
    L = sub.copy()
    R = sub.copy()
    shard_freqs = [2150, 2790, 3410, 4120, 4890, 5620]
    for i, sf in enumerate(shard_freqs):
        st = i * 0.016
        dt = np.maximum(0.0, t - st)
        m = (t >= st).astype(np.float64)
        grain = m * np.sin(2 * np.pi * sf * dt) * np.exp(-dt * 42.0) * 0.22
        pan = 0.2 + 0.6 * (i / max(1, len(shard_freqs) - 1))
        L += grain * (1.0 - pan * 0.5)
        R += grain * (0.5 + pan * 0.5)
    burst = _fft_bandpass(RNG.normal(0, 1, len(t)), 2000, 7500) * np.exp(-t * 28.0) * 0.34
    return L + burst, R + np.roll(burst, 18)


def make_cinematic_boom():
    """Deep warm tech-shock sub boom with silky air bloom (for shocking news beats)."""
    dur = 0.78
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    f = 72.0 * np.exp(-t * 4.5) + 36.0
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * (1.0 - np.exp(-t * 180.0)) * np.exp(-t * 4.2) * 0.95
    harm = np.sin(2 * np.pi * np.cumsum(f * 2.0) / SR) * np.exp(-t * 9.0) * 0.26
    air = _fft_bandpass(RNG.normal(0, 1, len(t)), 180, 1200) * (1.0 - np.exp(-t * 120.0)) * np.exp(-t * 7.5) * 0.25
    L = sub + harm + air
    R = sub + harm + np.roll(air, 22)
    return L, R


def make_bgm_loop(mood: str = "cinematic", dur: float = 40.0):
    """Ultra-clean subtle procedural stereo BGM bed (carved vocal pocket, royalty-free)."""
    n = int(SR * dur)
    t = np.linspace(0, dur, n, endpoint=False)
    L = np.zeros(n, dtype=np.float64)
    R = np.zeros(n, dtype=np.float64)
    if mood == "cinematic":
        # 96 BPM warm Am -> F -> C -> G soft felt-piano + gentle deep pulse
        beat = 60.0 / 96.0
        chords = [
            (220.00, [220.00, 261.63, 329.63, 440.00]),  # Am
            (174.61, [174.61, 220.00, 261.63, 392.00]),  # Fmaj9
            (130.81, [261.63, 329.63, 392.00, 493.88]),  # Cmaj7
            (196.00, [196.00, 246.94, 293.66, 392.00]),  # G
        ]
        bar = beat * 4.0
        total_bars = int(math.ceil(dur / bar))
        for bi in range(total_bars):
            bass_f, notes = chords[bi % len(chords)]
            t0 = bi * bar
            i0 = int(t0 * SR)
            i1 = min(n, int((t0 + bar + 0.6) * SR))
            if i0 >= n:
                break
            dt = np.arange(i1 - i0, dtype=np.float64) / SR
            # Soft warm bass pad (sub-warmth below vocal range)
            b_env = (1.0 - np.exp(-dt * 12.0)) * np.exp(-dt * 1.1)
            bass = np.sin(2 * np.pi * (bass_f * 0.5) * dt) * b_env * 0.24
            L[i0:i1] += bass
            R[i0:i1] += bass
            # Gentle felt-piano arpeggio on 8th-note grid
            arp_idx = [0, 1, 2, 3, 2, 1, 3, 2]
            for step_i, ni in enumerate(arp_idx):
                st = t0 + step_i * (beat * 0.5)
                s0 = int(st * SR)
                s1 = min(n, int((st + 1.15) * SR))
                if s0 >= n:
                    break
                sdt = np.arange(s1 - s0, dtype=np.float64) / SR
                f = notes[ni]
                env = (1.0 - np.exp(-sdt * 180.0)) * np.exp(-sdt * 3.8)
                tone = (np.sin(2 * np.pi * f * sdt) + 0.16 * np.sin(2 * np.pi * f * 2.0 * sdt)) * env * 0.13
                pan = 0.35 + 0.30 * ((step_i % 4) / 3.0)
                L[s0:s1] += tone * (1.0 - pan * 0.45)
                R[s0:s1] += tone * (0.55 + pan * 0.45)
    else:
        # 104 BPM upbeat Tech Lo-Fi / soft muted marimba curiosity groove
        beat = 60.0 / 104.0
        chords = [
            (261.63, [261.63, 329.63, 392.00, 493.88]),  # Cmaj7
            (220.00, [220.00, 261.63, 329.63, 392.00]),  # Am7
            (174.61, [174.61, 220.00, 261.63, 329.63]),  # Fmaj7
            (196.00, [196.00, 246.94, 293.66, 440.00]),  # G6
        ]
        bar = beat * 4.0
        total_bars = int(math.ceil(dur / bar))
        for bi in range(total_bars):
            bass_f, notes = chords[bi % len(chords)]
            t0 = bi * bar
            i0 = int(t0 * SR)
            i1 = min(n, int((t0 + bar + 0.5) * SR))
            if i0 >= n:
                break
            dt = np.arange(i1 - i0, dtype=np.float64) / SR
            b_env = (1.0 - np.exp(-dt * 16.0)) * np.exp(-dt * 1.4)
            bass = np.sin(2 * np.pi * (bass_f * 0.5) * dt) * b_env * 0.22
            L[i0:i1] += bass
            R[i0:i1] += bass
            # Plucky soft marimba ticks
            for step_i in range(8):
                if step_i in (1, 5):
                    continue
                st = t0 + step_i * (beat * 0.5)
                s0 = int(st * SR)
                s1 = min(n, int((st + 0.45) * SR))
                if s0 >= n:
                    break
                sdt = np.arange(s1 - s0, dtype=np.float64) / SR
                f = notes[step_i % len(notes)]
                env = (1.0 - np.exp(-sdt * 320.0)) * np.exp(-sdt * 9.5)
                tone = np.sin(2 * np.pi * f * sdt) * env * 0.14
                pan = 0.3 + 0.4 * ((step_i % 3) / 2.0)
                L[s0:s1] += tone * (1.0 - pan * 0.4)
                R[s0:s1] += tone * (0.6 + pan * 0.4)
    # Gentle low-pass to keep the 1.5-4kHz speech intelligibility pocket pristine
    L = _fft_bandpass(L, 45.0, 1850.0)
    R = _fft_bandpass(R, 45.0, 1850.0)
    return L, R


def make_outro_chord():
    dur = 0.75
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    freqs = [523.25, 659.25, 783.99, 1174.66]  # C5, E5, G5, D6 (warm maj9)
    L = np.zeros_like(t)
    R = np.zeros_like(t)
    for i, f in enumerate(freqs):
        st = i * 0.032
        dt = np.maximum(0.0, t - st)
        m = (t >= st).astype(np.float64)
        env = m * (1.0 - np.exp(-dt * 120.0)) * np.exp(-dt * 4.5)
        w = (np.sin(2 * np.pi * f * dt) + 0.22 * np.sin(2 * np.pi * f * 2 * dt)) * env * 0.35
        L += w * (1.0 - i * 0.12)
        R += w * (0.65 + i * 0.12)
    return L, R


# ============================================================================
# v6.0 1-OF-1 ANALOG FORENSIC TECH ZINE FOLEY BANK (12 BESPOKE PHYSICAL SOUNDS)
# ============================================================================
def make_paper_rip():
    dur = 0.24
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n_l = RNG.normal(0, 1, len(t))
    n_r = RNG.normal(0, 1, len(t))
    # Organic jagged fiber-tearing amplitude modulation (65-145Hz micro-tears)
    fiber_mod = 0.45 + 0.55 * np.abs(np.sin(2 * np.pi * (82.0 * t + 14.0 * t * t) + 0.4 * np.sin(2 * np.pi * 23.0 * t)))
    env = np.sin(np.pi * (t / dur)) ** 0.85 * fiber_mod
    hi_l = _fft_bandpass(n_l, 1400, 7400) * env * 0.92
    hi_r = _fft_bandpass(n_r, 1400, 7400) * env * 0.92
    body = _fft_bandpass(n_l, 220, 680) * np.sin(np.pi * t / dur) * 0.42
    pan = np.linspace(0.25, 0.78, len(t))
    return (hi_l + body) * (1.0 - pan * 0.4), (hi_r + body) * (0.6 + pan * 0.4)


def make_washi_tape():
    dur = 0.19
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n1 = RNG.normal(0, 1, len(t))
    n2 = RNG.normal(0, 1, len(t))
    # Sticky masking-tape adhesive crackle (0..115ms)
    peel_env = ((t < 0.125) * np.sin(np.pi * np.clip(t / 0.125, 0, 1)) ** 0.9) * (
        0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 135.0 * t + 2.0 * np.sin(2 * np.pi * 31.0 * t)))
    )
    peel_l = _fft_bandpass(n1, 1900, 6800) * peel_env * 0.85
    peel_r = _fft_bandpass(n2, 1900, 6800) * peel_env * 0.85
    # Crisp thumb press-down thud on paper at 115ms
    dt = np.maximum(0.0, t - 0.115)
    press_m = (t >= 0.115).astype(np.float64)
    freq = 105.0 + 95.0 * np.exp(-dt * 65.0)
    press = press_m * np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-dt * 48.0) * 0.65
    tap = press_m * _fft_bandpass(n1, 700, 2600) * np.exp(-dt * 120.0) * 0.35
    return peel_l + press + tap, peel_r + press + tap * 0.92


def make_red_pen_circle():
    dur = 0.34
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n_l = RNG.normal(0, 1, len(t))
    n_r = RNG.normal(0, 1, len(t))
    # Elliptical nib velocity curve across rough rag paper
    vel = 0.42 + 0.58 * np.abs(np.sin(2 * np.pi * (1.85 * t / dur) + 0.25))
    env = (1.0 - np.exp(-t * 90.0)) * np.exp(-np.maximum(0.0, t - 0.27) * 42.0) * vel
    nib_l = _fft_bandpass(n_l, 2200, 7600) * env * 0.88
    nib_r = _fft_bandpass(n_r, 2200, 7600) * env * 0.88
    paper_res = _fft_bandpass(n_l, 480, 1150) * env * 0.26
    # Subtle pen-lift flick at 305ms
    dt = np.maximum(0.0, t - 0.30)
    flick = (t >= 0.30) * _fft_bandpass(n_r, 3000, 8200) * np.exp(-dt * 140.0) * 0.38
    pan = 0.5 + 0.25 * np.sin(2 * np.pi * t / dur)
    return (nib_l + paper_res + flick) * (1.1 - pan * 0.35), (nib_r + paper_res + flick) * (0.75 + pan * 0.35)


def make_pin_tack():
    dur = 0.16
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n1 = RNG.normal(0, 1, len(t))
    # Dry brass thumbtack pressing into corkboard
    cork = _fft_bandpass(n1, 1200, 4400) * np.exp(-t * 110.0) * 0.72
    thump = np.sin(2 * np.pi * 185.0 * t) * np.exp(-t * 75.0) * 0.52
    # Taut red string gentle harmonic pluck at 22ms
    dt = np.maximum(0.0, t - 0.022)
    m = (t >= 0.022).astype(np.float64)
    pluck = m * (
        0.55 * np.sin(2 * np.pi * 440.0 * dt) * np.exp(-dt * 24.0)
        + 0.28 * np.sin(2 * np.pi * 882.0 * dt) * np.exp(-dt * 42.0)
        + 0.12 * np.sin(2 * np.pi * 1325.0 * dt) * np.exp(-dt * 65.0)
    )
    sig = cork + thump + pluck
    shift = int(0.00045 * SR)
    R = np.roll(sig, shift)
    R[:shift] = 0
    return sig, R


def make_page_peel():
    dur = 0.31
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n_l = RNG.normal(0, 1, len(t))
    n_r = RNG.normal(0, 1, len(t))
    arc = np.sin(np.pi * (t / dur)) ** 1.35
    air_l = _fft_bandpass(n_l, 340, 2600) * arc * 0.85
    air_r = _fft_bandpass(n_r, 340, 2600) * arc * 0.85
    crisp = _fft_bandpass(n_l, 2200, 5800) * (np.sin(np.pi * np.clip((t - 0.04) / (dur - 0.04), 0, 1)) ** 2.0) * 0.42
    # Soft heavy-paper settle slap at 235ms
    dt = np.maximum(0.0, t - 0.235)
    slap_m = (t >= 0.235).astype(np.float64)
    slap = slap_m * (_fft_bandpass(n_r, 420, 1850) * np.exp(-dt * 65.0) * 0.55 + np.sin(2 * np.pi * 135.0 * dt) * np.exp(-dt * 55.0) * 0.45)
    pan = np.linspace(0.75, 0.25, len(t))
    return (air_l + crisp + slap) * (1.0 - pan * 0.35), (air_r + crisp + slap) * (0.65 + pan * 0.35)


def make_scissor_snip():
    dur = 0.17
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n1 = RNG.normal(0, 1, len(t))
    # Metallic steel blades sliding across each other (0..105ms)
    slide_env = (t < 0.11) * np.sin(np.pi * np.clip(t / 0.11, 0, 1))
    slide = _fft_bandpass(n1, 3800, 9600) * slide_env * 0.55
    ring = (
        np.sin(2 * np.pi * 3920.0 * t) * 0.24
        + np.sin(2 * np.pi * 6140.0 * t) * 0.16
    ) * slide_env
    # Sharp steel shear snap-shut click at 96ms
    dt = np.maximum(0.0, t - 0.096)
    m = (t >= 0.096).astype(np.float64)
    snap = m * (
        _fft_bandpass(n1, 2400, 8800) * np.exp(-dt * 145.0) * 0.95
        + np.sin(2 * np.pi * 2780.0 * dt) * np.exp(-dt * 85.0) * 0.42
        + np.sin(2 * np.pi * 4980.0 * dt) * np.exp(-dt * 110.0) * 0.30
    )
    sig = slide + ring + snap
    return sig, sig * 0.96


def make_dot_matrix_print():
    dur = 0.36
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n1 = RNG.normal(0, 1, len(t))
    sig = np.zeros_like(t)
    for k in range(9):
        t0 = 0.012 + k * 0.034
        dt = np.maximum(0.0, t - t0)
        m = (t >= t0).astype(np.float64)
        pin = m * (
            0.42 * np.sin(2 * np.pi * (720.0 + (k % 3) * 140.0) * dt) * np.exp(-dt * 160.0)
            + 0.38 * np.sin(2 * np.pi * 1940.0 * dt) * np.exp(-dt * 210.0)
            + 0.30 * _fft_bandpass(n1, 2800, 7200) * np.exp(-dt * 240.0)
        )
        sig += pin
    # Paper advance zip at end
    dt_z = np.maximum(0.0, t - 0.305)
    zip_s = (t >= 0.305) * _fft_bandpass(n1, 1100, 4200) * np.exp(-dt_z * 55.0) * 0.36
    sig += zip_s
    return sig, np.roll(sig, int(0.0003 * SR))


def make_clockwork_tick():
    dur = 0.075
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n1 = RNG.normal(0, 1, len(t))
    # Swiss escapement dual jewel tick (0ms + 9.5ms)
    t1 = _fft_bandpass(n1, 2800, 7800) * np.exp(-t * 280.0) * 0.85
    brass1 = (np.sin(2 * np.pi * 1340.0 * t) * 0.35 + np.sin(2 * np.pi * 3650.0 * t) * 0.25) * np.exp(-t * 155.0)
    dt2 = np.maximum(0.0, t - 0.0095)
    m2 = (t >= 0.0095).astype(np.float64)
    t2 = m2 * _fft_bandpass(n1, 3400, 8800) * np.exp(-dt2 * 310.0) * 0.55
    sig = t1 + brass1 + t2
    return sig, sig * 0.94


def make_ink_scratch_short():
    dur = 0.115
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n1 = RNG.normal(0, 1, len(t))
    n2 = RNG.normal(0, 1, len(t))
    env = np.sin(np.pi * (t / dur)) ** 0.9
    L = _fft_bandpass(n1, 2200, 6800) * env * 0.85
    R = _fft_bandpass(n2, 2200, 6800) * env * 0.85
    res = _fft_bandpass(n1, 650, 1500) * env * 0.22
    return L + res, R + res


def make_brass_bell_ping():
    dur = 0.46
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    # Warm damped Rhodes/brass tine chord (D5 + A5 + F#6) w/ subtle analog tape shimmer
    vib = 1.0 + 0.0016 * np.sin(2 * np.pi * 4.4 * t)
    f1 = 587.33 * vib
    f2 = 880.00 * vib
    f3 = 1479.98 * vib
    p1 = 2 * np.pi * np.cumsum(f1) / SR
    p2 = 2 * np.pi * np.cumsum(f2) / SR
    p3 = 2 * np.pi * np.cumsum(f3) / SR
    atk = 1.0 - np.exp(-t * 420.0)
    L = atk * (0.55 * np.sin(p1) * np.exp(-t * 7.2) + 0.32 * np.sin(p2) * np.exp(-t * 9.5) + 0.14 * np.sin(p3) * np.exp(-t * 15.0))
    R = atk * (0.52 * np.sin(p1 + 0.08) * np.exp(-t * 7.2) + 0.35 * np.sin(p2 - 0.12) * np.exp(-t * 9.2) + 0.16 * np.sin(p3 + 0.18) * np.exp(-t * 14.5))
    tap = _fft_bandpass(RNG.normal(0, 1, len(t)), 1800, 5200) * np.exp(-t * 190.0) * 0.18
    return L + tap, R + tap


def make_reel_rewind():
    dur = 0.28
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n_l = RNG.normal(0, 1, len(t))
    n_r = RNG.normal(0, 1, len(t))
    bell = np.sin(np.pi * (t / dur)) ** 1.35
    # Analog tape motor pitched whirr (250 -> 590 -> 280Hz) + silky magnetic hiss
    f_mot = 250.0 + 340.0 * np.sin(np.pi * t / dur)
    mot = np.sin(2 * np.pi * np.cumsum(f_mot) / SR) * bell * 0.28
    hiss_l = _fft_bandpass(n_l, 850, 3800) * bell * 0.72
    hiss_r = _fft_bandpass(n_r, 850, 3800) * bell * 0.72
    pan = np.linspace(0.2, 0.8, len(t))
    return (mot + hiss_l) * (1.0 - pan * 0.4), (mot + hiss_r) * (0.6 + pan * 0.4)


def make_sub_ink_drop():
    dur = 0.27
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    # Warm felt-mallet analog kettle-drum drop (74 -> 38Hz) + rag paper rustle
    freq = 38.0 + 36.0 * np.exp(-t * 28.0)
    phase = 2 * np.pi * np.cumsum(freq) / SR
    env = (1.0 - np.exp(-t * 260.0)) * np.exp(-t * 14.5)
    sub = (np.sin(phase) + 0.22 * np.sin(phase * 2.0) * np.exp(-t * 24.0)) * env * 0.90
    paper = _fft_bandpass(RNG.normal(0, 1, len(t)), 900, 3400) * np.exp(-t * 62.0) * 0.28
    return sub + paper, sub + paper * 0.94


def make_bgm_forensic_clockwork(dur=40.0):
    """1-of-1 Signature @Duyvibecoding BGM: 96 BPM D-Dorian Felt-Piano + Kalimba + Swiss Clockwork Rim w/ -12dB Vocal Pocket."""
    n = int(SR * dur)
    L = np.zeros(n, dtype=np.float64)
    R = np.zeros(n, dtype=np.float64)

    beat = 60.0 / 96.0  # 0.625s per beat -> 2.5s per bar -> 10.0s per 4-bar cycle (seamless at 40.0s!)
    bar = beat * 4.0
    # Curious investigative D-Dorian cycle: Dm9 -> G13 -> Bbmaj7 -> A7sus4
    chords = [
        (73.42, [146.83, 220.00, 261.63, 329.63]),  # Dm9 (D2 bass + D3 A3 C4 E4)
        (98.00, [196.00, 246.94, 293.66, 329.63]),  # G13 (G2 bass + G3 B3 D4 E4)
        (116.54, [174.61, 220.00, 293.66, 349.23]), # Bbmaj7 (Bb2 bass + F3 A3 D4 F4)
        (110.00, [164.81, 220.00, 293.66, 329.63]), # A7sus4 (A2 bass + E3 A3 D4 E4)
    ]
    total_bars = int(round(dur / bar))

    # Subtle Swiss clockwork escapement impulse reused cleanly
    tick_l, tick_r = make_clockwork_tick()
    t_len = len(tick_l)

    for bi in range(total_bars):
        bass_f, notes = chords[bi % len(chords)]
        t0 = bi * bar
        # 1. Warm felt-piano bass & low pad (sits cleanly below 280Hz)
        i0 = int(t0 * SR)
        i1 = min(n, int((t0 + bar + 0.35) * SR))
        if i0 < n:
            dt = np.arange(i1 - i0, dtype=np.float64) / SR
            b_env = (1.0 - np.exp(-dt * 12.0)) * np.exp(-dt * 0.95)
            bass = (np.sin(2 * np.pi * bass_f * dt) + 0.24 * np.sin(2 * np.pi * (bass_f * 2.0) * dt)) * b_env * 0.28
            L[i0:i1] += bass
            R[i0:i1] += bass

        # 2. Delicate syncopated woody kalimba / felt-piano arpeggio (curious forensic pulse!)
        pattern = [(0.0, 0), (0.75, 2), (1.5, 1), (2.0, 3), (2.75, 2), (3.5, 1)]
        for beat_off, note_idx in pattern:
            st = t0 + beat_off * beat
            s0 = int(st * SR)
            s1 = min(n, int((st + 0.65) * SR))
            if s0 >= n:
                break
            sdt = np.arange(s1 - s0, dtype=np.float64) / SR
            f = notes[note_idx]
            # Warm felt attack + woody decay
            env = (1.0 - np.exp(-sdt * 140.0)) * np.exp(-sdt * 5.8)
            tone = (np.sin(2 * np.pi * f * sdt) + 0.14 * np.sin(2 * np.pi * f * 2.0 * sdt) * np.exp(-sdt * 14.0)) * env * 0.14
            pan = 0.28 + 0.44 * ((note_idx % 4) / 3.0)
            L[s0:s1] += tone * (1.0 - pan * 0.45)
            R[s0:s1] += tone * (0.55 + pan * 0.45)

        # 3. Signature Swiss Clockwork subtle micro-tick on every 8th/quarter offbeat
        for step_k in range(8):
            st = t0 + step_k * (beat * 0.5)
            s0 = int(st * SR)
            s1 = min(n, s0 + t_len)
            if s0 >= n:
                break
            amp = 0.085 if (step_k % 2 == 0) else 0.045
            if step_k % 2 == 0:
                L[s0:s1] += tick_l[: s1 - s0] * amp * 1.15
                R[s0:s1] += tick_r[: s1 - s0] * amp * 0.85
            else:
                L[s0:s1] += tick_l[: s1 - s0] * amp * 0.80
                R[s0:s1] += tick_r[: s1 - s0] * amp * 1.20

    # 4. Warm surgical EQ vocal pocket (-11dB notch across 340Hz..3200Hz so narration stays crystal clear!)
    freqs = np.fft.rfftfreq(n, 1.0 / SR)
    notch = np.ones_like(freqs)
    in_pocket = (freqs >= 340.0) & (freqs <= 3200.0)
    # Smooth cosine-bell dip down to 0.28 (-11 dB) right in the human speech core
    pocket_pos = np.clip((freqs - 340.0) / (3200.0 - 340.0), 0.0, 1.0)
    dip = 1.0 - 0.72 * (np.sin(np.pi * pocket_pos) ** 0.75)
    notch = np.where(in_pocket, dip, 1.0)
    # Gentle sub-rumble rolloff < 45Hz and top air cap < 9000Hz
    notch *= np.clip((freqs - 30.0) / 25.0, 0.0, 1.0)
    notch *= np.clip((9500.0 - freqs) / 1500.0, 0.0, 1.0)

    L = np.fft.irfft(np.fft.rfft(L) * notch, n=n)
    R = np.fft.irfft(np.fft.rfft(R) * notch, n=n)

    # 5. Whisper-soft vinyl/rag-paper analog air bed
    air_l = _fft_bandpass(RNG.normal(0, 1, n), 1800, 6200) * 0.008
    air_r = _fft_bandpass(RNG.normal(0, 1, n), 1800, 6200) * 0.008
    return L + air_l, R + air_r


def main():
    bank = {
        "pop_bubble": make_bubble_pop(260, 680, 0.105),
        "pop_c5": make_musical_pop(523.25),
        "pop_d5": make_musical_pop(587.33),
        "pop_e5": make_musical_pop(659.25),
        "pop_g5": make_musical_pop(783.99),
        "pop_a5": make_musical_pop(880.00),
        "pop_c6": make_musical_pop(1046.50),
        "pop_d6": make_musical_pop(1174.66),
        "whoosh_clean": make_whoosh(0.27, 2300.0, 1.0),
        "whoosh_zoom": make_whoosh(0.22, 1800.0, -1.0),
        "card_pop": make_card_pop(False),
        "card_pop_heavy": make_card_pop(True),
        "card_slide": make_card_slide(),
        "card_dismiss": make_card_dismiss(),
        "mouse_click": make_mouse_click(),
        "tab_switch": make_tab_switch(),
        "key_tick_1": make_key_thock(0.96, False),
        "key_tick_2": make_key_thock(1.03, False),
        "key_tick_3": make_key_thock(1.11, False),
        "enter_clack": make_key_thock(0.92, True),
        "alert_double": make_alert_double(),
        "lock_clack": make_lock_clack(),
        "slash_strike": make_slash_strike(),
        "brush_stroke": make_brush_stroke(),
        "meter_rev": make_meter_rev(),
        "counter_tick": make_counter_tick(),
        "wire_pulse": make_wire_pulse(),
        "impact_pill": make_impact_pill(),
        "success_chime": make_success_chime(),
        "sparkle_ding": make_sparkle_ding(),
        "heart_pop": make_heart_pop(),
        "outro_chord": make_outro_chord(),
        "suck_in": make_suck_in(),
        "suck_out": make_suck_out(),
        "dock_hop": make_dock_hop(),
        "pen_tap": make_pen_tap(),
        "stamp_thud": make_stamp_thud(),
        "odometer_click": make_odometer_click(),
        "shatter_hit": make_shatter_hit(),
        "cinematic_boom": make_cinematic_boom(),
        # v6.0 1-of-1 Analog Forensic Tech Zine Foley Bank (12 new bespoke physical sounds!)
        "paper_rip": make_paper_rip(),
        "washi_tape": make_washi_tape(),
        "red_pen_circle": make_red_pen_circle(),
        "pin_tack": make_pin_tack(),
        "page_peel": make_page_peel(),
        "scissor_snip": make_scissor_snip(),
        "dot_matrix_print": make_dot_matrix_print(),
        "clockwork_tick": make_clockwork_tick(),
        "ink_scratch_short": make_ink_scratch_short(),
        "brass_bell_ping": make_brass_bell_ping(),
        "reel_rewind": make_reel_rewind(),
        "sub_ink_drop": make_sub_ink_drop(),
    }
    for name, (L, R) in bank.items():
        _save_stereo(name, L, R)
    # Synthesize procedural stereo BGM beds including our 1-of-1 v6.0 Forensic Clockwork BGM!
    for bgm_name, mood in [("bgm_cinematic_pulse", "cinematic"), ("bgm_tech_lofi", "lofi")]:
        L, R = make_bgm_loop(mood=mood, dur=42.0)
        _save_stereo(bgm_name, L, R, peak=0.55)
    L_fc, R_fc = make_bgm_forensic_clockwork(dur=40.0)
    _save_stereo("bgm_forensic_clockwork", L_fc, R_fc, peak=0.58)
    print(f"OK: Generated {len(bank)} studio stereo 48kHz Foley SFX + 3 BGM WAVs (incl. bgm_forensic_clockwork) in {OUT_DIR}")


if __name__ == "__main__":
    main()
