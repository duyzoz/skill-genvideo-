import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  Activity,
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
  KeyRound,
  Layers,
  Landmark,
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
// SCENE 1 (0..435f): HOOK — ELON MUSK SINGULARITY & 167-YEAR RIEMANN BREAK
// ============================================================================
export const Scene01MuskHook: React.FC<{ scene: SceneData }> = ({ scene }) => {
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
        {/* ZONE 1A */}
        <div style={{ position: "absolute", top: 0, left: 0, width: 1080, height: 1920 }}>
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
            <div style={{ position: "absolute", inset: -3, borderRadius: 52, border: "2.2px solid #475569", opacity: 0.42, filter: "url(#sketch-boil-ghost)" }} />
            <div style={{ position: "absolute", inset: 0, borderRadius: 52, background: "#12161F", border: "5px solid #1E293B", filter: "url(#sketch-boil)" }} />
            <div style={{ position: "relative", zIndex: 2, width: "100%", height: "100%", borderRadius: 48, overflow: "hidden", padding: "22px 18px", display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
                <div style={{ width: 112, height: 24, borderRadius: 999, background: "#000000" }} />
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, paddingBottom: 12, borderBottom: "1px solid #263042" }}>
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
                  <div key={idx} style={{ background: idx === 1 ? "#1E293B" : "#181E2B", borderRadius: 16, padding: "14px 16px", border: idx === 1 ? "2px solid #38BDF8" : "1px solid #2A3447" }}>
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
                <div style={{ position: "absolute", left: 310, top: touchY, width: 50, height: 50, borderRadius: "50%", background: "rgba(20, 184, 166, 0.36)", border: "3px solid #2DD4BF", boxShadow: "0 0 22px rgba(45, 212, 191, 0.7)" }} />
              )}
            </div>
          </div>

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
              <div style={{ position: "absolute", inset: -3, borderRadius: 26, border: "2.4px solid #475569", opacity: 0.45, filter: "url(#sketch-boil-ghost)" }} />
              <div style={{ position: "absolute", inset: 0, background: "#131924", border: "4.5px solid #1E293B", borderRadius: 26, filter: "url(#sketch-boil)" }} />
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
                      <Img src={staticFile("riemann/portrait_musk.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
                    </div>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 30, fontWeight: 900, color: "#FFFFFF" }}>Elon Musk</span>
                        <Verified size={26} color="#38BDF8" fill="#38BDF8" stroke="#FFFFFF" />
                      </div>
                      <div style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 19, fontWeight: 700, color: "#94A3B8" }}>@elonmusk · 23 Th11 2026</div>
                    </div>
                  </div>
                  <div style={{ padding: "9px 16px", borderRadius: 999, background: "#FFFDF6", border: "2.5px solid #1E293B", display: "flex", alignItems: "center", gap: 8 }}>
                    <Img src={staticFile("riemann/icon_logos_x.svg")} style={{ width: 20, height: 20 }} />
                    <span style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 17, fontWeight: 900, color: "#0F172A" }}>BÀI ĐĂNG GỐC</span>
                  </div>
                </div>

                <div style={{ marginTop: 20, fontFamily: EDITORIAL_FONTS.sans, fontSize: 34, fontWeight: 800, color: "#F8FAFC", lineHeight: 1.32 }}>
                  “Unequivocal super intelligence has arrived.{" "}
                  <span style={{ position: "relative", display: "inline-block", color: "#FBBF24" }}>
                    Welcome to the Singularity.
                    {underlineProg > 0 && (
                      <svg width="100%" height="18" viewBox="0 0 420 18" preserveAspectRatio="none" style={{ position: "absolute", left: 0, bottom: -8, filter: "url(#sketch-boil)" }}>
                        <path d="M4 9 Q 105 2, 210 9 T 416 8" fill="none" stroke="#DC2626" strokeWidth="6.2" strokeLinecap="round" strokeDasharray="440" strokeDashoffset={(1 - underlineProg) * 440} />
                        <path d="M14 14 Q 210 10, 404 14" fill="none" stroke="#FBBF24" strokeWidth="3.2" strokeLinecap="round" strokeDasharray="420" strokeDashoffset={(1 - Math.max(0, (underlineProg - 0.3) / 0.7)) * 420} />
                      </svg>
                    )}
                  </span>”
                </div>

                <div style={{ marginTop: 20, paddingTop: 14, borderTop: "1.5px solid #263245", display: "flex", justifyContent: "space-between", color: "#94A3B8", fontFamily: EDITORIAL_FONTS.mono, fontSize: 19, fontWeight: 700 }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 7 }}><MessageCircle size={19} /> 42,8K</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 7 }}><Repeat2 size={21} color="#34D399" /> 118K</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 7 }}><Heart size={19} color="#FB7185" fill="#FB7185" /> 694K</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 7 }}><Share size={19} /> 48,2M views</span>
                </div>
              </div>
            </div>
          )}

          <div style={{ position: "absolute", top: 96, left: 376, zIndex: 28 }}>
            <SketchMegaphone enterFrame={fTweet + 2} size={126} />
          </div>
          <div style={{ position: "absolute", top: 138, right: 36, zIndex: 28 }}>
            <SketchShockBurst enterFrame={fTweet + 8} size={108} color="#D9483B" />
          </div>

          <SketchArrow d="M 650 618 Q 730 658, 700 698" tipX={700} tipY={698} tipAngle={118} startFrame={fSieu - 2} color="#D9483B" />
          <SketchArrow d="M 235 880 Q 280 865, 326 882" tipX={326} tipY={882} tipAngle={12} startFrame={fSing + 2} color="#0F766E" />

          <div style={{ position: "absolute", top: 775, left: 42, zIndex: 24 }}>
            <SketchSingularityVortex size={192} enterFrame={fSing - 6} />
          </div>

          <div style={{ position: "absolute", top: 705, right: 54, zIndex: 26 }}>
            <TactileBubble text="Siêu trí tuệ đã chính thức xuất hiện!" icon={<Zap size={25} color="#D9483B" strokeWidth={2.8} />} enterFrame={fSieu} rotate={1.4} />
          </div>
          <div style={{ position: "absolute", top: 842, left: 334, zIndex: 26 }}>
            <TactileBubble text="Chào mừng đến với Singularity!" icon={<Cpu size={25} color="#0F766E" strokeWidth={2.8} />} enterFrame={fSing} rotate={-1.4} />
          </div>
          <div style={{ position: "absolute", top: 966, left: 268, zIndex: 26 }}>
            <TactileBubble text="Nghe hơi phóng đại, đúng không?" icon={<HelpCircle size={25} color="#D97706" strokeWidth={2.8} />} enterFrame={fPhong} rotate={1.1} />
          </div>

          <div style={{ position: "absolute", top: 1098, left: 82, zIndex: 28 }}>
            <SketchQuestionBurst enterFrame={fPhong + 4} />
          </div>
          <div style={{ position: "absolute", top: 1236, left: 60, zIndex: 24 }}>
            <SketchPillTag text="HỒ SƠ #01 · KIỂM CHỨNG SỰ THẬT" icon={<FileSearch size={21} color="#0F766E" strokeWidth={2.8} />} bg="#FFFDF6" textColor="#1E293B" borderColor="#1E293B" enterFrame={fTweet + 12} rotate={-1.6} fontSize={20} />
          </div>
        </div>

        {/* ZONE 1B */}
        <div style={{ position: "absolute", top: 0, left: 1080, width: 1080, height: 1920 }}>
          <div style={{ position: "absolute", top: 140, left: 24, opacity: 0.72, zIndex: 12 }}>
            <SketchSingularityVortex size={172} enterFrame={fNhung + 8} />
          </div>
          <div style={{ position: "absolute", top: 205, right: 34, zIndex: 18 }}>
            <SketchShockBurst enterFrame={f167 - 4} size={102} color="#D9483B" />
          </div>

          <div style={{ position: "absolute", top: 112, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", zIndex: 20 }}>
            <SketchPillTag text="BÀI TOÁN BẤT KHẢ THI · 1859" icon={<Award size={22} color="#D9483B" strokeWidth={2.8} />} bg="#FEF2F2" textColor="#991B1B" borderColor="#D9483B" enterFrame={fNhung + 6} rotate={-1.4} fontSize={21} />
            <div style={{ marginTop: 14 }}>
              <BigPunchWord text="167 NĂM" color="#D9483B" strokeColor="#1E293B" fontSize={120} enterFrame={f167 - 16} rotate={-2} />
            </div>
            <div style={{ marginTop: 6, fontFamily: EDITORIAL_FONTS.sans, fontSize: 31, fontWeight: 900, color: "#1E293B", letterSpacing: -0.4 }}>
              GIẢ THUYẾT RIEMANN VỪA BỊ <span style={{ color: "#0F766E" }}>AI PHÁ GIẢI!</span>
            </div>
          </div>

          <div style={{ position: "absolute", top: 446, left: 54, right: 54, display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 22 }}>
            <RealPhotoPolaroid src="riemann/portrait_riemann.jpg" name="Bernhard Riemann" role="Đặt giả thuyết năm 1859" badge="1859 · $1M" badgeColor="#0F766E" width={436} photoHeight={382} rotate={-2.6} enterFrame={fNhung + 14} tapeTone="teal" showPaperclip={true} />
            <RealPhotoPolaroid src="riemann/portrait_musk.jpg" name="Elon Musk" role="“Welcome to the Singularity”" badge="23/11/2026" badgeColor="#D9483B" width={436} photoHeight={382} rotate={2.6} enterFrame={fNhung + 24} tapeTone="coral" />
          </div>

          <PinboardRedString x1={462} y1={515} x2={618} y2={535} startFrame={f167 - 12} durationFrames={14} sag={36} zIndex={34} />

          <div style={{ position: "absolute", top: 1022, left: 52, zIndex: 24 }}>
            <SketchPrizeCheque enterFrame={fToan} rotate={-2.5} />
          </div>
          <div style={{ position: "absolute", top: 1196, left: 66, zIndex: 20 }}>
            <SketchServerRack enterFrame={fToan + 10} size={108} />
          </div>
          <div style={{ position: "absolute", top: 1272, left: 196, zIndex: 22 }}>
            <SketchPillTag text="1859 → 2026" icon={<Clock size={19} color="#0F766E" strokeWidth={2.8} />} bg="#FFFDF6" textColor="#1E293B" borderColor="#1E293B" enterFrame={f167} rotate={-1.8} fontSize={19} />
          </div>
          <div style={{ position: "absolute", top: 1030, left: 486, zIndex: 26 }}>
            <SketchPadlockBreak enterFrame={fToan + 4} breakFrame={fBreak} size={172} />
          </div>
          <div style={{ position: "absolute", top: 1245, left: 448, zIndex: 26 }}>
            <SketchPillTag text="AI ĐÃ PHÁ GIẢI!" icon={<Sparkles size={21} color="#059669" strokeWidth={2.8} />} bg="#ECFDF5" textColor="#047857" borderColor="#059669" enterFrame={fBreak + 2} rotate={1.8} fontSize={22} />
          </div>

          {frame >= fBreak + 2 && (
            <div style={{ position: "absolute", top: 1070, right: 50, width: 280, padding: "16px 18px", transform: `scale(${Math.max(0.01, statusCardPop)}) rotate(${2.2 + stepWobble}deg)`, opacity: statusCardPop, zIndex: 25 }}>
              <CrossHatchShadow borderRadius={18} offsetX={8} offsetY={8} />
              <div style={{ position: "absolute", inset: 0, background: "#ECFDF5", border: "3.4px solid #059669", borderRadius: 18, filter: "url(#sketch-boil)" }} />
              <div style={{ position: "absolute", top: -15, right: 24, zIndex: 6 }}>
                <WashiTapeStrip width={90} height={24} rotate={8} tone="teal" enterFrame={fBreak + 4} />
              </div>
              <div style={{ position: "relative", zIndex: 2 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <ShieldCheck size={24} color="#059669" strokeWidth={2.8} />
                  <span style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 15, fontWeight: 900, color: "#047857" }}>CASE #1859 CLOSED</span>
                </div>
                <div style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 22, fontWeight: 900, color: "#0F172A", marginTop: 6, lineHeight: 1.2 }}>
                  Bức tường 167 năm sụp đổ!
                </div>
              </div>
            </div>
          )}

          <SketchArrow d="M 436 1098 Q 466 1082, 492 1106" tipX={492} tipY={1106} tipAngle={25} startFrame={fBreak - 4} color="#059669" strokeWidth={4.5} />
        </div>
      </div>

      <PagePeelTransition startFrame={scene.durationInFrames - 15} durationFrames={15} />
    </FullBleedTactileStage>
  );
};

// ============================================================================
// SCENE 2 (435..1003f, 568f): WHAT IS THE SINGULARITY? (Black Hole -> AI Snowball)
// ============================================================================
export const Scene02Singularity: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fPhysics = atWord(scene, "vật", 0.22);
  const fHorizon = atWord(scene, "hố", 0.27);
  const fTech = atWord(scene, "công", 0.44);
  const fSelfImp = atWord(scene, "tạo", 0.56);
  const fSnow = atWord(scene, "quả", 0.72);
  const fUnderstand = atWord(scene, "máy", 0.90);

  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  const enterPanX = interpolate(frame, [0, 14], [1080, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const midPan = interpolate(frame, [fTech, fTech + 20], [0, -1080], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const exitPan = interpolate(frame, [scene.durationInFrames - 14, scene.durationInFrames], [0, -1080], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const worldX = enterPanX + midPan + exitPan;

  // Rolling snowball growth physics in Zone 2B!
  const snowProg = interpolate(frame, [fSnow, fUnderstand + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const snowRadius = interpolate(snowProg, [0, 1], [34, 148]);
  const snowX = interpolate(snowProg, [0, 1], [140, 820]);
  const snowRot = Math.floor(frame / 2) * 18;
  const stepF = Math.floor(frame / 3);
  const loopStage = frame >= fSelfImp + 35 ? 3 : frame >= fSelfImp + 12 ? 2 : frame >= fSelfImp - 6 ? 1 : 0;

  return (
    <FullBleedTactileStage
      words={scene.words}
      highlightWords={{
        singularity: "gold",
        kỳ: "coral",
        dị: "coral",
        hố: "coral",
        ai: "teal",
        giỏi: "teal",
        tuyết: "teal",
        máy: "coral",
      }}
      videoProgress={videoProg}
      groundY={1468}
      shakeFrame={fSnow + 24}
      shakeIntensity={7}
      cameraPanX={worldX}
    >
      <SfxCue name="sub_ink_drop" from={8} volume={0.50} durationInFrames={18} />
      <SfxCue name="clockwork_tick" from={fPhysics} volume={0.40} durationInFrames={8} />
      <SfxCue name="paper_rip" from={fHorizon} volume={0.44} durationInFrames={16} />
      <SfxCue name="reel_rewind" from={fTech} volume={0.50} durationInFrames={18} />
      <SfxCue name="pin_tack" from={fSelfImp - 4} volume={0.50} durationInFrames={14} />
      <SfxCue name="pin_tack" from={fSelfImp + 14} volume={0.50} durationInFrames={14} />
      <SfxCue name="dot_matrix_print" from={fSelfImp + 28} volume={0.42} durationInFrames={22} />
      <SfxCue name="sub_ink_drop" from={fSnow} volume={0.52} durationInFrames={18} />
      <SfxCue name="brass_bell_ping" from={fUnderstand - 6} volume={0.44} durationInFrames={24} />
      <SfxCue name="page_peel" from={scene.durationInFrames - 14} volume={0.52} durationInFrames={14} />

      <div style={{ position: "absolute", top: 0, left: 0, width: 2160, height: 1920, transform: `translateX(${worldX}px)` }}>
        {/* ZONE 2A: PHYSICS EVENT HORIZON BLACK HOLE */}
        <div style={{ position: "absolute", top: 0, left: 0, width: 1080, height: 1920 }}>
          <div style={{ position: "absolute", top: 108, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", zIndex: 22 }}>
            <SketchPillTag text="ĐỊNH NGHĨA VẬT LÝ · CHÂN TRỜI SỰ KIỆN" icon={<Activity size={21} color="#0F766E" strokeWidth={2.8} />} bg="#FFFDF6" textColor="#0F766E" borderColor="#0F766E" enterFrame={10} rotate={-1.5} fontSize={20} />
            <div style={{ marginTop: 14 }}>
              <BigPunchWord text="SINGULARITY" color="#D97706" strokeColor="#1E293B" fontSize={100} enterFrame={6} rotate={-1.8} />
            </div>
            <div style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 32, fontWeight: 900, color: "#1E293B", marginTop: 4 }}>
              ĐIỂM KỲ DỊ — <span style={{ color: "#D9483B" }}>KHÔNG THỂ ĐOÁN TRƯỚC</span>
            </div>
          </div>

          {/* Giant Center Black Hole Vortex + Swirling Math/Light Equations */}
          <div style={{ position: "absolute", top: 430, left: "50%", transform: "translateX(-50%)", zIndex: 18 }}>
            <SketchSingularityVortex size={430} enterFrame={18} />
          </div>

          {[
            { label: "ζ(s) = 0", x: 110, y: 465, rot: -12 },
            { label: "E = mc²", x: 775, y: 485, rot: 14 },
            { label: "R_μν → ∞", x: 105, y: 795, rot: 9 },
            { label: "Δt → 0", x: 790, y: 810, rot: -11 },
          ].map((eq, i) => {
            const p = spring({ frame: Math.max(0, frame - (fHorizon + i * 7)), fps, config: { damping: 12, stiffness: 210 } });
            const pull = interpolate(frame, [fHorizon + 20, fTech], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const curX = interpolate(pull, [0, 1], [eq.x, 480]);
            const curY = interpolate(pull, [0, 1], [eq.y, 625]);
            return (
              <div
                key={eq.label}
                style={{
                  position: "absolute",
                  left: curX,
                  top: curY,
                  padding: "8px 16px",
                  borderRadius: 12,
                  background: "#FFFDF6",
                  border: "2.8px solid #1E293B",
                  boxShadow: "4px 4px 0 #1E293B",
                  fontFamily: EDITORIAL_FONTS.mono,
                  fontSize: 22,
                  fontWeight: 900,
                  color: i % 2 === 0 ? "#D9483B" : "#0F766E",
                  transform: `scale(${Math.max(0.01, p) * (1 - pull * 0.55)}) rotate(${eq.rot + pull * 30}deg)`,
                  opacity: p * (1 - pull * 0.7),
                  filter: "url(#sketch-boil)",
                  zIndex: 20,
                }}
              >
                {eq.label}
              </div>
            );
          })}

          <div style={{ position: "absolute", top: 965, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, zIndex: 24 }}>
            <TactileBubble text="Mọi quy luật cũ đều sụp đổ tại chân trời sự kiện" icon={<Sparkles size={24} color="#D97706" strokeWidth={2.8} />} enterFrame={fHorizon - 4} rotate={-1.1} />
            <TactileBubble text="Không thể dự đoán chuyện gì xảy ra tiếp theo..." icon={<HelpCircle size={24} color="#D9483B" strokeWidth={2.8} />} enterFrame={fHorizon + 32} rotate={1.2} />
          </div>

          <div style={{ position: "absolute", top: 1215, left: 78, zIndex: 20 }}>
            <SketchShockBurst enterFrame={fHorizon + 10} size={96} color="#D9483B" />
          </div>
          <div style={{ position: "absolute", top: 1200, right: 78, zIndex: 20 }}>
            <SketchQuestionBurst enterFrame={fHorizon + 36} />
          </div>
        </div>

        {/* ZONE 2B: RECURSIVE SELF-IMPROVING AI CHAIN -> EXPONENTIAL SNOWBALL */}
        <div style={{ position: "absolute", top: 0, left: 1080, width: 1080, height: 1920 }}>
          <div style={{ position: "absolute", top: 112, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 24 }}>
            <SketchPillTag text="TRONG CÔNG NGHỆ · AI TỰ NÂNG CẤP CHÍNH MÌNH" icon={<Cpu size={22} color="#D9483B" strokeWidth={2.8} />} bg="#FEF2F2" textColor="#991B1B" borderColor="#D9483B" enterFrame={fTech + 4} rotate={-1.2} fontSize={21} />
          </div>

          {/* 3-Node Recursive AI Upgrade Chain Connected by Detective Red String! */}
          <div style={{ position: "absolute", top: 235, left: 54, right: 54, display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 24 }}>
            {[
              { title: "AI Gen 1", sub: "Tự viết code", show: loopStage >= 0, tone: "#1E293B", bg: "#FFFDF6" },
              { title: "AI Gen 2", sub: "Thông minh x10", show: loopStage >= 1, tone: "#0F766E", bg: "#ECFDF5" },
              { title: "AI Gen N+", sub: "Siêu trí tuệ", show: loopStage >= 2, tone: "#D9483B", bg: "#FEF2F2" },
            ].map((node, idx) => {
              const p = spring({ frame: Math.max(0, frame - (fTech + 10 + idx * 24)), fps, config: { damping: 12, stiffness: 220 } });
              return (
                <div
                  key={node.title}
                  style={{
                    position: "relative",
                    width: 288,
                    padding: "20px 16px",
                    textAlign: "center",
                    transform: `scale(${Math.max(0.01, p)}) rotate(${(idx - 1) * 1.8}deg)`,
                    opacity: p,
                  }}
                >
                  <CrossHatchShadow borderRadius={20} offsetX={8} offsetY={8} />
                  <div style={{ position: "absolute", inset: 0, background: node.bg, border: `3.5px solid ${node.tone}`, borderRadius: 20, filter: "url(#sketch-boil)" }} />
                  <div style={{ position: "relative", zIndex: 2 }}>
                    <div style={{ width: 66, height: 66, borderRadius: 18, background: "#FFF4EE", border: "2.6px solid #D97757", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Img src={staticFile("riemann/icon_logos_claude-icon.svg")} style={{ width: 42 + idx * 4, height: 42 + idx * 4 }} />
                    </div>
                    <div style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 26, fontWeight: 900, color: node.tone, marginTop: 10 }}>{node.title}</div>
                    <div style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#475569", marginTop: 4 }}>{node.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <PinboardRedString x1={330} y1={315} x2={415} y2={315} startFrame={fSelfImp - 6} durationFrames={12} sag={22} zIndex={34} />
          <PinboardRedString x1={675} y1={315} x2={760} y2={315} startFrame={fSelfImp + 12} durationFrames={12} sag={22} zIndex={34} />

          {/* Exponential Snowball Ramp & Growing Ink Snowball Rolling Along Ground Line! */}
          <div style={{ position: "absolute", top: 550, left: 60, right: 60, height: 590, zIndex: 20 }}>
            <svg width={960} height={580} viewBox="0 0 960 580" style={{ filter: "url(#sketch-boil)" }}>
              {/* Exponential Ramp Curve */}
              <path d="M 40 500 Q 480 480, 910 150" fill="none" stroke="#1E293B" strokeWidth="5" strokeDasharray="14 10" />
              {/* Boiling Rolling Snowball with Speed Lines */}
              <g transform={`translate(${snowX}, ${500 - snowProg * 310 - snowRadius * 0.65})`}>
                <circle cx="8" cy="10" r={snowRadius} fill="url(#cross-hatch)" />
                <g transform={`rotate(${snowRot})`}>
                  <circle cx="0" cy="0" r={snowRadius} fill="#FFFDF6" stroke="#1E293B" strokeWidth="5.5" />
                  <path d={`M ${-snowRadius * 0.55} ${-snowRadius * 0.2} Q 0 ${-snowRadius * 0.65}, ${snowRadius * 0.5} ${-snowRadius * 0.15}`} fill="none" stroke="#0F766E" strokeWidth="4.5" strokeLinecap="round" />
                  <path d={`M ${-snowRadius * 0.45} ${snowRadius * 0.35} Q ${snowRadius * 0.1} ${snowRadius * 0.6}, ${snowRadius * 0.55} ${snowRadius * 0.2}`} fill="none" stroke="#D9483B" strokeWidth="4.5" strokeLinecap="round" />
                </g>
              </g>
            </svg>
          </div>

          <div style={{ position: "absolute", top: 610, left: 72, zIndex: 26 }}>
            <TactileBubble text="Lăn như quả cầu tuyết: càng lăn càng khổng lồ!" icon={<TrendingUp size={24} color="#0F766E" strokeWidth={2.8} />} enterFrame={fSnow} rotate={-1.5} />
          </div>

          {frame >= fUnderstand - 8 && (
            <div style={{ position: "absolute", top: 1170, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 28, alignItems: "center", zIndex: 28 }}>
              <SketchQuestionBurst enterFrame={fUnderstand - 8} />
              <SketchPillTag text="CON NGƯỜI KHÔNG CÒN HIỂU NỔI!" icon={<Zap size={22} color="#D9483B" strokeWidth={2.8} />} bg="#FEF2F2" textColor="#991B1B" borderColor="#D9483B" enterFrame={fUnderstand - 4} rotate={1.4} fontSize={22} />
            </div>
          )}

          <div style={{ position: "absolute", top: 1135, left: 60 + (stepF % 2), zIndex: 18 }}>
            <SketchServerRack enterFrame={fTech + 20} size={105} />
          </div>
        </div>
      </div>

      <PagePeelTransition startFrame={scene.durationInFrames - 14} durationFrames={14} />
    </FullBleedTactileStage>
  );
};

// ============================================================================
// SCENE 3 (1003..1666f, 663f): RIEMANN HYPOTHESIS 1859, PRIMES & $1M BANK VAULT
// ============================================================================
export const Scene03RiemannPrimes: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f1859 = atWord(scene, "1859", 0.24);
  const fPrimes = atWord(scene, "2,", 0.43);
  const fOrder = atWord(scene, "trật", 0.65);
  const fMillion = atWord(scene, "triệu", 0.75);
  const fBank = atWord(scene, "ngân", 0.91);

  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;
  const enterPanX = interpolate(frame, [0, 14], [1080, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const midPan = interpolate(frame, [fMillion - 16, fMillion + 6], [0, -1080], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const exitPan = interpolate(frame, [scene.durationInFrames - 14, scene.durationInFrames], [0, -1080], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const worldX = enterPanX + midPan + exitPan;

  const primes = [
    { val: "2", at: fPrimes, c: "#0F766E" },
    { val: "3", at: atWord(scene, "3,", 0.45), c: "#D9483B" },
    { val: "5", at: atWord(scene, "5,", 0.47), c: "#D97706" },
    { val: "7", at: atWord(scene, "7,", 0.62), c: "#2563EB" },
  ];

  return (
    <FullBleedTactileStage
      words={scene.words}
      highlightWords={{
        riemann: "teal",
        "1859": "coral",
        nguyên: "teal",
        tố: "teal",
        trật: "gold",
        "1": "coral",
        triệu: "gold",
        ổ: "teal",
        khóa: "teal",
        ngân: "coral",
      }}
      videoProgress={videoProg}
      groundY={1468}
      cameraPanX={worldX}
    >
      <SfxCue name="washi_tape" from={8} volume={0.46} durationInFrames={14} />
      <SfxCue name="clockwork_tick" from={f1859 - 4} volume={0.44} durationInFrames={8} />
      <CascadePopSfx frames={primes.map((p) => p.at)} startIndex={0} volume={0.36} />
      <SfxCue name="red_pen_circle" from={fOrder} volume={0.48} durationInFrames={18} />
      <SfxCue name="reel_rewind" from={fMillion - 16} volume={0.50} durationInFrames={18} />
      <SfxCue name="sub_ink_drop" from={fMillion - 2} volume={0.54} durationInFrames={18} />
      <SfxCue name="lock_clack" from={fBank - 16} volume={0.52} durationInFrames={14} />
      <SfxCue name="brass_bell_ping" from={fBank} volume={0.46} durationInFrames={24} />
      <SfxCue name="page_peel" from={scene.durationInFrames - 14} volume={0.52} durationInFrames={14} />

      <div style={{ position: "absolute", top: 0, left: 0, width: 2160, height: 1920, transform: `translateX(${worldX}px)` }}>
        {/* ZONE 3A: RIEMANN 1859 & PRIME NUMBER CODE */}
        <div style={{ position: "absolute", top: 0, left: 0, width: 1080, height: 1920 }}>
          <div style={{ position: "absolute", top: 104, left: 54, right: 54, display: "flex", alignItems: "flex-start", gap: 28, zIndex: 22 }}>
            <RealPhotoPolaroid src="riemann/portrait_riemann.jpg" name="Bernhard Riemann" role="Nhà toán học Đức" badge="1859" badgeColor="#0F766E" width={365} photoHeight={340} rotate={-2.5} enterFrame={6} tapeTone="gold" showPaperclip={true} />
            <div style={{ flex: 1, paddingTop: 22, display: "flex", flexDirection: "column", gap: 18 }}>
              <SketchPillTag text="CƠN ĐỊA CHẤN TOÁN HỌC" icon={<Zap size={21} color="#D9483B" strokeWidth={2.8} />} bg="#FEF2F2" textColor="#991B1B" borderColor="#D9483B" enterFrame={12} rotate={1.4} fontSize={20} />
              <div style={{ fontFamily: EDITORIAL_FONTS.display, fontSize: 58, fontWeight: 900, color: "#122B24", lineHeight: 1.06 }}>
                Giả Thuyết{" "}
                <span style={{ color: "#D9483B" }}>Riemann</span>
              </div>
              <SketchPillTag text="RA ĐỜI NĂM 1859" icon={<Clock size={20} color="#0F766E" strokeWidth={2.8} />} bg="#FFFDF6" textColor="#0F766E" borderColor="#0F766E" enterFrame={f1859 - 4} rotate={-1.8} fontSize={21} />
            </div>
          </div>

          {/* Prime Number Line Notebook Strip */}
          <div style={{ position: "absolute", top: 585, left: 54, right: 54, padding: "26px 28px", zIndex: 22 }}>
            <CrossHatchShadow borderRadius={24} offsetX={11} offsetY={11} />
            <div style={{ position: "absolute", inset: 0, background: "#FFFDF6", border: "3.6px solid #1E293B", borderRadius: 24, filter: "url(#sketch-boil)" }} />
            <div style={{ position: "relative", zIndex: 2 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
                <span style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 20, fontWeight: 900, color: "#0F766E" }}>
                  QUY LUẬT SỐ NGUYÊN TỐ (PRIME ORDER)
                </span>
                <span style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 18, fontWeight: 900, color: "#D9483B" }}>
                  Re(s) = 1/2
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", padding: "12px 0" }}>
                {primes.map((pr, idx) => {
                  const p = spring({ frame: Math.max(0, frame - pr.at), fps, config: { damping: 10, stiffness: 260 } });
                  return (
                    <div key={pr.val} style={{ width: 126, height: 126, borderRadius: 24, background: "#FEF9E7", border: `4px solid ${pr.c}`, boxShadow: `5px 5px 0 #1E293B`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: EDITORIAL_FONTS.display, fontSize: 64, fontWeight: 900, color: pr.c, transform: `scale(${Math.max(0.01, p)}) rotate(${(idx % 2 === 0 ? -3 : 3)}deg)`, opacity: p, filter: "url(#sketch-boil)" }}>
                      {pr.val}
                    </div>
                  );
                })}
                <div style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 44, fontWeight: 900, color: "#475569" }}>... ∞</div>
              </div>
              {/* Critical line wave below primes */}
              <svg width={910} height={95} viewBox="0 0 910 95" style={{ marginTop: 14, filter: "url(#sketch-boil)" }}>
                <line x1="20" y1="48" x2="890" y2="48" stroke="#D9483B" strokeWidth="3.5" strokeDasharray="10 8" />
                <path d="M 30 48 Q 140 8, 250 48 T 470 48 T 690 48 T 880 48" fill="none" stroke="#0F766E" strokeWidth="4.5" />
                <circle cx="250" cy="48" r="8" fill="#D9483B" />
                <circle cx="470" cy="48" r="8" fill="#D9483B" />
                <circle cx="690" cy="48" r="8" fill="#D9483B" />
              </svg>
            </div>
          </div>

          <ForensicMarginBracket x={720} y={550} height={68} note="TRẬT TỰ KỲ LẠ!" startFrame={fOrder} color="#DC2626" />

          <div style={{ position: "absolute", top: 1085, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 24 }}>
            <TactileBubble text="Tưởng hỗn loạn, nhưng ẩn giấu trật tự hoàn hảo trên trục 1/2!" icon={<KeyRound size={24} color="#0F766E" strokeWidth={2.8} />} enterFrame={fOrder - 6} rotate={-1.2} />
          </div>
        </div>

        {/* ZONE 3B: $1,000,000 MILLENNIUM PRIZE + BANK RSA CRYPTOGRAPHY VAULT */}
        <div style={{ position: "absolute", top: 0, left: 1080, width: 1080, height: 1920 }}>
          <div style={{ position: "absolute", top: 120, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", zIndex: 22 }}>
            <SketchPillTag text="CLAY MATHEMATICS INSTITUTE · 7 BÀI TOÁN THIÊN NIÊN KỶ" icon={<Award size={20} color="#B45309" strokeWidth={2.8} />} bg="#FEF9E7" textColor="#92400E" borderColor="#B45309" enterFrame={fMillion - 10} rotate={-1.2} fontSize={19} />
            <div style={{ marginTop: 18 }}>
              <BigPunchWord text="$1,000,000" color="#B45309" strokeColor="#1E293B" fontSize={114} enterFrame={fMillion - 4} rotate={-1.8} />
            </div>
          </div>

          <div style={{ position: "absolute", top: 385, left: "50%", transform: "translateX(-50%) scale(1.22)", zIndex: 24 }}>
            <SketchPrizeCheque enterFrame={fMillion} rotate={-2.2} />
          </div>

          {/* Bank Security Vault Card + Padlock Guarding Digital Banking! */}
          <div style={{ position: "absolute", top: 690, left: 74, right: 74, padding: "28px 32px", zIndex: 22 }}>
            <CrossHatchShadow borderRadius={26} offsetX={12} offsetY={12} />
            <div style={{ position: "absolute", inset: 0, background: "#FFFDF6", border: "3.8px solid #1E293B", borderRadius: 26, filter: "url(#sketch-boil)" }} />
            <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Landmark size={30} color="#0F766E" strokeWidth={2.6} />
                  <span style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 19, fontWeight: 900, color: "#0F766E" }}>MẬT MÃ RSA · NGÂN HÀNG</span>
                </div>
                <div style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 32, fontWeight: 900, color: "#0F172A", marginTop: 10, lineHeight: 1.24 }}>
                  Số nguyên tố đang làm{" "}
                  <span style={{ color: "#D9483B" }}>ổ khóa bảo vệ tài khoản của bạn!</span>
                </div>
                <div style={{ marginTop: 14, display: "flex", gap: 10 }}>
                  <SketchPillTag text="p × q = KEY" icon={<KeyRound size={18} color="#1E293B" strokeWidth={2.8} />} bg="#ECFDF5" textColor="#047857" borderColor="#059669" enterFrame={fMillion + 2} rotate={-1.2} fontSize={18} />
                </div>
              </div>
              <SketchPadlockBreak enterFrame={fMillion - 10} breakFrame={99999} size={178} />
            </div>
          </div>

          <ForensicRedPenCircle x={102} y={766} width={595} height={96} startFrame={fBank - 10} durationFrames={16} color="#DC2626" />
          <div style={{ position: "absolute", top: 1125, left: 82, zIndex: 20 }}>
            <SketchServerRack enterFrame={fMillion} size={115} />
          </div>
          <div style={{ position: "absolute", top: 1185, left: 260, zIndex: 24 }}>
            <TactileBubble text="Bảo mật HTTPS & thẻ ATM đều dựa vào số nguyên tố!" icon={<ShieldCheck size={24} color="#059669" strokeWidth={2.8} />} enterFrame={fMillion + 12} rotate={1.4} />
          </div>
        </div>
      </div>

      <PagePeelTransition startFrame={scene.durationInFrames - 14} durationFrames={14} />
    </FullBleedTactileStage>
  );
};

// ============================================================================
// SCENE 4 (1666..2171f, 505f): DAVID HILBERT 1900 & 1943 EPITAPH
// ============================================================================
export const Scene04Hilbert: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fSleep = atWord(scene, "ngủ", 0.23);
  const f1000 = atWord(scene, "nghìn", 0.27);
  const fAsk = atWord(scene, "hỏi", 0.40);
  const f1943 = atWord(scene, "1943", 0.63);
  const fTomb = atWord(scene, "bia", 0.77);
  const fQuote = atWord(scene, "Chúng", 0.82);

  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;
  const enterPanX = interpolate(frame, [0, 14], [1080, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const midPan = interpolate(frame, [f1943 - 10, f1943 + 12], [0, -1080], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const worldX = enterPanX + midPan;

  const quotePop = spring({ frame: Math.max(0, frame - (f1943 + 12)), fps, config: { damping: 12, stiffness: 200 } });

  return (
    <FullBleedTactileStage
      words={scene.words}
      highlightWords={{
        david: "teal",
        hilbert: "teal",
        nghìn: "coral",
        "1943": "coral",
        bia: "gold",
        phải: "teal",
        biết: "coral",
      }}
      videoProgress={videoProg}
      groundY={1468}
      cameraPanX={worldX}
    >
      <SfxCue name="washi_tape" from={8} volume={0.46} durationInFrames={14} />
      <SfxCue name="clockwork_tick" from={fSleep} volume={0.44} durationInFrames={8} />
      <SfxCue name="sub_ink_drop" from={f1000} volume={0.50} durationInFrames={18} />
      <SfxCue name="ink_scratch_short" from={fAsk} volume={0.44} durationInFrames={12} />
      <SfxCue name="reel_rewind" from={f1943 - 10} volume={0.50} durationInFrames={18} />
      <SfxCue name="washi_tape" from={f1943 + 10} volume={0.48} durationInFrames={14} />
      <SfxCue name="pin_tack" from={fTomb} volume={0.50} durationInFrames={14} />
      <SfxCue name="red_pen_circle" from={fQuote + 8} volume={0.52} durationInFrames={20} />

      <div style={{ position: "absolute", top: 0, left: 0, width: 2160, height: 1920, transform: `translateX(${worldX}px)` }}>
        {/* ZONE 4A: HILBERT 1900 1,000-YEAR SLEEP QUOTE */}
        <div style={{ position: "absolute", top: 0, left: 0, width: 1080, height: 1920 }}>
          <div style={{ position: "absolute", top: 108, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 18, alignItems: "center", zIndex: 22 }}>
            <SketchPillTag text="HUYỀN THOẠI TOÁN HỌC · 1900" icon={<Award size={21} color="#0F766E" strokeWidth={2.8} />} bg="#FFFDF6" textColor="#0F766E" borderColor="#0F766E" enterFrame={4} rotate={-1.4} fontSize={21} />
          </div>

          <div style={{ position: "absolute", top: 215, left: 56, right: 56, display: "flex", alignItems: "center", justifyContent: "space-between", zIndex: 22 }}>
            <RealPhotoPolaroid src="riemann/portrait_hilbert.jpg" name="David Hilbert" role="1862 – 1943 · Göttingen" badge="1900" badgeColor="#0F766E" width={410} photoHeight={385} rotate={-2.8} enterFrame={6} tapeTone="gold" showPaperclip={true} />
            <div style={{ width: 470, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
              <TearOffCalendar month="GIẤC NGỦ" day="1.000" sub="NĂM TỈNH DẬY" enterFrame={fSleep} rotate={3.2} width={250} />
              <TactileBubble text="Câu hỏi đầu tiên: Riemann giải được chưa?" icon={<HelpCircle size={25} color="#D9483B" strokeWidth={2.8} />} enterFrame={fAsk - 6} rotate={-1.4} />
            </div>
          </div>

          <PinboardRedString x1={445} y1={355} x2={615} y2={365} startFrame={f1000} durationFrames={14} sag={28} zIndex={34} />

          <div style={{ position: "absolute", top: 825, left: 64, right: 64, padding: "30px 34px", zIndex: 22 }}>
            <CrossHatchShadow borderRadius={26} offsetX={12} offsetY={12} />
            <div style={{ position: "absolute", inset: 0, background: "#FFFDF6", border: "3.8px solid #1E293B", borderRadius: 26, filter: "url(#sketch-boil)" }} />
            <div style={{ position: "relative", zIndex: 2 }}>
              <Quote size={36} color="#0F766E" strokeWidth={2.6} />
              <div style={{ fontFamily: EDITORIAL_FONTS.display, fontSize: 39, fontWeight: 900, color: "#122B24", lineHeight: 1.32, marginTop: 10 }}>
                “Nếu ngủ một giấc <span style={{ color: "#D9483B" }}>1.000 năm</span> rồi tỉnh dậy, điều đầu tiên tôi hỏi là: Giả thuyết Riemann đã được chứng minh chưa?”
              </div>
            </div>
          </div>

          <div style={{ position: "absolute", top: 1215, left: 90, zIndex: 20 }}>
            <SketchQuestionBurst enterFrame={fAsk + 6} />
          </div>
        </div>

        {/* ZONE 4B: HILBERT GRAVE 1943 & FAMOUS EPITAPH */}
        <div style={{ position: "absolute", top: 0, left: 1080, width: 1080, height: 1920 }}>
          <div style={{ position: "absolute", top: 110, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 22 }}>
            <SketchPillTag text="NĂM 1943 · DI NGUYỆN TRÊN BIA MỘ" icon={<Clock size={21} color="#D9483B" strokeWidth={2.8} />} bg="#FEF2F2" textColor="#991B1B" borderColor="#D9483B" enterFrame={f1943 + 4} rotate={-1.2} fontSize={21} />
          </div>

          <div style={{ position: "absolute", top: 215, left: "50%", transform: "translateX(-50%)", zIndex: 22 }}>
            <RealPhotoPolaroid src="riemann/hilbert_grave.jpg" name="Bia mộ David Hilbert (1943)" role="Göttingen, Germany" badge="1943" badgeColor="#1E293B" width={720} photoHeight={430} rotate={-1.4} enterFrame={f1943 + 6} tapeTone="teal" showPaperclip={true} objectPosition="center center" />
          </div>

          <div style={{ position: "absolute", top: 830, left: 72, right: 72, padding: "28px 34px", transform: `scale(${Math.max(0.01, quotePop)}) rotate(1.1deg)`, opacity: quotePop, zIndex: 24 }}>
            <CrossHatchShadow borderRadius={24} offsetX={11} offsetY={11} />
            <div style={{ position: "absolute", inset: 0, background: "#FFFDF6", border: "3.8px solid #1E293B", borderRadius: 24, filter: "url(#sketch-boil)" }} />
            <div style={{ position: "relative", zIndex: 2, textAlign: "center" }}>
              <div style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 22, fontWeight: 900, color: "#0F766E", letterSpacing: 1 }}>
                WIR MÜSSEN WISSEN · WIR WERDEN WISSEN
              </div>
              <div style={{ fontFamily: EDITORIAL_FONTS.display, fontSize: 44, fontWeight: 900, color: "#122B24", marginTop: 12, lineHeight: 1.25 }}>
                “Chúng ta <span style={{ color: "#D9483B" }}>phải biết</span>, và chúng ta <span style={{ color: "#059669" }}>sẽ biết</span>.”
              </div>
            </div>
          </div>

          <ForensicRedPenCircle x={130} y={842} width={820} height={190} startFrame={fQuote} durationFrames={18} color="#DC2626" />
          <ForensicMarginBracket x={645} y={1082} height={66} note="LỜI HẸN LỊCH SỬ" startFrame={fQuote + 14} color="#0F766E" />
          <div style={{ position: "absolute", top: 1185, left: 100, zIndex: 20 }}>
            <SketchPillTag text="KHẮC TRÊN BIA ĐÁ · 1943" icon={<Award size={20} color="#0F766E" strokeWidth={2.8} />} bg="#ECFDF5" textColor="#047857" borderColor="#059669" enterFrame={fTomb - 8} rotate={-1.5} fontSize={20} />
          </div>
        </div>
      </div>

      <PagePeelTransition startFrame={scene.durationInFrames - 14} durationFrames={14} />
    </FullBleedTactileStage>
  );
};

// ============================================================================
// SCENE 5 (2171..2852f, 681f): 20/11/2026 LEVENT ALPOGE & CLAUDE AI -> 17.4M -> 300K!
// ============================================================================
export const Scene05LeanWaterfallStamp: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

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
  const enterPanX = interpolate(frame, [0, 14], [1080, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const scrollY = interpolate(frame, [fScroll, fScroll + 22], [0, -2020], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });

  const hilbertCardIn = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 13, stiffness: 200 } });
  const hilbertCardOut = interpolate(frame, [f20 - 6, f20 + 8], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const scissorProg = interpolate(frame, [fCompress - 10, fCompress + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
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
      <SfxCue name="washi_tape" from={4} volume={0.44} durationInFrames={14} />
      <SfxCue name="red_pen_circle" from={fSlash + 2} volume={0.50} durationInFrames={16} />
      <SfxCue name="clockwork_tick" from={f20} volume={0.44} durationInFrames={8} />
      <SfxCue name="washi_tape" from={fAlpoge} volume={0.46} durationInFrames={14} />
      <SfxCue name="pin_tack" from={fClaude} volume={0.50} durationInFrames={14} />
      <SfxCue name="red_pen_circle" from={fProof + 4} volume={0.52} durationInFrames={20} />
      <SfxCue name="reel_rewind" from={fScroll} volume={0.48} durationInFrames={20} />
      <SfxCue name="paper_rip" from={fScroll + 10} volume={0.52} durationInFrames={16} />
      <SfxCue name="dot_matrix_print" from={fLean} volume={0.38} durationInFrames={22} />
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
      <SfxCue name="page_peel" from={scene.durationInFrames - 14} volume={0.48} durationInFrames={14} />

      <div style={{ position: "absolute", top: 0, left: 0, width: 1080, height: 1468, overflow: "hidden" }}>
        <AbsoluteFill style={{ transform: `translate(${enterPanX}px, ${scrollY}px)` }}>
          {/* ZONE 5A */}
          <div style={{ position: "absolute", top: 0, left: 0, width: 1080, height: 1580 }}>
            <div style={{ position: "absolute", top: 112, left: 50, zIndex: 22 }}>
              <RealPhotoPolaroid src="riemann/portrait_hilbert.jpg" name="David Hilbert" role="Chờ 1.000 năm?" badge="1900" badgeColor="#0F766E" width={255} photoHeight={185} rotate={-2.8} enterFrame={2} tapeTone="gold" showPaperclip={true} />
            </div>

            <div style={{ position: "absolute", top: 144, left: 340, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 16, zIndex: 24 }}>
              <SketchCrossOutBadge text="1.000 NĂM" enterFrame={8} slashFrame={fSlash + 2} />
              <SketchPillTag text="KHÔNG PHẢI CHỜ!" icon={<Zap size={20} color="#D9483B" strokeWidth={2.8} />} bg="#FEF2F2" textColor="#991B1B" borderColor="#D9483B" enterFrame={fSlash + 10} rotate={1.6} fontSize={20} />
            </div>

            <div style={{ position: "absolute", top: 120, right: 48, zIndex: 20 }}>
              <RealPhotoPolaroid src="riemann/hilbert_grave.jpg" name="Bia mộ Hilbert" role="Wir müssen wissen" width={215} photoHeight={145} rotate={3.2} enterFrame={16} tapeTone="teal" />
            </div>

            {hilbertCardOut > 0.02 && (
              <div style={{ position: "absolute", top: 472, left: 68, right: 68, opacity: hilbertCardIn * hilbertCardOut, transform: `scale(${Math.max(0.01, hilbertCardIn)}) translateY(${(1 - hilbertCardOut) * -60}px) rotate(${-1.2 + stepWobble}deg)`, zIndex: 20 }}>
                <div style={{ position: "relative", padding: "36px 38px" }}>
                  <CrossHatchShadow borderRadius={26} offsetX={12} offsetY={12} />
                  <div style={{ position: "absolute", inset: -3, borderRadius: 26, border: "2.2px solid #475569", opacity: 0.42, filter: "url(#sketch-boil-ghost)" }} />
                  <div style={{ position: "absolute", inset: 0, background: "#FFFDF6", border: "3.8px solid #1E293B", borderRadius: 26, filter: "url(#sketch-boil)" }} />
                  <div style={{ position: "absolute", top: -18, left: "50%", transform: "translateX(-50%)", zIndex: 8 }}>
                    <WashiTapeStrip width={150} height={32} rotate={-2} tone="coral" enterFrame={6} />
                  </div>
                  <div style={{ position: "relative", zIndex: 2 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <Quote size={34} color="#0F766E" strokeWidth={2.6} />
                        <span style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 20, fontWeight: 900, color: "#0F766E" }}>LỜI TIÊN TRI NĂM 1900 · DAVID HILBERT</span>
                      </div>
                      <span style={{ padding: "4px 12px", borderRadius: 10, background: "#FEF2F2", border: "2px solid #D9483B", fontFamily: EDITORIAL_FONTS.mono, fontSize: 16, fontWeight: 900, color: "#B91C1C" }}>ĐÃ BỊ PHÁ VỠ</span>
                    </div>
                    <div style={{ fontFamily: EDITORIAL_FONTS.display, fontSize: 40, fontWeight: 900, color: "#122B24", lineHeight: 1.32 }}>
                      “Nếu ngủ dậy sau <span style={{ color: "#D9483B" }}>1.000 năm</span>, câu hỏi đầu tiên của tôi là: Giả thuyết Riemann đã được giải chưa?”
                    </div>
                    <div style={{ marginTop: 22, paddingTop: 16, borderTop: "2px dashed #CBD5E1", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 22, fontWeight: 800, color: "#475569" }}>Thực tế chỉ mất thêm:</span>
                      <span style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 30, fontWeight: 900, color: "#059669" }}>126 NĂM (20/11/2026)</span>
                    </div>
                  </div>
                </div>
                <div style={{ position: "absolute", top: 445, left: 10 }}><SketchSingularityVortex size={150} enterFrame={12} /></div>
                <div style={{ position: "absolute", top: 520, left: "50%", transform: "translateX(-50%)" }}><SketchPillTag text="1900 → 20/11/2026" icon={<Clock size={20} color="#0F766E" strokeWidth={2.8} />} bg="#FFFDF6" textColor="#1E293B" borderColor="#1E293B" enterFrame={14} rotate={-1.5} fontSize={21} /></div>
                <div style={{ position: "absolute", top: 455, right: 20 }}><SketchServerRack enterFrame={16} size={115} /></div>
              </div>
            )}

            <SketchArrow d="M 185 404 Q 158 432, 162 456" tipX={162} tipY={456} tipAngle={82} startFrame={f20 - 4} color="#0F766E" strokeWidth={4.5} />

            <div style={{ position: "absolute", top: 446, left: 48, right: 48, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, zIndex: 24 }}>
              <TearOffCalendar month="THÁNG 11" day="20" sub="Năm 2026" enterFrame={f20} rotate={-3} width={205} />
              <RealPhotoPolaroid src="riemann/portrait_alpoge.jpg" name="Levent Alpöge" role="Toán học · Anthropic" badge="TÁC GIẢ" badgeColor="#0F766E" width={325} photoHeight={225} rotate={1.4} enterFrame={fAlpoge} tapeTone="teal" />

              <div style={{ position: "relative", width: 248, padding: "20px 16px", textAlign: "center", transform: `scale(${Math.max(0.01, claudeCardPop)}) rotate(${2.5 + stepWobble}deg)`, opacity: claudeCardPop }}>
                <CrossHatchShadow borderRadius={22} offsetX={9} offsetY={10} />
                <div style={{ position: "absolute", inset: -2, borderRadius: 22, border: "2.2px solid #D97757", opacity: 0.45, filter: "url(#sketch-boil-ghost)" }} />
                <div style={{ position: "absolute", inset: 0, background: "#FFFDF6", border: "3.6px solid #1E293B", borderRadius: 22, filter: "url(#sketch-boil)" }} />
                <div style={{ position: "absolute", top: -16, left: "50%", transform: "translateX(-50%)", zIndex: 8 }}>
                  <WashiTapeStrip width={96} height={26} rotate={-5} tone="coral" enterFrame={fClaude + 2} />
                </div>
                <div style={{ position: "relative", zIndex: 2 }}>
                  <div style={{ width: 84, height: 84, borderRadius: 22, background: "#FFF4EE", border: "3px solid #D97757", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Img src={staticFile("riemann/icon_logos_claude-icon.svg")} style={{ width: 56, height: 56 }} />
                  </div>
                  <div style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 25, fontWeight: 900, color: "#0F172A", marginTop: 12 }}>Claude AI</div>
                  <div style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#D97757", marginTop: 4 }}>+ Lean 4 Proof</div>
                </div>
              </div>
            </div>

            <PinboardRedString x1={668} y1={515} x2={796} y2={530} startFrame={fClaude + 1} durationFrames={12} sag={24} zIndex={34} />
            <div style={{ position: "absolute", top: 416, right: 20, zIndex: 28 }}><SketchShockBurst enterFrame={fClaude + 4} size={78} color="#D97757" /></div>
            <SketchArrow d="M 540 764 Q 548 790, 540 812" tipX={540} tipY={812} tipAngle={90} startFrame={fProof - 10} color="#D9483B" strokeWidth={5} />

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
                  highlights={[{ xPct: 19.92, yPct: 46.95, wPct: 60.16, hPct: 6.1, color: "rgba(250, 204, 21, 0.72)", atFrame: fProof + 2 }]}
                />
                <ForensicRedPenCircle x={186} y={274} width={528} height={66} startFrame={fProof + 6} durationFrames={16} color="#DC2626" />
                <ForensicMarginBracket x={728} y={254} height={66} note="XÁC NHẬN GỐC!" startFrame={fProof + 14} color="#DC2626" />
              </div>
            </div>
          </div>

          {/* ZONE 5B */}
          <div style={{ position: "absolute", top: 2020, left: 0, width: 1080, height: 1920 }}>
            <div style={{ position: "absolute", top: 112, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 24 }}>
              <SketchPillTag
                text={frame >= fCompress ? "5 NGÀY SAU · NÉN GỌN 58 LẦN (lsernau/grh-lean)" : "BẢN CHỨNG MINH LEAN 4 · > 250.000 TRANG SÁCH"}
                icon={frame >= fCompress ? <Scissors size={23} color="#059669" strokeWidth={2.8} /> : <FileCode2 size={23} color="#0F766E" strokeWidth={2.8} />}
                bg={frame >= fCompress ? "#ECFDF5" : "#FFFDF6"}
                textColor={frame >= fCompress ? "#047857" : "#122B24"}
                borderColor={frame >= fCompress ? "#059669" : "#1E293B"}
                enterFrame={fScroll + 8}
                rotate={-1.2}
                fontSize={22}
              />
            </div>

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
                accentTag={frame >= fCompress ? "CHỈ CÒN 300.000 DÒNG · NHẸ HƠN 58 LẦN!" : "17,4 TRIỆU DÒNG MÃ · 175.187 FILE LEAN 4"}
              />
            </div>

            <div style={{ position: "absolute", top: 222, left: 762, zIndex: 18 }}><SketchServerRack enterFrame={fLean - 6} size={112} /></div>
            <div style={{ position: "absolute", top: 192, right: 34, zIndex: 24 }}><SketchShockBurst enterFrame={f17M} size={88} color={frame >= fCompress ? "#059669" : "#D9483B"} /></div>
            <div style={{ position: "absolute", top: 416, left: 684, zIndex: 22 }}>
              <SketchPillTag text={frame >= fCompress ? "300K · -98.3%" : "17,4M LINES"} icon={<Terminal size={19} color={frame >= fCompress ? "#059669" : "#D9483B"} strokeWidth={2.8} />} bg={frame >= fCompress ? "#ECFDF5" : "#FEF2F2"} textColor={frame >= fCompress ? "#047857" : "#991B1B"} borderColor={frame >= fCompress ? "#059669" : "#D9483B"} enterFrame={f17M + 10} rotate={2.8} fontSize={20} />
            </div>

            <div style={{ position: "absolute", top: 510, left: 710, zIndex: 22, opacity: frame >= fCompress ? 0.45 : 1, transform: frame >= fCompress ? "scale(0.88)" : "scale(1)" }}>
              <SketchBookStack enterFrame={fBooks} />
            </div>
            <SketchArrow d="M 646 615 Q 680 600, 712 630" tipX={712} tipY={630} tipAngle={26} startFrame={fBooks + 4} color="#D9483B" strokeWidth={4.5} />

            {frame >= fBooks + 14 && frame < f5Days && (
              <div style={{ position: "absolute", top: 865, right: 54, zIndex: 24 }}>
                <SketchPillTag text="≈ 500 CUỐN SÁCH DÀY" icon={<BookOpen size={20} color="#D97706" strokeWidth={2.8} />} bg="#FEF9E7" textColor="#92400E" borderColor="#D97706" enterFrame={fBooks + 14} rotate={-2} fontSize={19} />
              </div>
            )}

            {frame >= f5Days && (
              <div style={{ position: "absolute", top: 838, right: 54, zIndex: 26 }}>
                <TearOffCalendar month="THÁNG 11" day="25" sub="+5 NGÀY SAU" enterFrame={f5Days} rotate={3.6} width={196} />
              </div>
            )}

            {frame < fCompress + 6 && (
              <div style={{ position: "absolute", top: 1020, left: 215, zIndex: 22 }}>
                <SketchPillTag text="175.187 FILE LEAN 4" icon={<Layers size={21} color="#0F766E" strokeWidth={2.8} />} bg="#FFFDF6" textColor="#0F766E" borderColor="#0F766E" enterFrame={f17M + 22} rotate={-1.6} fontSize={21} />
              </div>
            )}

            {scissorVisible && (
              <>
                <div style={{ position: "absolute", top: 678, left: 34, width: 635, borderTop: "4.5px dashed #DC2626", filter: "url(#sketch-boil)", zIndex: 34 }} />
                <svg width={150} height={150} viewBox="0 0 150 150" style={{ position: "absolute", top: 604, left: scissorX - 75, zIndex: 36, filter: "url(#sketch-boil) drop-shadow(0 10px 14px rgba(15,23,42,0.28))" }}>
                  <g transform={`rotate(${bladeAngle}, 75, 75)`}><path d="M22 52 L118 82 L108 94 L18 64 Z" fill="#CBD5E1" stroke="#1E293B" strokeWidth="4.5" /><circle cx="28" cy="48" r="18" fill="none" stroke="#1E293B" strokeWidth="7" /></g>
                  <g transform={`rotate(${-bladeAngle}, 75, 75)`}><path d="M22 98 L118 68 L108 56 L18 86 Z" fill="#E2E8F0" stroke="#1E293B" strokeWidth="4.5" /><circle cx="28" cy="102" r="18" fill="none" stroke="#1E293B" strokeWidth="7" /></g>
                  <circle cx="64" cy="75" r="7" fill="#D9483B" stroke="#1E293B" strokeWidth="3" />
                </svg>
              </>
            )}

            {frame >= fCompress + 6 && (
              <div style={{ position: "absolute", top: 942, left: 50, width: 695, padding: "18px 24px", transform: `scale(${Math.max(0.01, repoCardPop)}) rotate(${-0.8 + stepWobble}deg)`, opacity: repoCardPop, zIndex: 25 }}>
                <CrossHatchShadow borderRadius={22} offsetX={10} offsetY={10} />
                <div style={{ position: "absolute", inset: -2, borderRadius: 22, border: "2.2px solid #059669", opacity: 0.42, filter: "url(#sketch-boil-ghost)" }} />
                <div style={{ position: "absolute", inset: 0, background: "#FFFDF6", border: "3.6px solid #1E293B", borderRadius: 22, filter: "url(#sketch-boil)" }} />
                <div style={{ position: "absolute", top: -16, left: 32, zIndex: 8 }}><WashiTapeStrip width={110} height={26} rotate={-6} tone="teal" enterFrame={fCompress + 8} /></div>
                <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 54, height: 54, borderRadius: 14, background: "#ECFDF5", border: "2.5px solid #059669", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Img src={staticFile("riemann/icon_logos_github-icon.svg")} style={{ width: 32, height: 32 }} />
                    </div>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 25, fontWeight: 900, color: "#0F172A" }}>lsernau/grh-lean</span>
                        <CheckCircle2 size={24} color="#059669" strokeWidth={2.8} />
                      </div>
                      <div style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 17, fontWeight: 700, color: "#475569", marginTop: 2 }}>Claude AI & Anthropic · Apache-2.0 · 0 Lỗi Logic</div>
                    </div>
                  </div>
                  <div style={{ padding: "8px 14px", borderRadius: 14, background: "#ECFDF5", border: "2.8px solid #059669", fontFamily: EDITORIAL_FONTS.mono, fontSize: 22, fontWeight: 900, color: "#047857", flexShrink: 0 }}>-98.3%</div>
                </div>
              </div>
            )}

            {frame >= fStamp + 4 && (
              <div style={{ position: "absolute", top: 1126, left: 110, right: 110, display: "flex", justifyContent: "space-between", alignItems: "center", transform: `translateY(${interpolate(receiptPop, [0, 1], [60, 0])}px)`, opacity: receiptPop, zIndex: 24 }}>
                <div style={{ position: "relative", padding: "14px 22px", width: 510 }}>
                  <CrossHatchShadow borderRadius={14} offsetX={7} offsetY={7} />
                  <div style={{ position: "absolute", inset: 0, background: "#FAF6E9", border: "3px dashed #1E293B", borderRadius: 14, filter: "url(#sketch-boil)" }} />
                  <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", gap: 14 }}>
                    <Printer size={30} color="#0F766E" strokeWidth={2.6} />
                    <div>
                      <div style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 16, fontWeight: 900, color: "#0F766E" }}>KERNEL LOG · LEAN 4.14 · 0 SORRY</div>
                      <div style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 18, fontWeight: 900, color: "#0F172A", marginTop: 2 }}>17.400.000 → 300.000 LINES (58x)</div>
                    </div>
                  </div>
                </div>
                <div style={{ position: "relative", padding: "12px 20px", display: "flex", alignItems: "center", gap: 12 }}>
                  <CrossHatchShadow borderRadius={16} offsetX={7} offsetY={7} />
                  <div style={{ position: "absolute", inset: 0, background: "#FFF4EE", border: "3.2px solid #D97757", borderRadius: 16, filter: "url(#sketch-boil)" }} />
                  <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", gap: 10 }}>
                    <Img src={staticFile("riemann/icon_logos_claude-icon.svg")} style={{ width: 34, height: 34 }} />
                    <span style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 20, fontWeight: 900, color: "#9A3412" }}>Claude × Lean 4</span>
                  </div>
                </div>
              </div>
            )}

            <WoodStampSlam slamFrame={fStamp} stampTitle="100% VERIFIED" stampSub="LEAN 4 KERNEL · 0 LỖI LOGIC" color="#059669" top={565} left={48} width={590} />
          </div>
        </AbsoluteFill>
      </div>

      <PagePeelTransition startFrame={scene.durationInFrames - 14} durationFrames={14} />
    </FullBleedTactileStage>
  );
};
