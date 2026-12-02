import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { GemMascot, SceneData, Style2MacDesktop, Style2Subtitle, TerminalTab } from "../components/Shared";
import { CascadePopSfx, SfxCue, TypingSfx } from "../components/Sfx";
import { MacCursor, StudioGlyph, StudioIconKind, StudioIconNode } from "../components/StudioIcons";

const OPENNOW_TABS: TerminalTab[] = [
  { name: "opennow-qt", badge: "v1.0.6", color: "#56E6A5" },
  { name: "rust-core", badge: "FREE", color: "#F97316" },
  { name: "nvst-gpu", badge: "AV1", color: "#38BDF8" },
  { name: "steam-deck", badge: "8ms", color: "#FACC15" },
];
const OPENNOW_DOCK: StudioIconKind[] = ["qt", "rust", "terminal", "gpu", "steamdeck"];
const OPENNOW_DESKTOP = {
  projectLabel: "OpenNOW · MIT",
  repoPath: "~/OpenCloudGaming/OpenNOW (main)",
  footerStatus: "● Rust + Qt Quick Native",
  tabs: OPENNOW_TABS,
  dockIcons: OPENNOW_DOCK,
};

// Crisp White Pop-Up Showcase Card inside Style 2 macOS Terminal
const Style2PopCard: React.FC<{
  title: string;
  sub: string;
  pillText: string;
  pillColor?: string;
  iconKind: StudioIconKind;
  progress: number;
}> = ({ title, sub, pillText, pillColor = "#4285F4", iconKind, progress }) => {
  if (progress <= 0.01) return null;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `rgba(10, 10, 12, ${0.60 * progress})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 40,
      }}
    >
      <div
        style={{
          width: 630,
          borderRadius: 34,
          background: "#FFFFFF",
          boxShadow: "0 36px 90px rgba(0, 0, 0, 0.55)",
          padding: "46px 42px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          transform: `scale(${interpolate(progress, [0, 1], [0.78, 1])})`,
          opacity: progress,
        }}
      >
        <div style={{ marginBottom: 20 }}>
          <StudioIconNode kind={iconKind} size={126} shape="squircle" />
        </div>
        <div style={{ fontSize: 52, fontWeight: 900, color: "#111827", letterSpacing: -1.2 }}>{title}</div>
        <div style={{ fontSize: 22, fontWeight: 700, color: "#64748B", marginTop: 6, fontFamily: "Consolas, monospace" }}>
          {sub}
        </div>
        <div
          style={{
            marginTop: 22,
            padding: "11px 28px",
            borderRadius: 14,
            background: pillColor,
            color: "#FFFFFF",
            fontSize: 25,
            fontWeight: 900,
            boxShadow: `0 10px 24px ${pillColor}55`,
          }}
        >
          {pillText}
        </div>
      </div>
    </div>
  );
};

// SCENE 4 (Style 2): Native GPU Engine Showcase + Live Typed Boot + 4 Rich Icon Module Cards
export const Scene04NativeGPU: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const popIn = spring({ frame: frame - 4, fps, config: { damping: 14, stiffness: 180 } });
  const popOut = interpolate(frame, [52, 66], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cardVis = Math.min(popIn, popOut);
  const camZoom = interpolate(frame, [66, 130], [1.0, 1.03], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const lines = [
    { t: "$ opennow --engine=native --gpu-direct", col: "#FACC15", at: 64 },
    { t: "[INIT] Loading Qt Quick 6.8 Desktop Shell...", col: "#86EFAC", at: 84 },
    { t: "[CORE] Rust opennow-core process ready (PID 4812)", col: "#FDBA74", at: 98 },
    { t: "[NVST] Binding hardware AV1 GPU decoder surface...", col: "#38BDF8", at: 112 },
    { t: "[CHECK] Embedded Chromium / WebRTC: 0 processes", col: "#56E6A5", at: 130 },
    { t: "✓ DIRECT GPU SURFACE ACTIVE · ZERO BROWSER OVERHEAD", col: "#56E6A5", at: 168 },
  ];

  const modules = [
    { kind: "qt" as const, name: "Qt Quick 6.8+", desc: "Native Desktop & HUD", col: "#41CD52", at: 110 },
    { kind: "rust" as const, name: "Rust Core", desc: "Accounts & Catalog", col: "#F97316", at: 126 },
    { kind: "gpu" as const, name: "NVST Streamer", desc: "Direct GPU Decode", col: "#76B900", at: 142 },
    { kind: "shield" as const, name: "Zero Browser", desc: "0 Chromium Process", col: "#38BDF8", at: 158 },
  ];

  return (
    <Style2MacDesktop {...OPENNOW_DESKTOP} activeDockIndex={3} activeTab={2} cameraScale={camZoom} mascotMood="cool">
      {/* Frame-Synced Tactile Foley SFX */}
      <SfxCue name="whoosh_clean" from={0} volume={0.40} />
      <SfxCue name="card_pop_heavy" from={4} volume={0.46} />
      <SfxCue name="card_dismiss" from={52} volume={0.38} />
      <TypingSfx startFrame={64} charCount={38} charsPerFrame={2.4} tickEveryFrames={2} volume={0.28} endEnter={true} />
      <SfxCue name="wire_pulse" from={84} volume={0.24} />
      <SfxCue name="wire_pulse" from={98} volume={0.24} />
      <CascadePopSfx frames={modules.map((m) => m.at)} startIndex={1} volume={0.42} />
      <SfxCue name="success_chime" from={168} volume={0.44} />

      <div style={{ fontFamily: "Consolas, monospace", fontSize: 24, lineHeight: 1.82, color: "#E4E4E7" }}>
        {lines.map((ln, idx) => {
          if (frame < ln.at) return null;
          const typed = ln.t.slice(0, Math.min(ln.t.length, Math.floor((frame - ln.at) * 2.5)));
          return (
            <div key={idx} style={{ color: ln.col, fontWeight: idx === 5 ? 900 : 600 }}>
              {typed}
            </div>
          );
        })}

        {/* 4 Rich Module Cards Each Featuring Bespoke Glossy Studio Icons */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 34 }}>
          {modules.map((m, i) => {
            const p = spring({ frame: frame - m.at, fps, config: { damping: 13, stiffness: 185 } });
            return (
              <div
                key={i}
                style={{
                  background: "#202026",
                  border: `1.5px solid ${m.col}`,
                  borderRadius: 22,
                  padding: "18px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  boxShadow: `0 12px 28px rgba(0,0,0,0.35)`,
                  transform: `scale(${p})`,
                  opacity: p,
                }}
              >
                <StudioIconNode kind={m.kind} size={74} shape="squircle" />
                <div>
                  <div style={{ fontSize: 24, fontWeight: 900, color: m.col }}>{m.name}</div>
                  <div style={{ fontSize: 19, color: "#CBD5E1", marginTop: 4, fontFamily: "'Segoe UI', sans-serif" }}>
                    {m.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Style2PopCard
        title="Native GPU Engine"
        sub="4 Modules · Zero Browser"
        pillText="giải mã thẳng trên GPU"
        pillColor="#10B981"
        iconKind="gpu"
        progress={cardVis}
      />
      <Style2Subtitle words={scene.words} />
    </Style2MacDesktop>
  );
};

// SCENE 5 (Style 2): Electron vs Native Rust+Qt Diff with Rich Side Icons & Coral Impact Pill
export const Scene05ElectronVsNative: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bannerPop = spring({ frame: frame - 55, fps, config: { damping: 12, stiffness: 180 } });
  const oldPop = spring({ frame: frame - 6, fps, config: { damping: 15, stiffness: 170 } });
  const newPop = spring({ frame: frame - 82, fps, config: { damping: 14, stiffness: 175 } });
  const barE = interpolate(frame, [10, 56], [0, 94], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const barO = interpolate(frame, [88, 128], [0, 14], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <Style2MacDesktop {...OPENNOW_DESKTOP} activeDockIndex={1} activeTab={1} cameraScale={1.03}>
      <SfxCue name="tab_switch" from={0} volume={0.42} />
      <SfxCue name="card_slide" from={6} volume={0.34} />
      <SfxCue name="meter_rev" from={10} volume={0.36} />
      <SfxCue name="impact_pill" from={55} volume={0.48} />
      <SfxCue name="card_pop" from={82} volume={0.42} />
      <SfxCue name="success_chime" from={128} volume={0.44} />

      {/* Floating Metric Diff Pill at Top (Gemini Indigo-Violet Accent) */}
      <div
        style={{
          position: "absolute",
          top: 24,
          left: "50%",
          transform: `translateX(-50%) scale(${bannerPop})`,
          opacity: bannerPop,
          padding: "16px 36px",
          borderRadius: 22,
          background: "linear-gradient(135deg, #4285F4, #7C3AED)",
          color: "#FFFFFF",
          fontSize: 42,
          fontWeight: 900,
          letterSpacing: -1,
          boxShadow: "0 18px 42px rgba(66,133,244,0.48)",
          display: "flex",
          alignItems: "center",
          gap: 14,
          whiteSpace: "nowrap",
          zIndex: 30,
        }}
      >
        <StudioGlyph kind="ram" size={44} />
        <span>2.8 GB → 180 MB RAM</span>
      </div>

      <div style={{ marginTop: 118, display: "flex", flexDirection: "column", gap: 30, fontFamily: "Consolas, monospace" }}>
        {/* Old Electron Row with Rich Electron Icon */}
        <div
          style={{
            background: "#23191B",
            border: "2px solid #EF4444",
            borderRadius: 24,
            padding: "24px 26px",
            display: "flex",
            alignItems: "center",
            gap: 22,
            opacity: oldPop,
            transform: `translateY(${interpolate(oldPop, [0, 1], [24, 0])}px)`,
          }}
        >
          <StudioIconNode kind="electron" size={88} shape="squircle" badgeType="x" />
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <span style={{ fontSize: 25, fontWeight: 900, color: "#FCA5A5" }}>- Old Electron / Chromium</span>
              <span style={{ fontSize: 27, fontWeight: 900, color: "#EF4444" }}>2,840 MB</span>
            </div>
            <div style={{ height: 26, borderRadius: 13, background: "#141416", overflow: "hidden" }}>
              <div style={{ width: `${barE}%`, height: "100%", background: "linear-gradient(90deg, #F97316, #EF4444)", borderRadius: 13 }} />
            </div>
            <div style={{ fontSize: 19, color: "#A1A1AA", marginTop: 12 }}>
              × Chromium renderer + WebRTC bloat + input lag
            </div>
          </div>
        </div>

        {/* New OpenNOW Rust + Qt Row with Rich OpenNOW Badge */}
        <div
          style={{
            background: "#14241E",
            border: "2px solid #56E6A5",
            borderRadius: 24,
            padding: "24px 26px",
            display: "flex",
            alignItems: "center",
            gap: 22,
            opacity: newPop,
            transform: `translateY(${interpolate(newPop, [0, 1], [28, 0])}px)`,
          }}
        >
          <StudioIconNode kind="custom" customImageSrc="opennow/readme_img_01.png" size={88} shape="squircle" badgeType="check" />
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <span style={{ fontSize: 25, fontWeight: 900, color: "#56E6A5" }}>+ OpenNOW 1.0 (Rust + Qt)</span>
              <span style={{ fontSize: 27, fontWeight: 900, color: "#56E6A5" }}>180 MB</span>
            </div>
            <div style={{ height: 26, borderRadius: 13, background: "#141416", overflow: "hidden" }}>
              <div style={{ width: `${barO}%`, height: "100%", background: "linear-gradient(90deg, #34D399, #56E6A5)", borderRadius: 13 }} />
            </div>
            <div style={{ fontSize: 19, color: "#D1FAE5", marginTop: 12 }}>
              ✓ Direct GPU hardware decode · Near-zero latency
            </div>
          </div>
        </div>

        {/* Terminal Diff Summary */}
        <div style={{ fontSize: 22, color: "#A1A1AA", lineHeight: 1.72, padding: "4px 10px" }}>
          <div style={{ color: "#F87171" }}>- removed: electron, chromium, web-wrapper</div>
          <div style={{ color: "#56E6A5" }}>+ added:   opennow-qt (Qt 6.8) + opennow-streamer (Rust)</div>
          <div style={{ color: "#FACC15", fontWeight: 700, marginTop: 6 }}>→ Kết quả: Nhẹ gấp ~15 lần · Không giật khung hình</div>
        </div>
      </div>

      <Style2Subtitle words={scene.words} />
    </Style2MacDesktop>
  );
};

// SCENE 6 (Style 2): Isolated 3-Layer Protocol Stack with Rich Process Icons + JSON/C-ABI Animated Data Pulses
export const Scene06ProtocolArch: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const t1 = spring({ frame: frame - 10, fps, config: { damping: 14, stiffness: 175 } });
  const t2 = spring({ frame: frame - 55, fps, config: { damping: 14, stiffness: 175 } });
  const t3 = spring({ frame: frame - 105, fps, config: { damping: 14, stiffness: 175 } });
  const pulse1 = (frame * 4.2) % 72;
  const pulse2 = ((frame + 24) * 4.2) % 72;

  return (
    <Style2MacDesktop {...OPENNOW_DESKTOP} activeDockIndex={0} activeTab={0}>
      <SfxCue name="tab_switch" from={0} volume={0.42} />
      <SfxCue name="card_slide" from={10} volume={0.40} />
      <SfxCue name="wire_pulse" from={44} volume={0.38} />
      <SfxCue name="card_slide" from={55} volume={0.40} />
      <SfxCue name="wire_pulse" from={92} volume={0.38} />
      <SfxCue name="card_pop_heavy" from={105} volume={0.44} />
      <SfxCue name="success_chime" from={122} volume={0.40} />

      <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 14 }}>
        <div style={{ fontFamily: "Consolas, monospace", fontSize: 21, color: "#71717A" }}>
          &gt; inspect architecture --protocol=json --ffi=c-abi
        </div>

        {/* Tier 1 with Glossy Qt Squircle Icon */}
        <div
          style={{
            background: "#202026",
            border: "2px solid #41CD52",
            borderRadius: 24,
            padding: "22px 26px",
            display: "flex",
            alignItems: "center",
            gap: 22,
            transform: `translateY(${interpolate(t1, [0, 1], [30, 0])}px)`,
            opacity: t1,
          }}
        >
          <StudioIconNode kind="qt" size={86} shape="squircle" />
          <div>
            <div style={{ fontSize: 18, fontWeight: 900, color: "#41CD52", letterSpacing: 1 }}>PROCESS 01 · UI SHELL</div>
            <div style={{ fontSize: 33, fontWeight: 900, color: "#FFFFFF", marginTop: 3 }}>Qt Quick Desktop App</div>
            <div style={{ fontSize: 21, color: "#A1A1AA", marginTop: 4 }}>Windows, focus navigation & HUD overlays</div>
          </div>
        </div>

        {/* Animated Connector 1 with JSON Vector Icon */}
        <div style={{ height: 74, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", opacity: t2 }}>
          <div style={{ width: 3.5, height: "100%", background: "rgba(250,204,21,0.35)" }} />
          <div
            style={{
              position: "absolute",
              padding: "8px 22px",
              borderRadius: 999,
              background: "#27272A",
              border: "1.5px solid #FACC15",
              color: "#FACC15",
              fontSize: 20,
              fontWeight: 900,
              fontFamily: "Consolas, monospace",
              display: "flex",
              alignItems: "center",
              gap: 10,
              boxShadow: "0 8px 20px rgba(0,0,0,0.35)",
            }}
          >
            <StudioGlyph kind="json" size={26} />
            <span>Versioned JSON Protocol</span>
          </div>
          <div style={{ position: "absolute", top: pulse1, left: "50%", marginLeft: -6, width: 12, height: 12, borderRadius: "50%", background: "#FACC15", boxShadow: "0 0 12px #FACC15" }} />
        </div>

        {/* Tier 2 with Glossy Rust Gear Squircle Icon */}
        <div
          style={{
            background: "#202026",
            border: "2px solid #F97316",
            borderRadius: 24,
            padding: "22px 26px",
            display: "flex",
            alignItems: "center",
            gap: 22,
            transform: `translateY(${interpolate(t2, [0, 1], [30, 0])}px)`,
            opacity: t2,
          }}
        >
          <StudioIconNode kind="rust" size={86} shape="squircle" />
          <div>
            <div style={{ fontSize: 18, fontWeight: 900, color: "#F97316", letterSpacing: 1 }}>PROCESS 02 · ISOLATED CORE</div>
            <div style={{ fontSize: 33, fontWeight: 900, color: "#FFFFFF", marginTop: 3 }}>Rust Core (opennow-core)</div>
            <div style={{ fontSize: 21, color: "#A1A1AA", marginTop: 4 }}>Accounts, settings, catalog sync & session prep</div>
          </div>
        </div>

        {/* Animated Connector 2 with C-ABI Chip Vector Icon */}
        <div style={{ height: 74, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", opacity: t3 }}>
          <div style={{ width: 3.5, height: "100%", background: "rgba(56,189,248,0.4)" }} />
          <div
            style={{
              position: "absolute",
              padding: "8px 22px",
              borderRadius: 999,
              background: "#27272A",
              border: "1.5px solid #38BDF8",
              color: "#38BDF8",
              fontSize: 20,
              fontWeight: 900,
              fontFamily: "Consolas, monospace",
              display: "flex",
              alignItems: "center",
              gap: 10,
              boxShadow: "0 8px 20px rgba(0,0,0,0.35)",
            }}
          >
            <StudioGlyph kind="cabi" size={26} />
            <span>Versioned C ABI (FFI)</span>
          </div>
          <div style={{ position: "absolute", top: pulse2, left: "50%", marginLeft: -6, width: 12, height: 12, borderRadius: "50%", background: "#38BDF8", boxShadow: "0 0 12px #38BDF8" }} />
        </div>

        {/* Tier 3 with Glossy GPU Chip Squircle Icon */}
        <div
          style={{
            background: "#14241E",
            border: "2px solid #56E6A5",
            borderRadius: 24,
            padding: "22px 26px",
            display: "flex",
            alignItems: "center",
            gap: 22,
            transform: `translateY(${interpolate(t3, [0, 1], [30, 0])}px)`,
            opacity: t3,
          }}
        >
          <StudioIconNode kind="gpu" size={86} shape="squircle" />
          <div>
            <div style={{ fontSize: 18, fontWeight: 900, color: "#56E6A5", letterSpacing: 1 }}>ENGINE 03 · NATIVE STREAMER</div>
            <div style={{ fontSize: 33, fontWeight: 900, color: "#FFFFFF", marginTop: 3 }}>Rust NVST Streamer → GPU</div>
            <div style={{ fontSize: 21, color: "#D1FAE5", marginTop: 4 }}>Ultra-stable long sessions · Zero browser crashes</div>
          </div>
        </div>
      </div>

      <Style2Subtitle words={scene.words} />
    </Style2MacDesktop>
  );
};

// SCENE 7 (Style 2): Live Interactive Icon Node Graph (NO EMPTY CIRCLES! Real Icons + Flowing Data Packets + Mascot)
export const Scene07NodeGraph: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const nodes = [
    { id: "qt", kind: "qt" as const, label: "opennow-qt", x: 455, y: 150, col: "#41CD52", at: 15 },
    { id: "core", kind: "rust" as const, label: "opennow-core", x: 205, y: 395, col: "#F97316", at: 45 },
    { id: "nvst", kind: "gpu" as const, label: "opennow-streamer", x: 705, y: 395, col: "#76B900", at: 75 },
    { id: "av1", kind: "av1" as const, label: "AV1 GPU Decode", x: 255, y: 660, col: "#34D399", at: 120 },
    { id: "mkv", kind: "mkv" as const, label: "MKV Recorder", x: 655, y: 660, col: "#F59E0B", at: 150 },
  ];
  const edges = [
    [0, 1, 45], [0, 2, 75], [1, 2, 95], [2, 3, 120], [2, 4, 150], [1, 3, 135],
  ];

  const camZoom = interpolate(frame, [60, 180], [1.0, 1.03], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <Style2MacDesktop {...OPENNOW_DESKTOP} activeDockIndex={2} activeTab={1} cameraScale={camZoom} mascotMood="cool">
      {/* Musical Pentatonic Node Pops + Edge Pulse Zips + Final Shimmer */}
      <SfxCue name="whoosh_clean" from={0} volume={0.34} />
      <CascadePopSfx frames={nodes.map((n) => n.at)} volume={0.44} />
      <SfxCue name="wire_pulse" from={47} volume={0.24} />
      <SfxCue name="wire_pulse" from={77} volume={0.24} />
      <SfxCue name="wire_pulse" from={95} volume={0.24} />
      <SfxCue name="wire_pulse" from={122} volume={0.24} />
      <SfxCue name="wire_pulse" from={152} volume={0.24} />
      <SfxCue name="sparkle_ding" from={172} volume={0.40} />

      <div style={{ fontFamily: "Consolas, monospace", fontSize: 21, color: "#FACC15", marginBottom: 14, display: "flex", justifyContent: "space-between" }}>
        <span>● opennow-map — sơ đồ 4 khối mã nguồn trực tiếp</span>
        <span style={{ color: "#56E6A5" }}>5/5 LIVE</span>
      </div>

      <div
        style={{
          position: "relative",
          width: "100%",
          height: 850,
          borderRadius: 22,
          background: "#101014",
          backgroundImage: "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          border: "1.5px solid rgba(255,255,255,0.09)",
          overflow: "hidden",
        }}
      >
        {/* SVG Glowing Connections + Flowing Live Data Packets */}
        <svg width="910" height="850" style={{ position: "absolute", inset: 0 }}>
          {edges.map(([a, b, at], idx) => {
            const p = spring({ frame: frame - at, fps, config: { damping: 18, stiffness: 165 } });
            const na = nodes[a], nb = nodes[b];
            const flowT = ((frame - at) * 0.025 + idx * 0.19) % 1;
            const fx = na.x + (nb.x - na.x) * flowT;
            const fy = na.y + (nb.y - na.y) * flowT;
            return (
              <g key={idx}>
                <line
                  x1={na.x}
                  y1={na.y}
                  x2={na.x + (nb.x - na.x) * p}
                  y2={na.y + (nb.y - na.y) * p}
                  stroke={na.col}
                  strokeWidth="3.5"
                  strokeDasharray="8 6"
                  opacity={0.75 * p}
                />
                {frame > at + 12 && (
                  <circle cx={fx} cy={fy} r="6.5" fill="#FFFFFF" stroke={na.col} strokeWidth="2.5" />
                )}
              </g>
            );
          })}
        </svg>

        {/* Rich Multi-Layer Studio Icon Nodes Positioned Directly on the Graph! */}
        {nodes.map((n) => {
          const p = spring({ frame: frame - n.at, fps, config: { damping: 12, stiffness: 185 } });
          return (
            <div
              key={n.id}
              style={{
                position: "absolute",
                left: n.x - 54,
                top: n.y - 54,
                zIndex: 10,
              }}
            >
              <StudioIconNode
                kind={n.kind}
                shape="squircle"
                size={108}
                label={n.label}
                labelColor="#F8FAFC"
                scale={p}
                opacity={p}
              />
            </div>
          );
        })}

        {/* Mini DuyGem 2D Mascot inspecting the live graph in bottom-right corner */}
        <div
          style={{
            position: "absolute",
            right: 26,
            bottom: 24,
            width: 86,
            height: 86,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <GemMascot scale={0.36} mood="cool" bobOffset={Math.sin(frame * 0.16) * 4} showShadow={false} />
        </div>
      </div>

      <Style2Subtitle words={scene.words} />
    </Style2MacDesktop>
  );
};

// SCENE 8 (Style 2): OpenNOW Desktop Home 1440p 120 FPS + Real Brand Logo Store Pills + Animated Clicking MacCursor!
export const Scene08DesktopUI: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const homePop = spring({ frame: frame - 6, fps, config: { damping: 15, stiffness: 170 } });
  const libPop = spring({ frame: frame - 75, fps, config: { damping: 15, stiffness: 170 } });

  const stores = [
    { kind: "steam" as const, label: "Steam · 142", cx: 145 },
    { kind: "epic" as const, label: "Epic · 34", cx: 365 },
    { kind: "gog" as const, label: "GOG · 16", cx: 575 },
    { kind: "nvidia" as const, label: "RTX · 63", cx: 785 },
  ];
  const clickFrames = [115, 143, 171, 199];
  const activeStore = frame < 115 ? -1 : Math.min(3, Math.floor((frame - 115) / 28));

  // Smooth MacCursor gliding across all 4 store filter pills and clicking each one
  const cursorX = interpolate(
    frame,
    [100, 115, 134, 143, 162, 171, 190, 199, 224],
    [40, 145, 145, 365, 365, 575, 575, 785, 860],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const cursorY = interpolate(frame, [100, 115, 210, 226], [620, 522, 522, 600], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorVis = interpolate(frame, [98, 106, 214, 226], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isClicking = clickFrames.some((cf) => frame >= cf && frame <= cf + 5);

  return (
    <Style2MacDesktop {...OPENNOW_DESKTOP} activeDockIndex={0} activeTab={0}>
      <SfxCue name="tab_switch" from={0} volume={0.42} />
      <SfxCue name="card_pop" from={6} volume={0.42} />
      <SfxCue name="card_slide" from={75} volume={0.40} />
      {clickFrames.map((cf) => (
        <SfxCue key={cf} name="mouse_click" from={cf} volume={0.50} />
      ))}

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            borderRadius: 20,
            overflow: "hidden",
            border: "2px solid rgba(86,230,165,0.5)",
            boxShadow: "0 16px 38px rgba(0,0,0,0.45)",
            transform: `scale(${interpolate(homePop, [0, 1], [0.9, 1])})`,
            opacity: homePop,
          }}
        >
          <Img src={staticFile("opennow/readme_img_02.png")} style={{ width: "100%", height: 460, objectFit: "cover", display: "block" }} />
        </div>

        {/* Store Filter Pills with REAL Brand Logos (Steam, Epic, GOG, NVIDIA RTX) */}
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          {stores.map((st, idx) => {
            const act = idx === activeStore;
            return (
              <div
                key={st.label}
                style={{
                  padding: "11px 18px",
                  borderRadius: 999,
                  background: act ? "linear-gradient(135deg, #34D399, #56E6A5)" : "#24242A",
                  color: act ? "#09090B" : "#E4E4E7",
                  fontSize: 20,
                  fontWeight: 900,
                  border: act ? "2px solid #FFFFFF" : "1.5px solid rgba(255,255,255,0.14)",
                  boxShadow: act ? "0 10px 26px rgba(86,230,165,0.40)" : "none",
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  transform: act ? "scale(1.07)" : "scale(1)",
                }}
              >
                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    background: act ? "#111827" : "#18181B",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <StudioGlyph kind={st.kind} size={20} />
                </div>
                <span>{st.label}</span>
              </div>
            );
          })}
        </div>

        <div
          style={{
            borderRadius: 20,
            overflow: "hidden",
            border: "1.5px solid rgba(255,255,255,0.14)",
            transform: `translateY(${interpolate(libPop, [0, 1], [30, 0])}px)`,
            opacity: libPop,
          }}
        >
          <Img src={staticFile("opennow/readme_img_04.png")} style={{ width: "100%", height: 340, objectFit: "cover", objectPosition: "top", display: "block" }} />
        </div>
      </div>

      <MacCursor x={cursorX} y={cursorY} clicking={isClicking} opacity={cursorVis} />
      <Style2Subtitle words={scene.words} />
    </Style2MacDesktop>
  );
};

// SCENE 9 (Style 2): Steam Deck Real Telemetry HUD (60 FPS · 8 ms) + Handheld Icon Pill + Zoom Target Lock
export const Scene09SteamDeckHUD: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hudPop = spring({ frame: frame - 65, fps, config: { damping: 12, stiffness: 185 } });
  const zoomImg = interpolate(frame, [70, 130], [1.0, 1.15], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ringPop = spring({ frame: frame - 118, fps, config: { damping: 14, stiffness: 190 } });

  return (
    <Style2MacDesktop {...OPENNOW_DESKTOP} activeDockIndex={4} activeTab={3} mascotMood="cool">
      <SfxCue name="tab_switch" from={0} volume={0.42} />
      <SfxCue name="card_slide" from={8} volume={0.38} />
      <SfxCue name="impact_pill" from={65} volume={0.48} />
      <SfxCue name="whoosh_zoom" from={70} volume={0.38} />
      <SfxCue name="sparkle_ding" from={118} volume={0.44} />

      {/* Green Status Switch Pill with Detailed Handheld Vector Icon */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: 18,
          transform: `scale(${hudPop})`,
          opacity: hudPop,
        }}
      >
        <div
          style={{
            padding: "12px 28px",
            borderRadius: 20,
            background: "linear-gradient(135deg, #10B981, #059669)",
            color: "#FFFFFF",
            fontSize: 31,
            fontWeight: 900,
            boxShadow: "0 14px 36px rgba(16,185,129,0.45)",
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <StudioGlyph kind="steamdeck" size={44} />
          <span>STEAM DECK · 60 FPS · 8 MS · AV1</span>
        </div>
      </div>

      {/* Real Steam Deck In-Game Screenshot with Target Callout Ring on Telemetry */}
      <div style={{ position: "relative", borderRadius: 22, overflow: "hidden", border: "2px solid #FACC15", height: 470, marginBottom: 20 }}>
        <Img
          src={staticFile("opennow/readme_img_03.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top right",
            transform: `scale(${zoomImg})`,
            transformOrigin: "top right",
          }}
        />
        {/* Live Telemetry Highlight Pill */}
        <div
          style={{
            position: "absolute",
            top: 22,
            right: 22,
            padding: "10px 20px",
            borderRadius: 14,
            background: "rgba(9, 9, 11, 0.86)",
            border: "2.5px solid #56E6A5",
            boxShadow: "0 0 24px rgba(86,230,165,0.5)",
            color: "#56E6A5",
            fontFamily: "Consolas, monospace",
            fontSize: 24,
            fontWeight: 900,
            transform: `scale(${ringPop})`,
            opacity: ringPop,
          }}
        >
          ● 60 FPS · 8 ms · UDP AV1
        </div>
      </div>

      {/* Authentic Console Controller Layout */}
      <div style={{ borderRadius: 20, overflow: "hidden", border: "1.5px solid rgba(255,255,255,0.14)", height: 325 }}>
        <Img src={staticFile("opennow/readme_img_05.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>

      <Style2Subtitle words={scene.words} />
    </Style2MacDesktop>
  );
};

// SCENE 10 (Style 2): Live CLI Build (Lubed Keystrokes + Enter Clacks) + Rich OS Icon GitHub Releases Card
export const Scene10BuildCLI: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cmdLines = [
    { txt: "$ git clone https://github.com/OpenCloudGaming/OpenNOW.git", col: "#FFFFFF", start: 8 },
    { txt: "$ cd OpenNOW", col: "#E4E4E7", start: 42 },
    { txt: "$ cmake -S opennow-qt -B build/opennow-qt", col: "#38BDF8", start: 56 },
    { txt: "$ cmake --build build/opennow-qt", col: "#FACC15", start: 94 },
    { txt: "✓ Built OpenNOW-Qt Native (0 Node.js · 0 npm!)", col: "#56E6A5", start: 132 },
  ];
  const relPop = spring({ frame: frame - 145, fps, config: { damping: 14, stiffness: 175 } });
  const blink = Math.floor(frame / 10) % 2 === 0;

  const pkgs = [
    { kind: "windows" as const, os: "Windows", file: "OpenNOW-Qt-setup.exe", at: 154 },
    { kind: "linux" as const, os: "Linux", file: "OpenNOW-Qt.AppImage", at: 164 },
    { kind: "macos" as const, os: "macOS", file: "OpenNOW-Qt.dmg", at: 174 },
    { kind: "steamdeck" as const, os: "Steam Deck", file: "Decky Loader Plugin", at: 184 },
  ];

  return (
    <Style2MacDesktop {...OPENNOW_DESKTOP} activeDockIndex={2} activeTab={0}>
      {/* Realistic Multi-Burst Mechanical Keystrokes + Enter Clacks + Package Cascade */}
      <SfxCue name="tab_switch" from={0} volume={0.40} />
      <TypingSfx startFrame={8} charCount={60} charsPerFrame={2.2} tickEveryFrames={3} volume={0.27} endEnter={true} />
      <TypingSfx startFrame={42} charCount={12} charsPerFrame={2.2} tickEveryFrames={3} volume={0.27} endEnter={true} />
      <TypingSfx startFrame={56} charCount={42} charsPerFrame={2.2} tickEveryFrames={3} volume={0.27} endEnter={true} />
      <TypingSfx startFrame={94} charCount={32} charsPerFrame={2.2} tickEveryFrames={3} volume={0.27} endEnter={true} />
      <SfxCue name="success_chime" from={132} volume={0.46} />
      <SfxCue name="card_slide" from={145} volume={0.40} />
      <CascadePopSfx frames={pkgs.map((p) => p.at)} startIndex={2} volume={0.34} />

      {/* Header toolchain badges (CMake + Rust Cargo) */}
      <div style={{ display: "flex", gap: 14, marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 12, background: "#202026", border: "1px solid rgba(59,130,246,0.45)" }}>
          <StudioGlyph kind="cmake" size={24} />
          <span style={{ color: "#93C5FD", fontSize: 18, fontWeight: 800, fontFamily: "Consolas, monospace" }}>CMake 3.24+</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 12, background: "#202026", border: "1px solid rgba(249,115,22,0.45)" }}>
          <StudioGlyph kind="rust" size={24} />
          <span style={{ color: "#FDBA74", fontSize: 18, fontWeight: 800, fontFamily: "Consolas, monospace" }}>Cargo Native</span>
        </div>
      </div>

      <div style={{ fontFamily: "Consolas, monospace", fontSize: 24, lineHeight: 1.92 }}>
        {cmdLines.map((c, idx) => {
          if (frame < c.start) return null;
          const nChars = Math.min(c.txt.length, Math.floor((frame - c.start) * 2.2));
          const isLastActive = idx === cmdLines.length - 1 || frame < cmdLines[idx + 1].start;
          return (
            <div key={idx} style={{ color: c.col, fontWeight: idx >= 3 ? 900 : 600, wordBreak: "break-all" }}>
              {c.txt.slice(0, nChars)}
              {isLastActive && blink && <span style={{ color: "#FACC15" }}>▋</span>}
            </div>
          );
        })}
      </div>

      {/* GitHub Releases Card with Rich Multi-Color OS Squircle Icons */}
      <div
        style={{
          marginTop: 34,
          background: "#202026",
          border: "1.5px solid #3B82F6",
          borderRadius: 24,
          padding: "24px 26px",
          transform: `translateY(${interpolate(relPop, [0, 1], [36, 0])}px)`,
          opacity: relPop,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <StudioIconNode kind="github" size={44} shape="circle" />
            <span style={{ fontSize: 26, fontWeight: 900, color: "#FFFFFF" }}>GitHub Releases · OpenNOW-Qt</span>
          </div>
          <span style={{ padding: "6px 16px", borderRadius: 999, background: "#10B981", color: "#111827", fontSize: 19, fontWeight: 900 }}>
            v1.0.6 Latest
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {pkgs.map((pk) => {
            const p = spring({ frame: frame - pk.at, fps, config: { damping: 14, stiffness: 185 } });
            return (
              <div
                key={pk.os}
                style={{
                  background: "#16161A",
                  border: "1px solid rgba(255,255,255,0.09)",
                  padding: "12px 14px",
                  borderRadius: 16,
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  transform: `scale(${p})`,
                  opacity: p,
                }}
              >
                <StudioIconNode kind={pk.kind} size={50} shape="squircle" />
                <div>
                  <div style={{ fontSize: 17, fontWeight: 900, color: "#FFFFFF" }}>{pk.os}</div>
                  <div style={{ fontSize: 16, color: "#94A3B8", fontFamily: "Consolas, monospace" }}>{pk.file}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Style2Subtitle words={scene.words} />
    </Style2MacDesktop>
  );
};
