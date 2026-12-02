import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { atPct, atWord, SceneData, Style1Canvas, Style1Subtitle } from "../../components/Shared";
import { CascadePopSfx, CounterTicksSfx, SfxCue } from "../../components/Sfx";
import { BrandLogoBadge, KineticWebCard } from "../../components/KineticMedia";
import { MacCursor, StudioIconNode } from "../../components/StudioIcons";
import { DuyGemTeacher } from "../smailwolf/DuyGemTeacher";

// SCENE 1 (Style 1 — BREAKTHROUGH KINETIC SLAM HOOK): "RUST! RUST! RUST!" Shake + 6 Big Tech Logos Converging on Spinning Rust Core!
export const Scene01RustSlamHook: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fWin = atWord(scene, "Windows", 0.24);
  const fLin = atWord(scene, "Linux", 0.34);
  const fAnd = atWord(scene, "Android", 0.44);
  const fDis = atWord(scene, "Discord", 0.56);
  const fCf = atWord(scene, "Cloudflare", 0.68);
  const fCore = atWord(scene, "duy nhất", 0.78);

  // Impact micro camera shake on each "RUST!" slam beat (f=2, 12, 22)
  const slamBeats = [2, 12, 22];
  const shakeX = slamBeats.reduce((acc, b) => {
    const dt = frame - b;
    if (dt >= 0 && dt < 7) return acc + Math.sin(dt * 2.8) * (7 - dt) * 2.2;
    return acc;
  }, 0);
  const shakeY = slamBeats.reduce((acc, b) => {
    const dt = frame - b;
    if (dt >= 0 && dt < 7) return acc + Math.cos(dt * 3.1) * (7 - dt) * 1.8;
    return acc;
  }, 0);

  const slam1 = spring({ frame: frame - 2, fps, config: { damping: 11, stiffness: 260 } });
  const slam2 = spring({ frame: frame - 12, fps, config: { damping: 11, stiffness: 260 } });
  const slam3 = spring({ frame: frame - 22, fps, config: { damping: 11, stiffness: 260 } });
  const corePop = spring({ frame: frame - 24, fps, config: { damping: 12, stiffness: 190 } });
  const ringPulse = (frame * 3.5) % 150;

  const techLogos = [
    { kind: "windows" as const, label: "Windows", x: 185, y: 420, at: fWin },
    { kind: "linux" as const, label: "Linux", x: 895, y: 420, at: fLin },
    { kind: "android" as const, label: "Android", x: 145, y: 695, at: fAnd },
    { svg: "whyrust/brand_discord.svg", label: "Discord", bg: "linear-gradient(145deg,#EEF2FF,#C7D2FE)", ring: "#5865F2", x: 935, y: 695, at: fDis },
    { svg: "whyrust/brand_cloudflare.svg", label: "Cloudflare", bg: "linear-gradient(145deg,#FFF7ED,#FED7AA)", ring: "#F97316", x: 245, y: 955, at: fCf },
    { svg: "whyrust/brand_google.svg", label: "Google", bg: "linear-gradient(145deg,#EFF6FF,#DBEAFE)", ring: "#4285F4", x: 835, y: 955, at: Math.min(scene.durationInFrames - 18, fCf + 12) },
  ];

  return (
    <Style1Canvas>
      <SfxCue name="impact_pill" from={2} volume={0.48} />
      <SfxCue name="card_pop_heavy" from={12} volume={0.44} />
      <SfxCue name="impact_pill" from={22} volume={0.50} />
      <CascadePopSfx frames={techLogos.map((t) => t.at)} volume={0.44} />
      <SfxCue name="sparkle_ding" from={fCore} volume={0.42} />

      <div style={{ position: "absolute", inset: 0, transform: `translate(${shakeX}px, ${shakeY}px)` }}>
        {/* Rapid-Fire Kinetic Typography Header ("RUST · RUST · RUST!") */}
        <div style={{ position: "absolute", top: 162, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 18, alignItems: "baseline" }}>
          {[
            { txt: "RUST!", p: slam1, col: "#EA580C", rot: -4 },
            { txt: "RUST!", p: slam2, col: "#2563EB", rot: 3 },
            { txt: "LẠI RUST?!", p: slam3, col: "#0F172A", rot: -2 },
          ].map((w, i) => (
            <span
              key={i}
              style={{
                fontSize: i === 2 ? 66 : 58,
                fontWeight: 900,
                color: w.col,
                letterSpacing: -2,
                display: "inline-block",
                transform: `scale(${interpolate(w.p, [0, 1], [2.2, 1])}) rotate(${w.rot}deg)`,
                opacity: w.p,
                textShadow: "0 10px 24px rgba(15,23,42,0.12)",
              }}
            >
              {w.txt}
            </span>
          ))}
        </div>

        {/* Energy Cables + Flowing Data Orbs Pulling Every Big-Tech Giant Into Rust Center */}
        <svg width="1080" height="1150" style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}>
          {/* Expanding Shockwave Halo */}
          <circle cx="540" cy="690" r={100 + ringPulse} fill="none" stroke="#F97316" strokeWidth="3" opacity={Math.max(0, 0.45 - ringPulse / 340)} />
          {techLogos.map((t, idx) => {
            const p = spring({ frame: frame - t.at, fps, config: { damping: 15, stiffness: 180 } });
            const flow = ((frame - t.at) * 0.035 + idx * 0.16) % 1;
            const ox = t.x + (540 - t.x) * flow;
            const oy = t.y + (690 - t.y) * flow;
            return (
              <g key={t.label}>
                <line
                  x1={t.x}
                  y1={t.y}
                  x2={t.x + (540 - t.x) * p}
                  y2={t.y + (690 - t.y) * p}
                  stroke="#F97316"
                  strokeWidth="3.5"
                  strokeDasharray="8 6"
                  opacity={0.55 * p}
                />
                {frame > t.at + 8 && <circle cx={ox} cy={oy} r="6.5" fill="#EA580C" stroke="#FFFFFF" strokeWidth="2" />}
              </g>
            );
          })}
        </svg>

        {/* Central Giant Upright Rust Gear Core (Gentle Kinetic Tilt, Never Upside-Down!) */}
        <div
          style={{
            position: "absolute",
            left: 540 - 115,
            top: 690 - 115,
            transform: `scale(${corePop}) rotate(${Math.sin(frame * 0.08) * 6}deg)`,
            zIndex: 12,
          }}
        >
          <StudioIconNode kind="rust" shape="circle" size={230} />
        </div>

        {/* 6 Big-Tech Giants Slamming In Around Rust */}
        {techLogos.map((t) => {
          const p = spring({ frame: frame - t.at, fps, config: { damping: 12, stiffness: 200 } });
          return (
            <div key={t.label} style={{ position: "absolute", left: t.x - 58, top: t.y - 58, zIndex: 15 }}>
              {"kind" in t && t.kind ? (
                <StudioIconNode kind={t.kind} shape="squircle" size={116} label={t.label} scale={p} opacity={p} />
              ) : (
                <BrandLogoBadge svgPath={t.svg!} bg={t.bg} ring={t.ring} size={116} label={t.label} scale={p} opacity={p} />
              )}
            </div>
          );
        })}

        {/* DuyGem Teacher Flying Cleanly Above & Below the Rust Core (Zero Overlap!) */}
        <DuyGemTeacher
          scale={0.66}
          waypoints={[
            { frame: 0, x: 540, y: 365, mood: "shocked", alert: true, bubble: "Sao ai cũng đổi sang RUST?!" },
            { frame: fWin, x: 400, y: 365, mood: "shocked", alert: true, bubble: "Cả Windows & Linux luôn!" },
            { frame: fDis, x: 680, y: 365, mood: "cool", bubble: "Discord & Cloudflare cũng đổi!" },
            { frame: fCore, x: 540, y: 1055, mood: "searching", bubble: "Giải mã ngay lý do thật!" },
          ]}
        />
      </div>

      <Style1Subtitle words={scene.words} top={1255} />
    </Style1Canvas>
  );
};

// SCENE 2 (Style 1 — 3D PARALLAX DOCUMENTARY WALL): 4 REAL Authoritative Web Screenshots Flying in 3D Depth!
export const Scene02GreatMigration: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fFound = atWord(scene, "30", 0.20);
  const fMs = atWord(scene, "Microsoft", 0.45);
  const fWh = atWord(scene, "Nhà Trắng", 0.68);

  const badgePop = spring({ frame: frame - fFound, fps, config: { damping: 12, stiffness: 190 } });
  const mini1 = spring({ frame: frame - fMs, fps, config: { damping: 14, stiffness: 175 } });
  const mini2 = spring({ frame: frame - fWh, fps, config: { damping: 14, stiffness: 175 } });

  return (
    <Style1Canvas>
      <SfxCue name="whoosh_clean" from={0} volume={0.38} />
      <SfxCue name="card_pop_heavy" from={4} volume={0.44} />
      <SfxCue name="impact_pill" from={fFound} volume={0.46} />
      <SfxCue name="card_slide" from={fMs} volume={0.40} />
      <SfxCue name="card_slide" from={fWh} volume={0.42} />

      {/* Top Impact Headline Pill */}
      <div
        style={{
          position: "absolute",
          top: 162,
          left: "50%",
          transform: `translateX(-50%) scale(${badgePop})`,
          padding: "13px 32px",
          borderRadius: 999,
          background: "linear-gradient(135deg, #0F172A, #1E3A8A)",
          border: "2px solid #60A5FA",
          color: "#FFFFFF",
          fontSize: 30,
          fontWeight: 900,
          whiteSpace: "nowrap",
          boxShadow: "0 16px 38px rgba(30,58,138,0.28)",
          zIndex: 30,
        }}
      >
        CUỘC ĐẠI DI CƯ LỚN NHẤT 30 NĂM QUA
      </div>

      {/* Main Kinetic Zooming Web Card: Rust Foundation Platinum Members (Arm · AWS · Google · Huawei · Meta · Microsoft · NVIDIA!) */}
      <div style={{ position: "absolute", top: 248, left: "50%", transform: "translateX(-50%)", zIndex: 18 }}>
        <KineticWebCard
          src="whyrust/web_rust_foundation.png"
          sourceDomain="foundation.rust-lang.org/members"
          sourceTag="PLATINUM BACKERS"
          width={920}
          height={515}
          enterFrame={4}
          durationFrames={scene.durationInFrames}
          zoomFrom={1.04}
          zoomTo={1.26}
          panYFrom={0}
          panYTo={-14}
          origin="50% 82%"
          tiltYStart={-12}
          tiltYEnd={4}
          borderColor="#3B82F6"
          spotlights={[
            { xPct: 8, yPct: 68, wPct: 84, hPct: 24, label: "ARM · AWS · GOOGLE · META · MICROSOFT · NVIDIA", color: "#F97316", atFrame: fMs },
          ]}
        />
      </div>

      {/* Bottom 2 Tilted 3D Parallax Real News Clippings Flying In */}
      <div
        style={{
          position: "absolute",
          top: 790,
          left: 56,
          width: 465,
          borderRadius: 20,
          overflow: "hidden",
          border: "2.5px solid #2563EB",
          boxShadow: "0 20px 44px rgba(15,23,42,0.18)",
          transform: `perspective(900px) rotateY(8deg) rotateZ(-2.5deg) translateY(${interpolate(mini1, [0, 1], [60, 0])}px) scale(${mini1})`,
          opacity: mini1,
          zIndex: 22,
        }}
      >
        <Img
          src={staticFile("whyrust/web_google_android_2025.png")}
          style={{ width: "100%", height: 280, objectFit: "cover", objectPosition: "top center", transform: `scale(${interpolate(frame, [fMs, scene.durationInFrames], [1.05, 1.22], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})` }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          top: 790,
          right: 56,
          width: 465,
          borderRadius: 20,
          overflow: "hidden",
          border: "2.5px solid #DC2626",
          boxShadow: "0 20px 44px rgba(15,23,42,0.18)",
          transform: `perspective(900px) rotateY(-8deg) rotateZ(2.5deg) translateY(${interpolate(mini2, [0, 1], [60, 0])}px) scale(${mini2})`,
          opacity: mini2,
          zIndex: 22,
        }}
      >
        <Img
          src={staticFile("whyrust/web_whitehouse_oncd.png")}
          style={{ width: "100%", height: 280, objectFit: "cover", objectPosition: "top center", transform: `scale(${interpolate(frame, [fWh, scene.durationInFrames], [1.05, 1.22], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})` }}
        />
      </div>

      <DuyGemTeacher
        scale={0.64}
        waypoints={[
          { frame: 0, x: 185, y: 765, mood: "searching", bubble: "Không phải trend đâu!" },
          { frame: fMs, x: 540, y: 770, mood: "cool", bubble: "Toàn ông lớn đứng sau!" },
          { frame: fWh, x: 870, y: 765, mood: "shocked", bubble: "Có cả Nhà Trắng Mỹ!" },
        ]}
      />

      <Style1Subtitle words={scene.words} top={1245} />
    </Style1Canvas>
  );
};

// SCENE 4 (Style 1 — WHITE HOUSE ONCD OFFICIAL REPORT): Aggressive Zoom + Vox Yellow Marker Highlight + Slash C/C++!
export const Scene04WhiteHouseONCD: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fHighlight = atWord(scene, "chính thức", 0.25);
  const fSlash = atWord(scene, "bỏ dần", 0.50);
  const fRust = atWord(scene, "Rust", 0.72);

  const slashProg = interpolate(frame, [fSlash, fSlash + 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const rustPop = spring({ frame: frame - fRust, fps, config: { damping: 12, stiffness: 195 } });

  return (
    <Style1Canvas>
      <SfxCue name="whoosh_clean" from={0} volume={0.38} />
      <SfxCue name="card_pop_heavy" from={4} volume={0.44} />
      <SfxCue name="brush_stroke" from={fHighlight} volume={0.48} />
      <SfxCue name="slash_strike" from={fSlash} volume={0.50} />
      <SfxCue name="impact_pill" from={fRust} volume={0.46} />

      <div style={{ position: "absolute", top: 164, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "9px 26px", borderRadius: 999, background: "#1E293B", color: "#FACC15", fontSize: 22, fontWeight: 900, letterSpacing: 0.6 }}>
          🏛 THE WHITE HOUSE · ONCD TECHNICAL REPORT (2024)
        </div>
      </div>

      {/* Real White House Press Release Zooming Straight Into the Headline with Vox Highlighter Sweep! */}
      <div style={{ position: "absolute", top: 230, left: "50%", transform: "translateX(-50%)", zIndex: 18 }}>
        <KineticWebCard
          src="whyrust/web_whitehouse_oncd.png"
          sourceDomain="whitehouse.gov/oncd/technical-report"
          sourceTag="OFFICIAL US GOV"
          width={930}
          height={535}
          enterFrame={4}
          durationFrames={scene.durationInFrames}
          zoomFrom={1.06}
          zoomTo={1.30}
          panYFrom={0}
          panYTo={-6}
          origin="50% 30%"
          tiltYStart={10}
          tiltYEnd={-3}
          borderColor="#1D4ED8"
          highlights={[
            { xPct: 20, yPct: 26, wPct: 60, hPx: 32, color: "rgba(250, 204, 21, 0.55)", atFrame: fHighlight },
            { xPct: 30, yPct: 33, wPct: 40, hPx: 32, color: "rgba(56, 189, 248, 0.48)", atFrame: fHighlight + 14 },
          ]}
        />
      </div>

      {/* Bottom Comparison Action: Slashed Out C/C++ -> Emerald Rust Memory-Safe Shield */}
      <div style={{ position: "absolute", top: 815, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 38, zIndex: 25 }}>
        <div style={{ position: "relative", display: "flex", gap: 18, padding: "18px 28px", borderRadius: 26, background: "#FFFFFF", border: "2px solid rgba(239,68,68,0.4)", boxShadow: "0 16px 38px rgba(15,23,42,0.10)" }}>
          <BrandLogoBadge svgPath="whyrust/brand_c.svg" size={76} ring="#EF4444" bg="#FEF2F2" />
          <BrandLogoBadge svgPath="whyrust/brand_cplusplus.svg" size={76} ring="#EF4444" bg="#FEF2F2" />
          {/* Glowing Red Blade Slash */}
          <div
            style={{
              position: "absolute",
              left: 16,
              top: "50%",
              height: 8,
              borderRadius: 6,
              background: "linear-gradient(90deg, #EF4444, #DC2626)",
              boxShadow: "0 0 16px rgba(239,68,68,0.7)",
              width: `${slashProg * 88}%`,
              transform: "rotate(-6deg)",
            }}
          />
        </div>

        <div style={{ fontSize: 48, fontWeight: 900, color: "#10B981", transform: `scale(${rustPop})` }}>→</div>

        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "18px 28px", borderRadius: 26, background: "#ECFDF5", border: "2.5px solid #10B981", boxShadow: "0 18px 40px rgba(16,185,129,0.25)", transform: `scale(${rustPop})`, opacity: rustPop }}>
          <StudioIconNode kind="rust" size={78} shape="squircle" badgeType="check" />
          <div>
            <div style={{ fontSize: 28, fontWeight: 900, color: "#065F46" }}>RUST</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#059669" }}>Memory-Safe</div>
          </div>
        </div>
      </div>

      <DuyGemTeacher
        scale={0.56}
        waypoints={[
          { frame: 0, x: 210, y: 1090, mood: "shocked", alert: true, bubble: "Nhà Trắng ra văn bản thật!" },
          { frame: fSlash, x: 540, y: 1090, mood: "cool", bubble: "Khuyên bỏ dần C / C++!" },
          { frame: fRust, x: 840, y: 1090, mood: "happy", bubble: "Chuyển sang Rust an toàn!" },
        ]}
      />

      <Style1Subtitle words={scene.words} top={1245} />
    </Style1Canvas>
  );
};

// SCENE 6 (Style 1 — REAL GOOGLE ANDROID OFFICIAL CHARTS): Dynamic Zoom Into 76% -> <20% Drop + 1,000x Fewer Bugs + Rust Overtakes C++!
export const Scene06GoogleAndroidCharts: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fDrop = atWord(scene, "76", 0.22);
  const fChart2 = atPct(scene, 0.38);
  const fStat = atPct(scene, 0.46);
  const chart2Pop = spring({ frame: frame - fChart2, fps, config: { damping: 14, stiffness: 175 } });
  const statPop = spring({ frame: frame - fStat, fps, config: { damping: 12, stiffness: 195 } });

  return (
    <Style1Canvas>
      <SfxCue name="whoosh_clean" from={0} volume={0.38} />
      <SfxCue name="card_pop_heavy" from={4} volume={0.44} />
      <SfxCue name="whoosh_zoom" from={fDrop} volume={0.40} />
      <SfxCue name="card_slide" from={fChart2} volume={0.42} />
      <SfxCue name="impact_pill" from={fStat} volume={0.48} />
      <SfxCue name="sparkle_ding" from={fStat + 16} volume={0.42} />

      <div style={{ position: "absolute", top: 158, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 14, alignItems: "center" }}>
        <StudioIconNode kind="android" size={58} shape="squircle" />
        <span style={{ fontSize: 30, fontWeight: 900, color: "#0F172A" }}>Google Security Blog · Android (2019–2025)</span>
      </div>

      {/* Chart 1: Official Google Chart (76% -> <20% Memory Safety Vulns) Zooming Live Without Clipping! */}
      <div style={{ position: "absolute", top: 230, left: "50%", transform: "translateX(-50%)", zIndex: 18 }}>
        <KineticWebCard
          src="whyrust/chart_google_android_2025_1.png"
          sourceDomain="security.googleblog.com · Official Data"
          sourceTag="76% → <20%"
          width={930}
          height={465}
          enterFrame={4}
          durationFrames={scene.durationInFrames}
          objectFit="contain"
          objectPosition="center center"
          zoomFrom={1.01}
          zoomTo={1.12}
          panXFrom={0}
          panXTo={-2}
          origin="55% 55%"
          tiltYStart={-10}
          tiltYEnd={3}
          borderColor="#10B981"
          spotlights={[
            { xPct: 23, yPct: 14, wPct: 12, hPct: 72, label: "2019: 76%", color: "#EF4444", atFrame: fDrop },
            { xPct: 71, yPct: 54, wPct: 12, hPct: 34, label: "2025: <20%!", color: "#10B981", atFrame: fDrop + 16 },
          ]}
        />
      </div>

      {/* Bottom Row: Second REAL Google Chart (Rust Overtakes C++ in 2025!) + Explosive 1,000x Stat Card */}
      <div style={{ position: "absolute", top: 722, left: 68, right: 68, display: "flex", gap: 22, alignItems: "stretch", zIndex: 22 }}>
        <div
          style={{
            flex: 1.3,
            borderRadius: 22,
            overflow: "hidden",
            border: "2.5px solid #3B82F6",
            background: "#FFFFFF",
            boxShadow: "0 20px 44px rgba(15,23,42,0.14)",
            transform: `translateY(${interpolate(chart2Pop, [0, 1], [40, 0])}px) scale(${chart2Pop})`,
            opacity: chart2Pop,
          }}
        >
          <Img
            src={staticFile("whyrust/chart_google_android_2025_2.png")}
            style={{ width: "100%", height: 285, objectFit: "contain", background: "#FFFFFF", transform: `scale(${interpolate(frame, [fChart2, scene.durationInFrames], [1.01, 1.13], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`, transformOrigin: "72% 55%" }}
          />
        </div>

        <div
          style={{
            flex: 0.9,
            borderRadius: 24,
            background: "linear-gradient(145deg, #064E3B, #022C22)",
            border: "2.5px solid #34D399",
            boxShadow: "0 20px 46px rgba(16,185,129,0.32)",
            padding: "20px 18px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            transform: `scale(${statPop})`,
            opacity: statPop,
          }}
        >
          <div style={{ fontSize: 19, fontWeight: 900, color: "#6EE7B7" }}>MẬT ĐỘ LỖI RUST</div>
          <div style={{ fontSize: 62, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.05, marginTop: 4 }}>1.000×</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: "#A7F3D0", marginTop: 4 }}>THẤP HƠN C / C++</div>
          <div style={{ marginTop: 12, padding: "6px 14px", borderRadius: 999, background: "rgba(52,211,153,0.22)", color: "#56E6A5", fontSize: 16, fontWeight: 900 }}>
            4× ít Rollback · -25% Review
          </div>
        </div>
      </div>

      <DuyGemTeacher
        scale={0.55}
        waypoints={[
          { frame: 0, x: 200, y: 1110, mood: "searching", bubble: "Biểu đồ thật từ Google!" },
          { frame: fDrop + 10, x: 540, y: 1110, mood: "shocked", bubble: "Lỗi tụt 76% → dưới 20%!" },
          { frame: fStat, x: 840, y: 1110, mood: "happy", bubble: "Ít lỗi hơn tới 1.000 lần!" },
        ]}
      />

      <Style1Subtitle words={scene.words} top={1245} />
    </Style1Canvas>
  );
};

// SCENE 11 (Style 1 — MODERN RUST DEV TOOLS EXPLOSION WALL): Tauri 2.0 + Astral uv (100x pip) + Zed + Stack Overflow 83%!
export const Scene11DevToolsExplosion: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fTauri = atWord(scene, "Tauri", 0.08);
  const fUv = atWord(scene, "uv", 0.28);
  const fZed = atWord(scene, "Zed", 0.48);
  const fSo = atWord(scene, "83", 0.68);

  const p1 = spring({ frame: frame - fTauri, fps, config: { damping: 14, stiffness: 180 } });
  const p2 = spring({ frame: frame - fUv, fps, config: { damping: 14, stiffness: 180 } });
  const p3 = spring({ frame: frame - fZed, fps, config: { damping: 14, stiffness: 180 } });
  const p4 = spring({ frame: frame - fSo, fps, config: { damping: 12, stiffness: 195 } });
  const pctVal = Math.round(interpolate(frame, [fSo, fSo + 32], [0, 83], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <Style1Canvas>
      <SfxCue name="whoosh_clean" from={0} volume={0.36} />
      <CascadePopSfx frames={[fTauri, fUv, fZed]} startIndex={1} volume={0.44} />
      <SfxCue name="impact_pill" from={fSo} volume={0.48} />
      <CounterTicksSfx startFrame={fSo} endFrame={fSo + 32} step={4} volume={0.22} finishDing={true} />

      {/* Row 1: Tauri 2.0 + Astral uv REAL Web Screenshots Zooming in 3D Perspective! */}
      <div style={{ position: "absolute", top: 174, left: 52, width: 472, zIndex: 18, transform: `scale(${p1})`, opacity: p1 }}>
        <KineticWebCard
          src="whyrust/web_tauri_home.png"
          sourceDomain="tauri.app"
          sourceTag="THAY ELECTRON"
          width={472}
          height={375}
          enterFrame={fTauri}
          durationFrames={scene.durationInFrames}
          zoomFrom={1.05}
          zoomTo={1.25}
          tiltYStart={-14}
          tiltYEnd={4}
          borderColor="#38BDF8"
        />
      </div>

      <div style={{ position: "absolute", top: 174, right: 52, width: 472, zIndex: 18, transform: `scale(${p2})`, opacity: p2 }}>
        <KineticWebCard
          src="whyrust/web_astral_uv.png"
          sourceDomain="docs.astral.sh/uv"
          sourceTag="100× NHANH HƠN PIP"
          width={472}
          height={375}
          enterFrame={fUv}
          durationFrames={scene.durationInFrames}
          zoomFrom={1.08}
          zoomTo={1.32}
          panYFrom={0}
          panYTo={-10}
          origin="55% 42%"
          tiltYStart={14}
          tiltYEnd={-4}
          borderColor="#A855F7"
        />
      </div>

      {/* Row 2: Zed GPU Editor + Stack Overflow Survey REAL Screenshot + Crown 83% Card */}
      <div style={{ position: "absolute", top: 582, left: 52, right: 52, display: "flex", gap: 22, alignItems: "stretch", zIndex: 20 }}>
        {/* Zed Card */}
        <div
          style={{
            flex: 0.9,
            background: "#0F172A",
            borderRadius: 26,
            border: "2.5px solid #60A5FA",
            padding: "24px 20px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 20px 46px rgba(15,23,42,0.22)",
            transform: `translateY(${interpolate(p3, [0, 1], [40, 0])}px) scale(${p3})`,
            opacity: p3,
          }}
        >
          <Img src={staticFile("whyrust/chart_zed_editor_2.png")} style={{ width: 112, height: 112, borderRadius: 24, background: "#FFFFFF", padding: 12 }} />
          <div style={{ fontSize: 32, fontWeight: 900, color: "#FFFFFF", marginTop: 14 }}>Zed Editor</div>
          <div style={{ fontSize: 19, fontWeight: 700, color: "#93C5FD", marginTop: 4 }}>120 FPS Rust + GPU</div>
          <div style={{ marginTop: 12, padding: "6px 14px", borderRadius: 999, background: "#1E293B", color: "#56E6A5", fontSize: 16, fontWeight: 800 }}>
            Ruff · Oxlint · SWC · Cargo
          </div>
        </div>

        {/* Stack Overflow 83% Most Admired Hero Card */}
        <div
          style={{
            flex: 1.25,
            background: "#FFFFFF",
            borderRadius: 26,
            border: "2.5px solid #F97316",
            boxShadow: "0 22px 50px rgba(249,115,22,0.22)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            transform: `scale(${p4})`,
            opacity: p4,
          }}
        >
          <Img
            src={staticFile("whyrust/web_stackoverflow_survey.png")}
            style={{ width: "100%", height: 175, objectFit: "cover", objectPosition: "top left", transform: `scale(${interpolate(frame, [fSo, scene.durationInFrames], [1.04, 1.22], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})` }}
          />
          <div style={{ padding: "16px 22px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "linear-gradient(135deg, #FFF7ED, #FFEDD5)" }}>
            <div>
              <div style={{ fontSize: 18, fontWeight: 900, color: "#9A3412" }}>👑 STACK OVERFLOW #1</div>
              <div style={{ fontSize: 22, fontWeight: 900, color: "#0F172A" }}>Most Admired Language</div>
            </div>
            <div style={{ fontSize: 58, fontWeight: 900, color: "#EA580C", lineHeight: 1 }}>{pctVal}%</div>
          </div>
        </div>
      </div>

      {/* DuyGem Teacher Flying Across the Dev Tools Wall */}
      <DuyGemTeacher
        scale={0.62}
        waypoints={[
          { frame: 0, x: 250, y: 1030, mood: "cool", bubble: "Tauri 2.0 thay Electron!" },
          { frame: fUv, x: 540, y: 1030, mood: "happy", bubble: "Python uv nhanh gấp 100×!" },
          { frame: fSo, x: 830, y: 1030, mood: "happy", bubble: "Ngôi vương 83% yêu thích!" },
        ]}
      />

      <Style1Subtitle words={scene.words} top={1245} />
    </Style1Canvas>
  );
};

// SCENE 12 (Style 1 — HIGH-ENERGY OUTRO DEBATE CTA): 3 Explosive Pillars + Happy DuyGem Waving + Cursor Click Follow!
export const Scene12OutroDebate: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f1 = atWord(scene, "nhanh", 0.08);
  const f2 = atWord(scene, "an toàn", 0.22);
  const f3 = atWord(scene, "tiết kiệm", 0.36);
  const fClick = atWord(scene, "theo dõi", 0.68);
  const fHeart = fClick + 8;

  const p1 = spring({ frame: frame - f1, fps, config: { damping: 13, stiffness: 195 } });
  const p2 = spring({ frame: frame - f2, fps, config: { damping: 13, stiffness: 195 } });
  const p3 = spring({ frame: frame - f3, fps, config: { damping: 13, stiffness: 195 } });
  const followPop = spring({ frame: frame - (fClick - 18), fps, config: { damping: 13, stiffness: 185 } });
  const heartPop = spring({ frame: frame - fHeart, fps, config: { damping: 12, stiffness: 185 } });
  const clicked = frame >= fClick;

  const curX = interpolate(frame, [fClick - 18, fClick, fClick + 24], [660, 410, 740], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const curY = interpolate(frame, [fClick - 18, fClick, fClick + 24], [520, 355, 520], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const curOp = interpolate(frame, [fClick - 20, fClick - 14, fClick + 18, fClick + 28], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const heartPulse = 1 + Math.sin(frame * 0.25) * 0.1;

  return (
    <Style1Canvas>
      <SfxCue name="whoosh_clean" from={0} volume={0.36} />
      <CascadePopSfx frames={[f1, f2, f3]} startIndex={2} volume={0.44} />
      <SfxCue name="mouse_click" from={fClick} volume={0.50} />
      <SfxCue name="heart_pop" from={fHeart} volume={0.48} />
      <SfxCue name="outro_chord" from={atPct(scene, 0.78)} volume={0.44} durationInFrames={48} />

      {/* Top Follow Pill + Shaded Heart */}
      <div style={{ position: "absolute", top: 295, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 110 }}>
        <div
          style={{
            padding: "16px 38px",
            borderRadius: 999,
            background: clicked ? "linear-gradient(135deg, #10B981, #059669)" : "#18181B",
            color: "#FFFFFF",
            fontSize: 30,
            fontWeight: 900,
            boxShadow: clicked ? "0 16px 38px rgba(16,185,129,0.42)" : "0 16px 35px rgba(0,0,0,0.22)",
            transform: `scale(${followPop * (frame >= fClick && frame <= fClick + 4 ? 0.92 : 1)})`,
          }}
        >
          {clicked ? "Following ✓" : "Follow"}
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

      {/* 3 Explosive Recap Pillars Below DuyGem */}
      <div style={{ position: "absolute", top: 790, left: 60, right: 60, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
        {[
          { kind: "gpu" as const, t: "Tốc độ C++", s: "0 Garbage Collector", col: "#F97316", p: p1 },
          { kind: "shield" as const, t: "An toàn 100%", s: "Chặn lỗi biên dịch", col: "#10B981", p: p2 },
          { kind: "rust" as const, t: "-70% Server", s: "Tiết kiệm CPU/RAM", col: "#3B82F6", p: p3 },
        ].map((item) => (
          <div
            key={item.t}
            style={{
              background: "#FFFFFF",
              border: `2.5px solid ${item.col}`,
              borderRadius: 24,
              padding: "18px 14px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              boxShadow: "0 16px 36px rgba(15,23,42,0.10)",
              transform: `translateY(${interpolate(item.p, [0, 1], [36, 0])}px) scale(${item.p})`,
              opacity: item.p,
            }}
          >
            <StudioIconNode kind={item.kind} size={64} shape="squircle" />
            <div style={{ fontSize: 22, fontWeight: 900, color: "#0F172A", marginTop: 10 }}>{item.t}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: item.col, marginTop: 3 }}>{item.s}</div>
          </div>
        ))}
      </div>

      {/* Viral Comment Prompt Pill */}
      <div
        style={{
          position: "absolute",
          top: 1055,
          left: "50%",
          transform: `translateX(-50%) scale(${p3})`,
          opacity: p3,
          padding: "14px 32px",
          borderRadius: 999,
          background: "linear-gradient(135deg, #4285F4, #7C3AED)",
          color: "#FFFFFF",
          fontSize: 25,
          fontWeight: 900,
          boxShadow: "0 16px 38px rgba(66,133,244,0.34)",
          whiteSpace: "nowrap",
        }}
      >
        💬 Bạn có học RUST năm nay không? Comment ngay! 👇
      </div>

      {/* Happy DuyGem Glides to Center Stage Waving! */}
      <DuyGemTeacher
        scale={1.15}
        waypoints={[
          { frame: 0, x: 260, y: 575, mood: "happy" },
          { frame: Math.max(18, f2), x: 540, y: 565, mood: "happy" },
          { frame: atPct(scene, 0.9), x: 540, y: 565, mood: "happy" },
        ]}
      />

      <MacCursor x={curX} y={curY} clicking={frame >= fClick - 1 && frame <= fClick + 4} opacity={curOp} />
      <Style1Subtitle words={scene.words} top={1240} />
    </Style1Canvas>
  );
};
