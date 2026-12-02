import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { atPct, atWord, SceneData, Style1Canvas, Style1Subtitle } from "../../components/Shared";
import { CascadePopSfx, CounterTicksSfx, SfxCue } from "../../components/Sfx";
import { MacCursor, StudioIconNode } from "../../components/StudioIcons";
import { DuyGemTeacher } from "./DuyGemTeacher";

// SCENE 1 (Style 1 — Pain Point Hook): DuyGem glides LEFT -> CENTER -> RIGHT inspecting 480 MB, 220 MB RAM, & Stuck 100% Fake Battery!
export const Scene01VendorPain: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fNode1 = atWord(scene, "480", 0.16);
  const fNode2 = atWord(scene, "220", 0.38);
  const fNode3 = atWord(scene, "pin", 0.62);
  const fCard = Math.min(fNode1 + 10, atPct(scene, 0.30));

  const n1 = spring({ frame: frame - fNode1, fps, config: { damping: 13, stiffness: 185 } });
  const n2 = spring({ frame: frame - fNode2, fps, config: { damping: 13, stiffness: 185 } });
  const n3 = spring({ frame: frame - fNode3, fps, config: { damping: 13, stiffness: 185 } });
  const barPop = spring({ frame: frame - fCard, fps, config: { damping: 15, stiffness: 170 } });
  const fillW = interpolate(frame, [fCard + 6, fNode3 + 22], [18, 95], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <Style1Canvas>
      <SfxCue name="pop_bubble" from={0} volume={0.42} />
      <SfxCue name="alert_double" from={14} volume={0.44} />
      <SfxCue name="pop_c5" from={fNode1} volume={0.42} />
      <SfxCue name="whoosh_zoom" from={Math.max(4, fNode2 - 8)} volume={0.22} />
      <SfxCue name="pop_d5" from={fNode2} volume={0.42} />
      <SfxCue name="lock_clack" from={fNode3} volume={0.46} />
      <SfxCue name="meter_rev" from={fCard + 6} volume={0.32} />

      <div style={{ position: "absolute", top: 245, left: 0, right: 0, height: 920 }}>
        {/* Connecting Dashed Warning Wires */}
        <svg width="1080" height="920" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <line x1="210" y1="305" x2="210" y2={305 + 150 * n1} stroke="#EF4444" strokeWidth="3.5" strokeDasharray="7 6" opacity={0.6 * n1} />
          <line x1="540" y1="305" x2="540" y2={305 + 150 * n2} stroke="#F97316" strokeWidth="3.5" strokeDasharray="7 6" opacity={0.6 * n2} />
          <line x1="870" y1="305" x2="870" y2={305 + 150 * n3} stroke="#DC2626" strokeWidth="3.5" strokeDasharray="7 6" opacity={0.7 * n3} />
        </svg>

        {/* DuyGem Teacher Gliding Left -> Center -> Right Teaching Each Bloat Problem */}
        <DuyGemTeacher
          scale={0.84}
          waypoints={[
            { frame: 0, x: 540, y: 175, mood: "shocked", alert: true, bubble: "App chuột hãng nặng quá!" },
            { frame: fNode1, x: 215, y: 205, mood: "shocked", alert: true, bubble: "480 MB bộ cài!", bubbleSide: "right" },
            { frame: fNode2, x: 540, y: 190, mood: "shocked", alert: true, bubble: "220+ MB RAM ngầm!" },
            { frame: fNode3, x: 860, y: 205, mood: "shocked", alert: true, bubble: "Pin ảo đứng im 100%!", bubbleSide: "left" },
          ]}
        />

        {/* 3 Rich Multi-Layer Pain Nodes */}
        <div style={{ position: "absolute", top: 430, left: 145 }}>
          <StudioIconNode kind="electron" shape="squircle" size={130} badgeType="x" label="480 MB Bloat" scale={n1} opacity={n1} />
        </div>
        <div style={{ position: "absolute", top: 430, left: 475 }}>
          <StudioIconNode kind="ram" shape="squircle" size={130} badgeType="warn" label="220 MB RAM" scale={n2} opacity={n2} />
        </div>
        <div style={{ position: "absolute", top: 430, left: 805 }}>
          <StudioIconNode kind="shield" shape="squircle" size={130} badgeType="lock" label="Pin ảo 100%" scale={n3} opacity={n3} />
        </div>

        {/* Elevated Vendor Suite Warning Card */}
        <div
          style={{
            position: "absolute",
            top: 675,
            left: "50%",
            transform: `translateX(-50%) scale(${interpolate(barPop, [0, 1], [0.86, 1])})`,
            opacity: barPop,
            width: 850,
            background: "#FFFFFF",
            borderRadius: 28,
            padding: "22px 28px",
            boxShadow: "0 22px 54px rgba(15,23,42,0.12)",
            border: "2px solid rgba(239,68,68,0.34)",
            display: "flex",
            alignItems: "center",
            gap: 22,
          }}
        >
          <StudioIconNode kind="ram" size={78} shape="squircle" />
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, fontWeight: 900, marginBottom: 12 }}>
              <span style={{ color: "#18181B" }}>Stock Vendor Mouse Suite</span>
              <span style={{ color: "#DC2626" }}>480 MB · RING-0 · PIN ẢO</span>
            </div>
            <div style={{ height: 22, borderRadius: 12, background: "#F1F5F9", overflow: "hidden" }}>
              <div
                style={{
                  width: `${fillW}%`,
                  height: "100%",
                  borderRadius: 12,
                  background: "linear-gradient(90deg, #F97316, #EF4444, #DC2626)",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <Style1Subtitle words={scene.words} top={1245} />
    </Style1Canvas>
  );
};

// SCENE 2 (Style 1 — Repo Reveal): Official SMAILWOLF Logo + GitHub Window + Author Avatar + DuyGem Gliding Across Stats
export const Scene02RepoReveal: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fLogo = 4;
  const fLine = atWord(scene, "SMAILWOLF", 0.14);
  const fCard = atWord(scene, "v3.0.13", 0.28);
  const fStat = atWord(scene, "MIT", 0.52);

  const logoPop = spring({ frame: frame - fLogo, fps, config: { damping: 14, stiffness: 180 } });
  const cardPop = spring({ frame: frame - fCard, fps, config: { damping: 15, stiffness: 170 } });
  const statPop = spring({ frame: frame - fStat, fps, config: { damping: 14, stiffness: 170 } });
  const underlineW = interpolate(frame, [fLine, fLine + 34], [0, 460], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const commitsVal = Math.round(interpolate(frame, [fStat + 4, fStat + 48], [0, 98], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const relVal = Math.round(interpolate(frame, [fStat + 4, fStat + 42], [0, 13], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <Style1Canvas>
      <SfxCue name="whoosh_clean" from={0} volume={0.36} />
      <SfxCue name="card_pop" from={fLogo} volume={0.42} />
      <SfxCue name="brush_stroke" from={fLine} volume={0.44} />
      <SfxCue name="card_slide" from={fCard} volume={0.40} />
      <SfxCue name="impact_pill" from={fStat} volume={0.42} />
      <CounterTicksSfx startFrame={fStat + 4} endFrame={fStat + 48} step={6} volume={0.20} finishDing={true} />

      {/* Top Official SMAILWOLF Transparent Logo + Gemini Blue->Violet Hand-Drawn Underline */}
      <div
        style={{
          position: "absolute",
          top: 196,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scale(${logoPop})`,
        }}
      >
        <Img src={staticFile("smailwolf/page_extra_1_img_01.png")} style={{ height: 74, width: "auto" }} />
        <div style={{ fontSize: 34, fontWeight: 900, color: "#1E293B", marginTop: 4, letterSpacing: -0.6 }}>
          M3 Pro Clean-Room Rust Driver · <span style={{ color: "#2563EB" }}>v3.0.13</span>
        </div>
        <svg width="500" height="20" style={{ display: "block", marginTop: 4 }}>
          <defs>
            <linearGradient id="swGemLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#4285F4" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <path d={`M20 13 Q250 2 ${20 + underlineW} 12`} stroke="url(#swGemLine)" strokeWidth="8" strokeLinecap="round" fill="none" />
        </svg>
      </div>

      {/* Real Harvested GitHub Window Card */}
      <div
        style={{
          position: "absolute",
          top: 392,
          left: "50%",
          transform: `translateX(-50%) scale(${interpolate(cardPop, [0, 1], [0.85, 1])})`,
          opacity: cardPop,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div style={{ marginBottom: -34, zIndex: 5 }}>
          <StudioIconNode kind="github" shape="circle" size={94} />
        </div>
        <div
          style={{
            width: 890,
            borderRadius: 24,
            background: "#FFFFFF",
            overflow: "hidden",
            border: "1.5px solid rgba(15,23,42,0.10)",
            boxShadow: "0 26px 64px rgba(15,23,42,0.16)",
          }}
        >
          <div style={{ height: 42, background: "#18181B", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 18px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#EF4444" }} />
              <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#FACC15" }} />
              <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#10B981" }} />
              <span style={{ color: "#94A3B8", fontSize: 17, marginLeft: 12, fontFamily: "Consolas, monospace" }}>
                github.com/duyzoz/Smail-Wolf-M3-Pro
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Img src={staticFile("smailwolf/github_owner_duyzoz.png")} style={{ width: 24, height: 24, borderRadius: "50%" }} />
              <span style={{ color: "#56E6A5", fontSize: 15, fontWeight: 800 }}>by NTKD-dev · MIT</span>
            </div>
          </div>
          <Img
            src={staticFile("smailwolf/screenshot_primary_hero_crop.png")}
            style={{ width: "100%", height: 410, objectFit: "cover", objectPosition: "top left", display: "block" }}
          />
        </div>

        {/* Live Stat Cards */}
        <div
          style={{
            display: "flex",
            gap: 20,
            marginTop: 26,
            transform: `translateY(${interpolate(statPop, [0, 1], [24, 0])}px)`,
            opacity: statPop,
          }}
        >
          <div style={{ width: 280, background: "#FFFFFF", borderRadius: 22, padding: "18px 20px", boxShadow: "0 16px 38px rgba(15,23,42,0.10)", border: "2px solid rgba(249,115,22,0.45)", display: "flex", alignItems: "center", gap: 14 }}>
            <StudioIconNode kind="rust" size={66} shape="squircle" />
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#64748B" }}>RELEASES</div>
              <div style={{ fontSize: 44, fontWeight: 900, color: "#EA580C", lineHeight: 1.05 }}>{relVal} bản</div>
            </div>
          </div>
          <div style={{ width: 280, background: "#FFFFFF", borderRadius: 22, padding: "18px 20px", boxShadow: "0 16px 38px rgba(15,23,42,0.10)", border: "2px solid rgba(59,130,246,0.45)", display: "flex", alignItems: "center", gap: 14 }}>
            <StudioIconNode kind="code" size={66} shape="squircle" />
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#64748B" }}>COMMITS</div>
              <div style={{ fontSize: 44, fontWeight: 900, color: "#2563EB", lineHeight: 1.05 }}>{commitsVal}</div>
            </div>
          </div>
          <div style={{ width: 280, background: "#FFFFFF", borderRadius: 22, padding: "18px 20px", boxShadow: "0 16px 38px rgba(15,23,42,0.10)", border: "2px solid rgba(16,185,129,0.45)", display: "flex", alignItems: "center", gap: 14 }}>
            <StudioIconNode kind="shield" size={66} shape="squircle" />
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#64748B" }}>LICENSE</div>
              <div style={{ fontSize: 44, fontWeight: 900, color: "#059669", lineHeight: 1.05 }}>MIT</div>
            </div>
          </div>
        </div>
      </div>

      {/* DuyGem Teacher Gliding from Left Repo Edge to Right USB-Direct Badge */}
      <DuyGemTeacher
        scale={0.68}
        waypoints={[
          { frame: 0, x: 170, y: 460, mood: "searching", bubble: "Đập đi xây lại lõi Rust!", bubbleSide: "right" },
          { frame: fCard + 20, x: 890, y: 470, mood: "cool", bubble: "v3.0.13-rust MIT!", bubbleSide: "left" },
          { frame: fStat + 18, x: 860, y: 1085, mood: "happy", bubble: "Giải mã USB trực tiếp!", bubbleSide: "left" },
        ]}
      />

      <Style1Subtitle words={scene.words} top={1290} />
    </Style1Canvas>
  );
};

// SCENE 7 (Style 1 — Liquid Glass 3D Landing Page Showcase): Real Landing Page Scroll + DuyGem Gliding Across 360° Rig!
export const Scene07LiquidGlassLanding: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fWin = 4;
  const fPills = atWord(scene, "360", 0.48);
  const winPop = spring({ frame: frame - fWin, fps, config: { damping: 15, stiffness: 170 } });
  const pillPop = spring({ frame: frame - fPills, fps, config: { damping: 13, stiffness: 185 } });
  const mouseTilt = Math.sin(frame * 0.08) * 9;
  const panY = interpolate(frame, [20, scene.durationInFrames - 18], [0, -140], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <Style1Canvas>
      <SfxCue name="whoosh_clean" from={0} volume={0.38} />
      <SfxCue name="card_pop_heavy" from={fWin} volume={0.44} />
      <CascadePopSfx frames={[fPills, fPills + 12, fPills + 24]} startIndex={2} volume={0.38} />

      <div style={{ position: "absolute", top: 184, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "8px 22px", borderRadius: 999, background: "#FFFFFF", border: "1.5px solid #93C5FD", boxShadow: "0 8px 20px rgba(59,130,246,0.16)", fontSize: 21, fontWeight: 900, color: "#2563EB" }}>
          <span>✦</span>
          <span>smailwolfm3pro.vercel.app · Liquid Glass 3D</span>
        </div>
      </div>

      {/* Frosted Safari Browser Frame Showing Real Live Liquid Glass Landing Page */}
      <div
        style={{
          position: "absolute",
          top: 256,
          left: "50%",
          transform: `translateX(-50%) scale(${interpolate(winPop, [0, 1], [0.88, 1])})`,
          opacity: winPop,
          width: 930,
          height: 850,
          borderRadius: 30,
          background: "#FFFFFF",
          border: "2px solid rgba(59,130,246,0.28)",
          boxShadow: "0 30px 75px rgba(37,99,235,0.18)",
          overflow: "hidden",
        }}
      >
        <div style={{ height: 46, background: "#F8FAFC", borderBottom: "1px solid #E2E8F0", display: "flex", alignItems: "center", padding: "0 20px", gap: 9 }}>
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#EF4444" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#FACC15" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#10B981" }} />
          <div style={{ marginLeft: 18, padding: "4px 20px", borderRadius: 999, background: "#EFF6FF", color: "#1D4ED8", fontSize: 16, fontWeight: 700, fontFamily: "Consolas, monospace" }}>
            https://smailwolfm3pro.vercel.app
          </div>
        </div>
        <div style={{ position: "relative", height: 804, overflow: "hidden" }}>
          <Img
            src={staticFile("smailwolf/screenshot_extra_1_vertical.png")}
            style={{ width: "100%", height: "auto", transform: `translateY(${panY}px)`, display: "block" }}
          />
          {/* Floating Live 360° Badge Overlay */}
          <div
            style={{
              position: "absolute",
              bottom: 24,
              left: "50%",
              transform: `translateX(-50%) scale(${pillPop})`,
              opacity: pillPop,
              display: "flex",
              gap: 14,
            }}
          >
            {["360° Hero Rig", "58G · 12K DPI", "1,000 Hz · 1ms"].map((txt, i) => (
              <div
                key={txt}
                style={{
                  padding: "11px 22px",
                  borderRadius: 999,
                  background: i === 0 ? "linear-gradient(135deg, #3B82F6, #8B5CF6)" : "rgba(15,23,42,0.90)",
                  color: "#FFFFFF",
                  fontSize: 21,
                  fontWeight: 900,
                  boxShadow: "0 12px 26px rgba(15,23,42,0.28)",
                  border: "1.5px solid rgba(255,255,255,0.45)",
                }}
              >
                {txt}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Transparent Mouse Rotating Softly Beside DuyGem */}
      <div
        style={{
          position: "absolute",
          top: 430,
          right: 78,
          transform: `rotate(${mouseTilt}deg) scale(${pillPop})`,
          opacity: pillPop,
          filter: "drop-shadow(0 24px 36px rgba(37,99,235,0.28))",
          zIndex: 40,
        }}
      >
        <Img src={staticFile("smailwolf/mouse-hero-480.webp")} style={{ width: 170, height: "auto" }} />
      </div>

      {/* DuyGem Teacher Gliding Across the Liquid Glass Showcase */}
      <DuyGemTeacher
        scale={0.72}
        waypoints={[
          { frame: 0, x: 185, y: 980, mood: "happy", bubble: "Liquid Glass mượt như Apple!", bubbleSide: "right" },
          { frame: fPills, x: 855, y: 980, mood: "cool", bubble: "Xoay chuột 360° trực tiếp!", bubbleSide: "left" },
        ]}
      />

      <Style1Subtitle words={scene.words} top={1225} />
    </Style1Canvas>
  );
};

// SCENE 9 (Style 1 — 67-Skin Precision Cutouts Live Carousel): Real Coverflow + 6 Actual 944x1667 Skins Swapping Live with DuyGem!
export const Scene09SkinVault67: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const skins = [
    { name: "Pure White", code: "DEFAULT", file: "smailwolf/mouse-hero-480.webp", col: "#3B82F6" },
    { name: "Oni Crimson", code: "SKIN A03", file: "smailwolf/skin_A03.webp", col: "#EF4444" },
    { name: "Cyber Neon", code: "SKIN F02", file: "smailwolf/skin_F02.webp", col: "#8B5CF6" },
    { name: "Hologram", code: "SKIN C07", file: "smailwolf/skin_C07.webp", col: "#06B6D4" },
    { name: "Stealth Carbon", code: "SKIN B01", file: "smailwolf/skin_B01.webp", col: "#334155" },
    { name: "Prism Wave", code: "SKIN C05", file: "smailwolf/skin_C05.webp", col: "#EC4899" },
  ];

  const stepF = Math.max(20, Math.floor((scene.durationInFrames - 24) / skins.length));
  const swapFrames = skins.map((_, i) => 10 + i * stepF);
  const activeIdx = Math.min(skins.length - 1, Math.max(0, Math.floor((frame - 10) / stepF)));
  const activeSkin = skins[activeIdx];
  const localPop = spring({ frame: frame - swapFrames[activeIdx], fps, config: { damping: 12, stiffness: 195 } });
  const coverPop = spring({ frame: frame - 4, fps, config: { damping: 15, stiffness: 170 } });

  return (
    <Style1Canvas>
      <SfxCue name="whoosh_clean" from={0} volume={0.36} />
      <CascadePopSfx frames={swapFrames} volume={0.44} />

      {/* Top Real 3D Coverflow Vault Strip */}
      <div
        style={{
          position: "absolute",
          top: 178,
          left: "50%",
          transform: `translateX(-50%) scale(${interpolate(coverPop, [0, 1], [0.9, 1])})`,
          opacity: coverPop,
          width: 920,
          borderRadius: 24,
          overflow: "hidden",
          border: "2px solid rgba(59,130,246,0.28)",
          boxShadow: "0 20px 50px rgba(15,23,42,0.12)",
          background: "#FFFFFF",
        }}
      >
        <Img
          src={staticFile("smailwolf/lp_03_coverflow_67skins.png")}
          style={{ width: "100%", height: 345, objectFit: "cover", objectPosition: "center 56%", display: "block" }}
        />
      </div>

      {/* Live Transparent Cutout Showcase Stage (Swapping Real 944x1667 WebP Skins!) */}
      <div
        style={{
          position: "absolute",
          top: 560,
          left: "50%",
          transform: "translateX(-50%)",
          width: 920,
          height: 585,
          borderRadius: 32,
          background: "#FFFFFF",
          border: `2.5px solid ${activeSkin.col}`,
          boxShadow: `0 24px 60px ${activeSkin.col}28`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "24px 44px",
        }}
      >
        {/* Left: Active Big Real Cutout Mouse */}
        <div style={{ width: 320, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div
            style={{
              transform: `scale(${interpolate(localPop, [0, 1], [0.76, 1])}) rotate(${interpolate(localPop, [0, 1], [-10, 0])}deg)`,
              filter: `drop-shadow(0 24px 30px ${activeSkin.col}44)`,
            }}
          >
            <Img src={staticFile(activeSkin.file)} style={{ height: 420, width: "auto", objectFit: "contain" }} />
          </div>
          <div
            style={{
              marginTop: 14,
              padding: "8px 22px",
              borderRadius: 999,
              background: activeSkin.col,
              color: "#FFFFFF",
              fontSize: 22,
              fontWeight: 900,
            }}
          >
            {activeSkin.name} · {activeSkin.code}
          </div>
        </div>

        {/* Right: 6-Skin Selector Grid Highlighting Live */}
        <div style={{ width: 470 }}>
          <div style={{ fontSize: 22, fontWeight: 900, color: "#64748B", marginBottom: 14 }}>
            67 SKINS · 944×1667 · ZERO FIRMWARE TOUCH
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
            {skins.map((sk, idx) => {
              const isAct = idx === activeIdx;
              return (
                <div
                  key={sk.code}
                  style={{
                    background: isAct ? `${sk.col}16` : "#F8FAFC",
                    border: isAct ? `3px solid ${sk.col}` : "1.5px solid #E2E8F0",
                    borderRadius: 20,
                    padding: "12px 8px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    transform: isAct ? "scale(1.07)" : "scale(1)",
                    boxShadow: isAct ? `0 10px 24px ${sk.col}30` : "none",
                  }}
                >
                  <Img src={staticFile(sk.file)} style={{ height: 112, width: "auto" }} />
                  <div style={{ fontSize: 15, fontWeight: 900, color: "#0F172A", marginTop: 6 }}>{sk.name}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* DuyGem Teacher Gliding Cleanly Along the Corridor Between Coverflow & Skin Vault */}
      <DuyGemTeacher
        scale={0.62}
        waypoints={[
          { frame: 0, x: 210, y: 540, mood: "happy", bubble: "67 Skin tách nền thật!" },
          { frame: swapFrames[2], x: 540, y: 540, mood: "cool", bubble: "Đổi mượt không chạm firmware!" },
          { frame: swapFrames[4], x: 860, y: 540, mood: "happy", bubble: "Chuẩn từng pixel 944×1667!" },
        ]}
      />

      <Style1Subtitle words={scene.words} top={1235} />
    </Style1Canvas>
  );
};

// SCENE 12 (Style 1 — Outro CTA): Happy DuyGem Glides to Center, Waving + Cursor Clicks Follow -> Following ✓!
export const Scene12OutroCTA: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fFollow = atPct(scene, 0.14);
  const fClick = atPct(scene, 0.28);
  const fHeart = fClick + 8;
  const fCard = atWord(scene, "GitHub", 0.36);

  const followPop = spring({ frame: frame - fFollow, fps, config: { damping: 14, stiffness: 185 } });
  const heartPop = spring({ frame: frame - fHeart, fps, config: { damping: 12, stiffness: 180 } });
  const cardPop = spring({ frame: frame - fCard, fps, config: { damping: 15, stiffness: 170 } });

  const clickedFollow = frame >= fClick;
  const cursorX = interpolate(frame, [fFollow, fClick, fClick + 28], [640, 405, 720], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cursorY = interpolate(frame, [fFollow, fClick, fClick + 28], [500, 345, 520], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cursorOpacity = interpolate(frame, [fFollow - 2, fFollow + 4, fClick + 20, fClick + 32], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const heartPulse = 1 + Math.sin(frame * 0.24) * 0.1;

  return (
    <Style1Canvas>
      <SfxCue name="whoosh_clean" from={0} volume={0.34} />
      <SfxCue name="pop_bubble" from={2} volume={0.40} />
      <SfxCue name="card_pop" from={fFollow} volume={0.38} />
      <SfxCue name="mouse_click" from={fClick} volume={0.50} />
      <SfxCue name="heart_pop" from={fHeart} volume={0.48} />
      <SfxCue name="card_slide" from={fCard} volume={0.36} />
      <SfxCue name="outro_chord" from={atPct(scene, 0.72)} volume={0.44} durationInFrames={48} />

      <div style={{ position: "absolute", top: 286, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
        {/* Follow Pill + Shaded Heart */}
        <div style={{ display: "flex", alignItems: "center", gap: 110, marginBottom: 14 }}>
          <div
            style={{
              padding: "16px 38px",
              borderRadius: 999,
              background: clickedFollow ? "linear-gradient(135deg, #10B981, #059669)" : "#18181B",
              color: "#FFFFFF",
              fontSize: 30,
              fontWeight: 900,
              boxShadow: clickedFollow ? "0 16px 38px rgba(16,185,129,0.42)" : "0 16px 35px rgba(0,0,0,0.22)",
              transform: `scale(${followPop * (frame >= fClick && frame <= fClick + 4 ? 0.92 : 1)})`,
            }}
          >
            {clickedFollow ? "Following ✓" : "Follow"}
          </div>
          <div style={{ transform: `scale(${heartPop * heartPulse})`, filter: "drop-shadow(0 14px 26px rgba(244,63,94,0.38))" }}>
            <svg width="82" height="74" viewBox="0 0 11 10" shapeRendering="crispEdges">
              <rect x="2" y="0" width="2" height="1" fill="#F43F5E" />
              <rect x="7" y="0" width="2" height="1" fill="#F43F5E" />
              <rect x="1" y="1" width="4" height="1" fill="#FB7185" />
              <rect x="6" y="1" width="4" height="1" fill="#F43F5E" />
              <rect x="0" y="2" width="11" height="3" fill="#F43F5E" />
              <rect x="2" y="2" width="1" height="1" fill="#FFE4E6" />
              <rect x="1" y="5" width="9" height="1" fill="#E11D48" />
              <rect x="2" y="6" width="7" height="1" fill="#E11D48" />
              <rect x="3" y="7" width="5" height="1" fill="#BE123C" />
              <rect x="4" y="8" width="3" height="1" fill="#BE123C" />
              <rect x="5" y="9" width="1" height="1" fill="#9F1239" />
            </svg>
          </div>
        </div>

        {/* Spacer for DuyGem Center Gliding Hero */}
        <div style={{ height: 295 }} />

        {/* Dual Repo + 3D Landing Summary Card */}
        <div
          style={{
            marginTop: 22,
            padding: "22px 34px",
            borderRadius: 28,
            background: "#FFFFFF",
            border: "2px solid rgba(59,130,246,0.40)",
            boxShadow: "0 20px 48px rgba(37,99,235,0.14)",
            display: "flex",
            alignItems: "center",
            gap: 22,
            transform: `translateY(${interpolate(cardPop, [0, 1], [28, 0])}px)`,
            opacity: cardPop,
          }}
        >
          <Img src={staticFile("smailwolf/mouse-hero-480.webp")} style={{ height: 84, width: "auto" }} />
          <div>
            <div style={{ fontSize: 27, fontWeight: 900, color: "#0F172A" }}>SMAILWOLF M3 Pro · v3.0.13-rust</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#2563EB", marginTop: 4 }}>github.com/duyzoz/Smail-Wolf-M3-Pro</div>
            <div style={{ fontSize: 19, fontWeight: 800, color: "#059669", marginTop: 2 }}>smailwolfm3pro.vercel.app · MIT Free</div>
          </div>
        </div>
      </div>

      {/* Happy DuyGem Glides In From Left and Waves Center-Stage! */}
      <DuyGemTeacher
        scale={1.18}
        waypoints={[
          { frame: 0, x: 260, y: 575, mood: "happy" },
          { frame: Math.max(18, fClick), x: 540, y: 565, mood: "happy" },
          { frame: atPct(scene, 0.85), x: 540, y: 565, mood: "happy" },
        ]}
      />

      <MacCursor x={cursorX} y={cursorY} clicking={frame >= fClick - 1 && frame <= fClick + 4} opacity={cursorOpacity} />
      <Style1Subtitle words={scene.words} top={1245} />
    </Style1Canvas>
  );
};
