import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  Award,
  Check,
  CheckCircle2,
  Coins,
  Filter,
  Globe,
  Layers,
  Radar,
  Sparkles,
  Terminal,
  TrendingUp,
  X,
  Zap,
} from "lucide-react";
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
export const LAST30_DOCK: EditorialDockItem[] = [
  { id: "gemini", iconKind: "gemini", bg: "linear-gradient(145deg, rgba(239,246,255,0.92), rgba(237,233,254,0.88))", ring: "#6366F1" },
  { id: "github", svgSrc: "last30days/icon_logos_github-icon.svg", bg: "linear-gradient(145deg, rgba(248,250,252,0.95), rgba(226,232,240,0.90))", ring: "#334155" },
  { id: "google", svgSrc: "last30days/icon_logos_google-icon.svg", bg: "linear-gradient(145deg, rgba(239,246,255,0.95), rgba(219,234,254,0.90))", ring: "#3B82F6" },
  { id: "reddit", svgSrc: "last30days/icon_logos_reddit-icon.svg", bg: "linear-gradient(145deg, rgba(255,247,237,0.95), rgba(255,237,213,0.90))", ring: "#F97316" },
  { id: "rust", svgSrc: "last30days/icon_logos_rust.svg", bg: "linear-gradient(145deg, rgba(255,247,237,0.95), rgba(254,215,170,0.90))", ring: "#EA580C" },
  {
    id: "growth",
    lucideNode: <TrendingUp size={30} color="#2563EB" strokeWidth={2.5} />,
    bg: "linear-gradient(145deg, rgba(239,246,255,0.95), rgba(219,234,254,0.90))",
    ring: "#2563EB",
  },
  {
    id: "terminal",
    lucideNode: <Terminal size={30} color="#122B24" strokeWidth={2.5} />,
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
// SCENE 1 (Dock #0 — Gemini): Video #5 GitHubBlurCounterHero (77,6k ★ · #1 Trending!)
// ============================================================================
export const Scene01StarHero: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f11k = atWord(scene, "11", 0.35);
  const fTop1 = atWord(scene, "top", 0.65);
  const pillPop = spring({ frame: Math.max(0, frame - fTop1), fps, config: { damping: 12, stiffness: 200 } });
  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  return (
    <EditorialDesktopStage
      projectLabel="mvanhorn/last30days-skill"
      windowUrl="github.com / mvanhorn / last30days-skill"
      windowStatus="CHƯƠNG 1/9 · #1 TRENDING"
      dockItems={LAST30_DOCK}
      activeDockIndex={0}
      prevDockIndex={0}
      maxVisitedIndex={0}
      words={scene.words}
      sceneDurationFrames={scene.durationInFrames}
      expandOnEnter={true}
      minimizeOnExit={true}
      dockMascotMood="shocked"
      videoProgress={videoProg}
    >
      <SfxCue name="impact_pill" from={fTop1} volume={0.44} durationInFrames={18} />
      <SfxCue name="pen_tap" from={f11k} volume={0.36} durationInFrames={10} />

      <EditorialHeader kicker="GITHUB TRENDING · TOP #1 HÔM NAY" line1="Cơn sốt 77.600 ★" line2="chỉ trong 1 Skill AI!" enterFrame={8} />

      <div style={{ marginTop: 22 }}>
        <GitHubBlurCounterHero
          bgScreenshotSrc="last30days/repo_desktop.png"
          pillText="+10.960 SAO TRONG 30 NGÀY QUA"
          targetNumber={77.6}
          suffix="k"
          decimals={1}
          subtitle="lập trình viên đã gắn sao"
          domainCaption="github.com/mvanhorn/last30days-skill · MIT"
          startFrame={14}
          endFrame={Math.max(48, f11k + 12)}
        />
      </div>

      {/* #1 GitHub Trending Floating Badge */}
      <div
        style={{
          position: "absolute",
          bottom: 58,
          left: "50%",
          transform: `translateX(-50%) scale(${pillPop})`,
          opacity: pillPop,
          padding: "12px 30px",
          borderRadius: 999,
          background: EDITORIAL_COLORS.forest,
          border: "2px solid #F4D182",
          color: "#FFFFFF",
          fontSize: 22,
          fontWeight: 900,
          boxShadow: "0 16px 36px rgba(18, 43, 36, 0.24)",
          whiteSpace: "nowrap",
        }}
      >
        🏆 #1 GITHUB TRENDING REPOSITORY OF THE DAY
      </div>

      <DuyGemProfessor
        scale={0.56}
        waypoints={[
          { frame: 0, x: 810, y: 310, mood: "shocked", alert: true, prop: "ruler", aimAt: { x: 480, y: 560 }, tapPulse: true },
          { frame: fTop1, x: 810, y: 800, mood: "proud", prop: "pointer", aimAt: { x: 500, y: 950 }, tapPulse: true },
        ]}
      />
    </EditorialDesktopStage>
  );
};

// ============================================================================
// SCENE 2 (Dock #1 — GitHub): Video #5 TypedSearchBarToTree + Real Author Matt Van Horn!
// ============================================================================
export const Scene02RevealAuthor: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fAuthor = atWord(scene, "Matt", 0.35);
  const authorPop = spring({ frame: Math.max(0, frame - fAuthor), fps, config: { damping: 14, stiffness: 185 } });
  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  return (
    <EditorialDesktopStage
      projectLabel="mvanhorn/last30days-skill"
      windowUrl="github.com / mvanhorn · Author & Skill Overview"
      windowStatus="CHƯƠNG 2/9 · AUTHOR"
      dockItems={LAST30_DOCK}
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
      <SfxCue name="card_pop" from={fAuthor} volume={0.38} durationInFrames={16} />
      <SfxCue name="pen_tap" from={fAuthor + 14} volume={0.35} durationInFrames={10} />

      <EditorialHeader kicker="TÁC GIẢ & KIẾN TRÚC SKILL" line1="Biến mọi AI thành" line2="radar săn tin thật!" enterFrame={8} />

      {/* Author Matt Van Horn Real Avatar Card */}
      <div
        style={{
          marginTop: 22,
          display: "flex",
          alignItems: "center",
          gap: 20,
          background: "#FAF8F4",
          border: "2px solid #D4DDD8",
          borderRadius: 22,
          padding: "16px 24px",
          transform: `translateY(${interpolate(authorPop, [0, 1], [18, 0])}px)`,
          opacity: Math.max(0.2, authorPop),
        }}
      >
        <Img
          src={staticFile("last30days/author_mvanhorn.png")}
          style={{ width: 76, height: 76, borderRadius: "50%", border: "3px solid #122B24", objectFit: "cover" }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 26, fontWeight: 900, color: "#122B24" }}>Matt Van Horn</span>
            <span style={{ padding: "3px 12px", borderRadius: 999, background: "#E3ECE7", color: "#122B24", fontSize: 16, fontWeight: 800, fontFamily: EDITORIAL_FONTS.mono }}>
              @mvanhorn
            </span>
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#64748B", marginTop: 4 }}>
            Co-founder tiền thân Lyft & June (Weber mua lại) · 6.5k followers
          </div>
        </div>
      </div>

      {/* Video #5 Typed Search Bar -> CLI Pills -> 4 Capability Cards */}
      <div style={{ marginTop: 8 }}>
        <TypedSearchBarToTree
          typedQuery="/last30days"
          ownerLabel="GITHUB · MVANHORN / LAST30DAYS-SKILL"
          cliPills={[
            { cmd: "npx skills add", sub: "50+ Agent Hosts" },
            { cmd: "/last30days", sub: "Săn tin 30 ngày" },
          ]}
          roles={[
            { label: "Quét Đa Nguồn", icon: <Radar size={34} color="#2563EB" /> },
            { label: "Lọc Rác SEO", icon: <Filter size={34} color="#D9483B" /> },
            { label: "Lõi Rust v4", icon: <Zap size={34} color="#EA580C" /> },
            { label: "Tóm Tắt Chuẩn", icon: <Layers size={34} color="#059669" /> },
          ]}
          startFrame={10}
        />
      </div>

      <DuyGemProfessor
        scale={0.54}
        waypoints={[
          { frame: 0, x: 830, y: 260, mood: "teaching", prop: "pointer", aimAt: { x: 460, y: 250 }, tapPulse: true },
          { frame: fAuthor + 20, x: 820, y: 920, mood: "happy", prop: "ruler", aimAt: { x: 500, y: 780 }, tapPulse: true },
        ]}
      />
    </EditorialDesktopStage>
  );
};

// ============================================================================
// SCENE 3 (Dock #2 — Google): 0.0px CDP DOM-Exact README Proof + 4 Walled-Garden AI Matrix!
// ============================================================================
export const Scene03WalledGardens: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fGoogle = atWord(scene, "Google", 0.20);
  const fGpt = atWord(scene, "ChatGPT", 0.38);
  const fGem = atWord(scene, "Gemini", 0.54);
  const fClaude = Math.min(atWord(scene, "Claude", 0.66), atPct(scene, 0.66));
  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  const ais = [
    { name: "Google", svg: "last30days/icon_logos_google-icon.svg", ok: "Bài báo SEO", miss: "Reddit / X", at: fGoogle },
    { name: "ChatGPT", svg: "last30days/icon_logos_openai-icon.svg", ok: "Có Reddit", miss: "Mù X & TikTok", at: fGpt },
    { name: "Gemini", isGeminiStar: true, ok: "Có YouTube", miss: "Thiếu Reddit", at: fGem },
    { name: "Claude", svg: "last30days/icon_logos_github-icon.svg", ok: "Tư duy code", miss: "0 nguồn gốc", at: fClaude },
  ];

  return (
    <EditorialDesktopStage
      projectLabel="mvanhorn/last30days-skill"
      windowUrl="github.com / last30days-skill / README.md"
      windowStatus="CHƯƠNG 3/9 · DOM VERIFIED"
      dockItems={LAST30_DOCK}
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
      <SfxCue name="brush_stroke" from={fGoogle} volume={0.44} durationInFrames={22} />
      <CascadePopSfx frames={ais.map((a) => a.at)} startIndex={0} volume={0.32} />
      <SfxCue name="alert_double" from={fClaude} volume={0.34} durationInFrames={16} />

      <EditorialHeader kicker="VÌ SAO AI HAY BỊ MÙ THÔNG TIN?" line1="Google đọc báo cũ." line2="Mỗi AI bị nhốt 1 góc!" enterFrame={8} />

      {/* Exact 1280:780 Viewport Aspect Ratio (860 x 524 + 44 = 568) -> 0.0px DOM Highlighter Drift! */}
      <div style={{ marginTop: 18, display: "flex", justifyContent: "center" }}>
        <KineticWebCard
          src="last30days/evidence_vs_google.png"
          sourceDomain="github.com/mvanhorn/last30days-skill/blob/main/README.md"
          sourceTag="DOM VERIFIED · 0px DRIFT"
          width={860}
          height={568}
          enterFrame={10}
          durationFrames={scene.durationInFrames}
          darkChrome={true}
          objectFit="contain"
          objectPosition="center center"
          zoomFrom={1.03}
          zoomTo={1.16}
          origin="44% 52%"
          tiltYStart={-5}
          tiltYEnd={2}
          borderColor="#D9483B"
          highlights={[
            // Exact DOM Range.getClientRects() on "Google aggregates editors. /last30days searches people."
            { xPct: 28.59, yPct: 48.3, wPct: 31.65, hPct: 3.21, color: "rgba(250, 204, 21, 0.68)", atFrame: fGoogle },
          ]}
        />
      </div>

      {/* 4 Walled-Garden AI Limitation Cards */}
      <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {ais.map((ai) => {
          const p = spring({ frame: Math.max(0, frame - ai.at), fps, config: { damping: 13, stiffness: 200 } });
          return (
            <div
              key={ai.name}
              style={{
                background: "#FFFFFF",
                border: "2px solid #E2E8E4",
                borderRadius: 20,
                padding: "14px 12px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
                boxShadow: "0 10px 24px rgba(18, 43, 36, 0.07)",
                transform: `translateY(${interpolate(p, [0, 1], [22, 0])}px) scale(${p})`,
                opacity: p,
              }}
            >
              {"isGeminiStar" in ai && ai.isGeminiStar ? (
                <GeminiStarGlyph size={38} idSuffix="s3gem" />
              ) : (
                <Img src={staticFile(ai.svg!)} style={{ width: 38, height: 38, objectFit: "contain" }} />
              )}
              <div style={{ fontSize: 19, fontWeight: 900, color: "#122B24" }}>{ai.name}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 14, fontWeight: 800, color: "#059669" }}>
                <Check size={14} strokeWidth={3} /> {ai.ok}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 14, fontWeight: 900, color: "#D9483B" }}>
                <X size={14} strokeWidth={3} /> {ai.miss}
              </div>
            </div>
          );
        })}
      </div>

      <DuyGemProfessor
        scale={0.54}
        waypoints={[
          { frame: 0, x: 148, y: 495, mood: "thinking", prop: "magnifier", aimAt: { x: 465, y: 505 } },
          { frame: fGoogle + 8, x: 148, y: 605, mood: "shocked", alert: true, prop: "pointer", aimAt: { x: 475, y: 505 }, tapPulse: true },
        ]}
      />
    </EditorialDesktopStage>
  );
};

// ============================================================================
// SCENE 4 (Dock #3 — Reddit): Video #4 Split-Tree Hub Wiring 6 Live Community Sources!
// ============================================================================
export const Scene04ParallelSources: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fRed = atWord(scene, "Reddit", 0.22);
  const fX = atWord(scene, "X,", 0.34);
  const fYt = atWord(scene, "YouTube", 0.44);
  const fTt = atWord(scene, "TikTok", 0.54);
  const fHn = atWord(scene, "Hacker", 0.64);
  const fPoly = atWord(scene, "Polymarket", 0.76);

  const hubPop = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 14, stiffness: 190 } });
  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  const sources = [
    { name: "Reddit", sub: "Upvotes", svg: "last30days/icon_logos_reddit-icon.svg", tone: "white" as const, col: 0, row: 0, at: fRed },
    { name: "X / Twitter", sub: "Likes", svg: "last30days/icon_logos_x.svg", tone: "sage" as const, col: 1, row: 0, at: fX },
    { name: "YouTube", sub: "Phụ đề", svg: "last30days/icon_logos_youtube-icon.svg", tone: "white" as const, col: 2, row: 0, at: fYt },
    { name: "TikTok", sub: "Viral", svg: "last30days/icon_logos_tiktok-icon.svg", tone: "sage" as const, col: 0, row: 1, at: fTt },
    { name: "Hacker News", sub: "Tech Dev", svg: "last30days/icon_logos_ycombinator.svg", tone: "white" as const, col: 1, row: 1, at: fHn },
    {
      name: "Polymarket",
      sub: "Tiền thật",
      lucide: <Coins size={48} color="#122B24" strokeWidth={2.2} />,
      tone: "honey" as const,
      col: 2,
      row: 1,
      at: fPoly,
    },
  ];

  return (
    <EditorialDesktopStage
      projectLabel="mvanhorn/last30days-skill"
      windowUrl="last30days / parallel-crawler · 30-day window"
      windowStatus="CHƯƠNG 4/9 · 6+ NGUỒN"
      dockItems={LAST30_DOCK}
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
      <CascadePopSfx frames={sources.map((s) => s.at)} startIndex={0} volume={0.34} />
      <SfxCue name="pen_tap" from={fPoly} volume={0.38} durationInFrames={10} />

      <EditorialHeader kicker="PHÁ SẠCH BỨC TƯỜNG ĐÓNG" line1="Quét song song 6+" line2="nguồn người thật!" enterFrame={8} />

      {/* Top Forest Orchestrator Hub */}
      <div
        style={{
          marginTop: 22,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${hubPop})`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            background: EDITORIAL_COLORS.forest,
            borderRadius: 22,
            padding: "18px 34px",
            boxShadow: "0 18px 40px rgba(18, 43, 36, 0.16)",
          }}
        >
          <Radar size={42} color="#F4D182" strokeWidth={2.4} />
          <div>
            <div style={{ fontSize: 28, fontWeight: 900, color: "#FFFFFF", fontFamily: EDITORIAL_FONTS.mono }}>/last30days · PARALLEL ENGINE</div>
            <div style={{ fontSize: 17, fontWeight: 700, color: "#F4D182", marginTop: 2 }}>CHỈ LẤY DỮ LIỆU TRONG 30 NGÀY GẦN NHẤT</div>
          </div>
        </div>
      </div>

      {/* Animated Connecting Rails SVG */}
      <svg width="908" height="72" viewBox="0 0 908 72" style={{ display: "block", margin: "0 auto" }}>
        {[155, 454, 753].map((tx, idx) => {
          const p = interpolate(frame, [fRed - 6 + idx * 6, fRed + 12 + idx * 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <path
              key={tx}
              d={`M 454 0 C 454 40, ${tx} 28, ${tx} 70`}
              fill="none"
              stroke={idx === 1 ? "#D9483B" : "#122B24"}
              strokeWidth="3"
              strokeDasharray="360"
              strokeDashoffset={360 * (1 - p)}
            />
          );
        })}
      </svg>

      {/* 3x2 Clean Airy Grid of Authentic Iconify Source Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22, padding: "4px 20px" }}>
        {sources.map((s) => {
          const pop = spring({ frame: Math.max(0, frame - s.at), fps, config: { damping: 13, stiffness: 205 } });
          return (
            <div key={s.name} style={{ display: "flex", justifyContent: "center" }}>
              <EditorialIconTile
                svgSrc={"svg" in s ? s.svg : undefined}
                lucideNode={"lucide" in s ? s.lucide : undefined}
                title={s.name}
                subtitle={s.sub}
                tone={s.tone}
                size={104}
                scale={pop}
                opacity={pop}
              />
            </div>
          );
        })}
      </div>

      <DuyGemProfessor
        scale={0.55}
        waypoints={[
          { frame: 0, x: 185, y: 950, mood: "teaching", prop: "ruler", aimAt: { x: 454, y: 310 }, tapPulse: true },
          { frame: fYt, x: 495, y: 950, mood: "cool", prop: "pointer", aimAt: { x: 500, y: 600 }, tapPulse: true },
          { frame: fPoly, x: 785, y: 950, mood: "proud", prop: "ruler", aimAt: { x: 760, y: 740 }, tapPulse: true },
        ]}
      />
    </EditorialDesktopStage>
  );
};

// ============================================================================
// SCENE 5 (Dock #4 — Rust): Video #5 LiveCodeToLivePreview (v4 Rust Core + RRF Scoring!)
// ============================================================================
export const Scene05RustCoreScoring: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const fScore = atWord(scene, "chấm", 0.34);
  const fClean = atWord(scene, "lọc", 0.64);
  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  return (
    <EditorialDesktopStage
      projectLabel="mvanhorn/last30days-skill"
      windowUrl="rust / core / rank_fusion.rs · v4.8.1"
      windowStatus="CHƯƠNG 5/9 · RUST CORE"
      dockItems={LAST30_DOCK}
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
      <SfxCue name="pen_tap" from={fClean} volume={0.36} durationInFrames={10} />

      <EditorialHeader kicker="NÂNG CẤP LÕI V4.8.1" line1="Lõi tính toán Rust" line2="lọc sạch rác SEO!" enterFrame={8} />

      <LiveCodeToLivePreview
        filename="rust/core/rrf.rs · v4.8.1"
        topBadges={["Native Rust Core", "Reciprocal Rank Fusion"]}
        codeLines={[
          { text: "let signals = fetch_parallel(30.days());", color: "#93C5FD", atFrame: 12 },
          { text: "let score = upvotes * 0.4 + money_odds * 0.6;", color: "#FDE047", atFrame: 28 },
          { text: "signals.drop_seo_spam(); // ← Lọc rác quảng cáo!", color: "#FCA5A5", atFrame: Math.max(44, fScore - 10) },
          { text: "return synthesize_grounded_brief(top_k);", color: "#56E6A5", atFrame: fClean - 10 },
        ]}
        triggerActionFrame={fScore}
        triggerTransformFrame={fClean}
        previewLabelBefore="Đang lọc bài SEO & seeding ảo..."
        previewLabelAfter="Tín hiệu người thật · 0 Rác quảng cáo"
        equationFooter="upvotes + likes + real money = grounded truth"
      />

      <DuyGemProfessor
        scale={0.54}
        waypoints={[
          { frame: 0, x: 830, y: 295, mood: "cool", prop: "pointer", aimAt: { x: 460, y: 420 }, tapPulse: true },
          { frame: fClean, x: 760, y: 955, mood: "proud", prop: "ruler", aimAt: { x: 520, y: 740 }, tapPulse: true },
        ]}
      />
    </EditorialDesktopStage>
  );
};

// ============================================================================
// SCENE 6 (Dock #5 — Growth): Official Vector `star_history.svg` + Video #4 Analog Gauge!
// ============================================================================
export const Scene06StarHistoryProof: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f77 = atWord(scene, "77", 0.30);
  const f89 = atWord(scene, "89", 0.66);
  const dialP = spring({ frame: Math.max(0, frame - f77), fps, config: { damping: 14, stiffness: 135 } });
  const kpiP = spring({ frame: Math.max(0, frame - f89), fps, config: { damping: 13, stiffness: 195 } });
  const needleAngle = interpolate(dialP, [0, 1], [-105, 84]);
  const chartZoom = interpolate(frame, [10, scene.durationInFrames], [1.0, 1.025], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  return (
    <EditorialDesktopStage
      projectLabel="mvanhorn/last30days-skill"
      windowUrl="github.com / last30days-skill · Live Star History"
      windowStatus="CHƯƠNG 6/9 · 77.6K ★"
      dockItems={LAST30_DOCK}
      activeDockIndex={5}
      prevDockIndex={4}
      maxVisitedIndex={5}
      words={scene.words}
      sceneDurationFrames={scene.durationInFrames}
      expandOnEnter={true}
      minimizeOnExit={true}
      dockMascotMood="proud"
      videoProgress={videoProg}
    >
      <SfxCue name="meter_rev" from={f77} volume={0.34} durationInFrames={28} />
      <SfxCue name="impact_pill" from={f89} volume={0.42} durationInFrames={18} />
      <SfxCue name="pen_tap" from={f77 + 16} volume={0.36} durationInFrames={10} />

      <EditorialHeader kicker="BIỂU ĐỒ TĂNG TRƯỞNG THỰC TẾ" line1="77,6K sao · 7K forks." line2="89 bản phát hành!" enterFrame={8} />

      {/* Real Official Vector Star History SVG from Repo README (Infinite Crispness!) */}
      <div
        style={{
          marginTop: 22,
          borderRadius: 22,
          overflow: "hidden",
          border: "2px solid #BFDBFE",
          background: "#FFFFFF",
          boxShadow: "0 20px 44px rgba(37, 99, 235, 0.12)",
          padding: 16,
        }}
      >
        <Img
          src={staticFile("last30days/star_history.svg")}
          style={{
            width: "100%",
            height: 410,
            objectFit: "contain",
            transform: `scale(${chartZoom})`,
            transformOrigin: "50% 50%",
          }}
        />
      </div>

      {/* Video #4 Analog Velocity Dial + Verified Release Metrics Card */}
      <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 26 }}>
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
              +10.960 / 30d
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
            padding: "22px 26px",
            transform: `translateY(${interpolate(kpiP, [0, 1], [18, 0])}px)`,
            opacity: Math.max(0.3, kpiP),
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#64748B" }}>PHÁT HÀNH</div>
              <div style={{ fontSize: 54, fontWeight: 900, color: "#D9483B", lineHeight: 1.05 }}>89</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#122B24" }}>Mới nhất v4.8.1</div>
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#64748B" }}>COMMITS</div>
              <div style={{ fontSize: 54, fontWeight: 900, color: "#122B24", lineHeight: 1.05 }}>1.664</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#059669" }}>6.964 Forks thật</div>
            </div>
          </div>
        </div>
      </div>

      <DuyGemProfessor
        scale={0.54}
        waypoints={[
          { frame: 0, x: 240, y: 985, mood: "teaching", prop: "ruler", aimAt: { x: 520, y: 520 }, tapPulse: true },
          { frame: f89, x: 745, y: 985, mood: "proud", prop: "pointer", aimAt: { x: 580, y: 805 }, tapPulse: true },
        ]}
      />
    </EditorialDesktopStage>
  );
};

// ============================================================================
// SCENE 7 (Dock #6 — Terminal): 0.0px DOM-Exact Tagline + 1-Command `npx` + 50+ AI Hosts + Tiếng Việt!
// ============================================================================
export const Scene07OneCommandInstall: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fCmd = atWord(scene, "npx", 0.22);
  const fHosts = atWord(scene, "50", 0.45);
  const fVi = atWord(scene, "tiếng", 0.72);
  const cmd = "npx skills add mvanhorn/last30days-skill -g";
  const typed = cmd.slice(0, Math.min(cmd.length, Math.max(0, Math.floor((frame - 14) * 1.9))));
  const viPop = spring({ frame: Math.max(0, frame - fVi), fps, config: { damping: 12, stiffness: 200 } });
  const curX = interpolate(frame, [fCmd, fCmd + 22], [620, 820], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const curY = interpolate(frame, [fCmd, fCmd + 22], [850, 745], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  return (
    <EditorialDesktopStage
      projectLabel="mvanhorn/last30days-skill"
      windowUrl="terminal · npx skills add mvanhorn/last30days-skill -g"
      windowStatus="CHƯƠNG 7/9 · 50+ AI HOSTS"
      dockItems={LAST30_DOCK}
      activeDockIndex={6}
      prevDockIndex={5}
      maxVisitedIndex={6}
      words={scene.words}
      sceneDurationFrames={scene.durationInFrames}
      expandOnEnter={true}
      minimizeOnExit={true}
      dockMascotMood="happy"
      videoProgress={videoProg}
    >
      <SfxCue name="brush_stroke" from={16} volume={0.40} durationInFrames={20} />
      <TypingSfx startFrame={14} charCount={cmd.length} charsPerFrame={1.9} tickEveryFrames={3} volume={0.18} endEnter={true} />
      <SfxCue name="mouse_click" from={fCmd + 22} volume={0.44} durationInFrames={10} />
      <SfxCue name="sparkle_ding" from={fVi} volume={0.40} durationInFrames={22} />

      <EditorialHeader kicker="CÀI ĐẶT SIÊU NHÀN" line1="Đúng 1 dòng npx." line2="Chạy 50+ công cụ AI!" enterFrame={8} />

      {/* 0.0px CDP DOM-Exact README Tagline & Install Proof Card */}
      <div style={{ marginTop: 18, display: "flex", justifyContent: "center" }}>
        <KineticWebCard
          src="last30days/evidence_tagline.png"
          sourceDomain="github.com/mvanhorn/last30days-skill · Quick Install"
          sourceTag="DOM VERIFIED · #1 DAY"
          width={800}
          height={531}
          enterFrame={10}
          durationFrames={scene.durationInFrames}
          darkChrome={true}
          objectFit="contain"
          objectPosition="center center"
          zoomFrom={1.03}
          zoomTo={1.15}
          origin="50% 58%"
          tiltYStart={5}
          tiltYEnd={-2}
          borderColor="#122B24"
          highlights={[
            { xPct: 28.59, yPct: 48.41, wPct: 40.94, hPct: 3.21, color: "rgba(250, 204, 21, 0.65)", atFrame: 16 },
          ]}
        />
      </div>

      {/* Live 3D Tilted Command Box */}
      <div
        style={{
          marginTop: 20,
          background: "#131926",
          border: "2px solid #56E6A5",
          borderRadius: 20,
          padding: "18px 24px",
          fontFamily: EDITORIAL_FONTS.mono,
          fontSize: 23,
          fontWeight: 800,
          color: "#56E6A5",
          boxShadow: "0 18px 36px rgba(15, 23, 42, 0.20)",
          transform: "perspective(1100px) rotateX(3deg) rotateZ(-0.6deg)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span>$ {typed}</span>
        <span style={{ padding: "5px 14px", borderRadius: 10, background: frame >= fCmd + 22 ? "#10B981" : "#1E293B", color: "#FFFFFF", fontSize: 16 }}>
          {frame >= fCmd + 22 ? "COPIED ✓" : "COPY"}
        </span>
      </div>

      {/* 50+ Hosts & Vietnamese Docs Pills */}
      <div style={{ marginTop: 18, display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
        {["Gemini CLI", "Cursor", "Codex", "Claude Code"].map((h, i) => {
          const p = spring({ frame: Math.max(0, frame - (fHosts + i * 5)), fps, config: { damping: 14, stiffness: 200 } });
          return (
            <div key={h} style={{ padding: "9px 20px", borderRadius: 999, background: "#E3ECE7", border: "1.5px solid #B7CCC1", color: "#122B24", fontSize: 18, fontWeight: 900, transform: `scale(${p})` }}>
              ✓ {h}
            </div>
          );
        })}
        <div
          style={{
            padding: "9px 22px",
            borderRadius: 999,
            background: "#FEF2F2",
            border: "2px solid #D9483B",
            color: "#D9483B",
            fontSize: 18,
            fontWeight: 900,
            transform: `scale(${viPop})`,
          }}
        >
          <Globe size={17} style={{ display: "inline", marginRight: 6, verticalAlign: "-3px" }} />
          Có sẵn README.vi.md Tiếng Việt!
        </div>
      </div>

      <MacCursor x={curX} y={curY} clicking={frame >= fCmd + 21 && frame <= fCmd + 26} opacity={frame >= fCmd && frame <= fCmd + 42 ? 1 : 0} />

      <DuyGemProfessor
        scale={0.50}
        waypoints={[
          { frame: 0, x: 185, y: 1015, mood: "happy", prop: "pointer", aimAt: { x: 460, y: 760 }, tapPulse: true },
          { frame: fVi, x: 795, y: 1015, mood: "proud", prop: "ruler", aimAt: { x: 500, y: 935 }, tapPulse: true },
        ]}
      />
    </EditorialDesktopStage>
  );
};

// ============================================================================
// SCENE 8 (Dock #7 — License): Video #5 GiantPercentLicenseBadge (100% MIT + Zero-Config!)
// ============================================================================
export const Scene08MitLicenseFree: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fZero = atWord(scene, "Reddit", 0.56);
  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  const readyNow = [
    { name: "Reddit", svg: "last30days/icon_logos_reddit-icon.svg" },
    { name: "Hacker News", svg: "last30days/icon_logos_ycombinator.svg" },
    { name: "GitHub", svg: "last30days/icon_logos_github-icon.svg" },
    { name: "Polymarket", lucide: <Coins size={32} color="#122B24" /> },
  ];

  return (
    <EditorialDesktopStage
      projectLabel="mvanhorn/last30days-skill"
      windowUrl="github.com / last30days-skill / LICENSE (MIT)"
      windowStatus="CHƯƠNG 8/9 · 100% FREE"
      dockItems={LAST30_DOCK}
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
      <CascadePopSfx frames={readyNow.map((_, i) => fZero + i * 6)} startIndex={2} volume={0.34} />

      <EditorialHeader kicker="MÃ NGUỒN MỞ ZERO-CONFIG" line1="Miễn phí 100%" line2="chạy ngay tức thì!" enterFrame={8} />

      <div style={{ marginTop: -30 }}>
        <GiantPercentLicenseBadge
          eyebrow="OPEN SOURCE · KHÔNG RÀNG BUỘC"
          targetPct={100}
          licenseTitle="MIT License"
          licenseSubtitle="dùng cá nhân & thương mại miễn phí ✓"
          startFrame={14}
        />
      </div>

      {/* 4 Zero-Config Immediate Sources */}
      <div style={{ position: "absolute", bottom: 52, left: 42, right: 42, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {readyNow.map((item, idx) => {
          const p = spring({ frame: Math.max(0, frame - (fZero + idx * 6)), fps, config: { damping: 13, stiffness: 200 } });
          return (
            <div
              key={item.name}
              style={{
                background: "#F5F8F6",
                border: "2px solid #B7CCC1",
                borderRadius: 18,
                padding: "14px 10px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
                transform: `scale(${p})`,
                opacity: p,
              }}
            >
              {"svg" in item && item.svg ? (
                <Img src={staticFile(item.svg)} style={{ width: 34, height: 34, objectFit: "contain" }} />
              ) : (
                item.lucide
              )}
              <div style={{ fontSize: 17, fontWeight: 900, color: "#122B24" }}>{item.name}</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: "#059669" }}>✓ Zero Config</div>
            </div>
          );
        })}
      </div>

      <DuyGemProfessor
        scale={0.55}
        waypoints={[
          { frame: 0, x: 185, y: 540, mood: "happy", prop: "pointer", aimAt: { x: 490, y: 450 }, tapPulse: true },
          { frame: fZero, x: 815, y: 690, mood: "proud", prop: "ruler", aimAt: { x: 490, y: 740 }, tapPulse: true },
        ]}
      />
    </EditorialDesktopStage>
  );
};

// ============================================================================
// SCENE 9 (Dock #8 — Recap): Video #5 FullRecapFlowchartMap + Joyful DuyGemProfessor CTA!
// ============================================================================
export const Scene09RecapOutro: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const fFollow = atWord(scene, "theo", 0.68);
  const curX = interpolate(frame, [fFollow - 14, fFollow, fFollow + 22], [680, 495, 720], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const curY = interpolate(frame, [fFollow - 14, fFollow, fFollow + 22], [960, 882, 960], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const videoProg = (scene.startFrame + frame) / TOTAL_FRAMES;

  return (
    <EditorialDesktopStage
      projectLabel="mvanhorn/last30days-skill"
      windowUrl="duyvibecoding.studio / summary / last30days-skill"
      windowStatus="CHƯƠNG 9/9 · TỔNG KẾT"
      dockItems={LAST30_DOCK}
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

      <EditorialHeader kicker="TỔNG KẾT TRỌN BỘ" line1="Test ngay hôm nay" line2="mvanhorn/last30days!" enterFrame={8} />

      <div style={{ marginTop: 18 }}>
        <FullRecapFlowchartMap
          topBadge="THỰC DỤNG · DỮ LIỆU NGƯỜI THẬT"
          steps={[
            "★ 77.562 Sao · #1 GitHub Trending (+10.960 / 30d)",
            "Quét 6+ nền tảng: Reddit · X · YouTube · TikTok · HN · Polymarket",
            "Lõi Rust v4.8.1 + Lọc Upvote & Dòng tiền thật (0 Rác SEO)",
            "1 dòng lệnh npx · Chạy 50+ AI Hosts · Có README Tiếng Việt",
            "Miễn phí 100% Giấy phép MIT · Zero-Config chạy ngay!",
          ]}
          ctaText={frame >= fFollow ? "✓ Đã Theo Dõi @Duyvibecoding!" : "+ Theo dõi @Duyvibecoding"}
          startFrame={10}
        />
      </div>

      {/* Viral Comment Pill */}
      <div style={{ marginTop: 22, textAlign: "center", fontSize: 22, fontWeight: 900, color: "#122B24" }}>
        <CheckCircle2 size={22} color="#10B981" style={{ display: "inline", marginRight: 8, verticalAlign: "-4px" }} />
        Comment tên repo bạn muốn mình review tiếp nhé! 👇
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
