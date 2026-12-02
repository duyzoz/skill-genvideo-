import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  Award,
  Box,
  Camera,
  Check,
  CheckCircle2,
  Clapperboard,
  FileCode2,
  Film,
  Globe,
  Layers,
  Monitor,
  Music,
  ScanEye,
  Sparkles,
  Subtitles,
  Terminal,
  UserCheck,
  Wand2,
  Waves,
} from "lucide-react";
import timelineData from "./timeline.json";
import {
  atPct,
  atWord,
  AudioWaveformFrameTimeline,
  DuyGemProfessor,
  EDITORIAL_FONTS,
  EditorialDesktopStage,
  EditorialDockItem,
  EditorialHeader,
  FullRecapFlowchartMap,
  GeminiStarGlyph,
  GiantPercentLicenseBadge,
  GitHubBlurCounterHero,
  LiveCodeToLivePreview,
  SceneData,
  TypedSearchBarToTree,
} from "../../components/Shared";
import { EditorialIconTile, MacCursor } from "../../components/StudioIcons";
import { KineticWebCard } from "../../components/KineticMedia";
import { CascadePopSfx, SfxCue, TypingSfx } from "../../components/Sfx";

const TOTAL_FRAMES = timelineData.totalFrames;

// Persistent Liquid Glass Dock — Exact 1:1 mapping for all 9 chapters (Tile #0 ALWAYS Gemini ✦!)
export const REAVIDEO_DOCK: EditorialDockItem[] = [
  { id: "gemini", iconKind: "gemini", bg: "linear-gradient(145deg, rgba(239,246,255,0.92), rgba(237,233,254,0.88))", ring: "#6366F1" },
  { id: "github", svgSrc: "reavideo/icon_logos_github-icon.svg", bg: "linear-gradient(145deg, rgba(248,250,252,0.95), rgba(226,232,240,0.90))", ring: "#334155" },
  { id: "tiktok", svgSrc: "reavideo/icon_logos_tiktok-icon.svg", bg: "linear-gradient(145deg, rgba(248,250,252,0.95), rgba(241,245,249,0.90))", ring: "#0F172A" },
  {
    id: "layers",
    lucideNode: <Layers size={30} color="#6366F1" strokeWidth={2.4} />,
    bg: "linear-gradient(145deg, rgba(238,242,255,0.95), rgba(224,231,255,0.90))",
    ring: "#6366F1",
  },
  {
    id: "audio",
    lucideNode: <Waves size={30} color="#2563EB" strokeWidth={2.5} />,
    bg: "linear-gradient(145deg, rgba(239,246,255,0.95), rgba(219,234,254,0.90))",
    ring: "#2563EB",
  },
  {
    id: "magic",
    lucideNode: <Wand2 size={30} color="#D9483B" strokeWidth={2.4} />,
    bg: "linear-gradient(145deg, rgba(254,242,242,0.95), rgba(254,226,226,0.90))",
    ring: "#D9483B",
  },
  {
    id: "videomd",
    lucideNode: <FileCode2 size={30} color="#122B24" strokeWidth={2.4} />,
    bg: "linear-gradient(145deg, rgba(236,253,245,0.95), rgba(209,250,229,0.90))",
    ring: "#10B981",
  },
  {
    id: "license",
    lucideNode: <Award size={30} color="#059669" strokeWidth={2.5} />,
    bg: "linear-gradient(145deg, rgba(236,253,245,0.95), rgba(167,243,208,0.90))",
    ring: "#059669",
  },
  {
    id: "recap",
    lucideNode: <Sparkles size={30} color="#D9483B" strokeWidth={2.5} />,
    bg: "linear-gradient(145deg, rgba(255,245,245,0.95), rgba(254,226,226,0.90))",
    ring: "#D9483B",
  },
];

// ============================================================================
// SCENE 1 (Dock #0 — Gemini): GitHubBlurCounterHero (15,1k ★ trong đúng 33 ngày!)
// ============================================================================
export const Scene01StarHero: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f15k = atWord(scene, "15", 0.44);
  const fBadge = atWord(scene, "mổ", 0.68);
  const pillPop = spring({ frame: Math.max(0, frame - fBadge), fps, config: { damping: 12, stiffness: 200 } });
  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  return (
    <EditorialDesktopStage
      projectLabel="JuneYaooo/rea-video"
      windowUrl="github.com / JuneYaooo / rea-video"
      windowStatus="CHƯƠNG 1/9 · 15.1K ★"
      dockItems={REAVIDEO_DOCK}
      activeDockIndex={0}
      prevDockIndex={0}
      maxVisitedIndex={0}
      words={scene.words}
      sceneDurationFrames={scene.durationInFrames}
      expandOnEnter={false}
      minimizeOnExit={true}
      dockMascotMood="proud"
      videoProgress={videoProg}
    >
      <SfxCue name="impact_pill" from={fBadge} volume={0.44} durationInFrames={18} />
      <SfxCue name="pen_tap" from={f15k + 12} volume={0.36} durationInFrames={10} />

      <EditorialHeader kicker="TRENDSHIFT #6 REPO OF THE DAY" line1="15.055 ★ sau 1 tháng:" line2="Mổ xẻ sạch mọi video!" enterFrame={6} />

      <GitHubBlurCounterHero
        bgScreenshotSrc="reavideo/repo_rea_desktop.png"
        pillText="BÙNG NỔ CHỈ TRONG 33 NGÀY · 2.179 FORKS"
        targetNumber={15.1}
        suffix="k"
        decimals={1}
        subtitle="lập trình viên & creator đã gắn sao"
        domainCaption="JuneYaooo/rea-video · Python ≥3.10 · Apache-2.0"
        startFrame={10}
      />

      {/* 3 Video Origin Pills (Filmed / AI / Coded) */}
      <div
        style={{
          marginTop: 20,
          display: "flex",
          justifyContent: "center",
          gap: 14,
          flexWrap: "wrap",
          transform: `scale(${Math.max(0.01, pillPop)})`,
          opacity: pillPop,
        }}
      >
        {[
          { txt: "Quay Thật (Live)", bg: "#ECFDF5", bd: "#6EE7B7", fg: "#059669" },
          { txt: "Tạo Bằng AI", bg: "#F5F3FF", bd: "#C4B5FD", fg: "#6D28D9" },
          { txt: "Dựng Bằng Code", bg: "#FFF7ED", bd: "#FDBA74", fg: "#EA580C" },
        ].map((p) => (
          <div
            key={p.txt}
            style={{
              padding: "11px 22px",
              borderRadius: 999,
              background: p.bg,
              border: `2px solid ${p.bd}`,
              color: p.fg,
              fontSize: 20,
              fontWeight: 900,
              boxShadow: "0 10px 22px rgba(15, 23, 42, 0.08)",
            }}
          >
            ✓ {p.txt}
          </div>
        ))}
      </div>

      <DuyGemProfessor
        scale={0.56}
        waypoints={[
          { frame: 0, x: 775, y: 495, mood: "happy", prop: "pointer", aimAt: { x: 465, y: 500 }, tapPulse: true },
          { frame: fBadge, x: 805, y: 895, mood: "proud", prop: "ruler", aimAt: { x: 490, y: 845 }, tapPulse: true },
        ]}
      />
    </EditorialDesktopStage>
  );
};

// ============================================================================
// SCENE 2 (Dock #1 — GitHub): Author @JuneYaooo + rea_logo_dark.svg + TypedSearchBarToTree!
// ============================================================================
export const Scene02AuthorOverview: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fAuthor = atWord(scene, "JuneYaooo", 0.22);
  const authorPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14, stiffness: 190 } });
  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  return (
    <EditorialDesktopStage
      projectLabel="JuneYaooo/rea-video"
      windowUrl="github.com / JuneYaooo / rea-video · reavideo.ai"
      windowStatus="CHƯƠNG 2/9 · PYTHON CLI"
      dockItems={REAVIDEO_DOCK}
      activeDockIndex={1}
      prevDockIndex={0}
      maxVisitedIndex={1}
      words={scene.words}
      sceneDurationFrames={scene.durationInFrames}
      expandOnEnter={true}
      minimizeOnExit={true}
      dockMascotMood="teaching"
      videoProgress={videoProg}
    >
      <SfxCue name="pop_bubble" from={10} volume={0.34} durationInFrames={16} />
      <SfxCue name="pen_tap" from={fAuthor + 14} volume={0.34} durationInFrames={10} />

      <EditorialHeader kicker="DỊCH NGƯỢC MỌI VIDEO" line1="Quăng file video vào," line2="chỉ rõ cách làm lại!" enterFrame={8} />

      {/* Real Author + Official Brand Logo Card */}
      <div
        style={{
          marginTop: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
          padding: "14px 22px",
          borderRadius: 22,
          background: "#F5F8F6",
          border: "2px solid #D4DDD8",
          boxShadow: "0 12px 26px rgba(18, 43, 36, 0.08)",
          transform: `translateY(${interpolate(authorPop, [0, 1], [18, 0])}px)`,
          opacity: authorPop,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Img
            src={staticFile("reavideo/author_juneyaooo.png")}
            style={{ width: 68, height: 68, borderRadius: "50%", border: "3px solid #6366F1", objectFit: "cover" }}
          />
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 25, fontWeight: 900, color: "#122B24" }}>JuneYaooo</span>
              <span style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#6366F1" }}>@yao_june12106</span>
            </div>
            <div style={{ fontSize: 17, fontWeight: 700, color: "#475569", marginTop: 2 }}>
              Python ≥3.10 · 236 Commits · www.reavideo.ai
            </div>
          </div>
        </div>
        <Img src={staticFile("reavideo/rea_logo_dark.svg")} style={{ height: 38, width: "auto", objectFit: "contain" }} />
      </div>

      {/* Video #5 Signature: TypedSearchBarToTree */}
      <TypedSearchBarToTree
        ownerLabel="GITHUB · JUNEYAOOO / REA-VIDEO"
        typedQuery="rea-video break down video.mp4"
        cliPills={[
          { cmd: "report.html", sub: "Báo cáo học làm lại" },
          { cmd: "VIDEO.md", sub: "Chuẩn mở cho AI Agent" },
        ]}
        roles={[
          { label: "Soi Từng Cảnh", icon: <ScanEye size={34} color="#2563EB" strokeWidth={2.4} /> },
          { label: "7 Dạng Video", icon: <Layers size={34} color="#6366F1" strokeWidth={2.4} /> },
          { label: "Dịch Prompt AI", icon: <Sparkles size={34} color="#D9483B" strokeWidth={2.4} /> },
          { label: "Kế Hoạch Remake", icon: <Clapperboard size={34} color="#059669" strokeWidth={2.4} /> },
        ]}
        startFrame={14}
      />

      <DuyGemProfessor
        scale={0.54}
        waypoints={[
          { frame: 0, x: 820, y: 405, mood: "happy", prop: "pointer", aimAt: { x: 480, y: 390 }, tapPulse: true },
          { frame: atPct(scene, 0.56), x: 790, y: 995, mood: "teaching", prop: "ruler", aimAt: { x: 490, y: 825 }, tapPulse: true },
        ]}
      />
    </EditorialDesktopStage>
  );
};

// ============================================================================
// SCENE 3 (Dock #2 — TikTok): 0.0px DOM `evidence_rea_demo_verdict.png` + Real Live vs AI Proof!
// ============================================================================
export const Scene03LiveVsAiProof: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fLeft = atWord(scene, "trái", 0.25);
  const fRight = atWord(scene, "phải", 0.58);
  const pLeft = spring({ frame: Math.max(0, frame - fLeft), fps, config: { damping: 13, stiffness: 195 } });
  const pRight = spring({ frame: Math.max(0, frame - fRight), fps, config: { damping: 13, stiffness: 195 } });
  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  return (
    <EditorialDesktopStage
      projectLabel="JuneYaooo/rea-video"
      windowUrl="github.com / JuneYaooo / rea-video / README.md"
      windowStatus="CHƯƠNG 3/9 · DOM VERIFIED"
      dockItems={REAVIDEO_DOCK}
      activeDockIndex={2}
      prevDockIndex={1}
      maxVisitedIndex={2}
      words={scene.words}
      sceneDurationFrames={scene.durationInFrames}
      expandOnEnter={true}
      minimizeOnExit={true}
      dockMascotMood="shocked"
      videoProgress={videoProg}
    >
      <SfxCue name="brush_stroke" from={fLeft} volume={0.44} durationInFrames={22} />
      <SfxCue name="pop_bubble" from={fLeft + 4} volume={0.34} durationInFrames={14} />
      <SfxCue name="alert_double" from={fRight} volume={0.36} durationInFrames={16} />

      <EditorialHeader kicker="THỬ NGHIỆM SOI CLIP TIKTOK THẬT" line1="Trái: Quay điện thoại." line2="Phải: 100% AI 8 cảnh!" enterFrame={8} />

      {/* Exact 1280:780 Aspect Ratio -> 0.0px DOM Highlighter Drift! */}
      <div style={{ marginTop: 18, display: "flex", justifyContent: "center" }}>
        <KineticWebCard
          src="reavideo/evidence_rea_demo_verdict.png"
          sourceDomain="github.com/JuneYaooo/rea-video/blob/main/README.md"
          sourceTag="DOM VERIFIED · 0px DRIFT"
          width={860}
          height={568}
          enterFrame={10}
          durationFrames={scene.durationInFrames}
          darkChrome={true}
          objectFit="contain"
          objectPosition="center center"
          zoomFrom={1.02}
          zoomTo={1.12}
          origin="50% 42%"
          tiltYStart={-5}
          tiltYEnd={2}
          borderColor="#6366F1"
          highlights={[
            // Exact CDP Range.getClientRects() on "Left: a TikTok ad shot on a phone. Right: an AI remake with another product."
            { xPct: 28.86, yPct: 46.76, wPct: 42.49, hPct: 3.21, color: "rgba(250, 204, 21, 0.68)", atFrame: fLeft },
          ]}
        />
      </div>

      {/* Concrete Side-by-Side Verdict Cards + Official Juicer Shot-by-Shot Proof */}
      <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <div
          style={{
            background: "#ECFDF5",
            border: "2.5px solid #10B981",
            borderRadius: 22,
            padding: "16px 20px",
            boxShadow: "0 12px 26px rgba(16, 185, 129, 0.12)",
            transform: `translateY(${interpolate(pLeft, [0, 1], [24, 0])}px) scale(${Math.max(0.01, pLeft)})`,
            opacity: pLeft,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 16, fontWeight: 900, color: "#059669" }}>
            <Camera size={20} strokeWidth={2.6} /> BÊN TRÁI · QUAY THẬT 99%
          </div>
          <div style={{ fontSize: 25, fontWeight: 900, color: "#122B24", marginTop: 6 }}>1 bối cảnh · 2 góc máy</div>
          <div style={{ fontSize: 17, fontWeight: 700, color: "#334155", marginTop: 4 }}>11 cảnh quay tay bằng điện thoại</div>
        </div>

        <div
          style={{
            background: "#F5F3FF",
            border: "2.5px solid #7C3AED",
            borderRadius: 22,
            padding: "16px 20px",
            boxShadow: "0 12px 26px rgba(124, 58, 237, 0.14)",
            transform: `translateY(${interpolate(pRight, [0, 1], [24, 0])}px) scale(${Math.max(0.01, pRight)})`,
            opacity: pRight,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 16, fontWeight: 900, color: "#7C3AED" }}>
            <Sparkles size={20} strokeWidth={2.6} /> BÊN PHẢI · 100% VIDEO AI
          </div>
          <div style={{ fontSize: 25, fontWeight: 900, color: "#122B24", marginTop: 6 }}>8 cảnh · 3 lần tạo AI</div>
          <div style={{ fontSize: 17, fontWeight: 700, color: "#334155", marginTop: 4 }}>Xuất sẵn Prompt từng shot một!</div>
        </div>
      </div>

      <DuyGemProfessor
        scale={0.54}
        waypoints={[
          { frame: 0, x: 148, y: 490, mood: "thinking", prop: "magnifier", aimAt: { x: 470, y: 490 } },
          { frame: fRight, x: 148, y: 615, mood: "shocked", alert: true, prop: "pointer", aimAt: { x: 520, y: 490 }, tapPulse: true },
        ]}
      />
    </EditorialDesktopStage>
  );
};

// ============================================================================
// SCENE 4 (Dock #3 — Layers): Split-Tree Hub Wiring All 7 Video Production Types!
// ============================================================================
export const Scene04SevenVideoTypes: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fT1 = atPct(scene, 0.14);
  const fT2 = atPct(scene, 0.22);
  const fT3 = atPct(scene, 0.30);
  const fT4 = atPct(scene, 0.38);
  const fT5 = atPct(scene, 0.46);
  const fT6 = atPct(scene, 0.54);
  const fMix = Math.min(atWord(scene, "Remotion", 0.64), atPct(scene, 0.64));

  const hubPop = spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 14, stiffness: 190 } });
  const mixPop = spring({ frame: Math.max(0, frame - fMix), fps, config: { damping: 13, stiffness: 195 } });
  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  const types = [
    { name: "Quay Thật", sub: "12 kiểu ánh sáng", lucide: <Camera size={42} color="#059669" strokeWidth={2.2} />, tone: "white" as const, at: fT1 },
    { name: "Video AI", sub: "Dịch ngược Prompt", lucide: <Sparkles size={42} color="#7C3AED" strokeWidth={2.2} />, tone: "sage" as const, at: fT2 },
    { name: "Avatar AI", sub: "Lip-Sync & Giọng", lucide: <UserCheck size={42} color="#2563EB" strokeWidth={2.2} />, tone: "white" as const, at: fT3 },
    { name: "3D / Hoạt Hình", sub: "Blender · C4D · 2D", lucide: <Box size={42} color="#EA580C" strokeWidth={2.2} />, tone: "sage" as const, at: fT4 },
    { name: "Code / Remotion", sub: "Xuất cấu trúc UI", svg: "reavideo/icon_logos_react.svg", tone: "honey" as const, at: fT5 },
    { name: "Quay Màn Hình", sub: "Tutorial / Web Demo", lucide: <Monitor size={42} color="#122B24" strokeWidth={2.2} />, tone: "white" as const, at: fT6 },
  ];

  return (
    <EditorialDesktopStage
      projectLabel="JuneYaooo/rea-video"
      windowUrl="rea-video / classifier · 7 production pipelines"
      windowStatus="CHƯƠNG 4/9 · 7 DẠNG VIDEO"
      dockItems={REAVIDEO_DOCK}
      activeDockIndex={3}
      prevDockIndex={2}
      maxVisitedIndex={3}
      words={scene.words}
      sceneDurationFrames={scene.durationInFrames}
      expandOnEnter={true}
      minimizeOnExit={true}
      dockMascotMood="cool"
      videoProgress={videoProg}
    >
      <CascadePopSfx frames={types.map((t) => t.at)} startIndex={0} volume={0.32} />
      <SfxCue name="sparkle_ding" from={fMix} volume={0.38} durationInFrames={20} />

      <EditorialHeader kicker="PHÂN LOẠI TỪNG KHUNG HÌNH" line1="Nhận diện chuẩn 7" line2="cách dựng video!" enterFrame={8} />

      {/* Top Forest Classifier Hub */}
      <div style={{ marginTop: 18, display: "flex", justifyContent: "center", transform: `scale(${hubPop})` }}>
        <div
          style={{
            padding: "13px 28px",
            borderRadius: 18,
            background: "#122B24",
            color: "#FFFFFF",
            fontFamily: EDITORIAL_FONTS.mono,
            fontSize: 21,
            fontWeight: 900,
            boxShadow: "0 14px 30px rgba(18, 43, 36, 0.22)",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <ScanEye size={22} color="#56E6A5" />
          SHOT-BY-SHOT CLASSIFIER · 7 PIPELINES
        </div>
      </div>

      {/* 3x2 Editorial Icon Tiles */}
      <div style={{ marginTop: 26, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22, padding: "0 16px" }}>
        {types.map((t) => {
          const pop = spring({ frame: Math.max(0, frame - t.at), fps, config: { damping: 13, stiffness: 200 } });
          return (
            <div key={t.name} style={{ display: "flex", justifyContent: "center" }}>
              <EditorialIconTile
                svgSrc={"svg" in t ? t.svg : undefined}
                lucideNode={"lucide" in t ? t.lucide : undefined}
                title={t.name}
                subtitle={t.sub}
                tone={t.tone}
                size={98}
                scale={pop}
                opacity={pop}
              />
            </div>
          );
        })}
      </div>

      {/* #7 Mixed Video Banner */}
      <div
        style={{
          marginTop: 24,
          padding: "16px 24px",
          borderRadius: 20,
          background: "#122B24",
          border: "2px solid #56E6A5",
          color: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 14px 32px rgba(18, 43, 36, 0.18)",
          transform: `translateY(${interpolate(mixPop, [0, 1], [18, 0])}px)`,
          opacity: Math.max(0.15, mixPop),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Film size={28} color="#56E6A5" />
          <div>
            <div style={{ fontSize: 21, fontWeight: 900 }}>#7 Video Pha Trộn (Mixed / Edits)</div>
            <div style={{ fontSize: 16, fontWeight: 600, color: "#A7F3D0" }}>
              Đánh giá riêng từng cảnh → ghép lại chuẩn timeline gốc!
            </div>
          </div>
        </div>
        <span style={{ padding: "6px 14px", borderRadius: 12, background: "#059669", fontSize: 16, fontWeight: 900 }}>
          REMOTION READY
        </span>
      </div>

      <DuyGemProfessor
        scale={0.52}
        waypoints={[
          { frame: 0, x: 185, y: 1005, mood: "teaching", prop: "ruler", aimAt: { x: 450, y: 450 }, tapPulse: true },
          { frame: fT5, x: 785, y: 1005, mood: "proud", prop: "pointer", aimAt: { x: 490, y: 840 }, tapPulse: true },
        ]}
      />
    </EditorialDesktopStage>
  );
};

// ============================================================================
// SCENE 5 (Dock #4 — Audio): AudioWaveformFrameTimeline + Beat / SFX / BPM / SRT-ASS!
// ============================================================================
export const Scene05AudioSubtitles: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fBeat = Math.min(atWord(scene, "beat", 0.22), atPct(scene, 0.22));
  const fSfx = Math.min(atWord(scene, "âm", 0.36), atPct(scene, 0.36));
  const fBpm = Math.min(atWord(scene, "BPM", 0.50), atPct(scene, 0.50));
  const fSrt = Math.min(atWord(scene, "SRT", 0.64), atPct(scene, 0.64));
  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  const cards = [
    { icon: <Clapperboard size={28} color="#EA580C" />, title: "Nhịp Cắt Beat", sub: "Đo tốc độ cắt cảnh", at: fBeat },
    { icon: <Waves size={28} color="#2563EB" />, title: "Tách Track SFX", sub: "Chấm từng tiếng hiệu ứng", at: fSfx },
    { icon: <Music size={28} color="#7C3AED" />, title: "Đo BPM & Voice", sub: "Phân biệt giọng Thật / AI", at: fBpm },
    { icon: <Subtitles size={28} color="#059669" />, title: "Xuất SRT / ASS", sub: "Kèm màu chữ & hiệu ứng", at: fSrt },
  ];

  return (
    <EditorialDesktopStage
      projectLabel="JuneYaooo/rea-video"
      windowUrl="rea-video / audio-track · BPM · SFX · SRT / ASS"
      windowStatus="CHƯƠNG 5/9 · AUDIO & SUB"
      dockItems={REAVIDEO_DOCK}
      activeDockIndex={4}
      prevDockIndex={3}
      maxVisitedIndex={4}
      words={scene.words}
      sceneDurationFrames={scene.durationInFrames}
      expandOnEnter={true}
      minimizeOnExit={true}
      dockMascotMood="cool"
      videoProgress={videoProg}
    >
      <CascadePopSfx frames={cards.map((c) => c.at)} startIndex={1} volume={0.32} />
      <SfxCue name="pen_tap" from={fSrt} volume={0.36} durationInFrames={10} />

      <EditorialHeader kicker="BÓC TÁCH ÂM THANH & PHỤ ĐỀ" line1="Tách riêng Track SFX," line2="đo BPM & xuất SRT!" enterFrame={8} />

      <AudioWaveformFrameTimeline
        bpmLabel="AUDIO ANALYSIS · 128 BPM · SEPARATED SFX TRACK"
        chips={["VOICE: REAL / AI", "SFX TRACK", "EXPORT SRT / ASS"]}
        caption="khớp từng nhịp beat & frame"
        startFrame={10}
      />

      {/* 4 Crisp Audio/Subtitle Output Cards */}
      <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {cards.map((c) => {
          const p = spring({ frame: Math.max(0, frame - c.at), fps, config: { damping: 13, stiffness: 200 } });
          return (
            <div
              key={c.title}
              style={{
                background: "#FFFFFF",
                border: "2px solid #D4DDD8",
                borderRadius: 20,
                padding: "16px 18px",
                display: "flex",
                alignItems: "center",
                gap: 14,
                boxShadow: "0 10px 24px rgba(18, 43, 36, 0.07)",
                transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px) scale(${Math.max(0.01, p)})`,
                opacity: p,
              }}
            >
              <div style={{ width: 54, height: 54, borderRadius: 16, background: "#F5F8F6", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                {c.icon}
              </div>
              <div>
                <div style={{ fontSize: 21, fontWeight: 900, color: "#122B24" }}>{c.title}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#475569", marginTop: 2 }}>{c.sub}</div>
              </div>
            </div>
          );
        })}
      </div>

      <DuyGemProfessor
        scale={0.52}
        waypoints={[
          { frame: 0, x: 180, y: 1015, mood: "cool", prop: "pointer", aimAt: { x: 460, y: 520 }, tapPulse: true },
          { frame: fBpm, x: 785, y: 1015, mood: "happy", prop: "ruler", aimAt: { x: 520, y: 810 }, tapPulse: true },
        ]}
      />
    </EditorialDesktopStage>
  );
};

// ============================================================================
// SCENE 6 (Dock #5 — Magic): 0.0px DOM `evidence_rea_magic.png` + Slow-Motion Trick Reveal Strip!
// ============================================================================
export const Scene06MagicReveal: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fMagic = atWord(scene, "ảo", 0.24);
  const fSlow = atWord(scene, "chậm", 0.56);
  const stripPop = spring({ frame: Math.max(0, frame - fSlow + 12), fps, config: { damping: 14, stiffness: 185 } });
  const scanIdx = Math.min(5, Math.floor(interpolate(frame, [fMagic, scene.durationInFrames - 16], [0, 5.4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })));
  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  const framesList = ["F018", "F019", "F020", "F021 ★", "F022", "F023"];

  return (
    <EditorialDesktopStage
      projectLabel="JuneYaooo/rea-video"
      windowUrl="github.com / rea-video · Update 2026-11-19"
      windowStatus="CHƯƠNG 6/9 · SLOW-MO REVEAL"
      dockItems={REAVIDEO_DOCK}
      activeDockIndex={5}
      prevDockIndex={4}
      maxVisitedIndex={5}
      words={scene.words}
      sceneDurationFrames={scene.durationInFrames}
      expandOnEnter={true}
      minimizeOnExit={true}
      dockMascotMood="shocked"
      videoProgress={videoProg}
    >
      <SfxCue name="brush_stroke" from={fMagic} volume={0.44} durationInFrames={22} />
      <SfxCue name="alert_double" from={fSlow} volume={0.38} durationInFrames={16} />
      <SfxCue name="pen_tap" from={fSlow + 14} volume={0.34} durationInFrames={10} />

      <EditorialHeader kicker="CẬP NHẬT CỰC DỊ · 19/11/2026" line1="Soi từng khung hình," line2="lật tẩy mánh ảo thuật!" enterFrame={8} />

      {/* Exact 1280:780 Viewport Aspect Ratio -> 0.0px DOM Highlighter Drift! */}
      <div style={{ marginTop: 18, display: "flex", justifyContent: "center" }}>
        <KineticWebCard
          src="reavideo/evidence_rea_magic.png"
          sourceDomain="github.com/JuneYaooo/rea-video/blob/main/README.md"
          sourceTag="DOM VERIFIED · 2026-11-19"
          width={860}
          height={568}
          enterFrame={10}
          durationFrames={scene.durationInFrames}
          darkChrome={true}
          objectFit="contain"
          objectPosition="center center"
          zoomFrom={1.03}
          zoomTo={1.15}
          origin="58% 48%"
          tiltYStart={5}
          tiltYEnd={-2}
          borderColor="#D9483B"
          highlights={[
            // Exact CDP Range.getClientRects() on "finds the reveal of each trick, frame by frame with a slow-motion clip."
            { xPct: 45.58, yPct: 46.76, wPct: 38.63, hPct: 3.21, color: "rgba(250, 204, 21, 0.72)", atFrame: fMagic },
          ]}
        />
      </div>

      {/* Live Frame-by-Frame Slow-Motion Reveal Scanner Strip */}
      <div
        style={{
          marginTop: 22,
          background: "#131926",
          borderRadius: 22,
          border: "2px solid #334155",
          padding: "18px 22px",
          boxShadow: "0 18px 36px rgba(15, 23, 42, 0.22)",
          transform: `translateY(${interpolate(stripPop, [0, 1], [20, 0])}px)`,
          opacity: Math.max(0.2, stripPop),
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <span style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 17, fontWeight: 900, color: "#FDE047" }}>
            ● FRAME-BY-FRAME SCANNER · 0.25x SLOW-MOTION CLIP
          </span>
          <span style={{ padding: "4px 12px", borderRadius: 999, background: "#DC2626", color: "#FFFFFF", fontSize: 15, fontWeight: 900 }}>
            {scanIdx >= 3 ? "⚡ LỘ MÁNH TẠI F021!" : "SCANNING..."}
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 10 }}>
          {framesList.map((label, i) => {
            const isReveal = i === 3 && scanIdx >= 3;
            const isCur = i === scanIdx;
            return (
              <div
                key={label}
                style={{
                  height: 76,
                  borderRadius: 14,
                  background: isReveal ? "#DC2626" : isCur ? "#2563EB" : "#1E293B",
                  border: isReveal ? "2.5px solid #FDE047" : "1.5px solid #334155",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 4,
                  color: "#FFFFFF",
                  fontFamily: EDITORIAL_FONTS.mono,
                  fontSize: 16,
                  fontWeight: 900,
                  boxShadow: isReveal ? "0 0 22px rgba(220, 38, 38, 0.65)" : "none",
                }}
              >
                <span>{label}</span>
                <span style={{ fontSize: 12, color: isReveal ? "#FEF08A" : "#94A3B8" }}>
                  {isReveal ? "REVEAL!" : "0.25x"}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <DuyGemProfessor
        scale={0.54}
        waypoints={[
          { frame: 0, x: 148, y: 495, mood: "thinking", prop: "magnifier", aimAt: { x: 520, y: 495 } },
          { frame: fSlow, x: 148, y: 615, mood: "shocked", alert: true, prop: "pointer", aimAt: { x: 560, y: 495 }, tapPulse: true },
        ]}
      />
    </EditorialDesktopStage>
  );
};

// ============================================================================
// SCENE 7 (Dock #6 — VIDEO.md): LiveCodeToLivePreview (Dual Output: report.html + VIDEO.md!)
// ============================================================================
export const Scene07DualVideoMd: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const fHtml = atWord(scene, "HTML", 0.30);
  const fMd = atWord(scene, "VIDEO", 0.58);
  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  return (
    <EditorialDesktopStage
      projectLabel="JuneYaooo/rea-video"
      windowUrl="videomd.github.io / VIDEO.md · Layered Spec"
      windowStatus="CHƯƠNG 7/9 · VIDEO.MD"
      dockItems={REAVIDEO_DOCK}
      activeDockIndex={6}
      prevDockIndex={5}
      maxVisitedIndex={6}
      words={scene.words}
      sceneDurationFrames={scene.durationInFrames}
      expandOnEnter={true}
      minimizeOnExit={true}
      dockMascotMood="teaching"
      videoProgress={videoProg}
    >
      <SfxCue name="pen_tap" from={fMd} volume={0.36} durationInFrames={10} />

      <EditorialHeader kicker="ĐẦU RA KÉP THÔNG MINH" line1="report.html cho người." line2="VIDEO.md cho AI Agent!" enterFrame={8} />

      <LiveCodeToLivePreview
        filename="output/VIDEO.md · Open Layered Spec"
        topBadges={["report.html / PDF", "VIDEO.md · Tiết kiệm Token"]}
        codeLines={[
          { text: "# VIDEO.md — Layer 1: Shot List & Verdict", color: "#93C5FD", atFrame: 10 },
          { text: "shots: 8 | type: AI + Code | bpm: 128", color: "#FDE047", atFrame: 24 },
          { text: "## Layer 2: Reverse-Engineered Prompts & Camera", color: "#C4B5FD", atFrame: Math.max(38, fHtml - 8) },
          { text: "## Layer 3: Audio Track, SFX, SRT/ASS & Remake", color: "#56E6A5", atFrame: fMd - 8 },
        ]}
        triggerActionFrame={fHtml}
        triggerTransformFrame={fMd}
        previewLabelBefore="Đang xuất báo cáo phân tích & remake..."
        previewLabelAfter="✓ report.html + VIDEO.md (AI đọc từng lớp!)"
        equationFooter="AI đọc đúng lớp cần thiết → tiết kiệm tối đa Token!"
      />

      <DuyGemProfessor
        scale={0.54}
        waypoints={[
          { frame: 0, x: 830, y: 295, mood: "cool", prop: "pointer", aimAt: { x: 460, y: 420 }, tapPulse: true },
          { frame: fMd, x: 760, y: 955, mood: "proud", prop: "ruler", aimAt: { x: 520, y: 740 }, tapPulse: true },
        ]}
      />
    </EditorialDesktopStage>
  );
};

// ============================================================================
// SCENE 8 (Dock #7 — License): GiantPercentLicenseBadge (100% Apache-2.0 + 1-Line Plugin + Tiếng Việt!)
// ============================================================================
export const Scene08ApacheInstall: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fCmd = atWord(scene, "lệnh", 0.24);
  const fCompat = atPct(scene, 0.34);
  const fAp = Math.min(atWord(scene, "Apache", 0.52), atPct(scene, 0.56));
  const fVi = Math.min(atWord(scene, "Việt", 0.68), atPct(scene, 0.70));
  const cmd = "claude plugin marketplace add JuneYaooo/rea-video";
  const typed = cmd.slice(0, Math.min(cmd.length, Math.max(0, Math.floor((frame - 12) * 1.9))));
  const viPop = spring({ frame: Math.max(0, frame - fVi), fps, config: { damping: 12, stiffness: 200 } });
  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  const compat = [
    { name: "Python ≥3.10", svg: "reavideo/icon_logos_python.svg" },
    { name: "Claude Code", svg: "reavideo/icon_logos_anthropic-icon.svg" },
    { name: "Codex", svg: "reavideo/icon_logos_openai-icon.svg" },
    { name: "Gemini", isGeminiStar: true },
  ];

  return (
    <EditorialDesktopStage
      projectLabel="JuneYaooo/rea-video"
      windowUrl="github.com / JuneYaooo / rea-video / LICENSE"
      windowStatus="CHƯƠNG 8/9 · APACHE-2.0"
      dockItems={REAVIDEO_DOCK}
      activeDockIndex={7}
      prevDockIndex={6}
      maxVisitedIndex={7}
      words={scene.words}
      sceneDurationFrames={scene.durationInFrames}
      expandOnEnter={true}
      minimizeOnExit={true}
      dockMascotMood="happy"
      videoProgress={videoProg}
    >
      <TypingSfx startFrame={12} charCount={cmd.length} charsPerFrame={1.9} tickEveryFrames={4} volume={0.18} endEnter={true} />
      <CascadePopSfx frames={compat.map((_, i) => fCompat + i * 6)} startIndex={2} volume={0.32} />
      <SfxCue name="sparkle_ding" from={fVi} volume={0.40} durationInFrames={22} />

      <EditorialHeader kicker="CÀI NHÀN · MÃ NGUỒN MỞ 100%" line1="Miễn phí Apache 2.0." line2="Có sẵn Tiếng Việt!" enterFrame={8} />

      <div style={{ marginTop: -34 }}>
        <GiantPercentLicenseBadge
          eyebrow="OPEN SOURCE · CHẠY LOCAL TRÊN MÁY"
          targetPct={100}
          licenseTitle="Apache-2.0 License"
          licenseSubtitle="miễn phí hoàn toàn · không upload video lên server ✓"
          startFrame={14}
        />
      </div>

      {/* 1-Line Plugin Command + Compat Strip + Vietnamese Pill */}
      <div style={{ position: "absolute", bottom: 44, left: 42, right: 42, display: "flex", flexDirection: "column", gap: 14 }}>
        <div
          style={{
            background: "#131926",
            border: "2px solid #56E6A5",
            borderRadius: 18,
            padding: "14px 20px",
            fontFamily: EDITORIAL_FONTS.mono,
            fontSize: 20,
            fontWeight: 800,
            color: "#56E6A5",
            boxShadow: "0 14px 30px rgba(15, 23, 42, 0.18)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span>$ {typed}</span>
          <span style={{ padding: "4px 12px", borderRadius: 10, background: frame >= fCmd + 22 ? "#10B981" : "#1E293B", color: "#FFFFFF", fontSize: 14 }}>
            {frame >= fCmd + 22 ? "READY ✓" : "PLUGIN"}
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
          {compat.map((item, idx) => {
            const p = spring({ frame: Math.max(0, frame - (fCompat + idx * 6)), fps, config: { damping: 13, stiffness: 200 } });
            return (
              <div
                key={item.name}
                style={{
                  background: "#F5F8F6",
                  border: "2px solid #B7CCC1",
                  borderRadius: 16,
                  padding: "10px 8px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 6,
                  transform: `scale(${Math.max(0.01, p)})`,
                  opacity: p,
                }}
              >
                {"isGeminiStar" in item && item.isGeminiStar ? (
                  <GeminiStarGlyph size={30} idSuffix="s8gem" />
                ) : (
                  <Img src={staticFile(item.svg!)} style={{ width: 30, height: 30, objectFit: "contain" }} />
                )}
                <div style={{ fontSize: 16, fontWeight: 900, color: "#122B24" }}>{item.name}</div>
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", justifyContent: "center", transform: `scale(${Math.max(0.01, viPop)})`, opacity: viPop }}>
          <div style={{ padding: "8px 22px", borderRadius: 999, background: "#FEF2F2", border: "2px solid #D9483B", color: "#D9483B", fontSize: 18, fontWeight: 900 }}>
            <Globe size={17} style={{ display: "inline", marginRight: 6, verticalAlign: "-3px" }} />
            Có sẵn i18n/README_vi.md Tiếng Việt!
          </div>
        </div>
      </div>

      <DuyGemProfessor
        scale={0.54}
        waypoints={[
          { frame: 0, x: 165, y: 505, mood: "happy", prop: "pointer", aimAt: { x: 490, y: 455 }, tapPulse: true },
          { frame: fAp, x: 848, y: 510, mood: "proud", prop: "ruler", aimAt: { x: 520, y: 565 }, tapPulse: true },
        ]}
      />
    </EditorialDesktopStage>
  );
};

// ============================================================================
// SCENE 9 (Dock #8 — Recap): FullRecapFlowchartMap + Joyful DuyGemProfessor CTA!
// ============================================================================
export const Scene09RecapOutro: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const fFollow = atWord(scene, "theo", 0.72);
  const curX = interpolate(frame, [fFollow - 14, fFollow, fFollow + 22], [680, 495, 720], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const curY = interpolate(frame, [fFollow - 14, fFollow, fFollow + 22], [960, 882, 960], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  return (
    <EditorialDesktopStage
      projectLabel="JuneYaooo/rea-video"
      windowUrl="duyvibecoding.studio / summary / rea-video"
      windowStatus="CHƯƠNG 9/9 · TỔNG KẾT"
      dockItems={REAVIDEO_DOCK}
      activeDockIndex={8}
      prevDockIndex={7}
      maxVisitedIndex={8}
      words={scene.words}
      sceneDurationFrames={scene.durationInFrames}
      expandOnEnter={true}
      minimizeOnExit={false}
      dockMascotMood="happy"
      videoProgress={videoProg}
    >
      <SfxCue name="mouse_click" from={fFollow} volume={0.48} durationInFrames={10} />
      <SfxCue name="heart_pop" from={fFollow + 6} volume={0.44} durationInFrames={16} />
      <SfxCue name="outro_chord" from={atPct(scene, 0.80)} volume={0.42} durationInFrames={44} />

      <EditorialHeader kicker="TỔNG KẾT TRỌN BỘ" line1="Test ngay hôm nay" line2="JuneYaooo/rea-video!" enterFrame={8} />

      <div style={{ marginTop: 18 }}>
        <FullRecapFlowchartMap
          topBadge="REVERSE-ENGINEER ANY VIDEO"
          steps={[
            "★ 15.055 Sao / 33 Ngày · 2.179 Forks · Trendshift #6",
            "Soi 7 dạng video: Quay thật · AI Prompt · 3D · Code Remotion",
            "Tách Track SFX · Đo BPM · Xuất SRT/ASS & Lật tẩy Ảo thuật",
            "Đầu ra kép: report.html (Người) + VIDEO.md (AI tiết kiệm Token)",
            "100% Apache-2.0 Miễn phí · Cài 1 dòng · Có sẵn Tiếng Việt!",
          ]}
          ctaText={frame >= fFollow ? "✓ Đã Theo Dõi @Duyvibecoding!" : "+ Theo dõi @Duyvibecoding"}
          startFrame={10}
        />
      </div>

      <div style={{ marginTop: 22, textAlign: "center", fontSize: 22, fontWeight: 900, color: "#122B24" }}>
        <CheckCircle2 size={22} color="#10B981" style={{ display: "inline", marginRight: 8, verticalAlign: "-4px" }} />
        Comment tên repo hot bạn muốn mình mổ xẻ tiếp nhé! 👇
      </div>

      <MacCursor x={curX} y={curY} clicking={frame >= fFollow - 1 && frame <= fFollow + 5} opacity={frame >= fFollow - 16 && frame <= fFollow + 24 ? 1 : 0} />

      <DuyGemProfessor
        scale={0.52}
        waypoints={[
          { frame: 0, x: 135, y: 902, mood: "happy", prop: "pointer", aimAt: { x: 480, y: 650 }, tapPulse: true },
          { frame: fFollow, x: 862, y: 902, mood: "proud", prop: "none" },
        ]}
      />
    </EditorialDesktopStage>
  );
};
