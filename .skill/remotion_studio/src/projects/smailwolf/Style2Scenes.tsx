import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { atPct, atWord, SceneData, Style2MacDesktop, Style2Subtitle, TerminalTab } from "../../components/Shared";
import { CascadePopSfx, SfxCue, TypingSfx } from "../../components/Sfx";
import { MacCursor, StudioGlyph, StudioIconKind, StudioIconNode } from "../../components/StudioIcons";
import { DuyGemTeacher } from "./DuyGemTeacher";

const SW_TABS: TerminalTab[] = [
  { name: "m3-driver", badge: "v3.0.13", color: "#56E6A5" },
  { name: "webhid-ff01", badge: "64B", color: "#38BDF8" },
  { name: "paw3311-3d", badge: "12K", color: "#A855F7" },
  { name: "test-suite", badge: "954", color: "#FACC15" },
];
const SW_DOCK: StudioIconKind[] = ["gemini", "rust", "terminal", "gpu", "shield"];
const SW_DESKTOP = {
  projectLabel: "SMAILWOLF M3 Pro · MIT",
  repoPath: "~/duyzoz/Smail-Wolf-M3-Pro (main)",
  footerStatus: "● Tauri 2 + Rust · Zero Kernel",
  tabs: SW_TABS,
  dockIcons: SW_DOCK,
};

// White Pop-Up Showcase Card inside Style 2 Terminal
const Style2PopCard: React.FC<{
  title: string;
  sub: string;
  pillText: string;
  pillColor?: string;
  iconKind: StudioIconKind;
  customImageSrc?: string;
  progress: number;
}> = ({ title, sub, pillText, pillColor = "#4285F4", iconKind, customImageSrc, progress }) => {
  if (progress <= 0.01) return null;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `rgba(10, 10, 14, ${0.62 * progress})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 55,
      }}
    >
      <div
        style={{
          width: 650,
          borderRadius: 34,
          background: "#FFFFFF",
          boxShadow: "0 36px 90px rgba(0, 0, 0, 0.55)",
          padding: "44px 40px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          transform: `scale(${interpolate(progress, [0, 1], [0.78, 1])})`,
          opacity: progress,
        }}
      >
        <div style={{ marginBottom: 18 }}>
          <StudioIconNode kind={iconKind} customImageSrc={customImageSrc} size={122} shape="squircle" />
        </div>
        <div style={{ fontSize: 50, fontWeight: 900, color: "#111827", letterSpacing: -1.2 }}>{title}</div>
        <div style={{ fontSize: 21, fontWeight: 700, color: "#64748B", marginTop: 6, fontFamily: "Consolas, monospace" }}>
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
          }}
        >
          {pillText}
        </div>
      </div>
    </div>
  );
};

// SCENE 3 (Style 2 — Electron 480 MB vs Tauri 2 + Rust 18 MB & 14 MB RAM): DuyGem Glides Explaining 20x Lighter Footprint!
export const Scene03FootprintDiff: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fPopDismiss = atPct(scene, 0.22);
  const fBanner = atWord(scene, "18", 0.42);
  const fNewRow = atWord(scene, "Tauri", 0.34);
  const fResult = atWord(scene, "20", 0.72);

  const popIn = spring({ frame: frame - 3, fps, config: { damping: 14, stiffness: 185 } });
  const popOut = interpolate(frame, [fPopDismiss, fPopDismiss + 12], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cardVis = Math.min(popIn, popOut);

  const bannerPop = spring({ frame: frame - fBanner, fps, config: { damping: 12, stiffness: 185 } });
  const newPop = spring({ frame: frame - fNewRow, fps, config: { damping: 14, stiffness: 175 } });
  const barOld = interpolate(frame, [fPopDismiss + 4, fBanner], [0, 94], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const barNew = interpolate(frame, [fNewRow + 8, fResult], [0, 7], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <Style2MacDesktop {...SW_DESKTOP} activeDockIndex={1} activeTab={0} cameraScale={1.03} mascotMood="cool">
      <SfxCue name="whoosh_clean" from={0} volume={0.38} />
      <SfxCue name="card_pop_heavy" from={3} volume={0.44} />
      <SfxCue name="card_dismiss" from={fPopDismiss} volume={0.36} />
      <SfxCue name="meter_rev" from={fPopDismiss + 5} volume={0.34} />
      <SfxCue name="card_pop" from={fNewRow} volume={0.40} />
      <SfxCue name="impact_pill" from={fBanner} volume={0.46} />
      <SfxCue name="success_chime" from={fResult} volume={0.44} />

      {/* Top Gemini Impact Banner */}
      <div
        style={{
          position: "absolute",
          top: 22,
          left: "50%",
          transform: `translateX(-50%) scale(${bannerPop})`,
          opacity: bannerPop,
          padding: "14px 34px",
          borderRadius: 22,
          background: "linear-gradient(135deg, #4285F4, #7C3AED)",
          color: "#FFFFFF",
          fontSize: 39,
          fontWeight: 900,
          boxShadow: "0 18px 42px rgba(66,133,244,0.46)",
          display: "flex",
          alignItems: "center",
          gap: 14,
          whiteSpace: "nowrap",
          zIndex: 30,
        }}
      >
        <StudioGlyph kind="rust" size={40} />
        <span>480 MB → 18 MB · 14 MB RAM</span>
      </div>

      <div style={{ marginTop: 112, display: "flex", flexDirection: "column", gap: 28, fontFamily: "Consolas, monospace" }}>
        {/* Old Vendor Electron Suite */}
        <div style={{ background: "#23191B", border: "2px solid #EF4444", borderRadius: 24, padding: "22px 24px", display: "flex", alignItems: "center", gap: 20 }}>
          <StudioIconNode kind="electron" size={82} shape="squircle" badgeType="x" />
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontSize: 24, fontWeight: 900, color: "#FCA5A5" }}>- Stock Vendor Suite</span>
              <span style={{ fontSize: 25, fontWeight: 900, color: "#EF4444" }}>480 MB · 220 MB RAM</span>
            </div>
            <div style={{ height: 24, borderRadius: 12, background: "#141416", overflow: "hidden" }}>
              <div style={{ width: `${barOld}%`, height: "100%", background: "linear-gradient(90deg, #F97316, #EF4444)", borderRadius: 12 }} />
            </div>
            <div style={{ fontSize: 19, color: "#A1A1AA", marginTop: 10 }}>× Electron bloat · Kernel Ring-0 · Background spyware</div>
          </div>
        </div>

        {/* New Tauri 2 + Rust Driver */}
        <div
          style={{
            background: "#14241E",
            border: "2px solid #56E6A5",
            borderRadius: 24,
            padding: "22px 24px",
            display: "flex",
            alignItems: "center",
            gap: 20,
            opacity: newPop,
            transform: `translateY(${interpolate(newPop, [0, 1], [26, 0])}px)`,
          }}
        >
          <StudioIconNode kind="rust" size={82} shape="squircle" badgeType="check" />
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontSize: 24, fontWeight: 900, color: "#56E6A5" }}>+ M3 Pro Tauri 2 + Rust</span>
              <span style={{ fontSize: 25, fontWeight: 900, color: "#56E6A5" }}>18 MB · 14 MB RAM</span>
            </div>
            <div style={{ height: 24, borderRadius: 12, background: "#141416", overflow: "hidden" }}>
              <div style={{ width: `${barNew}%`, height: "100%", background: "linear-gradient(90deg, #34D399, #56E6A5)", borderRadius: 12 }} />
            </div>
            <div style={{ fontSize: 19, color: "#D1FAE5", marginTop: 10 }}>✓ Zero framer-motion · Zero Kernel · 100% Offline MIT</div>
          </div>
        </div>

        {/* Diff Summary */}
        <div style={{ fontSize: 22, lineHeight: 1.75, padding: "2px 10px" }}>
          <div style={{ color: "#F87171" }}>- removed: electron (480MB), ring0-filter.sys, telemetry</div>
          <div style={{ color: "#56E6A5" }}>+ built:   smailwolf-m3-pro-driver (18MB Tauri 2 + Rust)</div>
          <div style={{ color: "#FACC15", fontWeight: 900, marginTop: 4 }}>→ Nhẹ gấp ~20 lần · Tiết kiệm 93% RAM chạy nền!</div>
        </div>
      </div>

      {/* DuyGem Gliding Cleanly Along Open Teaching Lane Below Diff Text (Zero Overlap!) */}
      {frame > fPopDismiss + 8 && (
        <DuyGemTeacher
          scale={0.46}
          showShadow={false}
          waypoints={[
            { frame: fPopDismiss + 8, x: 210, y: 785, mood: "shocked", bubble: "Hãng ngốn 480 MB!" },
            { frame: fNewRow + 10, x: 485, y: 785, mood: "cool", bubble: "Tauri 2 + Rust chỉ 18 MB!" },
            { frame: fResult, x: 750, y: 785, mood: "happy", bubble: "Nhẹ gấp 20 lần!" },
          ]}
        />
      )}

      <Style2PopCard
        title="Tauri 2 + Rust"
        sub="SMAILWOLF M3 Pro · v3.0.13"
        pillText="18 MB · 14 MB RAM"
        pillColor="#10B981"
        iconKind="rust"
        progress={cardVis}
      />
      <Style2Subtitle words={scene.words} />
    </Style2MacDesktop>
  );
};

// SCENE 4 (Style 2 — Zero Kernel · WebHID 0xFF01 64-Byte Protocol + 4-Layer Silicon Stack): DuyGem Walks Along 64B Frame!
export const Scene04WebHIDProtocol: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fStack = atWord(scene, "WebHID", 0.34);
  const fBytes = atWord(scene, "Mod", 0.62);
  const stackPop = spring({ frame: frame - fStack, fps, config: { damping: 14, stiffness: 175 } });

  const lines = [
    { txt: "$ webhid-inspect --page=0xFF01 --usage=0x0010 --verify", col: "#FACC15", at: 6 },
    { txt: "TX [64B]: F0 0F AE 0A 2F 03 40 06 00 ... CHK 0x8B", col: "#38BDF8", at: 32 },
    { txt: "✓ Mod-256 Checksum 9/9 MATCHED · Zero Ring-0 Kernel!", col: "#56E6A5", at: 62 },
  ];

  const fields = [
    { k: "B[0] REPORT", v: "0xF0 (240)", col: "#38BDF8", at: fBytes },
    { k: "B[1] OPCODE", v: "0x0F (DPI)", col: "#A855F7", at: fBytes + 10 },
    { k: "B[2] MOD-256", v: "0x8B ✓ 9/9", col: "#56E6A5", at: fBytes + 20 },
    { k: "QUEUE GUARD", v: "500ms SAFE", col: "#FACC15", at: fBytes + 30 },
  ];

  return (
    <Style2MacDesktop {...SW_DESKTOP} activeDockIndex={2} activeTab={1} mascotMood="cool">
      <SfxCue name="tab_switch" from={0} volume={0.42} />
      <TypingSfx startFrame={6} charCount={54} charsPerFrame={2.6} tickEveryFrames={3} volume={0.25} endEnter={true} />
      <SfxCue name="wire_pulse" from={34} volume={0.34} />
      <SfxCue name="success_chime" from={62} volume={0.40} />
      <SfxCue name="card_slide" from={fStack} volume={0.38} />
      <CascadePopSfx frames={fields.map((f) => f.at)} startIndex={1} volume={0.38} />

      <div style={{ fontFamily: "Consolas, monospace", fontSize: 22, lineHeight: 1.85 }}>
        {lines.map((ln, i) => {
          if (frame < ln.at) return null;
          const typed = ln.txt.slice(0, Math.min(ln.txt.length, Math.floor((frame - ln.at) * 2.8)));
          return (
            <div key={i} style={{ color: ln.col, fontWeight: i === 2 ? 900 : 700 }}>
              {typed}
            </div>
          );
        })}
      </div>

      {/* Real 4-Layer Clean-Room Silicon & Protocol Stack Screenshot */}
      <div
        style={{
          marginTop: 22,
          borderRadius: 22,
          overflow: "hidden",
          border: "2px solid rgba(56,189,248,0.48)",
          boxShadow: "0 18px 44px rgba(0,0,0,0.45)",
          transform: `scale(${interpolate(stackPop, [0, 1], [0.9, 1])})`,
          opacity: stackPop,
        }}
      >
        <Img
          src={staticFile("smailwolf/lp_04_silicon_stack.png")}
          style={{ width: "100%", height: 470, objectFit: "cover", objectPosition: "center 68%", display: "block" }}
        />
      </div>

      {/* 4 Live 64-Byte Packet Fields */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 12, marginTop: 24 }}>
        {fields.map((fd) => {
          const p = spring({ frame: frame - fd.at, fps, config: { damping: 13, stiffness: 190 } });
          return (
            <div
              key={fd.k}
              style={{
                background: "#202028",
                border: `2px solid ${fd.col}`,
                borderRadius: 18,
                padding: "14px 12px",
                textAlign: "center",
                transform: `scale(${p})`,
                opacity: p,
              }}
            >
              <div style={{ fontSize: 15, fontWeight: 800, color: "#94A3B8", fontFamily: "Consolas, monospace" }}>{fd.k}</div>
              <div style={{ fontSize: 22, fontWeight: 900, color: fd.col, marginTop: 4, fontFamily: "Consolas, monospace" }}>{fd.v}</div>
            </div>
          );
        })}
      </div>

      {/* DuyGem Gliding Across the 64-Byte Frame & Silicon Stack */}
      <DuyGemTeacher
        scale={0.48}
        showShadow={false}
        waypoints={[
          { frame: 0, x: 165, y: 270, mood: "searching", bubble: "Zero Kernel Driver!", bubbleSide: "right" },
          { frame: fStack + 12, x: 750, y: 315, mood: "cool", bubble: "WebHID 0xFF01 · 64B!", bubbleSide: "left" },
          { frame: fBytes + 18, x: 460, y: 800, mood: "happy", bubble: "Check Mod-256 chuẩn 9/9!" },
        ]}
      />

      <Style2Subtitle words={scene.words} />
    </Style2MacDesktop>
  );
};

// SCENE 5 (Style 2 — Live Real Rust Tauri Desktop App Tour): Real `driver-app-real.jpg` + DuyGem Flying Across 4.200 DPI, 1.000 Hz, FW 2.1.3 & 6 Pins!
export const Scene05RealDriverTour: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fDpi = atWord(scene, "4.200", 0.22);
  const fHz = atWord(scene, "1.000", 0.44);
  const fFw = atWord(scene, "2.1.3", 0.62);
  const fPin = atWord(scene, "6 nút", 0.78);

  const imgPop = spring({ frame: frame - 4, fps, config: { damping: 15, stiffness: 170 } });
  const chips = [
    { label: "4,200 DPI", sub: "Stage 4/6", col: "#F97316", at: fDpi },
    { label: "1,000 Hz", sub: "Tri-Mode", col: "#38BDF8", at: fHz },
    { label: "FW 2.1.3", sub: "Read-back", col: "#A855F7", at: fFw },
    { label: "6 Nút Pin", sub: "Remap Live", col: "#56E6A5", at: fPin },
  ];

  // Dynamic highlight spotlight position over real screenshot
  const spotX = interpolate(frame, [fDpi, fHz, fFw, fPin], [460, 740, 740, 620], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const spotY = interpolate(frame, [fDpi, fHz, fFw, fPin], [140, 140, 235, 420], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const spotVis = frame >= fDpi ? 1 : 0;

  return (
    <Style2MacDesktop {...SW_DESKTOP} activeDockIndex={0} activeTab={0} mascotMood="happy">
      <SfxCue name="tab_switch" from={0} volume={0.42} />
      <SfxCue name="card_pop" from={4} volume={0.42} />
      <CascadePopSfx frames={chips.map((c) => c.at)} volume={0.44} />
      <SfxCue name="mouse_click" from={fPin + 6} volume={0.46} />

      <div style={{ fontFamily: "Consolas, monospace", fontSize: 20, color: "#56E6A5", marginBottom: 12, display: "flex", justifyContent: "space-between" }}>
        <span>● LIVE APP RUST THỰC TẾ — SMAILWOLF M3 Pro Driver</span>
        <span style={{ color: "#FACC15" }}>16:9 BLUEPRINT UI</span>
      </div>

      {/* Real Tauri 2 Desktop App Screenshot with Live Focus Ring */}
      <div
        style={{
          position: "relative",
          borderRadius: 22,
          overflow: "hidden",
          border: "2.5px solid #56E6A5",
          boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
          transform: `scale(${interpolate(imgPop, [0, 1], [0.9, 1])})`,
          opacity: imgPop,
        }}
      >
        <Img src={staticFile("smailwolf/driver-app-real.jpg")} style={{ width: "100%", height: 550, objectFit: "cover", display: "block" }} />
        {/* Glowing Scanner Focus Box Moving Across Real Dashboard Cards */}
        {spotVis > 0 && (
          <div
            style={{
              position: "absolute",
              left: spotX - 115,
              top: spotY - 52,
              width: 230,
              height: 104,
              borderRadius: 18,
              border: "4px solid #FACC15",
              boxShadow: "0 0 28px rgba(250,204,21,0.7), inset 0 0 18px rgba(250,204,21,0.22)",
            }}
          />
        )}
      </div>

      {/* 4 Interactive Live Feature Chips Lighting Up Synchronously */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 14, marginTop: 24 }}>
        {chips.map((ch) => {
          const p = spring({ frame: frame - ch.at, fps, config: { damping: 13, stiffness: 190 } });
          return (
            <div
              key={ch.label}
              style={{
                background: "#202028",
                border: `2px solid ${ch.col}`,
                borderRadius: 18,
                padding: "16px 12px",
                textAlign: "center",
                transform: `scale(${p})`,
                opacity: p,
              }}
            >
              <div style={{ fontSize: 25, fontWeight: 900, color: ch.col }}>{ch.label}</div>
              <div style={{ fontSize: 17, fontWeight: 700, color: "#CBD5E1", marginTop: 4 }}>{ch.sub}</div>
            </div>
          );
        })}
      </div>

      {/* DuyGem Walking Directly Beneath Each Active Feature Chip (Screenshot 100% Unobstructed!) */}
      <DuyGemTeacher
        scale={0.46}
        showShadow={false}
        waypoints={[
          { frame: 0, x: 145, y: 795, mood: "happy", bubble: "App Rust thật 100%!" },
          { frame: fDpi, x: 165, y: 795, mood: "cool", bubble: "4.200 DPI Stage 4/6!" },
          { frame: fHz, x: 370, y: 795, mood: "cool", bubble: "1.000 Hz cực nhạy!" },
          { frame: fFw, x: 580, y: 795, mood: "searching", bubble: "Đọc chuẩn FW 2.1.3!" },
          { frame: fPin, x: 775, y: 795, mood: "happy", bubble: "Gán trực tiếp 6 nút chuột!" },
        ]}
      />

      <Style2Subtitle words={scene.words} />
    </Style2MacDesktop>
  );
};

// SCENE 6 (Style 2 — Sleep-Aware 500 mAh Lithium Battery Physics): Animated Discharge Curve + <20% Alert Toast + DuyGem Gliding Along Curve!
export const Scene06BatteryPhysics: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fModel = atWord(scene, "500", 0.22);
  const fFreq = atWord(scene, "tần số", 0.48);
  const fAlert = atWord(scene, "20", 0.72);

  const curveProg = interpolate(frame, [fModel, fAlert], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const alertPop = spring({ frame: frame - fAlert, fps, config: { damping: 12, stiffness: 185 } });
  const cardPop = spring({ frame: frame - fFreq, fps, config: { damping: 14, stiffness: 175 } });

  return (
    <Style2MacDesktop {...SW_DESKTOP} activeDockIndex={3} activeTab={0} mascotMood="searching">
      <SfxCue name="tab_switch" from={0} volume={0.40} />
      <SfxCue name="wire_pulse" from={fModel} volume={0.34} />
      <SfxCue name="card_slide" from={fFreq} volume={0.38} />
      <SfxCue name="alert_double" from={fAlert} volume={0.46} />

      <div style={{ fontFamily: "Consolas, monospace", fontSize: 21, color: "#38BDF8", marginBottom: 14, display: "flex", justifyContent: "space-between" }}>
        <span>● battery-state-v1 — 500 mAh Sleep-Aware Physics</span>
        <span style={{ color: "#56E6A5" }}>USB-C 150 mA</span>
      </div>

      {/* Animated SVG Battery Telemetry Graph */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 500,
          borderRadius: 24,
          background: "#111116",
          border: "1.5px solid rgba(56,189,248,0.32)",
          padding: 24,
        }}
      >
        <svg width="860" height="450" viewBox="0 0 860 450">
          {/* Grid */}
          {[70, 155, 240, 325, 410].map((y, i) => (
            <g key={y}>
              <line x1="65" y1={y} x2="825" y2={y} stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
              <text x="12" y={y + 6} fill="#71717A" fontSize="18" fontFamily="Consolas, monospace">
                {`${100 - i * 25}%`}
              </text>
            </g>
          ))}
          {/* 20% Low Battery Threshold Line */}
          <line x1="65" y1="342" x2="825" y2="342" stroke="#EF4444" strokeWidth="2.5" strokeDasharray="8 6" opacity="0.8" />
          <text x="645" y="332" fill="#FCA5A5" fontSize="18" fontWeight="800" fontFamily="Consolas, monospace">
            ALERT &lt; 20%
          </text>

          {/* Fake Vendor Stuck 100% Flatline -> Sudden Cliff Drop */}
          <path
            d="M65 72 H730 L748 410"
            fill="none"
            stroke="#EF4444"
            strokeWidth="4"
            strokeDasharray="10 8"
            opacity="0.72"
          />
          <text x="415" y="54" fill="#F87171" fontSize="20" fontWeight="900" fontFamily="'Segoe UI', sans-serif">
            × Hãng báo ảo 100% rồi sập nguồn đột ngột
          </text>

          {/* Real 125 Hz Smooth Curve (133 Hours!) */}
          <path
            d="M65 72 C290 120, 560 205, 815 330"
            fill="none"
            stroke="#56E6A5"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeDasharray="860"
            strokeDashoffset={860 * (1 - curveProg)}
          />
          <text x="580" y="215" fill="#56E6A5" fontSize="21" fontWeight="900" fontFamily="Consolas, monospace" opacity={curveProg}>
            125 Hz · 133 hrs
          </text>

          {/* Real 1,000 Hz Physics Curve (28.6 Hours!) */}
          <path
            d="M65 72 C240 165, 420 265, 620 385"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeDasharray="760"
            strokeDashoffset={760 * (1 - curveProg)}
          />
          <text x="275" y="295" fill="#38BDF8" fontSize="21" fontWeight="900" fontFamily="Consolas, monospace" opacity={curveProg}>
            1,000 Hz · 28.6 hrs (14 mA)
          </text>
        </svg>

        {/* Native Low Battery Alert Toast Popping In! */}
        <div
          style={{
            position: "absolute",
            right: 28,
            bottom: 26,
            padding: "14px 22px",
            borderRadius: 18,
            background: "linear-gradient(135deg, #DC2626, #991B1B)",
            border: "2px solid #FCA5A5",
            boxShadow: "0 14px 36px rgba(220,38,38,0.5)",
            color: "#FFFFFF",
            fontSize: 21,
            fontWeight: 900,
            transform: `scale(${alertPop})`,
            opacity: alertPop,
          }}
        >
          ⚠ Pin còn 19% — Cắm sạc USB-C ngay!
        </div>
      </div>

      {/* 3 Endurance Metric Pills */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 16,
          marginTop: 24,
          opacity: cardPop,
          transform: `translateY(${interpolate(cardPop, [0, 1], [24, 0])}px)`,
        }}
      >
        {[
          { t: "500 mAh Li-Po", s: "400 mAh khả dụng", col: "#56E6A5" },
          { t: "0.05 mA Idle", s: "Tự ngủ tiết kiệm", col: "#38BDF8" },
          { t: "VID 43172", s: "Bắt sạc USB-C qua 2.4G", col: "#FACC15" },
        ].map((item) => (
          <div key={item.t} style={{ background: "#202028", border: `1.5px solid ${item.col}`, borderRadius: 20, padding: "18px 16px", textAlign: "center" }}>
            <div style={{ fontSize: 25, fontWeight: 900, color: item.col }}>{item.t}</div>
            <div style={{ fontSize: 18, color: "#CBD5E1", marginTop: 4 }}>{item.s}</div>
          </div>
        ))}
      </div>

      {/* DuyGem Gliding Down the Real Battery Curve Teaching Discharge & Alert */}
      <DuyGemTeacher
        scale={0.48}
        showShadow={false}
        waypoints={[
          { frame: 0, x: 180, y: 170, mood: "shocked", bubble: "Bỏ kiểu báo pin ảo 100%!", bubbleSide: "right" },
          { frame: fModel + 15, x: 460, y: 260, mood: "cool", bubble: "Tính mA chuẩn từng Hz!" },
          { frame: fAlert, x: 640, y: 425, mood: "shocked", alert: true, bubble: "Cảnh báo ngay dưới 20%!", bubbleSide: "left" },
        ]}
      />

      <Style2Subtitle words={scene.words} />
    </Style2MacDesktop>
  );
};

// SCENE 8 (Style 2 — 121-Frame 3D Hardware Anatomy & PAW3311 X-Ray Blueprint): Animated X-Ray Scanner + DuyGem Inspecting 3 Core Chips!
export const Scene08XRayAnatomy: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fXray = atWord(scene, "X-Ray", 0.14);
  const fSensor = atWord(scene, "PAW3311", 0.36);
  const fChip = atWord(scene, "FR2012A", 0.58);
  const fSwitch = atWord(scene, "Huano", 0.78);

  const xrayBlend = interpolate(frame, [fXray, fXray + 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const scanY = interpolate(frame, [fXray, scene.durationInFrames - 12], [0, 540], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const specs = [
    { kind: "gpu" as const, title: "PixArt PAW3311", desc: "12,000 DPI · 300 IPS · 35G", col: "#38BDF8", at: fSensor },
    { kind: "cabi" as const, title: "FR2012A 48 MHz", desc: "32-bit MCU · 512 KB Flash", col: "#A855F7", at: fChip },
    { kind: "shield" as const, title: "Huano 80M", desc: "0.7N Tactile · 80 Triệu Click", col: "#56E6A5", at: fSwitch },
  ];

  return (
    <Style2MacDesktop {...SW_DESKTOP} activeDockIndex={3} activeTab={2} mascotMood="searching">
      <SfxCue name="tab_switch" from={0} volume={0.40} />
      <SfxCue name="whoosh_zoom" from={fXray} volume={0.42} />
      <CascadePopSfx frames={specs.map((s) => s.at)} startIndex={2} volume={0.44} />
      <SfxCue name="sparkle_ding" from={fSwitch + 12} volume={0.40} />

      <div style={{ fontFamily: "Consolas, monospace", fontSize: 20, color: "#38BDF8", marginBottom: 12, display: "flex", justifyContent: "space-between" }}>
        <span>● 121-FRAME 3D ANATOMY · X-RAY BLUEPRINT ACTIVE</span>
        <span style={{ color: "#56E6A5" }}>38% EXPLODED</span>
      </div>

      {/* Real Exploded 3D Cross-Fading Into Real PAW3311 X-Ray Blueprint with Sweeping Cyan Laser! */}
      <div style={{ position: "relative", borderRadius: 24, overflow: "hidden", border: "2.5px solid #38BDF8", height: 540, boxShadow: "0 20px 50px rgba(56,189,248,0.28)" }}>
        <Img
          src={staticFile("smailwolf/lp_02_exploded_3d.png")}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 56%" }}
        />
        <Img
          src={staticFile("smailwolf/lp_02_xray_dissection.png")}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 56%", opacity: xrayBlend }}
        />
        {/* Sweeping Cyan X-Ray Laser Line */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: scanY,
            height: 4,
            background: "#22D3EE",
            boxShadow: "0 0 24px 6px rgba(34,211,238,0.85)",
          }}
        />
      </div>

      {/* 3 Hardware Core Spec Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginTop: 22 }}>
        {specs.map((sp) => {
          const p = spring({ frame: frame - sp.at, fps, config: { damping: 13, stiffness: 190 } });
          return (
            <div
              key={sp.title}
              style={{
                background: "#1E1E26",
                border: `2px solid ${sp.col}`,
                borderRadius: 20,
                padding: "16px 14px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                transform: `scale(${p})`,
                opacity: p,
              }}
            >
              <StudioIconNode kind={sp.kind} size={64} shape="squircle" />
              <div style={{ fontSize: 22, fontWeight: 900, color: sp.col, marginTop: 10 }}>{sp.title}</div>
              <div style={{ fontSize: 16, color: "#CBD5E1", marginTop: 4 }}>{sp.desc}</div>
            </div>
          );
        })}
      </div>

      {/* DuyGem Scanning Left -> Center -> Right Over X-Ray Hardware PCB */}
      <DuyGemTeacher
        scale={0.48}
        showShadow={false}
        waypoints={[
          { frame: 0, x: 185, y: 240, mood: "searching", bubble: "Bật X-Ray 121 khung hình!", bubbleSide: "right" },
          { frame: fSensor, x: 465, y: 340, mood: "cool", bubble: "PAW3311 · 12.000 DPI!" },
          { frame: fChip, x: 310, y: 260, mood: "searching", bubble: "FR2012A 48 MHz!", bubbleSide: "right" },
          { frame: fSwitch, x: 700, y: 260, mood: "happy", bubble: "Huano 80 triệu click!", bubbleSide: "left" },
        ]}
      />

      <Style2Subtitle words={scene.words} />
    </Style2MacDesktop>
  );
};

// SCENE 10 (Style 2 — Live 1,000 Hz Polling Arena + Huano 80M Switch Bench + Delta Macro Timeline): Animated Clicking MacCursor!
export const Scene10BenchMacro: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fHz = atWord(scene, "1.000", 0.16);
  const fHuano = atWord(scene, "Huano", 0.44);
  const fMacro = atWord(scene, "macro", 0.68);

  const clickFrames = [fHuano, fHuano + 10, fHuano + 20, fHuano + 30];
  const hzVal = Math.round(interpolate(frame, [fHz, fHz + 36], [125, 1000], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const macroBlocks = [
    { k: "0x04", ms: "14ms", at: fMacro },
    { k: "UP", ms: "9ms", at: fMacro + 10 },
    { k: "0x16", ms: "16ms", at: fMacro + 20 },
    { k: "UP", ms: "11ms", at: fMacro + 30 },
    { k: "0x10", ms: "4ms", at: fMacro + 40 },
  ];

  // Animated MacCursor swirling inside Hz pad then clicking Huano Switch Bench
  const curX = interpolate(frame, [fHz, fHz + 18, fHz + 36, fHuano, fHuano + 34], [250, 620, 400, 295, 295], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const curY = interpolate(frame, [fHz, fHz + 18, fHz + 36, fHuano, fHuano + 34], [480, 440, 515, 620, 620], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const isClicking = clickFrames.some((cf) => frame >= cf && frame <= cf + 4);

  return (
    <Style2MacDesktop {...SW_DESKTOP} activeDockIndex={3} activeTab={2} mascotMood="cool">
      <SfxCue name="tab_switch" from={0} volume={0.40} />
      <SfxCue name="meter_rev" from={fHz} volume={0.34} />
      {clickFrames.map((cf) => (
        <SfxCue key={cf} name="mouse_click" from={cf} volume={0.48} />
      ))}
      <CascadePopSfx frames={macroBlocks.map((m) => m.at)} startIndex={1} volume={0.34} />

      {/* Top Live 1,000 Hz Telemetry Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <div style={{ padding: "10px 22px", borderRadius: 16, background: "linear-gradient(135deg, #059669, #10B981)", color: "#FFFFFF", fontSize: 28, fontWeight: 900, fontFamily: "Consolas, monospace" }}>
          ● LIVE {hzVal} Hz · 1.0 ms
        </div>
        <div style={{ padding: "10px 20px", borderRadius: 16, background: "#202028", border: "1.5px solid #38BDF8", color: "#38BDF8", fontSize: 22, fontWeight: 900, fontFamily: "Consolas, monospace" }}>
          HUANO 80M CLEAN ✓
        </div>
      </div>

      {/* Real Live Hz & Huano 80M Switch Bench Screenshot */}
      <div style={{ borderRadius: 22, overflow: "hidden", border: "2px solid rgba(56,189,248,0.5)", height: 500, marginBottom: 22 }}>
        <Img src={staticFile("smailwolf/lp_07_hz_huano_bench.png")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 48%", display: "block" }} />
      </div>

      {/* Animated Millisecond Delta Macro Timeline [240, 13] */}
      <div style={{ background: "#1E1E26", border: "1.5px solid #A855F7", borderRadius: 22, padding: "18px 24px" }}>
        <div style={{ fontFamily: "Consolas, monospace", fontSize: 19, color: "#C084FC", fontWeight: 900, marginBottom: 14 }}>
          DELTA MACRO TIMELINE · [240, 13] · performance.now()
        </div>
        <div style={{ display: "flex", gap: 14, justifyContent: "space-between" }}>
          {macroBlocks.map((mb) => {
            const p = spring({ frame: frame - mb.at, fps, config: { damping: 13, stiffness: 200 } });
            return (
              <div
                key={`${mb.k}-${mb.ms}`}
                style={{
                  flex: 1,
                  background: "#121218",
                  border: "2px solid #A855F7",
                  borderRadius: 14,
                  padding: "12px 10px",
                  textAlign: "center",
                  transform: `scale(${p})`,
                  opacity: p,
                }}
              >
                <div style={{ fontSize: 22, fontWeight: 900, color: "#FFFFFF", fontFamily: "Consolas, monospace" }}>{mb.k}</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: "#56E6A5", fontFamily: "Consolas, monospace", marginTop: 3 }}>{mb.ms}</div>
              </div>
            );
          })}
        </div>
      </div>

      <MacCursor x={curX} y={curY} clicking={isClicking} opacity={frame >= fHz ? 1 : 0} />

      <DuyGemTeacher
        scale={0.46}
        showShadow={false}
        waypoints={[
          { frame: 0, x: 760, y: 245, mood: "cool", bubble: "Test 1.000 Hz trực tiếp!", bubbleSide: "left" },
          { frame: fHuano, x: 690, y: 500, mood: "happy", bubble: "Đo click Huano 80M!", bubbleSide: "left" },
          { frame: fMacro, x: 200, y: 740, mood: "cool", bubble: "Ghi Macro chuẩn từng ms!", bubbleSide: "right" },
        ]}
      />

      <Style2Subtitle words={scene.words} />
    </Style2MacDesktop>
  );
};

// SCENE 11 (Style 2 — 154 Unit Tests + 800 HID Fuzz Cases + Silent Rust Updater + 21 Multi-OS Packages)
export const Scene11TestsAndReleases: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fFuzz = atWord(scene, "800", 0.30);
  const fPkg = atWord(scene, "Windows", 0.62);

  const cmds = [
    { txt: "$ npx tsx tests/hid.test.ts       # ✓ 75 protocol tests PASS", col: "#56E6A5", start: 6 },
    { txt: "$ npx tsx tests/battery.test.ts   # ✓ 53 battery tests PASS", col: "#38BDF8", start: 32 },
    { txt: "$ npx tsx tests/updater.test.ts   # ✓ 21 Rust rustls updater", col: "#C084FC", start: 54 },
    { txt: "$ npx tsx tests/hid-fuzz.test.ts  # ✓ 800/800 wire fuzz PASS!", col: "#FACC15", start: fFuzz },
  ];

  const osCards = [
    { kind: "windows" as const, os: "Windows x64/x86", meta: "18 MB · .exe/.msi/.zip", at: fPkg },
    { kind: "macos" as const, os: "macOS ARM64/x64", meta: "23 MB · .dmg M1–M4", at: fPkg + 12 },
    { kind: "linux" as const, os: "Linux x64/ARM64", meta: "20 MB · AppImage/deb/rpm", at: fPkg + 24 },
  ];

  const relPop = spring({ frame: frame - (fPkg - 6), fps, config: { damping: 14, stiffness: 175 } });

  return (
    <Style2MacDesktop {...SW_DESKTOP} activeDockIndex={4} activeTab={3} mascotMood="happy">
      <SfxCue name="tab_switch" from={0} volume={0.40} />
      <TypingSfx startFrame={6} charCount={42} charsPerFrame={2.8} tickEveryFrames={3} volume={0.24} endEnter={true} />
      <TypingSfx startFrame={fFuzz} charCount={44} charsPerFrame={2.8} tickEveryFrames={3} volume={0.24} endEnter={true} />
      <SfxCue name="success_chime" from={fFuzz + 18} volume={0.44} />
      <SfxCue name="card_slide" from={Math.max(4, fPkg - 6)} volume={0.38} />
      <CascadePopSfx frames={osCards.map((o) => o.at)} startIndex={2} volume={0.42} />

      {/* Live Test & Fuzz Verification Terminal */}
      <div style={{ background: "#111116", border: "1.5px solid rgba(250,204,21,0.35)", borderRadius: 20, padding: "20px 24px", fontFamily: "Consolas, monospace", fontSize: 21, lineHeight: 1.95 }}>
        {cmds.map((c, idx) => {
          if (frame < c.start) return null;
          const n = Math.min(c.txt.length, Math.floor((frame - c.start) * 3.0));
          return (
            <div key={idx} style={{ color: c.col, fontWeight: idx === 3 ? 900 : 700 }}>
              {c.txt.slice(0, n)}
            </div>
          );
        })}
      </div>

      {/* Real Cross-Platform Download Matrix + 3 Rich OS Cards */}
      <div
        style={{
          marginTop: 22,
          borderRadius: 22,
          overflow: "hidden",
          border: "1.5px solid rgba(59,130,246,0.45)",
          height: 310,
          transform: `translateY(${interpolate(relPop, [0, 1], [28, 0])}px)`,
          opacity: relPop,
        }}
      >
        <Img src={staticFile("smailwolf/lp_08_downloads_matrix.png")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 45%", display: "block" }} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginTop: 20 }}>
        {osCards.map((oc) => {
          const p = spring({ frame: frame - oc.at, fps, config: { damping: 13, stiffness: 190 } });
          return (
            <div
              key={oc.os}
              style={{
                background: "#202028",
                border: "1.5px solid rgba(255,255,255,0.14)",
                borderRadius: 20,
                padding: "16px 12px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                transform: `scale(${p})`,
                opacity: p,
              }}
            >
              <StudioIconNode kind={oc.kind} size={62} shape="squircle" badgeType="check" />
              <div style={{ fontSize: 19, fontWeight: 900, color: "#FFFFFF", marginTop: 10 }}>{oc.os}</div>
              <div style={{ fontSize: 15, color: "#94A3B8", fontFamily: "Consolas, monospace", marginTop: 3 }}>{oc.meta}</div>
            </div>
          );
        })}
      </div>

      <DuyGemTeacher
        scale={0.46}
        showShadow={false}
        waypoints={[
          { frame: 0, x: 780, y: 175, mood: "cool", bubble: "154 Test + 800 Fuzz PASS!", bubbleSide: "left" },
          { frame: fPkg, x: 210, y: 540, mood: "happy", bubble: "21 gói Win · macOS · Linux!", bubbleSide: "right" },
        ]}
      />

      <Style2Subtitle words={scene.words} />
    </Style2MacDesktop>
  );
};
