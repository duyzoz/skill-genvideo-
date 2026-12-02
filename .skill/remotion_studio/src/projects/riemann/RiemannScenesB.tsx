import React from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  AlertTriangle,
  Award,
  BellRing,
  CheckCircle2,
  Compass,
  Cpu,
  Flame,
  GitBranch,
  Hash,
  HelpCircle,
  MessageSquare,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  UserPlus,
  Users,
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
  SketchCrossOutBadge,
  SketchPaperclip,
  SketchPillTag,
  SketchQuestionBurst,
  SketchServerRack,
  SketchShockBurst,
  SketchSingularityVortex,
  WashiTapeStrip,
} from "../../components/SketchProps";
import { KineticWebCard } from "../../components/KineticMedia";
import { CascadePopSfx, SfxCue } from "../../components/Sfx";

const TOTAL_FRAMES = timelineData.totalFrames;

const COMPILER_CODE_LINES = [
  "-- Lean 4 Kernel Type Checker (Zero Hallucination)",
  "import Mathlib.NumberTheory.LSeries.RiemannZeta",
  "checkAxioms #[`propext, `Classical.choice, `Quot.sound]",
  "theorem verify_step_1 : zero_free_strip := by exact h1",
  "theorem verify_step_2 : functional_eq := by ring_nf",
  "theorem verify_step_3 : grh_dirichlet := by linarith",
  "-- [PASS] 0 sorry, 0 errors, kernel hash: 9f4c2a1e",
];

// ============================================================================
// SCENE 6 (2852..3570f, 718f): AUTHOR HASN'T READ IT + LEAN FRO 0-ERROR CERT
// ============================================================================
export const Scene06VerifyParadox: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fUnread = atWord(scene, "chưa", 0.18);
  const fDay21 = atWord(scene, "21", 0.37);
  const fLeanFro = atWord(scene, "Lean", 0.44);
  const fConfirm = atWord(scene, "xác", 0.63);
  const fZeroErr = atWord(scene, "không", 0.67);
  const fHistory = atWord(scene, "Lần", 0.74);
  const fStamp = Math.min(fZeroErr + 14, scene.durationInFrames - 50);

  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;
  const enterPanX = interpolate(frame, [0, 14], [1080, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const midPan = interpolate(frame, [fDay21 - 12, fDay21 + 10], [0, -1080], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const exitPan = interpolate(frame, [scene.durationInFrames - 14, scene.durationInFrames], [0, -1080], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const worldX = enterPanX + midPan + exitPan;

  return (
    <FullBleedTactileStage
      words={scene.words}
      highlightWords={{
        rợn: "coral",
        chưa: "coral",
        "21": "coral",
        lean: "teal",
        mathlib: "teal",
        không: "teal",
        sai: "teal",
        đúng: "gold",
      }}
      videoProgress={videoProg}
      groundY={1468}
      shakeFrame={fStamp}
      shakeIntensity={9}
      cameraPanX={worldX}
    >
      <SfxCue name="sub_ink_drop" from={10} volume={0.50} durationInFrames={18} />
      <SfxCue name="washi_tape" from={14} volume={0.46} durationInFrames={14} />
      <SfxCue name="paper_rip" from={fUnread - 10} volume={0.46} durationInFrames={16} />
      <SfxCue name="red_pen_circle" from={fUnread + 4} volume={0.52} durationInFrames={20} />
      <SfxCue name="reel_rewind" from={fDay21 - 12} volume={0.50} durationInFrames={18} />
      <SfxCue name="clockwork_tick" from={fDay21} volume={0.44} durationInFrames={8} />
      <SfxCue name="dot_matrix_print" from={fLeanFro} volume={0.40} durationInFrames={22} />
      <SfxCue name="red_pen_circle" from={fConfirm - 6} volume={0.52} durationInFrames={20} />
      <SfxCue name="stamp_thud" from={fStamp} volume={0.60} durationInFrames={20} />
      <SfxCue name="brass_bell_ping" from={fHistory} volume={0.46} durationInFrames={24} />
      <SfxCue name="page_peel" from={scene.durationInFrames - 14} volume={0.52} durationInFrames={14} />

      <div style={{ position: "absolute", top: 0, left: 0, width: 2160, height: 1920, transform: `translateX(${worldX}px)` }}>
        {/* ZONE 6A: AUTHOR ADMITS HE HASN'T READ ALL OF IT */}
        <div style={{ position: "absolute", top: 0, left: 0, width: 1080, height: 1920 }}>
          <div style={{ position: "absolute", top: 108, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 24 }}>
            <SketchPillTag text="CHI TIẾT RỢN NGƯỜI · CHÍNH TÁC GIẢ THỪA NHẬN" icon={<AlertTriangle size={21} color="#D9483B" strokeWidth={2.8} />} bg="#FEF2F2" textColor="#991B1B" borderColor="#D9483B" enterFrame={8} rotate={-1.3} fontSize={20} />
          </div>

          <div style={{ position: "absolute", top: 195, left: 56, right: 56, display: "flex", alignItems: "center", justifyContent: "space-between", zIndex: 22 }}>
            <RealPhotoPolaroid src="riemann/portrait_alpoge.jpg" name="Levent Alpöge" role="Tác giả công trình" badge="CHƯA ĐỌC HẾT" badgeColor="#D9483B" width={360} photoHeight={290} rotate={-2.5} enterFrame={12} tapeTone="coral" showPaperclip={true} />
            <div style={{ width: 540, display: "flex", flexDirection: "column", gap: 18, alignItems: "flex-start" }}>
              <SketchQuestionBurst enterFrame={fUnread - 8} />
              <TactileBubble text="Chính tác giả cũng chưa đọc hiểu hết 17,4M dòng!" icon={<HelpCircle size={25} color="#D9483B" strokeWidth={2.8} />} enterFrame={fUnread} rotate={1.4} />
            </div>
          </div>

          <PinboardRedString x1={390} y1={325} x2={520} y2={355} startFrame={fUnread - 4} durationFrames={12} sag={28} zIndex={34} />

          {/* 0.0px CDP DOM-EXACT GITHUB README SCREENSHOT ("No mathematician has read it through") */}
          <div style={{ position: "absolute", top: 695, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 22 }}>
            <div style={{ position: "relative", width: 924, height: 586 }}>
              <KineticWebCard
                src="riemann/evidence_grh_readme.png"
                sourceDomain="github.com/lsernau/grh-lean/README.md"
                sourceTag="0.0px DOM VERIFIED"
                width={924}
                height={586}
                enterFrame={22}
                durationFrames={fDay21 + 20}
                darkChrome={true}
                objectFit="contain"
                objectPosition="center center"
                zoomFrom={1.02}
                zoomTo={1.08}
                origin="50% 65%"
                highlights={[
                  { xPct: 70.08, yPct: 70.29, wPct: 26.15, hPct: 3.21, color: "rgba(250, 204, 21, 0.74)", atFrame: fUnread + 2 },
                  { xPct: 28.59, yPct: 73.37, wPct: 11.75, hPct: 3.21, color: "rgba(250, 204, 21, 0.74)", atFrame: fUnread + 5 },
                ]}
              />
              <ForensicRedPenCircle x={252} y={405} width={640} height={60} startFrame={fUnread + 8} durationFrames={16} color="#DC2626" />
              <ForensicMarginBracket x={690} y={334} height={66} note="CHƯA AI ĐỌC HẾT!" startFrame={fUnread + 16} color="#DC2626" />
            </div>
          </div>
        </div>

        {/* ZONE 6B: 21/11 LEAN FRO CERTIFIES 0 ERRORS -> HISTORICAL PARADOX */}
        <div style={{ position: "absolute", top: 0, left: 1080, width: 1080, height: 1920 }}>
          <div style={{ position: "absolute", top: 106, left: 52, right: 52, display: "flex", alignItems: "center", justifyContent: "space-between", zIndex: 24 }}>
            <TearOffCalendar month="THÁNG 11" day="21" sub="LEAN FRO" enterFrame={fDay21} rotate={-3} width={200} />
            <div style={{ flex: 1, paddingLeft: 24, display: "flex", flexDirection: "column", gap: 14 }}>
              <SketchPillTag text="LEAN FRO × MATHLIB INITIATIVE" icon={<ShieldCheck size={22} color="#059669" strokeWidth={2.8} />} bg="#ECFDF5" textColor="#047857" borderColor="#059669" enterFrame={fLeanFro} rotate={1.1} fontSize={21} />
              <div style={{ fontFamily: EDITORIAL_FONTS.display, fontSize: 44, fontWeight: 900, color: "#122B24", lineHeight: 1.12 }}>
                Kiểm định từng bước:{" "}
                <span style={{ color: "#059669" }}>Không sai 1 bước!</span>
              </div>
            </div>
          </div>

          {/* 0.0px CDP DOM-EXACT LEAN CERTIFICATION SCREENSHOT */}
          <div style={{ position: "absolute", top: 385, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 22 }}>
            <div style={{ position: "relative", width: 924, height: 586 }}>
              <KineticWebCard
                src="riemann/evidence_lean_cert.png"
                sourceDomain="leanprover-community.github.io/blog"
                sourceTag="0.0px DOM VERIFIED"
                width={924}
                height={586}
                enterFrame={fDay21 + 8}
                durationFrames={scene.durationInFrames - fDay21}
                darkChrome={true}
                objectFit="contain"
                objectPosition="center center"
                zoomFrom={1.02}
                zoomTo={1.09}
                origin="50% 45%"
                highlights={[
                  { xPct: 55.8, yPct: 45.13, wPct: 19.93, hPct: 3.46, color: "rgba(52, 211, 153, 0.58)", atFrame: fConfirm - 8 },
                  { xPct: 19.61, yPct: 48.18, wPct: 40.28, hPct: 3.46, color: "rgba(52, 211, 153, 0.58)", atFrame: fConfirm - 4 },
                ]}
              />
              <ForensicRedPenCircle x={175} y={262} width={545} height={58} startFrame={fConfirm} durationFrames={16} color="#059669" />
              <ForensicMarginBracket x={720} y={248} height={66} note="CHỨNG NHẬN 0 LỖI" startFrame={fConfirm + 8} color="#059669" />
            </div>
          </div>

          <WoodStampSlam slamFrame={fStamp} stampTitle="0 LOGIC ERRORS" stampSub="MACHINE CHECKED · VERIFIED" color="#059669" top={490} />

          {/* Historical Paradox Callout */}
          <div style={{ position: "absolute", top: 1030, left: 68, right: 68, padding: "24px 30px", zIndex: 24 }}>
            <CrossHatchShadow borderRadius={22} offsetX={10} offsetY={10} />
            <div style={{ position: "absolute", inset: 0, background: "#FEF9E7", border: "3.6px solid #1E293B", borderRadius: 22, filter: "url(#sketch-boil)" }} />
            <div style={{ position: "relative", zIndex: 2, textAlign: "center" }}>
              <div style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 18, fontWeight: 900, color: "#B45309" }}>
                NGHỊCH LÝ LỊCH SỬ NHÂN LOẠI
              </div>
              <div style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 28, fontWeight: 900, color: "#0F172A", marginTop: 6, lineHeight: 1.28 }}>
                Biết chắc chắn <span style={{ color: "#059669" }}>ĐÚNG 100%</span> — nhưng chưa hiểu{" "}
                <span style={{ color: "#D9483B" }}>VÌ SAO NÓ ĐÚNG!</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <PagePeelTransition startFrame={scene.durationInFrames - 14} durationFrames={14} />
    </FullBleedTactileStage>
  );
};

// ============================================================================
// SCENE 7 (3570..4243f, 673f): GREAT DEBATE — TERENCE TAO vs ALEXANDR WANG
// ============================================================================
export const Scene07DebateTaoWang: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fTwoSides = atWord(scene, "hai", 0.14);
  const fTao = atWord(scene, "Terence", 0.19);
  const fDrive = atWord(scene, "lái", 0.55);
  const fOpposite = atWord(scene, "Ngược", 0.58);
  const fWang = atWord(scene, "Alexandr", 0.67);
  const fBomb = atWord(scene, "bom", 0.83);
  const fWarn = atWord(scene, "tuyệt", 0.90);

  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;
  const enterPanX = interpolate(frame, [0, 14], [1080, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const midPan = interpolate(frame, [fOpposite - 6, fOpposite + 16], [0, -1080], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const worldX = enterPanX + midPan;

  const bombCardPop = spring({ frame: Math.max(0, frame - (fOpposite + 16)), fps, config: { damping: 11, stiffness: 220 } });

  return (
    <FullBleedTactileStage
      words={scene.words}
      highlightWords={{
        hai: "coral",
        phe: "coral",
        tao: "teal",
        lạnh: "teal",
        lái: "teal",
        meta: "teal",
        wang: "coral",
        bom: "coral",
        ai: "coral",
      }}
      videoProgress={videoProg}
      groundY={1468}
      shakeFrame={fWarn}
      shakeIntensity={9}
      cameraPanX={worldX}
    >
      <SfxCue name="sub_ink_drop" from={8} volume={0.50} durationInFrames={18} />
      <SfxCue name="washi_tape" from={fTao} volume={0.46} durationInFrames={14} />
      <SfxCue name="brass_bell_ping" from={fDrive - 6} volume={0.42} durationInFrames={22} />
      <SfxCue name="reel_rewind" from={fOpposite - 6} volume={0.52} durationInFrames={18} />
      <SfxCue name="washi_tape" from={fWang - 4} volume={0.48} durationInFrames={14} />
      <SfxCue name="pin_tack" from={fWang + 12} volume={0.50} durationInFrames={14} />
      <SfxCue name="sub_ink_drop" from={fBomb} volume={0.54} durationInFrames={18} />
      <SfxCue name="alert_double" from={fWarn} volume={0.48} durationInFrames={22} />
      <SfxCue name="red_pen_circle" from={fWarn + 6} volume={0.50} durationInFrames={18} />
      <SfxCue name="page_peel" from={scene.durationInFrames - 14} volume={0.52} durationInFrames={14} />

      <div style={{ position: "absolute", top: 0, left: 0, width: 2160, height: 1920, transform: `translateX(${worldX}px)` }}>
        {/* ZONE 7A: PHE 1 — TERENCE TAO (CALM REALIST) */}
        <div style={{ position: "absolute", top: 0, left: 0, width: 1080, height: 1920 }}>
          <div style={{ position: "absolute", top: 106, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 24 }}>
            <SketchPillTag text="TRANH CÃI ĐỈNH CAO · PHE 1 / 2" icon={<Compass size={22} color="#0F766E" strokeWidth={2.8} />} bg="#ECFDF5" textColor="#047857" borderColor="#059669" enterFrame={fTwoSides - 6} rotate={-1.3} fontSize={21} />
          </div>

          <div style={{ position: "absolute", top: 205, left: 56, right: 56, display: "flex", alignItems: "center", justifyContent: "space-between", zIndex: 22 }}>
            <RealPhotoPolaroid src="riemann/portrait_tao.jpg" name="GS. Terence Tao" role="Fields Medal · UCLA" badge="CALM REALIST" badgeColor="#0F766E" width={455} photoHeight={460} rotate={-2.2} enterFrame={fTao - 8} tapeTone="teal" showPaperclip={true} />
            <div style={{ width: 470, display: "flex", flexDirection: "column", gap: 22 }}>
              <SketchPillTag text="GIỮ CÁI ĐẦU LẠNH" icon={<ShieldCheck size={21} color="#0F766E" strokeWidth={2.8} />} bg="#FFFDF6" textColor="#0F766E" borderColor="#0F766E" enterFrame={fTao + 18} rotate={1.8} fontSize={20} />
              <div style={{ position: "relative", padding: "24px 26px" }}>
                <CrossHatchShadow borderRadius={22} offsetX={10} offsetY={10} />
                <div style={{ position: "absolute", inset: 0, background: "#FFFDF6", border: "3.6px solid #1E293B", borderRadius: 22, filter: "url(#sketch-boil)" }} />
                <div style={{ position: "relative", zIndex: 2, fontFamily: EDITORIAL_FONTS.sans, fontSize: 30, fontWeight: 900, color: "#0F172A", lineHeight: 1.3 }}>
                  “Chỉ là <span style={{ color: "#D9483B" }}>chưa hiểu</span> — chứ không phải không thể hiểu!”
                </div>
              </div>
              <SketchPillTag text="CON NGƯỜI VẪN CẦM LÁI" icon={<Compass size={22} color="#059669" strokeWidth={2.8} />} bg="#ECFDF5" textColor="#047857" borderColor="#059669" enterFrame={fDrive - 10} rotate={-1.4} fontSize={21} />
            </div>
          </div>

          <PinboardRedString x1={485} y1={350} x2={585} y2={385} startFrame={fTao + 16} durationFrames={12} sag={24} zIndex={34} />

          <div style={{ position: "absolute", top: 945, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 24 }}>
            <TactileBubble text="AI mới là công cụ hỗ trợ — toán học vẫn thuộc về con người." icon={<Award size={24} color="#0F766E" strokeWidth={2.8} />} enterFrame={fDrive - 20} rotate={1.2} />
          </div>
          <div style={{ position: "absolute", top: 1125, right: 75, zIndex: 20 }}>
            <SketchServerRack enterFrame={fTao + 25} size={110} />
          </div>
        </div>

        {/* ZONE 7B: PHE 2 — ALEXANDR WANG (META AI ALARM) */}
        <div style={{ position: "absolute", top: 0, left: 1080, width: 1080, height: 1920 }}>
          <div style={{ position: "absolute", top: 106, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 24 }}>
            <SketchPillTag text="PHE 2 · CẢNH BÁO ĐỎ TỪ GIÁM ĐỐC AI META" icon={<ShieldAlert size={22} color="#DC2626" strokeWidth={2.8} />} bg="#FEF2F2" textColor="#991B1B" borderColor="#DC2626" enterFrame={fOpposite} rotate={1.4} fontSize={21} />
          </div>

          <div style={{ position: "absolute", top: 205, left: 56, right: 56, display: "flex", alignItems: "center", justifyContent: "space-between", zIndex: 22 }}>
            <div style={{ width: 455, display: "flex", flexDirection: "column", gap: 20 }}>
              {/* Official Meta SVG Card */}
              <div style={{ position: "relative", padding: "18px 22px", display: "flex", alignItems: "center", gap: 16 }}>
                <CrossHatchShadow borderRadius={20} offsetX={8} offsetY={8} />
                <div style={{ position: "absolute", inset: 0, background: "#FFFDF6", border: "3.4px solid #1E293B", borderRadius: 20, filter: "url(#sketch-boil)" }} />
                <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", gap: 14 }}>
                  <Img src={staticFile("riemann/icon_logos_meta-icon.svg")} style={{ width: 46, height: 46 }} />
                  <div>
                    <div style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 24, fontWeight: 900, color: "#0F172A" }}>Meta AI Chief</div>
                    <div style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#D9483B" }}>CẢNH BÁO CỰC GẮT</div>
                  </div>
                </div>
              </div>

              <div style={{ position: "relative", padding: "24px 26px", transform: `scale(${Math.max(0.01, bombCardPop)}) rotate(-1.5deg)`, opacity: bombCardPop }}>
                <CrossHatchShadow borderRadius={22} offsetX={10} offsetY={10} />
                <div style={{ position: "absolute", inset: 0, background: "#FEF2F2", border: "3.8px solid #DC2626", borderRadius: 22, filter: "url(#sketch-boil)" }} />
                <div style={{ position: "relative", zIndex: 2 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: EDITORIAL_FONTS.mono, fontSize: 17, fontWeight: 900, color: "#DC2626" }}>
                    <Flame size={20} /> SO SÁNH GÂY SỐC
                  </div>
                  <div style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 28, fontWeight: 900, color: "#0F172A", marginTop: 8, lineHeight: 1.3 }}>
                    “So với Riemann, bom nguyên tử chỉ như bài tập về nhà!”
                  </div>
                </div>
              </div>
            </div>

            <RealPhotoPolaroid src="riemann/portrait_wang.jpg" name="Alexandr Wang" role="Chief AI Officer · Meta" badge="RED ALERT" badgeColor="#DC2626" width={455} photoHeight={460} rotate={2.4} enterFrame={fWang - 12} tapeTone="coral" showPaperclip={true} />
          </div>

          <PinboardRedString x1={490} y1={420} x2={590} y2={400} startFrame={fWang - 4} durationFrames={12} sag={24} zIndex={34} />

          <div style={{ position: "absolute", top: 905, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 26 }}>
            <BigPunchWord text="ĐỪNG GIAO XÃ HỘI CHO AI!" color="#DC2626" strokeColor="#1E293B" fontSize={62} enterFrame={fBomb - 10} rotate={-1.5} />
          </div>
          <div style={{ position: "absolute", top: 1090, left: 74, zIndex: 24 }}>
            <TactileBubble text="Rủi ro mất kiểm soát vượt xa mọi vũ khí từng có!" icon={<ShieldAlert size={24} color="#DC2626" strokeWidth={2.8} />} enterFrame={fWang + 14} rotate={1.1} />
          </div>
          <div style={{ position: "absolute", top: 1215, left: 74, zIndex: 20 }}>
            <SketchServerRack enterFrame={fOpposite + 12} size={105} />
          </div>
          <div style={{ position: "absolute", top: 1140, right: 64, zIndex: 26 }}>
            <SketchShockBurst enterFrame={fBomb} size={118} color="#DC2626" />
          </div>
        </div>
      </div>

      <PagePeelTransition startFrame={scene.durationInFrames - 14} durationFrames={14} />
    </FullBleedTactileStage>
  );
};

// ============================================================================
// SCENE 8 (4243..4793f, 550f): DEV SECRET — LEAN 4 COMPILER + UNIT TEST = 0 HALLUCINATION
// ============================================================================
export const Scene08CompilerSecret: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fLean = atWord(scene, "Lean", 0.23);
  const fCompiler = atWord(scene, "Compiler", 0.58);
  const fHallucination = atWord(scene, "ảo", 0.67);
  const fSlash = atWord(scene, "biến", 0.77);
  const fMillion = atWord(scene, "triệu", 0.94);

  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;
  const enterPanX = interpolate(frame, [0, 14], [1080, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

  return (
    <FullBleedTactileStage
      words={scene.words}
      highlightWords={{
        lập: "teal",
        lean: "teal",
        compiler: "teal",
        unit: "teal",
        ảo: "coral",
        giác: "coral",
        triệu: "gold",
      }}
      videoProgress={videoProg}
      groundY={1468}
      shakeFrame={fSlash}
      shakeIntensity={8}
      cameraPanX={enterPanX}
    >
      <SfxCue name="washi_tape" from={6} volume={0.44} durationInFrames={14} />
      <SfxCue name="paper_rip" from={fLean - 6} volume={0.48} durationInFrames={16} />
      <SfxCue name="dot_matrix_print" from={fLean + 8} volume={0.40} durationInFrames={22} />
      <SfxCue name="pin_tack" from={fCompiler - 8} volume={0.50} durationInFrames={14} />
      <SfxCue name="red_pen_circle" from={fSlash} volume={0.52} durationInFrames={18} />
      <SfxCue name="brass_bell_ping" from={fSlash + 14} volume={0.46} durationInFrames={26} />
      <SfxCue name="clockwork_tick" from={fMillion - 16} volume={0.42} durationInFrames={8} />
      <SfxCue name="page_peel" from={scene.durationInFrames - 14} volume={0.50} durationInFrames={14} />

      <div style={{ position: "absolute", inset: 0, transform: `translateX(${enterPanX}px)` }}>
        <div style={{ position: "absolute", top: 106, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 24 }}>
          <SketchPillTag text="BÍ MẬT CHO DÂN CODE · COMPILER + VERIFIER" icon={<Terminal size={22} color="#0F766E" strokeWidth={2.8} />} bg="#ECFDF5" textColor="#047857" borderColor="#059669" enterFrame={4} rotate={-1.2} fontSize={21} />
        </div>

        {/* 2-Column Architecture Flow: Claude AI + Lean 4 Type Checker */}
        <div style={{ position: "absolute", top: 195, left: 52, right: 52, display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 24 }}>
          {/* AI Generator Node (Official Claude Starburst #D97757) */}
          <div style={{ position: "relative", width: 290, padding: "20px 16px", textAlign: "center" }}>
            <CrossHatchShadow borderRadius={20} offsetX={9} offsetY={9} />
            <div style={{ position: "absolute", inset: 0, background: "#FFF4EE", border: "3.5px solid #D97757", borderRadius: 20, filter: "url(#sketch-boil)" }} />
            <div style={{ position: "relative", zIndex: 2 }}>
              <Img src={staticFile("riemann/icon_logos_claude-icon.svg")} style={{ width: 54, height: 54, margin: "0 auto" }} />
              <div style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 24, fontWeight: 900, color: "#0F172A", marginTop: 8 }}>Claude AI</div>
              <div style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 15, fontWeight: 800, color: "#D97757" }}>SINH Ý TƯỞNG</div>
            </div>
          </div>

          <SketchPillTag text="+ BẮT TAY +" icon={<Zap size={20} color="#D9483B" strokeWidth={2.8} />} bg="#FFFDF6" textColor="#1E293B" borderColor="#1E293B" enterFrame={fCompiler - 14} rotate={-2} fontSize={20} />

          {/* Lean 4 / Rust Verifier Compiler Node */}
          <div style={{ position: "relative", width: 320, padding: "20px 16px", textAlign: "center" }}>
            <CrossHatchShadow borderRadius={20} offsetX={9} offsetY={9} />
            <div style={{ position: "absolute", inset: 0, background: "#ECFDF5", border: "3.5px solid #059669", borderRadius: 20, filter: "url(#sketch-boil)" }} />
            <div style={{ position: "relative", zIndex: 2 }}>
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 12 }}>
                <CheckCircle2 size={44} color="#059669" strokeWidth={2.8} />
                <Img src={staticFile("riemann/icon_logos_rust.svg")} style={{ width: 42, height: 42 }} />
              </div>
              <div style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 24, fontWeight: 900, color: "#0F172A", marginTop: 8 }}>Lean 4 Compiler</div>
              <div style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 15, fontWeight: 800, color: "#047857" }}>UNIT TEST TỨC THÌ</div>
            </div>
          </div>
        </div>

        <PinboardRedString x1={338} y1={275} x2={720} y2={275} startFrame={fCompiler - 12} durationFrames={14} sag={28} zIndex={34} />

        {/* Paper-Tear X-Ray Kernel Compiler Box + Rolling Trial Velocity Odometer */}
        <div style={{ position: "absolute", top: 430, left: 60, zIndex: 22 }}>
          <CodeWaterfallOdometer
            label="SỐ LẦN TỰ THỬ SAI & KIỂM ĐỊNH"
            fromValue={1000}
            toValue={1000000}
            rollStartFrame={fLean + 20}
            rollEndFrame={fMillion}
            codeLines={COMPILER_CODE_LINES}
            waterfallWidth={580}
            waterfallBaseHeight={350}
            accentTag="COMPILER + UNIT TEST = 0% ẢO GIÁC"
          />
        </div>

        {/* Right Margin Slashed Hallucination + Trial Badge */}
        <div style={{ position: "absolute", top: 530, right: 56, display: "flex", flexDirection: "column", alignItems: "center", gap: 26, zIndex: 26 }}>
          <SketchCrossOutBadge text="ẢO GIÁC AI" enterFrame={fHallucination - 8} slashFrame={fSlash} />
          <SketchPillTag text="0% HALLUCINATION" icon={<ShieldCheck size={21} color="#059669" strokeWidth={2.8} />} bg="#ECFDF5" textColor="#047857" borderColor="#059669" enterFrame={fSlash + 6} rotate={2} fontSize={20} />
          <SketchServerRack enterFrame={fCompiler} size={110} />
        </div>

        <div style={{ position: "absolute", top: 1095, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 24 }}>
          <TactileBubble text="Tự thử sai hàng triệu lần — không thể bịa đáp án sai!" icon={<GitBranch size={24} color="#0F766E" strokeWidth={2.8} />} enterFrame={fMillion - 18} rotate={-1.2} />
        </div>
      </div>

      <PagePeelTransition startFrame={scene.durationInFrames - 14} durationFrames={14} />
    </FullBleedTactileStage>
  );
};

// ============================================================================
// SCENE 9 (4793..5494f, 701f): HILBERT ANSWER + FOLLOW DUYVIBECODING + DISCORD CTA!
// ============================================================================
export const Scene09RecapCtaDiscord: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fKnow = atWord(scene, "Chúng", 0.18);
  const fNotHuman = atWord(scene, "không", 0.31);
  const fFollow = atWord(scene, "theo", 0.53);
  const fDiscord = atWord(scene, "Discord", 0.74);
  const fLink = atWord(scene, "link", 0.79);
  const fDiscuss = atWord(scene, "mổ", 0.84);

  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;
  const enterPanX = interpolate(frame, [0, 14], [1080, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  // Smooth Horizontal Pinboard Whip-Pan right on "Hãy nhấn theo dõi Duyvibecoding..."
  const ctaPan = interpolate(frame, [fFollow - 12, fFollow + 10], [0, -1080], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const worldX = enterPanX + ctaPan;

  const followCardPop = spring({ frame: Math.max(0, frame - (fFollow - 6)), fps, config: { damping: 12, stiffness: 210 } });
  const discordCardPop = spring({ frame: Math.max(0, frame - (fDiscord - 12)), fps, config: { damping: 12, stiffness: 205 } });
  const followClick = frame >= fFollow + 16;
  const stepWobble = Math.sin(Math.floor(frame / 3) * 1.6) * 0.65;

  return (
    <FullBleedTactileStage
      words={scene.words}
      highlightWords={{
        hilbert: "teal",
        biết: "teal",
        singularity: "gold",
        duyvibecoding: "coral",
        ai: "teal",
        repo: "teal",
        discord: "teal",
        code: "coral",
        tool: "gold",
      }}
      videoProgress={videoProg}
      groundY={1468}
      cameraPanX={worldX}
    >
      <SfxCue name="washi_tape" from={8} volume={0.46} durationInFrames={14} />
      <SfxCue name="brass_bell_ping" from={fKnow} volume={0.46} durationInFrames={24} />
      <SfxCue name="sub_ink_drop" from={fNotHuman} volume={0.48} durationInFrames={18} />
      <SfxCue name="reel_rewind" from={fFollow - 12} volume={0.52} durationInFrames={18} />
      <SfxCue name="washi_tape" from={fFollow} volume={0.48} durationInFrames={14} />
      <SfxCue name="mouse_click" from={fFollow + 16} volume={0.48} durationInFrames={10} />
      <SfxCue name="brass_bell_ping" from={fFollow + 18} volume={0.44} durationInFrames={22} />
      <SfxCue name="washi_tape" from={fDiscord - 10} volume={0.50} durationInFrames={14} />
      <SfxCue name="pin_tack" from={fDiscord - 2} volume={0.50} durationInFrames={14} />
      <SfxCue name="red_pen_circle" from={fLink} volume={0.52} durationInFrames={20} />
      <SfxCue name="ink_scratch_short" from={fDiscuss} volume={0.44} durationInFrames={12} />
      <SfxCue name="outro_chord" from={scene.durationInFrames - 46} volume={0.44} durationInFrames={44} />

      <div style={{ position: "absolute", top: 0, left: 0, width: 2160, height: 1920, transform: `translateX(${worldX}px)` }}>
        {/* ZONE 9A: HILBERT ANSWER & PHILOSOPHICAL TWIST */}
        <div style={{ position: "absolute", top: 0, left: 0, width: 1080, height: 1920 }}>
          <div style={{ position: "absolute", top: 108, left: 0, right: 0, display: "flex", justifyContent: "center", zIndex: 22 }}>
            <SketchPillTag text="CÂU TRẢ LỜI SAU 167 NĂM" icon={<Sparkles size={21} color="#059669" strokeWidth={2.8} />} bg="#ECFDF5" textColor="#047857" borderColor="#059669" enterFrame={4} rotate={-1.2} fontSize={21} />
          </div>

          <div style={{ position: "absolute", top: 205, left: 56, right: 56, display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 22 }}>
            <RealPhotoPolaroid src="riemann/hilbert_grave.jpg" name="David Hilbert · 1943" role="“Chúng ta sẽ biết”" badge="DONE" badgeColor="#059669" width={435} photoHeight={340} rotate={-2.4} enterFrame={6} tapeTone="teal" showPaperclip={true} objectPosition="center center" />

            <div style={{ width: 470, display: "flex", flexDirection: "column", gap: 22, alignItems: "center" }}>
              <BigPunchWord text="ĐÃ BIẾT." color="#059669" strokeColor="#1E293B" fontSize={86} enterFrame={fKnow - 4} rotate={2} />
              <div style={{ position: "relative", padding: "22px 24px", width: "100%" }}>
                <CrossHatchShadow borderRadius={20} offsetX={9} offsetY={9} />
                <div style={{ position: "absolute", inset: 0, background: "#FEF2F2", border: "3.4px solid #D9483B", borderRadius: 20, filter: "url(#sketch-boil)" }} />
                <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", gap: 14 }}>
                  <Img src={staticFile("riemann/icon_logos_claude-icon.svg")} style={{ width: 44, height: 44, flexShrink: 0 }} />
                  <div style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 25, fontWeight: 900, color: "#0F172A", lineHeight: 1.25 }}>
                    Nhưng người giải lại{" "}
                    <span style={{ color: "#D9483B" }}>không phải con người!</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <PinboardRedString x1={475} y1={355} x2={615} y2={520} startFrame={fNotHuman} durationFrames={14} sag={28} zIndex={34} />

          <div style={{ position: "absolute", top: 830, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 24, zIndex: 24 }}>
            <SketchSingularityVortex size={190} enterFrame={fNotHuman + 20} />
            <TactileBubble text="Singularity đã thực sự bắt đầu chưa?" icon={<HelpCircle size={25} color="#D97706" strokeWidth={2.8} />} enterFrame={fNotHuman + 30} rotate={-1.2} />
          </div>
        </div>

        {/* ZONE 9B: FOLLOW @DUYVIBECODING + JOIN SERVER DISCORD CTA! */}
        <div style={{ position: "absolute", top: 0, left: 1080, width: 1080, height: 1920 }}>
          {/* Top Pure Creator Follow Card */}
          <div style={{ position: "absolute", top: 112, left: 68, right: 68, padding: "26px 32px", transform: `scale(${Math.max(0.01, followCardPop)}) rotate(${-1.4 + stepWobble}deg)`, opacity: followCardPop, zIndex: 24 }}>
            <CrossHatchShadow borderRadius={26} offsetX={12} offsetY={12} />
            <div style={{ position: "absolute", inset: -3, borderRadius: 26, border: "2.2px solid #D9483B", opacity: 0.42, filter: "url(#sketch-boil-ghost)" }} />
            <div style={{ position: "absolute", inset: 0, background: "#FFFDF6", border: "3.8px solid #1E293B", borderRadius: 26, filter: "url(#sketch-boil)" }} />
            <div style={{ position: "absolute", top: -18, left: 60, zIndex: 8 }}><WashiTapeStrip width={120} height={28} rotate={-8} tone="coral" enterFrame={fFollow} /></div>
            <div style={{ position: "absolute", top: -20, right: 64, zIndex: 8 }}><SketchPaperclip size={54} rotate={18} /></div>

            <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 18 }}>
              <div>
                <div style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 40, fontWeight: 900, color: "#0F172A", letterSpacing: -0.6 }}>
                  Duyvibecoding
                </div>
                <div style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 19, fontWeight: 800, color: "#475569", marginTop: 2 }}>
                  Tin AI nóng hổi · Repo GitHub đỉnh nhất
                </div>
                <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                  <div style={{ padding: "5px 12px", borderRadius: 10, background: "#FFF4EE", border: "2px solid #D97757", display: "flex", alignItems: "center", gap: 6, fontFamily: EDITORIAL_FONTS.mono, fontSize: 15, fontWeight: 900, color: "#9A3412" }}>
                    <Img src={staticFile("riemann/icon_logos_claude-icon.svg")} style={{ width: 18, height: 18 }} /> AI NEWS
                  </div>
                  <div style={{ padding: "5px 12px", borderRadius: 10, background: "#ECFDF5", border: "2px solid #059669", display: "flex", alignItems: "center", gap: 6, fontFamily: EDITORIAL_FONTS.mono, fontSize: 15, fontWeight: 900, color: "#047857" }}>
                    <Img src={staticFile("riemann/icon_logos_github-icon.svg")} style={{ width: 18, height: 18 }} /> TOP REPOS
                  </div>
                </div>
              </div>

              <div
                style={{
                  padding: "14px 24px",
                  borderRadius: 18,
                  background: followClick ? "#059669" : "#D9483B",
                  border: "3.4px solid #1E293B",
                  boxShadow: "4px 4px 0 #1E293B",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  color: "#FFFFFF",
                  fontFamily: EDITORIAL_FONTS.sans,
                  fontSize: 22,
                  fontWeight: 900,
                  transform: followClick ? "scale(1.06)" : "scale(1)",
                  filter: "url(#sketch-boil-soft)",
                  flexShrink: 0,
                }}
              >
                {followClick ? <BellRing size={22} /> : <UserPlus size={22} />}
                {followClick ? "ĐÃ THEO DÕI!" : "THEO DÕI"}
              </div>
            </div>
          </div>

          {/* OFFICIAL DISCORD SERVER INVITE & COMMUNITY DISCUSSION CARD */}
          <div style={{ position: "absolute", top: 438, left: 68, right: 68, padding: "28px 32px", transform: `scale(${Math.max(0.01, discordCardPop)}) rotate(${1.2 + stepWobble}deg)`, opacity: discordCardPop, zIndex: 25 }}>
            <CrossHatchShadow borderRadius={28} offsetX={13} offsetY={13} />
            <div style={{ position: "absolute", inset: -3, borderRadius: 28, border: "2.4px solid #5865F2", opacity: 0.45, filter: "url(#sketch-boil-ghost)" }} />
            <div style={{ position: "absolute", inset: 0, background: "#1E222E", border: "4px solid #1E293B", borderRadius: 28, filter: "url(#sketch-boil)" }} />
            <div style={{ position: "absolute", top: -18, left: "50%", transform: "translateX(-50%)", zIndex: 9 }}>
              <WashiTapeStrip width={145} height={32} rotate={-4} tone="teal" enterFrame={fDiscord - 4} />
            </div>

            <div style={{ position: "relative", zIndex: 2 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <div style={{ width: 82, height: 82, borderRadius: 22, background: "#EEF0FF", border: "3px solid #5865F2", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Img src={staticFile("riemann/icon_logos_discord-icon.svg")} style={{ width: 52, height: 52 }} />
                  </div>
                  <div>
                    <div style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 16, fontWeight: 900, color: "#818CF8", letterSpacing: 0.6 }}>
                      SERVER DISCORD CỘNG ĐỒNG
                    </div>
                    <div style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 33, fontWeight: 900, color: "#FFFFFF", marginTop: 2 }}>
                      Duyvibecoding × ZoZ Lab
                    </div>
                  </div>
                </div>
                <div style={{ padding: "8px 14px", borderRadius: 14, background: "#059669", color: "#FFFFFF", fontFamily: EDITORIAL_FONTS.mono, fontSize: 16, fontWeight: 900, display: "flex", alignItems: "center", gap: 7 }}>
                  <Users size={18} /> ONLINE
                </div>
              </div>

              {/* Authentic Server Channels Inside Community Card */}
              <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { icon: <Flame size={19} color="#FB7185" />, ch: "top-repo-hot", desc: "Cập nhật GitHub repo & AI chấn động mỗi ngày" },
                  { icon: <Cpu size={19} color="#34D399" />, ch: "top-agent-skills", desc: "Chia sẻ tool hay, agent skills & workflow thực chiến" },
                  { icon: <MessageSquare size={19} color="#38BDF8" />, ch: "hoi-dap-vibe-coding", desc: "Cùng anh em mổ xẻ code & trao đổi trực tiếp!" },
                ].map((row) => (
                  <div key={row.ch} style={{ background: "#2A3040", borderRadius: 14, padding: "12px 16px", border: "1.5px solid #3B445C", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Hash size={18} color="#94A3B8" />
                      {row.icon}
                      <span style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 18, fontWeight: 900, color: "#F8FAFC" }}>{row.ch}</span>
                    </div>
                    <span style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 16, fontWeight: 700, color: "#CBD5E1" }}>{row.desc}</span>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 20, paddingTop: 14, borderTop: "1.5px dashed #3B445C", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 22, fontWeight: 900, color: "#FBBF24" }}>
                  VÀO SERVER TRAO ĐỔI CÙNG TỤI MÌNH!
                </span>
                <span style={{ padding: "8px 18px", borderRadius: 12, background: "#5865F2", color: "#FFFFFF", fontFamily: EDITORIAL_FONTS.mono, fontSize: 18, fontWeight: 900 }}>
                  LINK BÊN DƯỚI ↓
                </span>
              </div>
            </div>
          </div>

          {/* Detective Red String + Red Pen Circle Tightly Around "LINK BÊN DƯỚI ↓" */}
          <PinboardRedString x1={540} y1={375} x2={540} y2={445} startFrame={fDiscord - 4} durationFrames={10} sag={18} zIndex={34} />
          <ForensicRedPenCircle x={720} y={760} width={250} height={64} startFrame={fLink} durationFrames={14} color="#DC2626" />
          <SketchArrow d="M 845 848 Q 740 935, 560 985" tipX={560} tipY={985} tipAngle={165} startFrame={fDiscuss} color="#D9483B" strokeWidth={5.5} />

          <div style={{ position: "absolute", top: 1005, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, zIndex: 26 }}>
            <SketchPillTag text="MỔ XẺ CODE · CHIA SẺ TOOL · TRAO ĐỔI MỖI NGÀY!" icon={<Sparkles size={22} color="#5865F2" strokeWidth={2.8} />} bg="#EEF0FF" textColor="#3730A3" borderColor="#5865F2" enterFrame={fDiscuss - 6} rotate={-1.1} fontSize={21} />
            <TactileBubble text="Hẹn gặp anh em trong server Discord nhé!" icon={<MessageSquare size={24} color="#059669" strokeWidth={2.8} />} enterFrame={fDiscuss + 16} rotate={1.2} />
          </div>
          <div style={{ position: "absolute", top: 1205, left: 74, zIndex: 20 }}>
            <SketchServerRack enterFrame={fDiscord} size={105} />
          </div>
          <div style={{ position: "absolute", top: 1225, right: 72, zIndex: 24 }}>
            <SketchShockBurst enterFrame={fLink} size={96} color="#5865F2" />
          </div>
        </div>
      </div>
    </FullBleedTactileStage>
  );
};
