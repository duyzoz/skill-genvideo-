import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Cpu,
  FileCode2,
  FileSearch,
  Heart,
  HelpCircle,
  Layers,
  MessageCircle,
  Printer,
  Quote,
  Radio,
  Repeat2,
  Scissors,
  Share,
  ShieldCheck,
  Sparkles,
  Terminal,
  TrendingUp,
  Verified,
  Zap,
} from "lucide-react";
import timelineData from "./timeline.json";
import { atWord, EDITORIAL_FONTS, SceneData } from "../../components/Shared";
import {
  BigPunchWord,
  CodeWaterfallOdometer,
  FullBleedTactileStage,
  RealPhotoPolaroid,
  TactileBubble,
  TearOffCalendar,
  WoodStampSlam,
} from "../../components/TactileStage";
import {
  CrossHatchShadow,
  ForensicMarginBracket,
  ForensicRedPenCircle,
  PagePeelTransition,
  PinboardRedString,
  SketchArrow,
  SketchBookStack,
  SketchCrossOutBadge,
  SketchMegaphone,
  SketchPadlockBreak,
  SketchPaperclip,
  SketchPillTag,
  SketchPrizeCheque,
  SketchQuestionBurst,
  SketchServerRack,
  SketchShockBurst,
  SketchSingularityVortex,
  WashiTapeStrip,
} from "../../components/SketchProps";
import { KineticWebCard } from "../../components/KineticMedia";
import { CascadePopSfx, SfxCue } from "../../components/Sfx";

const TOTAL_FRAMES = timelineData.totalFrames;

const LEAN4_CODE_LINES = [
  "-- Lean 4 Formal Proof · RiemannHypothesis.lean",
  "lemma zeta_ne_zero_of_one_le_re (s : C) :",
  "  (hs : 1 <= s.re) -> riemannZeta s != 0 := by",
  "noncomputable def xi (s : C) : C :=",
  "  s * (s - 1) / 2 * pi ^ (-s / 2) * Gamma (s / 2)",
  "lemma xi_one_sub (s : C) : xi (1 - s) = xi s := by",
  "  rw [completed_symm s]; ring_nf",
  "have h_crit : s.re = 1 / 2 := by linarith",
  "exact riemannZeta_eulerProduct_hasProd hs",
  "theorem riemann_hypothesis : RiemannHypothesis := by",
  "  -- Verified by Lean FRO + Mathlib (0 sorry, 0 errors)",
  "  exact grh_dirichlet_L_zero_free.riemann",
];

// ============================================================================
// ACT 1 (0..435f): v6.0 FORENSIC TECH ZINE — 10fps DOUBLE-INK PARCHMENT BOARD
//   ZERO DuyGem! ZERO Gemini Logo! ZERO Emojis!
//   Zone 1A: Boiling Phone + Washi-Taped Elon Tweet + Megaphone + Vortex + Case Tag
//   -> Reel-Rewind Pinboard Whip-Pan ->
//   Zone 1B: 167 NAM + Torn-Paper Riemann & Musk Collage + Detective Red String
//            + $1M Cheque + Cracking Padlock + Page-Peel Fold Transition!
// ============================================================================
export const Scene01MuskHookTactile: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fTweet = Math.min(atWord(scene, "tuyên", 0.10), 42);
  const fSieu = atWord(scene, "Siêu", 0.20);
  const fSing = atWord(scene, "Singularity", 0.35);
  const fPhong = atWord(scene, "Nghe", 0.45);
  const fNhung = atWord(scene, "Nhưng", 0.60);
  const fToan = atWord(scene, "bài", 0.69);
  const f167 = atWord(scene, "167", 0.79);
  const fBreak = atWord(scene, "AI", 0.89);

  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  // Silky Horizontal Pinboard Camera Pan from Zone 1A (0) -> Zone 1B (-1080) at fNhung,
  // then seamless Page-Peel + Camera Glide (-1080 -> -2160) into Act 2!
  const midPan = interpolate(frame, [fNhung, fNhung + 20], [0, -1080], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const exitPan = interpolate(frame, [scene.durationInFrames - 15, scene.durationInFrames], [0, -1080], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const worldX = midPan + exitPan;

  const phoneRise = spring({ frame, fps, config: { damping: 14, stiffness: 210 } });
  const touchY = interpolate(frame, [10, 36], [520, 265], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const touchVisible = frame >= 10 && frame <= 38;
  const feedScroll = interpolate(frame, [10, 36], [0, -135], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const tweetPop = spring({ frame: Math.max(0, frame - fTweet), fps, config: { damping: 12, stiffness: 200 } });
  const underlineProg = interpolate(frame, [fSing - 6, fSing + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const statusCardPop = spring({ frame: Math.max(0, frame - (fBreak + 2)), fps, config: { damping: 12, stiffness: 220 } });

  // Lively 10fps stop-motion tilt wobble
  const stepWobble = Math.sin(Math.floor(frame / 3) * 1.6) * 0.72;

  return (
    <FullBleedTactileStage
      words={scene.words}
      highlightWords={{
        elon: "teal",
        musk: "teal",
        siêu: "coral",
        singularity: "gold",
        phóng: "gold",
        "167": "coral",
        ai: "teal",
        phá: "coral",
        giải: "coral",
      }}
      videoProgress={videoProg}
      groundY={1468}
      shakeFrame={fBreak}
      shakeIntensity={8}
      cameraPanX={worldX}
    >
      {/* 1-of-1 Analog Forensic Sound Choreography */}
      <SfxCue name="paper_rip" from={2} volume={0.44} durationInFrames={16} />
      <SfxCue name="clockwork_tick" from={fTweet - 4} volume={0.44} durationInFrames={8} />
      <SfxCue name="washi_tape" from={fTweet} volume={0.54} durationInFrames={16} />
      <SfxCue name="ink_scratch_short" from={fSieu - 2} volume={0.42} durationInFrames={12} />
      <SfxCue name="clockwork_tick" from={fSieu} volume={0.40} durationInFrames={8} />
      <SfxCue name="red_pen_circle" from={fSing - 6} volume={0.46} durationInFrames={18} />
      <SfxCue name="ink_scratch_short" from={fSing + 2} volume={0.40} durationInFrames={12} />
      <SfxCue name="clockwork_tick" from={fPhong} volume={0.42} durationInFrames={8} />
      <SfxCue name="reel_rewind" from={fNhung} volume={0.50} durationInFrames={18} />
      <SfxCue name="washi_tape" from={fNhung + 14} volume={0.44} durationInFrames={14} />
      <SfxCue name="washi_tape" from={fNhung + 24} volume={0.44} durationInFrames={14} />
      <SfxCue name="pin_tack" from={f167 - 12} volume={0.52} durationInFrames={14} />
      <SfxCue name="sub_ink_drop" from={f167 - 10} volume={0.56} durationInFrames={18} />
      <SfxCue name="lock_clack" from={fBreak} volume={0.54} durationInFrames={14} />
      <SfxCue name="brass_bell_ping" from={fBreak + 3} volume={0.44} durationInFrames={26} />
      <SfxCue name="page_peel" from={scene.durationInFrames - 15} volume={0.54} durationInFrames={15} />

      {/* Continuous 2160px Wide Parchment Pinboard Track */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 2160,
          height: 1920,
          transform: `translateX(${worldX}px)`,
        }}
      >
        {/* ================================================================ */}
        {/* ZONE 1A (X: 0..1080): PHONE FEED + WASHI-TAPED ELON TWEET + PROPS*/}
        {/* ================================================================ */}
        <div style={{ position: "absolute", top: 0, left: 0, width: 1080, height: 1920 }}>
          {/* Top-Left Live Case Tag */}
          <div style={{ position: "absolute", top: 106, left: 50, zIndex: 18 }}>
            <SketchPillTag
              text="BREAKING · X.COM"
              icon={<Radio size={20} color="#D9483B" strokeWidth={2.8} />}
              bg="#FEF2F2"
              textColor="#991B1B"
              borderColor="#D9483B"
              enterFrame={6}
              rotate={-2.5}
              fontSize={20}
            />
          </div>

          {/* Right Ambient Environment Server Rack + Telemetry Pill */}
          <div style={{ position: "absolute", top: 1155, right: 56, zIndex: 14 }}>
            <SketchServerRack enterFrame={18} size={116} />
          </div>
          <div style={{ position: "absolute", top: 1084, right: 44, zIndex: 20 }}>
            <SketchPillTag
              text="48,2M VIEWS"
              icon={<TrendingUp size={18} color="#0F766E" strokeWidth={2.8} />}
              bg="#ECFDF5"
              textColor="#047857"
              borderColor="#0F766E"
              enterFrame={fSieu + 14}
              rotate={2.4}
              fontSize={18}
            />
          </div>

          {/* Double-Ink Boiling Dark Smartphone Frame Rising from Ink Ground Line */}
          <div
            style={{
              position: "absolute",
              top: 175,
              left: "50%",
              transform: `translateX(-50%) translateY(${interpolate(phoneRise, [0, 1], [660, 0])}px)`,
              width: 500,
              height: 870,
              zIndex: 16,
            }}
          >
            <CrossHatchShadow borderRadius={52} offsetX={14} offsetY={14} />
            <div
              style={{
                position: "absolute",
                inset: -3,
                borderRadius: 52,
                border: "2.2px solid #475569",
                opacity: 0.42,
                filter: "url(#sketch-boil-ghost)",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 52,
                background: "#12161F",
                border: "5px solid #1E293B",
                filter: "url(#sketch-boil)",
              }}
            />
            <div
              style={{
                position: "relative",
                zIndex: 2,
                width: "100%",
                height: "100%",
                borderRadius: 48,
                overflow: "hidden",
                padding: "22px 18px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
                <div style={{ width: 112, height: 24, borderRadius: 999, background: "#000000" }} />
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  paddingBottom: 12,
                  borderBottom: "1px solid #263042",
                }}
              >
                <Img src={staticFile("riemann/icon_logos_x.svg")} style={{ width: 24, height: 24, filter: "invert(1)" }} />
                <span style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 18, fontWeight: 800, color: "#E2E8F0" }}>
                  Dành cho bạn · Đang theo dõi
                </span>
              </div>

              <div style={{ transform: `translateY(${feedScroll}px)`, marginTop: 16, display: "flex", flexDirection: "column", gap: 15 }}>
                {[
                  { handle: "@leanprover", text: "Joint statement: Lean FRO & Mathlib verify 17.4M lines proof of RH." },
                  { handle: "@elonmusk", text: "Unequivocal super intelligence has arrived. Welcome to the Singularity." },
                  { handle: "@AnthropicAI", text: "Formal verification in Lean 4 unlocks zero-hallucination math discovery." },
                  { handle: "@terencetao", text: "Machine-checked proofs are changing how mathematics is verified." },
                  { handle: "@alexandr_wang", text: "AI solving a 167-year-old problem changes the trajectory of science." },
                ].map((post, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: idx === 1 ? "#1E293B" : "#181E2B",
                      borderRadius: 16,
                      padding: "14px 16px",
                      border: idx === 1 ? "2px solid #38BDF8" : "1px solid #2A3447",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: EDITORIAL_FONTS.mono, fontSize: 15, fontWeight: 800, color: "#93C5FD" }}>
                      <span>{post.handle}</span>
                      <Check size={14} color="#38BDF8" strokeWidth={3.2} />
                    </div>
                    <div style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 18, fontWeight: 600, color: "#E2E8F0", marginTop: 5, lineHeight: 1.35 }}>
                      {post.text}
                    </div>
                  </div>
                ))}
              </div>

              {touchVisible && (
                <div
                  style={{
                    position: "absolute",
                    left: 310,
                    top: touchY,
                    width: 50,
                    height: 50,
                    borderRadius: "50%",
                    background: "rgba(20, 184, 166, 0.36)",
                    border: "3px solid #2DD4BF",
                    boxShadow: "0 0 22px rgba(45, 212, 191, 0.7)",
                  }}
                />
              )}
            </div>
          </div>

          {/* 2X HERO X TWEET CARD WITH DOUBLE-INK BOIL + WASHI TAPE + PAPERCLIP + REAL HD MUSK */}
          {frame >= fTweet && (
            <div
              style={{
                position: "absolute",
                top: 215,
                left: "50%",
                width: 900,
                padding: "26px 30px",
                transform: `translateX(-50%) scale(${Math.max(0.01, tweetPop)}) rotate(${-1.8 + stepWobble}deg)`,
                opacity: tweetPop,
                zIndex: 24,
              }}
            >
              <CrossHatchShadow borderRadius={26} offsetX={14} offsetY={14} />
              <div
                style={{
                  position: "absolute",
                  inset: -3,
                  borderRadius: 26,
                  border: "2.4px solid #475569",
                  opacity: 0.45,
                  filter: "url(#sketch-boil-ghost)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "#131924",
                  border: "4.5px solid #1E293B",
                  borderRadius: 26,
                  filter: "url(#sketch-boil)",
                }}
              />
              {/* Washi Masking Tape Sticking Tweet Card to Parchment! */}
              <div style={{ position: "absolute", top: -18, left: 68, zIndex: 9 }}>
                <WashiTapeStrip width={132} height={32} rotate={-11} tone="gold" enterFrame={fTweet + 2} />
              </div>
              <div style={{ position: "absolute", top: -22, right: 92, zIndex: 9 }}>
                <SketchPaperclip size={58} rotate={14} color="#CBD5E1" />
              </div>

              <div style={{ position: "relative", zIndex: 2 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div style={{ width: 80, height: 80, borderRadius: "50%", overflow: "hidden", border: "3px solid #38BDF8", flexShrink: 0 }}>
                      <Img
                        src={staticFile("riemann/portrait_musk.jpg")}
                        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
                      />
                    </div>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 30, fontWeight: 900, color: "#FFFFFF" }}>
                          Elon Musk
                        </span>
                        <Verified size={26} color="#38BDF8" fill="#38BDF8" stroke="#FFFFFF" />
                      </div>
                      <div style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 19, fontWeight: 700, color: "#94A3B8" }}>
                        @elonmusk · 23 Th11 2026
                      </div>
                    </div>
                  </div>
                  <div style={{ padding: "9px 16px", borderRadius: 999, background: "#FFFDF6", border: "2.5px solid #1E293B", display: "flex", alignItems: "center", gap: 8 }}>
                    <Img src={staticFile("riemann/icon_logos_x.svg")} style={{ width: 20, height: 20 }} />
                    <span style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 17, fontWeight: 900, color: "#0F172A" }}>
                      BÀI ĐĂNG GỐC
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    marginTop: 20,
                    fontFamily: EDITORIAL_FONTS.sans,
                    fontSize: 34,
                    fontWeight: 800,
                    color: "#F8FAFC",
                    lineHeight: 1.32,
                  }}
                >
                  “Unequivocal super intelligence has arrived.{" "}
                  <span style={{ position: "relative", display: "inline-block", color: "#FBBF24" }}>
                    Welcome to the Singularity.
                    {underlineProg > 0 && (
                      <svg
                        width="100%"
                        height="18"
                        viewBox="0 0 420 18"
                        preserveAspectRatio="none"
                        style={{ position: "absolute", left: 0, bottom: -8, filter: "url(#sketch-boil)" }}
                      >
                        <path
                          d="M4 9 Q 105 2, 210 9 T 416 8"
                          fill="none"
                          stroke="#DC2626"
                          strokeWidth="6.2"
                          strokeLinecap="round"
                          strokeDasharray="440"
                          strokeDashoffset={(1 - underlineProg) * 440}
                        />
                        <path
                          d="M14 14 Q 210 10, 404 14"
                          fill="none"
                          stroke="#FBBF24"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                          strokeDasharray="420"
                          strokeDashoffset={(1 - Math.max(0, (underlineProg - 0.3) / 0.7)) * 420}
                        />
                      </svg>
                    )}
                  </span>
                  ”
                </div>

                <div
                  style={{
                    marginTop: 20,
                    paddingTop: 14,
                    borderTop: "1.5px solid #263245",
                    display: "flex",
                    justifyContent: "space-between",
                    color: "#94A3B8",
                    fontFamily: EDITORIAL_FONTS.mono,
                    fontSize: 19,
                    fontWeight: 700,
                  }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <MessageCircle size={19} /> 42,8K
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <Repeat2 size={21} color="#34D399" /> 118K
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <Heart size={19} color="#FB7185" fill="#FB7185" /> 694K
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <Share size={19} /> 48,2M views
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Hand-Drawn Megaphone & Shockwave Burst Framing Tweet! */}
          <div style={{ position: "absolute", top: 96, left: 376, zIndex: 28 }}>
            <SketchMegaphone enterFrame={fTweet + 2} size={126} />
          </div>
          <div style={{ position: "absolute", top: 138, right: 36, zIndex: 28 }}>
            <SketchShockBurst enterFrame={fTweet + 8} size={108} color="#D9483B" />
          </div>

          {/* Self-Drawing Curved Ink Arrows */}
          <SketchArrow
            d="M 650 618 Q 730 658, 700 698"
            tipX={700}
            tipY={698}
            tipAngle={118}
            startFrame={fSieu - 2}
            color="#D9483B"
          />
          <SketchArrow
            d="M 235 880 Q 280 865, 326 882"
            tipX={326}
            tipY={882}
            tipAngle={12}
            startFrame={fSing + 2}
            color="#0F766E"
          />

          {/* Hand-Drawn 10fps Singularity Vortex on Parchment! */}
          <div style={{ position: "absolute", top: 775, left: 42, zIndex: 24 }}>
            <SketchSingularityVortex size={192} enterFrame={fSing - 6} />
          </div>

          {/* 3 Word-Synced Double-Ink Speech Bubbles */}
          <div style={{ position: "absolute", top: 705, right: 54, zIndex: 26 }}>
            <TactileBubble
              text="Siêu trí tuệ đã chính thức xuất hiện!"
              icon={<Zap size={25} color="#D9483B" strokeWidth={2.8} />}
              enterFrame={fSieu}
              rotate={1.4}
            />
          </div>
          <div style={{ position: "absolute", top: 842, left: 334, zIndex: 26 }}>
            <TactileBubble
              text="Chào mừng đến với Singularity!"
              icon={<Cpu size={25} color="#0F766E" strokeWidth={2.8} />}
              enterFrame={fSing}
              rotate={-1.4}
            />
          </div>
          <div style={{ position: "absolute", top: 966, left: 268, zIndex: 26 }}>
            <TactileBubble
              text="Nghe hơi phóng đại, đúng không?"
              icon={<HelpCircle size={25} color="#D97706" strokeWidth={2.8} />}
              enterFrame={fPhong}
              rotate={1.1}
            />
          </div>

          {/* Ground-Line Forensic Case Dossier Zone (ZERO DuyGem! Rich Analog Props!) */}
          <div style={{ position: "absolute", top: 1098, left: 82, zIndex: 28 }}>
            <SketchQuestionBurst enterFrame={fPhong + 4} />
          </div>
          <div style={{ position: "absolute", top: 1236, left: 60, zIndex: 24 }}>
            <SketchPillTag
              text="HỒ SƠ #01 · KIỂM CHỨNG SỰ THẬT"
              icon={<FileSearch size={21} color="#0F766E" strokeWidth={2.8} />}
              bg="#FFFDF6"
              textColor="#1E293B"
              borderColor="#1E293B"
              enterFrame={fTweet + 12}
              rotate={-1.6}
              fontSize={20}
            />
          </div>
        </div>

        {/* ================================================================ */}
        {/* ZONE 1B (X: 1080..2160): TORN-PAPER POLAROIDS + DETECTIVE RED    */}
        {/*          STRING PINBOARD + $1M CHEQUE + CRACKING PADLOCK!        */}
        {/* ================================================================ */}
        <div style={{ position: "absolute", top: 0, left: 1080, width: 1080, height: 1920 }}>
          <div style={{ position: "absolute", top: 140, left: 24, opacity: 0.72, zIndex: 12 }}>
            <SketchSingularityVortex size={172} enterFrame={fNhung + 8} />
          </div>
          <div style={{ position: "absolute", top: 205, right: 34, zIndex: 18 }}>
            <SketchShockBurst enterFrame={f167 - 4} size={102} color="#D9483B" />
          </div>

          {/* Top Editorial Boiling Kicker + Giant "167 NAM" Hand-Drawn Punch Word */}
          <div style={{ position: "absolute", top: 112, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", zIndex: 20 }}>
            <SketchPillTag
              text="BÀI TOÁN BẤT KHẢ THI · 1859"
              icon={<Award size={22} color="#D9483B" strokeWidth={2.8} />}
              bg="#FEF2F2"
              textColor="#991B1B"
              borderColor="#D9483B"
              enterFrame={fNhung + 6}
              rotate={-1.4}
              fontSize={21}
            />
            <div style={{ marginTop: 14 }}>
              <BigPunchWord
                text="167 NĂM"
                color="#D9483B"
                strokeColor="#1E293B"
                fontSize={120}
                enterFrame={f167 - 16}
                rotate={-2}
              />
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: EDITORIAL_FONTS.sans,
                fontSize: 31,
                fontWeight: 900,
                color: "#1E293B",
                letterSpacing: -0.4,
              }}
            >
              GIẢ THUYẾT RIEMANN VỪA BỊ <span style={{ color: "#0F766E" }}>AI PHÁ GIẢI!</span>
            </div>
          </div>

          {/* TWO TORN-PAPER REAL-PHOTO COLLAGE CARDS TAPED TO PARCHMENT */}
          <div
            style={{
              position: "absolute",
              top: 446,
              left: 54,
              right: 54,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              zIndex: 22,
            }}
          >
            <RealPhotoPolaroid
              src="riemann/portrait_riemann.jpg"
              name="Bernhard Riemann"
              role="Đặt giả thuyết năm 1859"
              badge="1859 · $1M"
              badgeColor="#0F766E"
              width={436}
              photoHeight={382}
              rotate={-2.6}
              enterFrame={fNhung + 14}
              tapeTone="teal"
              showPaperclip={true}
            />
            <RealPhotoPolaroid
              src="riemann/portrait_musk.jpg"
              name="Elon Musk"
              role="“Welcome to the Singularity”"
              badge="23/11/2026"
              badgeColor="#D9483B"
              width={436}
              photoHeight={382}
              rotate={2.6}
              enterFrame={fNhung + 24}
              tapeTone="coral"
            />
          </div>

          {/* BREAKTHROUGH 5A: DETECTIVE RED-STRING PINBOARD CONNECTOR (Brass Thumbtacks!) */}
          <PinboardRedString
            x1={462}
            y1={515}
            x2={618}
            y2={535}
            startFrame={f167 - 12}
            durationFrames={14}
            sag={36}
            zIndex={34}
          />

          {/* LOWER GROUND-LINE FORENSIC PROP ENSEMBLE (ZERO DuyGem!) */}
          <div style={{ position: "absolute", top: 1022, left: 52, zIndex: 24 }}>
            <SketchPrizeCheque enterFrame={fToan} rotate={-2.5} />
          </div>

          <div style={{ position: "absolute", top: 1196, left: 66, zIndex: 20 }}>
            <SketchServerRack enterFrame={fToan + 10} size={108} />
          </div>

          <div style={{ position: "absolute", top: 1272, left: 196, zIndex: 22 }}>
            <SketchPillTag
              text="1859 → 2026"
              icon={<Clock size={19} color="#0F766E" strokeWidth={2.8} />}
              bg="#FFFDF6"
              textColor="#1E293B"
              borderColor="#1E293B"
              enterFrame={f167}
              rotate={-1.8}
              fontSize={19}
            />
          </div>

          {/* Hand-Drawn Padlock Physically CRACKING OPEN on "AI phá giải!" */}
          <div style={{ position: "absolute", top: 1030, left: 486, zIndex: 26 }}>
            <SketchPadlockBreak enterFrame={fToan + 4} breakFrame={fBreak} size={172} />
          </div>

          <div style={{ position: "absolute", top: 1245, left: 448, zIndex: 26 }}>
            <SketchPillTag
              text="AI ĐÃ PHÁ GIẢI!"
              icon={<Sparkles size={21} color="#059669" strokeWidth={2.8} />}
              bg="#ECFDF5"
              textColor="#047857"
              borderColor="#059669"
              enterFrame={fBreak + 2}
              rotate={1.8}
              fontSize={22}
            />
          </div>

          {/* Bottom-Right Forensic Case Status Card (Replaces DuyGem with sleek editorial artifact!) */}
          {frame >= fBreak + 2 && (
            <div
              style={{
                position: "absolute",
                top: 1070,
                right: 50,
                width: 280,
                padding: "16px 18px",
                transform: `scale(${Math.max(0.01, statusCardPop)}) rotate(${2.2 + stepWobble}deg)`,
                opacity: statusCardPop,
                zIndex: 25,
              }}
            >
              <CrossHatchShadow borderRadius={18} offsetX={8} offsetY={8} />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "#ECFDF5",
                  border: "3.4px solid #059669",
                  borderRadius: 18,
                  filter: "url(#sketch-boil)",
                }}
              />
              <div style={{ position: "absolute", top: -15, right: 24, zIndex: 6 }}>
                <WashiTapeStrip width={90} height={24} rotate={8} tone="teal" enterFrame={fBreak + 4} />
              </div>
              <div style={{ position: "relative", zIndex: 2 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <ShieldCheck size={24} color="#059669" strokeWidth={2.8} />
                  <span style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 15, fontWeight: 900, color: "#047857" }}>
                    CASE #1859 CLOSED
                  </span>
                </div>
                <div style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 22, fontWeight: 900, color: "#0F172A", marginTop: 6, lineHeight: 1.2 }}>
                  Bức tường 167 năm sụp đổ!
                </div>
              </div>
            </div>
          )}

          {/* Self-Drawing Emerald Ink Arrow From Cheque -> Padlock */}
          <SketchArrow
            d="M 436 1098 Q 466 1082, 492 1106"
            tipX={492}
            tipY={1106}
            tipAngle={25}
            startFrame={fBreak - 4}
            color="#059669"
            strokeWidth={4.5}
          />
        </div>
      </div>

      {/* BREAKTHROUGH 5B: PHYSICAL PAGE-PEEL CORNER FOLD TRANSITION INTO ACT 2 */}
      <PagePeelTransition startFrame={scene.durationInFrames - 15} durationFrames={15} />
    </FullBleedTactileStage>
  );
};

// ============================================================================
// ACT 2 (435..1116f): v6.0 FORENSIC TECH ZINE — VERTICAL PARCHMENT SCROLL
//   Zone 2A: Torn-Paper Hilbert + Cross-Out "1.000 NAM" + Hilbert Grave
//            + Calendar 20/11 + Real Alpoge + OFFICIAL CLAUDE AI LOGO (#D97757!)
//            + Detective Red String + 0.0px CDP DOM Proof + LIVE RED-PEN CIRCLING!
//   -> Reel-Rewind Vertical Parchment Scroll ->
//   Zone 2B: PAPER-TEAR X-RAY LEAN 4 CODE WINDOW + Mechanical Odometer
//            + Server Rack + 250K Book Stack + +5-Day Calendar
//            + Boiling Steel Scissors + Dot-Matrix Verification Receipt + Wood Stamp!
// ============================================================================
export const Scene02LeanWaterfallStamp: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Strictly unique Vietnamese tokens from timeline.json
  const fSlash = atWord(scene, "không", 0.04);
  const f20 = atWord(scene, "20", 0.12);
  const fAlpoge = atWord(scene, "Levent", 0.21);
  const fClaude = atWord(scene, "Claude", 0.30);
  const fProof = atWord(scene, "tung", 0.34);
  const fScroll = Math.max(fProof + 48, atWord(scene, "viết", 0.44) - 14);
  const fLean = atWord(scene, "Lean", 0.49);
  const f17M = atWord(scene, "17,4", 0.54);
  const fBooks = atWord(scene, "sách", 0.66);
  const f5Days = atWord(scene, "Chưa", 0.83) + 14;
  const fCompress = atWord(scene, "nén", 0.89);
  const fStamp = Math.min(fCompress + 26, scene.durationInFrames - 40);

  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  const enterPanX = interpolate(frame, [0, 14], [1080, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // 2020px vertical offset strictly clipped inside 1468px arena -> ZERO peek into subtitles!
  const scrollY = interpolate(frame, [fScroll, fScroll + 22], [0, -2020], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const hilbertCardIn = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 13, stiffness: 200 } });
  const hilbertCardOut = interpolate(frame, [f20 - 6, f20 + 8], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scissorProg = interpolate(frame, [fCompress - 10, fCompress + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scissorVisible = frame >= fCompress - 10 && frame <= fCompress + 20;
  const scissorX = interpolate(scissorProg, [0, 1], [36, 650]);
  const bladeAngle = Math.sin(frame * 1.55) * 18;

  const claudeCardPop = spring({ frame: Math.max(0, frame - fClaude), fps, config: { damping: 12, stiffness: 210 } });
  const repoCardPop = spring({ frame: Math.max(0, frame - (fCompress + 6)), fps, config: { damping: 12, stiffness: 210 } });
  const receiptPop = spring({ frame: Math.max(0, frame - (fStamp + 4)), fps, config: { damping: 13, stiffness: 220 } });
  const stepWobble = Math.sin(Math.floor(frame / 3) * 1.6) * 0.72;

  return (
    <FullBleedTactileStage
      words={scene.words}
      highlightWords={{
        hilbert: "teal",
        nghìn: "coral",
        "20": "coral",
        levent: "teal",
        alpöge: "teal",
        claude: "teal",
        lean: "teal",
        "17,4": "coral",
        "250.000": "coral",
        nén: "teal",
        "300.000": "teal",
      }}
      videoProgress={videoProg}
      groundY={1468}
      shakeFrame={fStamp}
      shakeIntensity={10}
      cameraPanX={enterPanX}
    >
      {/* 1-of-1 Analog Forensic Sound Choreography */}
      <SfxCue name="washi_tape" from={4} volume={0.44} durationInFrames={14} />
      <SfxCue name="red_pen_circle" from={fSlash + 2} volume={0.50} durationInFrames={16} />
      <SfxCue name="clockwork_tick" from={f20} volume={0.44} durationInFrames={8} />
      <SfxCue name="washi_tape" from={fAlpoge} volume={0.46} durationInFrames={14} />
      <SfxCue name="pin_tack" from={fClaude} volume={0.50} durationInFrames={14} />
      <SfxCue name="red_pen_circle" from={fProof + 4} volume={0.52} durationInFrames={20} />
      <SfxCue name="reel_rewind" from={fScroll} volume={0.48} durationInFrames={20} />
      <SfxCue name="paper_rip" from={fScroll + 10} volume={0.52} durationInFrames={16} />
      <SfxCue name="dot_matrix_print" from={fLean} volume={0.38} durationInFrames={22} />
      {/* Swiss Clockwork mechanical ticks while 17.4M rolls up */}
      {[0, 7, 14, 21, 28, 35, 42, 49, 56].map((d) => (
        <SfxCue key={d} name="clockwork_tick" from={f17M + d} volume={0.34} durationInFrames={6} />
      ))}
      <SfxCue name="ink_scratch_short" from={fBooks + 4} volume={0.42} durationInFrames={12} />
      <CascadePopSfx frames={[fBooks, fBooks + 6, fBooks + 12, fBooks + 18]} startIndex={1} volume={0.28} />
      <SfxCue name="page_peel" from={f5Days} volume={0.44} durationInFrames={16} />
      <SfxCue name="scissor_snip" from={fCompress - 2} volume={0.58} durationInFrames={14} />
      <SfxCue name="scissor_snip" from={fCompress + 7} volume={0.54} durationInFrames={14} />
      <SfxCue name="dot_matrix_print" from={fCompress + 10} volume={0.40} durationInFrames={22} />
      <SfxCue name="stamp_thud" from={fStamp} volume={0.62} durationInFrames={20} />
      <SfxCue name="sub_ink_drop" from={fStamp} volume={0.48} durationInFrames={18} />
      <SfxCue name="brass_bell_ping" from={fStamp + 10} volume={0.46} durationInFrames={28} />

      {/* Strictly Clipped Stage Above Live Ink Ground Waveform (ZERO peek into subtitles!) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 1468,
          overflow: "hidden",
        }}
      >
        <AbsoluteFill style={{ transform: `translate(${enterPanX}px, ${scrollY}px)` }}>
          {/* ============================================================== */}
          {/* ZONE 2A (Y: 0..1580): HILBERT + 20/11 + OFFICIAL CLAUDE LOGO   */}
          {/*          + 0.0px DOM PROOF + LIVE FORENSIC RED-PEN CIRCLING!   */}
          {/* ============================================================== */}
          <div style={{ position: "absolute", top: 0, left: 0, width: 1080, height: 1580 }}>
            {/* Beat 2A.1: Torn-Paper Hilbert Collage + Crossed-Out "1.000 NAM" + Hilbert Grave */}
            <div style={{ position: "absolute", top: 112, left: 50, zIndex: 22 }}>
              <RealPhotoPolaroid
                src="riemann/portrait_hilbert.jpg"
                name="David Hilbert"
                role="Chờ 1.000 năm?"
                badge="1900"
                badgeColor="#0F766E"
                width={255}
                photoHeight={185}
                rotate={-2.8}
                enterFrame={2}
                tapeTone="gold"
                showPaperclip={true}
              />
            </div>

            <div style={{ position: "absolute", top: 144, left: 340, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 16, zIndex: 24 }}>
              <SketchCrossOutBadge text="1.000 NĂM" enterFrame={8} slashFrame={fSlash + 2} />
              <SketchPillTag
                text="KHÔNG PHẢI CHỜ!"
                icon={<Zap size={20} color="#D9483B" strokeWidth={2.8} />}
                bg="#FEF2F2"
                textColor="#991B1B"
                borderColor="#D9483B"
                enterFrame={fSlash + 10}
                rotate={1.6}
                fontSize={20}
              />
            </div>

            <div style={{ position: "absolute", top: 120, right: 48, zIndex: 20 }}>
              <RealPhotoPolaroid
                src="riemann/hilbert_grave.jpg"
                name="Bia mộ Hilbert"
                role="Wir müssen wissen"
                width={215}
                photoHeight={145}
                rotate={3.2}
                enterFrame={16}
                tapeTone="teal"
              />
            </div>

            {/* Opening Beat 2A.1 Centerpiece (0..f20): Double-Ink Hilbert Quote Notebook Card (ZERO DuyGem!) */}
            {hilbertCardOut > 0.02 && (
              <div
                style={{
                  position: "absolute",
                  top: 472,
                  left: 68,
                  right: 68,
                  opacity: hilbertCardIn * hilbertCardOut,
                  transform: `scale(${Math.max(0.01, hilbertCardIn)}) translateY(${(1 - hilbertCardOut) * -60}px) rotate(${-1.2 + stepWobble}deg)`,
                  zIndex: 20,
                }}
              >
                <div style={{ position: "relative", padding: "36px 38px" }}>
                  <CrossHatchShadow borderRadius={26} offsetX={12} offsetY={12} />
                  <div
                    style={{
                      position: "absolute",
                      inset: -3,
                      borderRadius: 26,
                      border: "2.2px solid #475569",
                      opacity: 0.42,
                      filter: "url(#sketch-boil-ghost)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "#FFFDF6",
                      border: "3.8px solid #1E293B",
                      borderRadius: 26,
                      filter: "url(#sketch-boil)",
                    }}
                  />
                  <div style={{ position: "absolute", top: -18, left: "50%", transform: "translateX(-50%)", zIndex: 8 }}>
                    <WashiTapeStrip width={150} height={32} rotate={-2} tone="coral" enterFrame={6} />
                  </div>
                  <div style={{ position: "relative", zIndex: 2 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <Quote size={34} color="#0F766E" strokeWidth={2.6} />
                        <span style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 20, fontWeight: 900, color: "#0F766E" }}>
                          LỜI TIÊN TRI NĂM 1900 · DAVID HILBERT
                        </span>
                      </div>
                      <span style={{ padding: "4px 12px", borderRadius: 10, background: "#FEF2F2", border: "2px solid #D9483B", fontFamily: EDITORIAL_FONTS.mono, fontSize: 16, fontWeight: 900, color: "#B91C1C" }}>
                        ĐÃ BỊ PHÁ VỠ
                      </span>
                    </div>
                    <div style={{ fontFamily: EDITORIAL_FONTS.display, fontSize: 40, fontWeight: 900, color: "#122B24", lineHeight: 1.32 }}>
                      “Nếu ngủ dậy sau <span style={{ color: "#D9483B" }}>1.000 năm</span>, câu hỏi đầu tiên của tôi là: Giả thuyết Riemann đã được giải chưa?”
                    </div>
                    <div style={{ marginTop: 22, paddingTop: 16, borderTop: "2px dashed #CBD5E1", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 22, fontWeight: 800, color: "#475569" }}>
                        Thực tế chỉ mất thêm:
                      </span>
                      <span style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 30, fontWeight: 900, color: "#059669" }}>
                        126 NĂM (20/11/2026)
                      </span>
                    </div>
                  </div>
                </div>
                {/* Ground-Level Forensic Props During Opening Beat */}
                <div style={{ position: "absolute", top: 445, left: 10 }}>
                  <SketchSingularityVortex size={150} enterFrame={12} />
                </div>
                <div style={{ position: "absolute", top: 520, left: "50%", transform: "translateX(-50%)" }}>
                  <SketchPillTag
                    text="1900 → 20/11/2026"
                    icon={<Clock size={20} color="#0F766E" strokeWidth={2.8} />}
                    bg="#FFFDF6"
                    textColor="#1E293B"
                    borderColor="#1E293B"
                    enterFrame={14}
                    rotate={-1.5}
                    fontSize={21}
                  />
                </div>
                <div style={{ position: "absolute", top: 455, right: 20 }}>
                  <SketchServerRack enterFrame={16} size={115} />
                </div>
              </div>
            )}

            {/* Self-Drawing Curved Teal Arrow Hilbert -> Calendar 20/11 */}
            <SketchArrow
              d="M 185 404 Q 158 432, 162 456"
              tipX={162}
              tipY={456}
              tipAngle={82}
              startFrame={f20 - 4}
              color="#0F766E"
              strokeWidth={4.5}
            />

            {/* Beat 2A.2: 3-Column Evidence Row (Calendar 20/11 + Real Alpoge + OFFICIAL CLAUDE AI STARBURST!) */}
            <div
              style={{
                position: "absolute",
                top: 446,
                left: 48,
                right: 48,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
                zIndex: 24,
              }}
            >
              <TearOffCalendar month="THÁNG 11" day="20" sub="Năm 2026" enterFrame={f20} rotate={-3} width={205} />

              <RealPhotoPolaroid
                src="riemann/portrait_alpoge.jpg"
                name="Levent Alpöge"
                role="Toán học · Anthropic"
                badge="TÁC GIẢ"
                badgeColor="#0F766E"
                width={325}
                photoHeight={225}
                rotate={1.4}
                enterFrame={fAlpoge}
                tapeTone="teal"
              />

              {/* OFFICIAL CLAUDE AI CARD (#D97757 Terracotta Starburst — NEVER Anthropic A\!) */}
              <div
                style={{
                  position: "relative",
                  width: 248,
                  padding: "20px 16px",
                  textAlign: "center",
                  transform: `scale(${Math.max(0.01, claudeCardPop)}) rotate(${2.5 + stepWobble}deg)`,
                  opacity: claudeCardPop,
                }}
              >
                <CrossHatchShadow borderRadius={22} offsetX={9} offsetY={10} />
                <div
                  style={{
                    position: "absolute",
                    inset: -2,
                    borderRadius: 22,
                    border: "2.2px solid #D97757",
                    opacity: 0.45,
                    filter: "url(#sketch-boil-ghost)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "#FFFDF6",
                    border: "3.6px solid #1E293B",
                    borderRadius: 22,
                    filter: "url(#sketch-boil)",
                  }}
                />
                <div style={{ position: "absolute", top: -16, left: "50%", transform: "translateX(-50%)", zIndex: 8 }}>
                  <WashiTapeStrip width={96} height={26} rotate={-5} tone="coral" enterFrame={fClaude + 2} />
                </div>
                <div style={{ position: "relative", zIndex: 2 }}>
                  <div
                    style={{
                      width: 84,
                      height: 84,
                      borderRadius: 22,
                      background: "#FFF4EE",
                      border: "3px solid #D97757",
                      margin: "0 auto",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {/* VERIFIED OFFICIAL CLAUDE AI TERRACOTTA STARBURST LOGO! */}
                    <Img src={staticFile("riemann/icon_logos_claude-icon.svg")} style={{ width: 56, height: 56 }} />
                  </div>
                  <div style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 25, fontWeight: 900, color: "#0F172A", marginTop: 12 }}>
                    Claude AI
                  </div>
                  <div style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#D97757", marginTop: 4 }}>
                    + Lean 4 Proof
                  </div>
                </div>
              </div>
            </div>

            {/* Detective Red-String Pinboard Connecting Levent Alpöge -> Claude AI */}
            <PinboardRedString
              x1={668}
              y1={515}
              x2={796}
              y2={530}
              startFrame={fClaude + 1}
              durationFrames={12}
              sag={24}
              zIndex={34}
            />

            <div style={{ position: "absolute", top: 416, right: 20, zIndex: 28 }}>
              <SketchShockBurst enterFrame={fClaude + 4} size={78} color="#D97757" />
            </div>

            {/* Self-Drawing Coral Arrow Down Into 0.0px CDP DOM Proof Screenshot */}
            <SketchArrow
              d="M 540 764 Q 548 790, 540 812"
              tipX={540}
              tipY={812}
              tipAngle={90}
              startFrame={fProof - 10}
              color="#D9483B"
              strokeWidth={5}
            />

            {/* REAL 0.0px CDP DOM-EXACT LEAN FRO ANNOUNCEMENT SCREENSHOT + LIVE RED-PEN MARKUP! */}
            <div style={{ position: "absolute", top: 816, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 22 }}>
              <div style={{ position: "relative", width: 924, height: 586 }}>
                <KineticWebCard
                  src="riemann/evidence_lean_17m.png"
                  sourceDomain="leanprover-community.github.io/blog"
                  sourceTag="0.0px DOM VERIFIED"
                  width={924}
                  height={586}
                  enterFrame={fProof - 14}
                  durationFrames={fScroll + 30}
                  darkChrome={true}
                  objectFit="contain"
                  objectPosition="center center"
                  zoomFrom={1.02}
                  zoomTo={1.08}
                  origin="50% 48%"
                  tiltYStart={2}
                  tiltYEnd={-1.5}
                  borderColor="#1E293B"
                  highlights={[
                    { xPct: 19.92, yPct: 46.95, wPct: 60.16, hPct: 6.1, color: "rgba(250, 204, 21, 0.72)", atFrame: fProof + 2 },
                  ]}
                />
                {/* BREAKTHROUGH 4A: LIVE RED-PEN CIRCLING CLEANLY ENCLOSING BOTH HIGHLIGHTED PROOF LINES */}
                <ForensicRedPenCircle
                  x={186}
                  y={274}
                  width={528}
                  height={66}
                  startFrame={fProof + 6}
                  durationFrames={16}
                  color="#DC2626"
                />
                {/* BREAKTHROUGH 4B: LIVE RED-PEN MARGIN BRACKET & NOTE */}
                <ForensicMarginBracket
                  x={728}
                  y={254}
                  height={66}
                  note="XÁC NHẬN GỐC!"
                  startFrame={fProof + 14}
                  color="#DC2626"
                />
              </div>
            </div>
          </div>

          {/* ============================================================== */}
          {/* ZONE 2B (Y: 2020..3940): PAPER-TEAR X-RAY LEAN 4 CODE WINDOW   */}
          {/*          + SERVER RACK + 250K BOOKS + +5-DAY CALENDAR          */}
          {/*          + BOILING SCISSORS + DOT-MATRIX RECEIPT + WOOD STAMP! */}
          {/* ============================================================== */}
          <div style={{ position: "absolute", top: 2020, left: 0, width: 1080, height: 1920 }}>
            <div style={{ position: "absolute", top: 112, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 24 }}>
              <SketchPillTag
                text={
                  frame >= fCompress
                    ? "5 NGÀY SAU · NÉN GỌN 58 LẦN (lsernau/grh-lean)"
                    : "BẢN CHỨNG MINH LEAN 4 · > 250.000 TRANG SÁCH"
                }
                icon={
                  frame >= fCompress ? (
                    <Scissors size={23} color="#059669" strokeWidth={2.8} />
                  ) : (
                    <FileCode2 size={23} color="#0F766E" strokeWidth={2.8} />
                  )
                }
                bg={frame >= fCompress ? "#ECFDF5" : "#FFFDF6"}
                textColor={frame >= fCompress ? "#047857" : "#122B24"}
                borderColor={frame >= fCompress ? "#059669" : "#1E293B"}
                enterFrame={fScroll + 8}
                rotate={-1.2}
                fontSize={22}
              />
            </div>

            {/* BREAKTHROUGH 3: PAPER-TEAR X-RAY CODE WINDOW + MECHANICAL ODOMETER */}
            <div style={{ position: "absolute", top: 205, left: 42, zIndex: 22 }}>
              <CodeWaterfallOdometer
                label="KHỐI LƯỢNG BẢN CHỨNG MINH (DÒNG CODE LEAN 4)"
                fromValue={120000}
                toValue={17400000}
                rollStartFrame={f17M}
                rollEndFrame={f17M + 62}
                compressFrame={fCompress}
                compressedValue={300000}
                codeLines={LEAN4_CODE_LINES}
                waterfallWidth={590}
                waterfallBaseHeight={565}
                accentTag={
                  frame >= fCompress
                    ? "CHỈ CÒN 300.000 DÒNG · NHẸ HƠN 58 LẦN!"
                    : "17,4 TRIỆU DÒNG MÃ · 175.187 FILE LEAN 4"
                }
              />
            </div>

            {/* RIGHT ENVIRONMENT PLAYGROUND */}
            <div style={{ position: "absolute", top: 222, left: 762, zIndex: 18 }}>
              <SketchServerRack enterFrame={fLean - 6} size={112} />
            </div>
            <div style={{ position: "absolute", top: 192, right: 34, zIndex: 24 }}>
              <SketchShockBurst enterFrame={f17M} size={88} color={frame >= fCompress ? "#059669" : "#D9483B"} />
            </div>

            <div style={{ position: "absolute", top: 416, left: 684, zIndex: 22 }}>
              <SketchPillTag
                text={frame >= fCompress ? "300K · -98.3%" : "17,4M LINES"}
                icon={<Terminal size={19} color={frame >= fCompress ? "#059669" : "#D9483B"} strokeWidth={2.8} />}
                bg={frame >= fCompress ? "#ECFDF5" : "#FEF2F2"}
                textColor={frame >= fCompress ? "#047857" : "#991B1B"}
                borderColor={frame >= fCompress ? "#059669" : "#D9483B"}
                enterFrame={f17M + 10}
                rotate={2.8}
                fontSize={20}
              />
            </div>

            {/* Growing 250K-Page Book Stack */}
            <div
              style={{
                position: "absolute",
                top: 510,
                left: 710,
                zIndex: 22,
                opacity: frame >= fCompress ? 0.45 : 1,
                transform: frame >= fCompress ? "scale(0.88)" : "scale(1)",
              }}
            >
              <SketchBookStack enterFrame={fBooks} />
            </div>

            <SketchArrow
              d="M 646 615 Q 680 600, 712 630"
              tipX={712}
              tipY={630}
              tipAngle={26}
              startFrame={fBooks + 4}
              color="#D9483B"
              strokeWidth={4.5}
            />

            {/* Book Volume Comparison Pill (before +5 Days Calendar) */}
            {frame >= fBooks + 14 && frame < f5Days && (
              <div style={{ position: "absolute", top: 865, right: 54, zIndex: 24 }}>
                <SketchPillTag
                  text="≈ 500 CUỐN SÁCH DÀY"
                  icon={<BookOpen size={20} color="#D97706" strokeWidth={2.8} />}
                  bg="#FEF9E7"
                  textColor="#92400E"
                  borderColor="#D97706"
                  enterFrame={fBooks + 14}
                  rotate={-2}
                  fontSize={19}
                />
              </div>
            )}

            {/* Tear-Off Calendar (+5 NGAY SAU) STRICTLY on "năm ngày sau"! */}
            {frame >= f5Days && (
              <div style={{ position: "absolute", top: 838, right: 54, zIndex: 26 }}>
                <TearOffCalendar month="THÁNG 11" day="25" sub="+5 NGÀY SAU" enterFrame={f5Days} rotate={3.6} width={196} />
              </div>
            )}

            {/* Mid-Lower File Count Pill (before compression) */}
            {frame < fCompress + 6 && (
              <div style={{ position: "absolute", top: 1020, left: 215, zIndex: 22 }}>
                <SketchPillTag
                  text="175.187 FILE LEAN 4"
                  icon={<Layers size={21} color="#0F766E" strokeWidth={2.8} />}
                  bg="#FFFDF6"
                  textColor="#0F766E"
                  borderColor="#0F766E"
                  enterFrame={f17M + 22}
                  rotate={-1.6}
                  fontSize={21}
                />
              </div>
            )}

            {/* Animated Boiling Hand-Drawn Steel SCISSORS */}
            {scissorVisible && (
              <>
                <div
                  style={{
                    position: "absolute",
                    top: 678,
                    left: 34,
                    width: 635,
                    borderTop: "4.5px dashed #DC2626",
                    filter: "url(#sketch-boil)",
                    zIndex: 34,
                  }}
                />
                <svg
                  width={150}
                  height={150}
                  viewBox="0 0 150 150"
                  style={{
                    position: "absolute",
                    top: 604,
                    left: scissorX - 75,
                    zIndex: 36,
                    filter: "url(#sketch-boil) drop-shadow(0 10px 14px rgba(15,23,42,0.28))",
                  }}
                >
                  <g transform={`rotate(${bladeAngle}, 75, 75)`}>
                    <path d="M22 52 L118 82 L108 94 L18 64 Z" fill="#CBD5E1" stroke="#1E293B" strokeWidth="4.5" />
                    <circle cx="28" cy="48" r="18" fill="none" stroke="#1E293B" strokeWidth="7" />
                  </g>
                  <g transform={`rotate(${-bladeAngle}, 75, 75)`}>
                    <path d="M22 98 L118 68 L108 56 L18 86 Z" fill="#E2E8F0" stroke="#1E293B" strokeWidth="4.5" />
                    <circle cx="28" cy="102" r="18" fill="none" stroke="#1E293B" strokeWidth="7" />
                  </g>
                  <circle cx="64" cy="75" r="7" fill="#D9483B" stroke="#1E293B" strokeWidth="3" />
                </svg>
              </>
            )}

            {/* Double-Ink Washi-Taped Verified GitHub Repo Card */}
            {frame >= fCompress + 6 && (
              <div
                style={{
                  position: "absolute",
                  top: 942,
                  left: 50,
                  width: 695,
                  padding: "18px 24px",
                  transform: `scale(${Math.max(0.01, repoCardPop)}) rotate(${-0.8 + stepWobble}deg)`,
                  opacity: repoCardPop,
                  zIndex: 25,
                }}
              >
                <CrossHatchShadow borderRadius={22} offsetX={10} offsetY={10} />
                <div
                  style={{
                    position: "absolute",
                    inset: -2,
                    borderRadius: 22,
                    border: "2.2px solid #059669",
                    opacity: 0.42,
                    filter: "url(#sketch-boil-ghost)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "#FFFDF6",
                    border: "3.6px solid #1E293B",
                    borderRadius: 22,
                    filter: "url(#sketch-boil)",
                  }}
                />
                <div style={{ position: "absolute", top: -16, left: 32, zIndex: 8 }}>
                  <WashiTapeStrip width={110} height={26} rotate={-6} tone="teal" enterFrame={fCompress + 8} />
                </div>
                <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div
                      style={{
                        width: 54,
                        height: 54,
                        borderRadius: 14,
                        background: "#ECFDF5",
                        border: "2.5px solid #059669",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Img src={staticFile("riemann/icon_logos_github-icon.svg")} style={{ width: 32, height: 32 }} />
                    </div>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 25, fontWeight: 900, color: "#0F172A" }}>
                          lsernau/grh-lean
                        </span>
                        <CheckCircle2 size={24} color="#059669" strokeWidth={2.8} />
                      </div>
                      <div style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 17, fontWeight: 700, color: "#475569", marginTop: 2 }}>
                        Claude AI & Anthropic · Apache-2.0 · 0 Lỗi Logic
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "8px 14px",
                      borderRadius: 14,
                      background: "#ECFDF5",
                      border: "2.8px solid #059669",
                      fontFamily: EDITORIAL_FONTS.mono,
                      fontSize: 22,
                      fontWeight: 900,
                      color: "#047857",
                      flexShrink: 0,
                    }}
                  >
                    -98.3%
                  </div>
                </div>
              </div>
            )}

            {/* Dot-Matrix Thermal Kernel Receipt Slip Above Ground Waveform (ZERO DuyGem!) */}
            {frame >= fStamp + 4 && (
              <div
                style={{
                  position: "absolute",
                  top: 1126,
                  left: 110,
                  right: 110,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  transform: `translateY(${interpolate(receiptPop, [0, 1], [60, 0])}px)`,
                  opacity: receiptPop,
                  zIndex: 24,
                }}
              >
                <div style={{ position: "relative", padding: "14px 22px", width: 510 }}>
                  <CrossHatchShadow borderRadius={14} offsetX={7} offsetY={7} />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "#FAF6E9",
                      border: "3px dashed #1E293B",
                      borderRadius: 14,
                      filter: "url(#sketch-boil)",
                    }}
                  />
                  <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", gap: 14 }}>
                    <Printer size={30} color="#0F766E" strokeWidth={2.6} />
                    <div>
                      <div style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 16, fontWeight: 900, color: "#0F766E" }}>
                        KERNEL LOG · LEAN 4.14 · 0 SORRY
                      </div>
                      <div style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 18, fontWeight: 900, color: "#0F172A", marginTop: 2 }}>
                        17.400.000 → 300.000 LINES (58x)
                      </div>
                    </div>
                  </div>
                </div>

                {/* Official Claude AI Mini Seal Beside Receipt */}
                <div
                  style={{
                    position: "relative",
                    padding: "12px 20px",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <CrossHatchShadow borderRadius={16} offsetX={7} offsetY={7} />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "#FFF4EE",
                      border: "3.2px solid #D97757",
                      borderRadius: 16,
                      filter: "url(#sketch-boil)",
                    }}
                  />
                  <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", gap: 10 }}>
                    <Img src={staticFile("riemann/icon_logos_claude-icon.svg")} style={{ width: 34, height: 34 }} />
                    <span style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 20, fontWeight: 900, color: "#9A3412" }}>
                      Claude × Lean 4
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* GIANT BOILING WOOD STAMP SLAM — DEAD-CENTER ON WATERFALL */}
            <WoodStampSlam
              slamFrame={fStamp}
              stampTitle="100% VERIFIED"
              stampSub="LEAN 4 KERNEL · 0 LỖI LOGIC"
              color="#059669"
              top={565}
              left={48}
              width={590}
            />
          </div>
        </AbsoluteFill>
      </div>
    </FullBleedTactileStage>
  );
};
