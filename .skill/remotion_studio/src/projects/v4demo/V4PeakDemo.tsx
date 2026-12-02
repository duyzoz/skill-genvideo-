import React from "react";
import { Audio, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import timelineData from "./timeline.json";
import {
  atPct,
  atWord,
  DuyGemProfessor,
  EDITORIAL_COLORS,
  EDITORIAL_FONTS,
  EditorialDesktopStage,
  EditorialDockItem,
  EditorialHeader,
  LiveCodeToLivePreview,
  SceneData,
} from "../../components/Shared";
import { EditorialIconTile } from "../../components/StudioIcons";
import { KineticWebCard } from "../../components/KineticMedia";
import { CascadePopSfx, SfxCue } from "../../components/Sfx";

const SCENES = timelineData.scenes as SceneData[];
const TOTAL_FRAMES = timelineData.totalFrames;

// Liquid Glass Persistent Dock: Tile #0 ALWAYS Gemini ✦; Tiles #1..#4 = real Iconify / Lucide icons!
const V4_DOCK_ITEMS: EditorialDockItem[] = [
  { id: "gemini", iconKind: "gemini", bg: "linear-gradient(145deg, rgba(239,246,255,0.92), rgba(237,233,254,0.88))", ring: "#6366F1" },
  {
    id: "security",
    lucideNode: <ShieldAlert size={38} color="#D9483B" strokeWidth={2.3} />,
    bg: "linear-gradient(145deg, rgba(255,245,245,0.92), rgba(254,226,226,0.88))",
    ring: "#D9483B",
  },
  {
    id: "rust",
    svgSrc: "v3demo/icon_logos_rust.svg",
    bg: "linear-gradient(145deg, rgba(255,247,237,0.92), rgba(255,237,213,0.88))",
    ring: "#EA580C",
  },
  {
    id: "android",
    svgSrc: "v3demo/icon_logos_android-icon.svg",
    bg: "linear-gradient(145deg, rgba(240,253,244,0.92), rgba(220,252,231,0.88))",
    ring: "#16A34A",
  },
  {
    id: "cloudflare",
    svgSrc: "v3demo/icon_logos_cloudflare-icon.svg",
    bg: "linear-gradient(145deg, rgba(255,251,235,0.92), rgba(254,243,199,0.88))",
    ring: "#D97706",
  },
];

// ============================================================================
// TAB 1 (Dock #0 — Gemini): Video #4 Split-Tree Hub + Official Iconify Logos + Ruler DuyGem
// ============================================================================
const Tab01EditorialHub: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fWin = atWord(scene, "Windows", 0.30);
  const fLin = atWord(scene, "Linux", 0.42);
  const fAnd = atWord(scene, "Android", 0.50);
  const fDis = atWord(scene, "Discord", 0.60);
  const fCf = atWord(scene, "Cloudflare", 0.70);

  const hubPop = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 14, stiffness: 190 } });
  const wireProg = interpolate(frame, [fWin - 8, fCf + 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const brands = [
    { name: "Windows", svg: "v3demo/icon_logos_microsoft-windows-icon.svg", x: 110, y: 610, tone: "white" as const, at: fWin },
    { name: "Linux", svg: "v3demo/icon_logos_linux-tux.svg", x: 280, y: 610, tone: "sage" as const, at: fLin },
    { name: "Android", svg: "v3demo/icon_logos_android-icon.svg", x: 450, y: 610, tone: "white" as const, at: fAnd },
    { name: "Discord", svg: "v3demo/icon_logos_discord-icon.svg", x: 620, y: 610, tone: "sage" as const, at: fDis },
    { name: "Cloudflare", svg: "v3demo/icon_logos_cloudflare-icon.svg", x: 790, y: 610, tone: "honey" as const, at: fCf },
  ];

  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  return (
    <EditorialDesktopStage
      projectLabel="Why Big Tech → Rust"
      windowUrl="duyvibecoding.studio / rust-migration / overview"
      windowStatus="CHƯƠNG 1/4"
      dockItems={V4_DOCK_ITEMS}
      activeDockIndex={0}
      prevDockIndex={0}
      maxVisitedIndex={0}
      words={scene.words}
      sceneDurationFrames={scene.durationInFrames}
      expandOnEnter={true}
      minimizeOnExit={true}
      dockMascotMood="happy"
      videoProgress={videoProg}
    >
      <CascadePopSfx frames={brands.map((b) => b.at)} startIndex={1} volume={0.34} />
      <SfxCue name="pen_tap" from={fWin + 6} volume={0.36} durationInFrames={10} />
      <SfxCue name="pen_tap" from={fDis + 4} volume={0.36} durationInFrames={10} />

      <EditorialHeader kicker="XU HƯỚNG HẠ TẦNG 2026" line1="Cả Big Tech" line2="đổ xô sang Rust!" enterFrame={10} />

      <svg width="908" height="720" viewBox="0 0 908 720" style={{ position: "absolute", left: 42, top: 200, pointerEvents: "none" }}>
        {brands.map((b, i) => {
          const p = interpolate(frame, [b.at - 6, b.at + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const cx = b.x;
          const pathD = `M 450 220 C 450 320, ${cx} 290, ${cx} 395`;
          const len = 420;
          return (
            <g key={b.name}>
              <path
                d={pathD}
                fill="none"
                stroke={i % 2 === 0 ? "#122B24" : "#D9483B"}
                strokeWidth="3"
                strokeDasharray={len}
                strokeDashoffset={len * (1 - p)}
                opacity={0.78}
              />
              {p > 0.8 && <circle cx={cx} cy={395} r="5.5" fill={i % 2 === 0 ? "#122B24" : "#D9483B"} />}
            </g>
          );
        })}
        <line x1="80" y1="305" x2={80 + 740 * wireProg} y2="305" stroke="rgba(18,43,36,0.14)" strokeWidth="1.5" strokeDasharray="6 6" />
      </svg>

      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 280,
          transform: `translateX(-50%) scale(${hubPop})`,
          background: "#FFFFFF",
          borderRadius: 28,
          border: "2px solid #D4DDD8",
          boxShadow: "0 18px 42px rgba(18, 43, 36, 0.10)",
          padding: 12,
          zIndex: 14,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22, background: EDITORIAL_COLORS.forest, borderRadius: 20, padding: "20px 36px" }}>
          <div style={{ width: 78, height: 78, borderRadius: 20, background: "#FFF7ED", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Img src={staticFile("v3demo/icon_logos_rust.svg")} style={{ width: 54, height: 54, objectFit: "contain" }} />
          </div>
          <div>
            <div style={{ fontSize: 32, fontWeight: 900, color: "#FFFFFF", letterSpacing: -0.5 }}>RUST LANG</div>
            <div style={{ fontSize: 19, fontWeight: 700, color: "#F4D182", marginTop: 3 }}>NGÔN NGỮ HỆ THỐNG THẾ HỆ MỚI</div>
          </div>
        </div>
      </div>

      {brands.map((b) => {
        const pop = spring({ frame: Math.max(0, frame - b.at), fps, config: { damping: 13, stiffness: 200 } });
        return (
          <div key={b.name} style={{ position: "absolute", left: 42 + b.x - 62, top: b.y, width: 124, zIndex: 16 }}>
            <EditorialIconTile svgSrc={b.svg} title={b.name} tone={b.tone} size={104} scale={pop} opacity={pop} />
          </div>
        );
      })}

      <DuyGemProfessor
        scale={0.58}
        waypoints={[
          { frame: 0, x: 210, y: 925, mood: "teaching", prop: "ruler", aimAt: { x: 495, y: 360 }, tapPulse: true },
          { frame: fWin, x: 310, y: 925, mood: "teaching", prop: "ruler", aimAt: { x: 240, y: 660 }, tapPulse: true },
          { frame: fDis, x: 690, y: 925, mood: "proud", prop: "pointer", aimAt: { x: 740, y: 660 }, tapPulse: true },
        ]}
      />
    </EditorialDesktopStage>
  );
};

// ============================================================================
// TAB 2 (Dock #1 — Security): 0.0px CDP DOM-Exact Highlighted Chromium 70% Proof + Pie Chart!
// ============================================================================
const Tab02DomEvidence: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f70 = atWord(scene, "70", 0.34);
  const fCpp = atWord(scene, "C++", 0.68);
  const stampPop = spring({ frame: Math.max(0, frame - fCpp), fps, config: { damping: 12, stiffness: 200 } });
  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  return (
    <EditorialDesktopStage
      projectLabel="Why Big Tech → Rust"
      windowUrl="chromium.org / chromium-security / memory-safety"
      windowStatus="CHƯƠNG 2/4 · DOM VERIFIED"
      dockItems={V4_DOCK_ITEMS}
      activeDockIndex={1}
      prevDockIndex={0}
      maxVisitedIndex={1}
      words={scene.words}
      sceneDurationFrames={scene.durationInFrames}
      expandOnEnter={true}
      minimizeOnExit={true}
      dockMascotMood="shocked"
      videoProgress={videoProg}
    >
      <SfxCue name="brush_stroke" from={f70} volume={0.44} durationInFrames={22} />
      <SfxCue name="pen_tap" from={f70 + 10} volume={0.38} durationInFrames={10} />
      <SfxCue name="success_chime" from={fCpp} volume={0.36} durationInFrames={24} />

      <EditorialHeader kicker="DẪN CHỨNG BẢO MẬT THẬT" line1="~70% lỗ hổng đến từ" line2="lỗi bộ nhớ C & C++" enterFrame={10} />

      <div style={{ marginTop: 26, display: "flex", justifyContent: "center" }}>
        <KineticWebCard
          src="v3demo/evidence_chromium_70.png"
          sourceDomain="chromium.org/Home/chromium-security/memory-safety"
          sourceTag="DOM VERIFIED · 0px DRIFT"
          width={880}
          height={580}
          enterFrame={12}
          durationFrames={scene.durationInFrames}
          darkChrome={true}
          objectFit="contain"
          objectPosition="center center"
          zoomFrom={1.02}
          zoomTo={1.14}
          panXFrom={0}
          panXTo={-2}
          panYFrom={0}
          panYTo={-2}
          origin="32% 38%"
          tiltYStart={-6}
          tiltYEnd={2}
          borderColor="#D9483B"
          highlights={[{ xPct: 10.7, yPct: 32.14, wPct: 36.51, hPct: 2.44, color: "rgba(250, 204, 21, 0.65)", atFrame: f70 }]}
        />
      </div>

      <div
        style={{
          marginTop: 28,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#F5F8F6",
          border: "2px solid #C8D9D0",
          borderRadius: 20,
          padding: "18px 26px",
          transform: `translateY(${interpolate(stampPop, [0, 1], [18, 0])}px)`,
          opacity: Math.max(0.25, stampPop),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <ShieldAlert size={34} color="#D9483B" strokeWidth={2.4} />
          <div>
            <div style={{ fontSize: 22, fontWeight: 900, color: "#122B24" }}>Use-After-Free (36.1%) + Memory Unsafety (32.9%)</div>
            <div style={{ fontSize: 17, fontWeight: 700, color: "#64748B" }}>Khớp báo cáo MSRC Microsoft & 912 lỗi nghiêm trọng trên Chromium</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 18px", borderRadius: 12, background: "#122B24", color: "#FFFFFF", fontSize: 18, fontWeight: 900, whiteSpace: "nowrap" }}>
          <CheckCircle2 size={20} color="#56E6A5" />
          ĐÃ XÁC THỰC
        </div>
      </div>

      <DuyGemProfessor
        scale={0.56}
        waypoints={[
          { frame: 0, x: 785, y: 310, mood: "thinking", prop: "magnifier", aimAt: { x: 380, y: 420 } },
          { frame: f70, x: 790, y: 540, mood: "shocked", alert: true, prop: "pointer", aimAt: { x: 420, y: 460 }, tapPulse: true },
          { frame: fCpp, x: 780, y: 740, mood: "teaching", prop: "ruler", aimAt: { x: 420, y: 615 }, tapPulse: true },
        ]}
      />
    </EditorialDesktopStage>
  );
};

// ============================================================================
// TAB 3 (Dock #2 — Rust): VIDEO #5 PEAK `LiveCodeToLivePreview` — Borrow Checker Live Simulation!
// ============================================================================
const Tab03LiveCodePreview: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const fBlock = atWord(scene, "chặn", 0.30);
  const fFast = atWord(scene, "C++", 0.62);
  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  return (
    <EditorialDesktopStage
      projectLabel="Why Big Tech → Rust"
      windowUrl="rustc / borrow-checker / main.rs"
      windowStatus="CHƯƠNG 3/4 · LIVE COMPILER"
      dockItems={V4_DOCK_ITEMS}
      activeDockIndex={2}
      prevDockIndex={1}
      maxVisitedIndex={2}
      words={scene.words}
      sceneDurationFrames={scene.durationInFrames}
      expandOnEnter={true}
      minimizeOnExit={true}
      dockMascotMood="cool"
      videoProgress={videoProg}
    >
      <SfxCue name="pen_tap" from={fBlock + 6} volume={0.36} durationInFrames={10} />

      <EditorialHeader kicker="CƠ CHẾ ĐỘC QUYỀN RUST" line1="Borrow Checker:" line2="Chặn bug lúc compile!" enterFrame={10} />

      <LiveCodeToLivePreview
        filename="main.rs · rustc 1.85"
        topBadges={["Borrow Checker", "<Zero GC />"]}
        codeLines={[
          { text: "let data = vec![1, 2, 3];", color: "#93C5FD", atFrame: 12 },
          { text: "let owner = data; // move ownership", color: "#FDE047", atFrame: 28 },
          { text: "println!(\"{:?}\", data); // ← E0382 BLOCKED!", color: "#FCA5A5", atFrame: Math.max(44, fBlock - 14) },
          { text: "// ✓ Compiled: Native C++ Speed · 0 GC!", color: "#56E6A5", atFrame: fFast - 10 },
        ]}
        triggerActionFrame={fBlock}
        triggerTransformFrame={fFast}
        previewLabelBefore="E0382: Chặn Use-After-Free!"
        previewLabelAfter="Tốc độ C++ · 0 Garbage Collector"
        equationFooter="compile-time safety = 0 runtime crash"
      />

      <DuyGemProfessor
        scale={0.54}
        waypoints={[
          { frame: 0, x: 830, y: 295, mood: "cool", prop: "pointer", aimAt: { x: 450, y: 420 }, tapPulse: true },
          { frame: fFast, x: 835, y: 745, mood: "proud", prop: "ruler", aimAt: { x: 480, y: 760 }, tapPulse: true },
        ]}
      />
    </EditorialDesktopStage>
  );
};

// ============================================================================
// TAB 4 (Dock #3 — Android): DOM-Exact Google Blog (<20%) + Video #4 Analog Gauge & 1.000x KPI!
// ============================================================================
const Tab04GoogleGauge: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f20 = atWord(scene, "20", 0.34);
  const f1000 = atPct(scene, 0.52);

  const dialP = spring({ frame: Math.max(0, frame - f20), fps, config: { damping: 14, stiffness: 130 } });
  const kpiP = spring({ frame: Math.max(0, frame - f1000), fps, config: { damping: 13, stiffness: 190 } });
  const needleAngle = interpolate(dialP, [0, 1], [72, -74]);
  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  return (
    <EditorialDesktopStage
      projectLabel="Why Big Tech → Rust"
      windowUrl="security.googleblog.com / rust-in-android-2025"
      windowStatus="CHƯƠNG 4/4 · GOOGLE DATA"
      dockItems={V4_DOCK_ITEMS}
      activeDockIndex={3}
      prevDockIndex={2}
      maxVisitedIndex={3}
      words={scene.words}
      sceneDurationFrames={scene.durationInFrames}
      expandOnEnter={true}
      minimizeOnExit={false}
      dockMascotMood="proud"
      videoProgress={videoProg}
    >
      <SfxCue name="brush_stroke" from={f20} volume={0.44} durationInFrames={22} />
      <SfxCue name="meter_rev" from={f20 + 4} volume={0.34} durationInFrames={28} />
      <SfxCue name="impact_pill" from={f1000} volume={0.42} durationInFrames={18} />
      <SfxCue name="outro_chord" from={atPct(scene, 0.84)} volume={0.38} durationInFrames={42} />

      <EditorialHeader kicker="KẾT QUẢ GOOGLE CÔNG BỐ" line1="Lao dốc xuống <20%." line2="Ít lỗi hơn 1.000×" enterFrame={10} />

      <div style={{ marginTop: 22, display: "flex", justifyContent: "center" }}>
        <KineticWebCard
          src="v3demo/evidence_android_20.png"
          sourceDomain="security.googleblog.com · Rust in Android 2025"
          sourceTag="DOM VERIFIED · 2 LINES"
          width={760}
          height={507}
          enterFrame={12}
          durationFrames={scene.durationInFrames}
          darkChrome={true}
          objectFit="contain"
          objectPosition="center center"
          zoomFrom={1.03}
          zoomTo={1.16}
          origin="50% 52%"
          tiltYStart={6}
          tiltYEnd={-2}
          borderColor="#122B24"
          highlights={[
            { xPct: 59.05, yPct: 46.79, wPct: 9.11, hPct: 3.08, color: "rgba(250, 204, 21, 0.65)", atFrame: f20 },
            { xPct: 27.97, yPct: 50.13, wPct: 30.84, hPct: 3.08, color: "rgba(52, 211, 153, 0.55)", atFrame: f20 + 8 },
          ]}
        />
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 26, padding: "0 20px" }}>
        <div
          style={{
            width: 220,
            height: 220,
            borderRadius: "50%",
            background: "#F5F8F6",
            border: "5px solid #FFFFFF",
            boxShadow: "0 14px 32px rgba(18,43,36,0.10), inset 0 0 0 2px #D4DDD8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            transform: `scale(${Math.max(0.85, dialP)})`,
          }}
        >
          <svg width="204" height="204" viewBox="0 0 240 240">
            {Array.from({ length: 12 }).map((_, i) => (
              <line key={i} x1="120" y1="16" x2="120" y2={i % 3 === 0 ? "30" : "24"} stroke="#94A89F" strokeWidth={i % 3 === 0 ? "3.5" : "2.2"} strokeLinecap="round" transform={`rotate(${i * 30} 120 120)`} />
            ))}
            <g transform={`rotate(${needleAngle} 120 120)`}>
              <line x1="120" y1="124" x2="120" y2="34" stroke="#D9483B" strokeWidth="6" strokeLinecap="round" />
            </g>
            <circle cx="120" cy="120" r="10" fill="#122B24" />
            <text x="120" y="176" textAnchor="middle" fill="#122B24" fontSize="22" fontWeight="900" fontFamily={EDITORIAL_FONTS.sans}>
              76% → &lt;20%
            </text>
          </svg>
        </div>

        <div
          style={{
            flex: 1,
            background: "#FFFFFF",
            borderRadius: 24,
            border: "2px solid #D4DDD8",
            boxShadow: "0 14px 34px rgba(18,43,36,0.09)",
            padding: "24px 28px",
            transform: `translateY(${interpolate(kpiP, [0, 1], [22, 0])}px) scale(${Math.max(0.85, kpiP)})`,
            opacity: Math.max(0.25, kpiP),
          }}
        >
          <div style={{ fontSize: 19, fontWeight: 800, color: "#122B24", letterSpacing: 1 }}>MẬT ĐỘ LỖI RUST SO VỚI C++</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginTop: 6 }}>
            <span style={{ fontSize: 74, fontWeight: 900, color: "#D9483B", lineHeight: 1 }}>1.000×</span>
            <span style={{ fontSize: 22, fontWeight: 800, color: "#122B24" }}>ÍT LỖI HƠN</span>
          </div>
          <div style={{ marginTop: 12, height: 18, borderRadius: 9, background: "#EAF0EC", overflow: "hidden", padding: 3 }}>
            <div style={{ width: `${Math.max(8, 22 * dialP)}%`, height: "100%", borderRadius: 6, background: "#122B24" }} />
          </div>
        </div>
      </div>

      <DuyGemProfessor
        scale={0.55}
        waypoints={[
          { frame: 0, x: 830, y: 310, mood: "teaching", prop: "ruler", aimAt: { x: 480, y: 470 }, tapPulse: true },
          { frame: f1000, x: 835, y: 745, mood: "proud", prop: "pointer", aimAt: { x: 560, y: 840 }, tapPulse: true },
        ]}
      />
    </EditorialDesktopStage>
  );
};

export const V4PeakDemo: React.FC = () => (
  <div style={{ width: 1080, height: 1920, position: "relative", background: EDITORIAL_COLORS.creamTop }}>
    <Audio src={staticFile("v4demo/voice_only.mp3")} volume={1} />
    <Sequence from={SCENES[0].startFrame} durationInFrames={SCENES[0].durationInFrames}>
      <Tab01EditorialHub scene={SCENES[0]} />
    </Sequence>
    <Sequence from={SCENES[1].startFrame} durationInFrames={SCENES[1].durationInFrames}>
      <Tab02DomEvidence scene={SCENES[1]} />
    </Sequence>
    <Sequence from={SCENES[2].startFrame} durationInFrames={SCENES[2].durationInFrames}>
      <Tab03LiveCodePreview scene={SCENES[2]} />
    </Sequence>
    <Sequence from={SCENES[3].startFrame} durationInFrames={SCENES[3].durationInFrames}>
      <Tab04GoogleGauge scene={SCENES[3]} />
    </Sequence>
  </div>
);
