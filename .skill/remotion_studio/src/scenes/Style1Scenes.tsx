import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { atPct, atWord, GemMascot, SceneData, Style1Canvas, Style1Subtitle } from "../components/Shared";
import { CascadePopSfx, CounterTicksSfx, SfxCue } from "../components/Sfx";
import { MacCursor, StudioGlyph, StudioIconNode } from "../components/StudioIcons";

// SCENE 1 (Style 1): Shaded Mascot !!! + Staggered Rich Multi-Color Electron/Chrome/Linux Nodes + Burning DDR RAM Card
export const Scene01PainPoint: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mascotPop = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });
  const n1 = spring({ frame: frame - 32, fps, config: { damping: 13, stiffness: 185 } });
  const n2 = spring({ frame: frame - 46, fps, config: { damping: 13, stiffness: 185 } });
  const n3 = spring({ frame: frame - 60, fps, config: { damping: 13, stiffness: 185 } });
  const ramBarPop = spring({ frame: frame - 76, fps, config: { damping: 15, stiffness: 170 } });
  const ramFill = interpolate(frame, [85, 138], [14, 93], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bob = Math.sin(frame * 0.11) * 5;

  return (
    <Style1Canvas>
      {/* Frame-Synced Tactile Foley SFX */}
      <SfxCue name="pop_bubble" from={0} volume={0.44} />
      <SfxCue name="alert_double" from={18} volume={0.46} />
      <SfxCue name="pop_c5" from={32} volume={0.42} />
      <SfxCue name="pop_d5" from={46} volume={0.42} />
      <SfxCue name="lock_clack" from={60} volume={0.48} />
      <SfxCue name="card_slide" from={76} volume={0.42} />
      <SfxCue name="meter_rev" from={85} volume={0.34} />

      <div style={{ position: "absolute", top: 260, left: 0, right: 0, height: 870 }}>
        {/* Animated Progressive SVG Wires */}
        <svg width="1080" height="870" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <line
            x1="540"
            y1="238"
            x2={540 + (248 - 540) * n1}
            y2={238 + (475 - 238) * n1}
            stroke="#0284C7"
            strokeWidth="3"
            strokeDasharray="7 7"
            opacity={0.55 * n1}
          />
          <line
            x1="540"
            y1="238"
            x2="540"
            y2={238 + (495 - 238) * n2}
            stroke="#2563EB"
            strokeWidth="3"
            strokeDasharray="7 7"
            opacity={0.55 * n2}
          />
          <line
            x1="540"
            y1="238"
            x2={540 + (832 - 540) * n3}
            y2={238 + (475 - 238) * n3}
            stroke="#EF4444"
            strokeWidth="3.2"
            opacity={0.75 * n3}
          />
        </svg>

        {/* Central DuyGem 2D Gemini Mascot with !!! alert */}
        <div style={{ position: "absolute", top: 26, left: "50%", transform: "translateX(-50%)" }}>
          <GemMascot scale={interpolate(mascotPop, [0, 1], [0.4, 1.05])} alert={frame > 18} bobOffset={bob} />
        </div>

        {/* 3 Rich Multi-Color Studio Icon Nodes */}
        <div style={{ position: "absolute", top: 422, left: 186 }}>
          <StudioIconNode kind="electron" shape="circle" size={124} badgeType="x" label="Electron" scale={n1} opacity={n1} />
        </div>
        <div style={{ position: "absolute", top: 448, left: 478 }}>
          <StudioIconNode kind="chrome" shape="circle" size={124} badgeType="x" label="Chromium" scale={n2} opacity={n2} />
        </div>
        <div style={{ position: "absolute", top: 422, left: 770 }}>
          <StudioIconNode kind="linux" shape="circle" size={124} badgeType="lock" label="Linux Blocked" scale={n3} opacity={n3} />
        </div>

        {/* Crisp Elevated White RAM Warning Card with Rich DDR RAM Stick Icon */}
        <div
          style={{
            position: "absolute",
            top: 654,
            left: "50%",
            transform: `translateX(-50%) scale(${interpolate(ramBarPop, [0, 1], [0.86, 1])})`,
            opacity: ramBarPop,
            width: 820,
            background: "#FFFFFF",
            borderRadius: 26,
            padding: "22px 28px",
            boxShadow: "0 22px 54px rgba(15,23,42,0.12)",
            border: "2px solid rgba(239,68,68,0.32)",
            display: "flex",
            alignItems: "center",
            gap: 22,
          }}
        >
          <StudioIconNode kind="ram" size={76} shape="squircle" />
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 23, fontWeight: 900, marginBottom: 12 }}>
              <span style={{ color: "#18181B" }}>GeForce NOW Wrapper</span>
              <span style={{ color: "#DC2626" }}>2.8 GB RAM · HIGH LAG</span>
            </div>
            <div style={{ height: 22, borderRadius: 12, background: "#F1F5F9", overflow: "hidden" }}>
              <div
                style={{
                  width: `${ramFill}%`,
                  height: "100%",
                  borderRadius: 12,
                  background: "linear-gradient(90deg, #F97316, #EF4444, #DC2626)",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <Style1Subtitle words={scene.words} top={1240} />
    </Style1Canvas>
  );
};

// SCENE 2 (Style 1): GitHub Proof Card + Felt-Tip Marker Underline + Rolling Stars & Downloads with Odometer SFX
export const Scene02GitHubProof: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: frame - 8, fps, config: { damping: 16, stiffness: 170 } });
  const statPop = spring({ frame: frame - 80, fps, config: { damping: 14, stiffness: 165 } });
  const underlineW = interpolate(frame, [25, 65], [0, 420], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const starsVal = Math.round(interpolate(frame, [86, 156], [0, 3676], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const dlVal = interpolate(frame, [94, 162], [0, 179.4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }).toFixed(1);

  return (
    <Style1Canvas>
      <SfxCue name="whoosh_clean" from={0} volume={0.36} />
      <SfxCue name="card_pop" from={8} volume={0.44} />
      <SfxCue name="brush_stroke" from={25} volume={0.45} />
      <SfxCue name="card_slide" from={80} volume={0.40} />
      <CounterTicksSfx startFrame={86} endFrame={162} step={6} volume={0.22} finishDing={true} />

      <div style={{ position: "absolute", top: 210, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontSize: 31, fontWeight: 700, color: "#64748B", marginBottom: 4 }}>Open-Source MIT Repository</div>
        <div style={{ fontSize: 74, fontWeight: 900, color: "#111827", letterSpacing: -2 }}>OpenNOW</div>
        <svg width="460" height="22" style={{ display: "block", margin: "4px auto 0" }}>
          <defs>
            <linearGradient id="gemUnderline" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#4285F4" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <path
            d={`M20 14 Q230 2 ${20 + underlineW} 13`}
            stroke="url(#gemUnderline)"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      <div
        style={{
          position: "absolute",
          top: 404,
          left: "50%",
          transform: `translateX(-50%) scale(${interpolate(cardPop, [0, 1], [0.82, 1])})`,
          opacity: cardPop,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div style={{ marginBottom: -38, zIndex: 5 }}>
          <StudioIconNode kind="github" shape="circle" size={102} />
        </div>
        <div
          style={{
            width: 890,
            borderRadius: 24,
            background: "#FFFFFF",
            overflow: "hidden",
            border: "1.5px solid rgba(15,23,42,0.10)",
            boxShadow: "0 28px 65px rgba(15,23,42,0.16)",
          }}
        >
          <div style={{ height: 42, background: "#18181B", display: "flex", alignItems: "center", padding: "0 18px", gap: 8 }}>
            <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#EF4444" }} />
            <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#FACC15" }} />
            <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#10B981" }} />
            <span style={{ color: "#94A3B8", fontSize: 17, marginLeft: 14, fontFamily: "Consolas, monospace" }}>
              github.com/OpenCloudGaming/OpenNOW
            </span>
          </div>
          <Img
            src={staticFile("opennow/screenshot_primary_hero_crop.png")}
            style={{ width: "100%", height: 410, objectFit: "cover", objectPosition: "top center", display: "block" }}
          />
        </div>

        {/* Rich Live Metric Pills with 3D-Shaded Star & Download Badges */}
        <div
          style={{
            display: "flex",
            gap: 24,
            marginTop: 28,
            transform: `translateY(${interpolate(statPop, [0, 1], [24, 0])}px)`,
            opacity: statPop,
          }}
        >
          <div
            style={{
              width: 410,
              background: "#FFFFFF",
              borderRadius: 24,
              padding: "20px 24px",
              boxShadow: "0 16px 38px rgba(15,23,42,0.10)",
              border: "2px solid rgba(250,204,21,0.55)",
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            <StudioIconNode kind="star" size={76} shape="squircle" />
            <div>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#64748B" }}>GITHUB STARS</div>
              <div style={{ fontSize: 58, fontWeight: 900, color: "#D97706", lineHeight: 1.05 }}>{starsVal.toLocaleString()}</div>
            </div>
          </div>
          <div
            style={{
              width: 430,
              background: "#FFFFFF",
              borderRadius: 24,
              padding: "20px 24px",
              boxShadow: "0 16px 38px rgba(15,23,42,0.10)",
              border: "2px solid rgba(16,185,129,0.5)",
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            <StudioIconNode kind="download" size={76} shape="squircle" />
            <div>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#64748B" }}>DOWNLOADS</div>
              <div style={{ fontSize: 58, fontWeight: 900, color: "#059669", lineHeight: 1.05 }}>{dlVal}K+</div>
            </div>
          </div>
        </div>
      </div>

      <Style1Subtitle words={scene.words} top={1295} />
    </Style1Canvas>
  );
};

// SCENE 3 (Style 1): OpenNOW v1.0.6 Cloud Emblem + Rich Rust & Qt Quick Badges vs Slashed Electron/Chrome
export const Scene03RebuildRustQt: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoPop = spring({ frame: frame - 5, fps, config: { damping: 13, stiffness: 170 } });
  const rustPop = spring({ frame: frame - 55, fps, config: { damping: 13, stiffness: 180 } });
  const qtPop = spring({ frame: frame - 74, fps, config: { damping: 13, stiffness: 180 } });
  const pillPop = spring({ frame: frame - 105, fps, config: { damping: 15, stiffness: 170 } });
  const slashProg = interpolate(frame, [130, 162], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <Style1Canvas>
      <SfxCue name="whoosh_clean" from={0} volume={0.36} />
      <SfxCue name="card_pop_heavy" from={5} volume={0.44} />
      <SfxCue name="pop_e5" from={55} volume={0.44} />
      <SfxCue name="pop_g5" from={74} volume={0.44} />
      <SfxCue name="success_chime" from={90} volume={0.36} />
      <SfxCue name="card_slide" from={105} volume={0.34} />
      <SfxCue name="slash_strike" from={130} volume={0.50} />

      <div style={{ position: "absolute", top: 225, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div
          style={{
            width: 240,
            height: 240,
            borderRadius: 58,
            background: "linear-gradient(145deg, #FFFFFF 0%, #ECFDF5 100%)",
            border: "2.5px solid #10B981",
            boxShadow: "0 26px 65px rgba(16,185,129,0.25), 0 6px 18px rgba(15,23,42,0.08), inset 0 3px 0 #FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${logoPop})`,
          }}
        >
          <Img src={staticFile("opennow/readme_img_01.png")} style={{ width: 174, height: "auto" }} />
        </div>
        <div style={{ fontSize: 56, fontWeight: 900, color: "#111827", marginTop: 22, letterSpacing: -1.4 }}>
          OpenNOW <span style={{ color: "#059669" }}>v1.0.6</span>
        </div>

        {/* Rich Multi-Layer Rust Gear + Glossy Qt Quick Badges */}
        <div style={{ display: "flex", gap: 76, marginTop: 44 }}>
          <StudioIconNode kind="rust" shape="squircle" size={142} badgeType="check" label="Rust Native Core" scale={rustPop} opacity={rustPop} />
          <StudioIconNode kind="qt" shape="squircle" size={142} badgeType="check" label="Qt Quick 6.8 UI" scale={qtPop} opacity={qtPop} />
        </div>

        {/* Retired Stack with Embedded Mini Icons Crossed Out by Red Blade Slash */}
        <div
          style={{
            marginTop: 52,
            display: "flex",
            gap: 18,
            alignItems: "center",
            padding: "16px 34px",
            borderRadius: 999,
            background: "#FFFFFF",
            border: "1.5px solid rgba(239,68,68,0.25)",
            boxShadow: "0 14px 34px rgba(15,23,42,0.09)",
            position: "relative",
            transform: `scale(${pillPop})`,
            opacity: pillPop,
          }}
        >
          <div style={{ opacity: slashProg > 0.4 ? 0.4 : 1 }}>
            <StudioGlyph kind="chrome" size={38} />
          </div>
          <div style={{ opacity: slashProg > 0.4 ? 0.4 : 1 }}>
            <StudioGlyph kind="electron" size={38} />
          </div>
          <span style={{ fontSize: 28, fontWeight: 800, color: slashProg > 0.35 ? "#94A3B8" : "#18181B" }}>
            Chromium · Electron Wrapper
          </span>
          <div
            style={{
              position: "absolute",
              left: 20,
              top: "50%",
              height: 6,
              borderRadius: 4,
              background: "linear-gradient(90deg, #EF4444, #DC2626)",
              boxShadow: "0 0 12px rgba(239,68,68,0.55)",
              width: `${slashProg * 92}%`,
            }}
          />
        </div>
      </div>

      <Style1Subtitle words={scene.words} top={1240} />
    </Style1Canvas>
  );
};

// SCENE 11 (Style 1): Radial 7-Platform Cross-Platform Hub with Multi-Color OS Icons & Musical Ascending Chimes
export const Scene11CrossPlatform: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hubPop = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });
  const platforms = [
    { kind: "windows" as const, label: "Windows", col: "#0284C7", x: 185, y: 265, delay: 18 },
    { kind: "linux" as const, label: "Linux", col: "#F59E0B", x: 540, y: 205, delay: 32 },
    { kind: "macos" as const, label: "macOS", col: "#475569", x: 895, y: 265, delay: 46 },
    { kind: "steamdeck" as const, label: "Steam Deck", col: "#2563EB", x: 185, y: 745, delay: 68 },
    { kind: "android" as const, label: "Android", col: "#16A34A", x: 420, y: 830, delay: 86 },
    { kind: "ios" as const, label: "iOS", col: "#2563EB", x: 660, y: 830, delay: 102 },
    { kind: "switch" as const, label: "Switch", col: "#E11D48", x: 895, y: 745, delay: 118 },
  ];

  return (
    <Style1Canvas>
      <SfxCue name="whoosh_clean" from={0} volume={0.38} />
      <SfxCue name="card_pop" from={2} volume={0.40} />
      <CascadePopSfx frames={platforms.map((p) => p.delay)} volume={0.44} />
      <SfxCue name="success_chime" from={138} volume={0.38} />

      <div style={{ position: "absolute", top: 185, left: 0, right: 0, height: 970 }}>
        {/* Animated Radial Wires + Traveling Glowing Data Pulses */}
        <svg width="1080" height="970" style={{ position: "absolute", inset: 0 }}>
          {platforms.map((p, idx) => {
            const prog = spring({ frame: frame - p.delay, fps, config: { damping: 18, stiffness: 170 } });
            const pulseT = ((frame - p.delay) * 0.03 + idx * 0.14) % 1;
            const px = 540 + (p.x - 540) * pulseT;
            const py = 515 + (p.y - 515) * pulseT;
            return (
              <g key={p.kind}>
                <line
                  x1="540"
                  y1="515"
                  x2={540 + (p.x - 540) * prog}
                  y2={515 + (p.y - 515) * prog}
                  stroke={p.col}
                  strokeWidth="3"
                  opacity={0.35 * prog}
                />
                {frame > p.delay + 12 && (
                  <circle cx={px} cy={py} r="5.5" fill={p.col} opacity={0.85} />
                )}
              </g>
            );
          })}
        </svg>

        {/* Central OpenNOW Hub with Soft Pulse Halo */}
        <div
          style={{
            position: "absolute",
            top: 515 - 94,
            left: 540 - 94,
            width: 188,
            height: 188,
            borderRadius: "50%",
            background: "linear-gradient(145deg, #FFFFFF 0%, #ECFDF5 100%)",
            border: "3.5px solid #10B981",
            boxShadow: "0 22px 58px rgba(16,185,129,0.32), inset 0 3px 0 #FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${hubPop})`,
            zIndex: 10,
          }}
        >
          <Img src={staticFile("opennow/readme_img_01.png")} style={{ width: 124, height: "auto" }} />
        </div>

        {/* 7 Multi-Color Rich OS/Device Studio Nodes */}
        {platforms.map((p) => {
          const pop = spring({ frame: frame - p.delay, fps, config: { damping: 13, stiffness: 185 } });
          return (
            <div
              key={p.kind}
              style={{
                position: "absolute",
                left: p.x - 60,
                top: p.y - 60,
                zIndex: 12,
              }}
            >
              <StudioIconNode kind={p.kind} shape="squircle" size={120} badgeType="check" label={p.label} scale={pop} opacity={pop} />
            </div>
          );
        })}
      </div>

      <Style1Subtitle words={scene.words} top={1245} />
    </Style1Canvas>
  );
};

// SCENE 12 (Style 1): Happy Mascot + Live Cursor Clicking Follow + Pulsing Shaded Heart + Outro Studio Chord
export const Scene12OutroCTA: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mascotPop = spring({ frame, fps, config: { damping: 13, stiffness: 170 } });
  const followPop = spring({ frame: frame - 26, fps, config: { damping: 14, stiffness: 185 } });
  const heartPop = spring({ frame: frame - 52, fps, config: { damping: 12, stiffness: 180 } });
  const repoPop = spring({ frame: frame - 68, fps, config: { damping: 15, stiffness: 170 } });

  const clickedFollow = frame >= 44;
  const cursorX = interpolate(frame, [26, 42, 72], [580, 405, 680], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cursorY = interpolate(frame, [26, 42, 72], [490, 355, 510], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cursorOpacity = interpolate(frame, [24, 30, 66, 78], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const heartPulse = 1 + Math.sin(frame * 0.24) * 0.1;
  const bob = Math.sin(frame * 0.13) * 6;

  return (
    <Style1Canvas>
      <SfxCue name="whoosh_clean" from={0} volume={0.34} />
      <SfxCue name="pop_bubble" from={2} volume={0.40} />
      <SfxCue name="card_pop" from={26} volume={0.38} />
      <SfxCue name="mouse_click" from={44} volume={0.50} />
      <SfxCue name="heart_pop" from={52} volume={0.48} />
      <SfxCue name="card_slide" from={68} volume={0.36} />
      <SfxCue name="outro_chord" from={148} volume={0.44} durationInFrames={48} />

      <div style={{ position: "absolute", top: 300, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
        {/* Follow Pill (Turns Emerald 'Following ✓' on Click!) + Shaded Pixel Heart */}
        <div style={{ display: "flex", alignItems: "center", gap: 110, marginBottom: 24 }}>
          <div
            style={{
              padding: "16px 38px",
              borderRadius: 999,
              background: clickedFollow ? "linear-gradient(135deg, #10B981, #059669)" : "#18181B",
              color: "#FFFFFF",
              fontSize: 30,
              fontWeight: 900,
              boxShadow: clickedFollow ? "0 16px 38px rgba(16,185,129,0.42)" : "0 16px 35px rgba(0,0,0,0.22)",
              transform: `scale(${followPop * (frame >= 44 && frame <= 48 ? 0.92 : 1)})`,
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

        {/* Happy Bouncing DuyGem 2D Gemini Mascot */}
        <GemMascot scale={mascotPop * 1.24} mood="happy" bobOffset={bob} />

        {/* Clean Repo Summary Pill with Glossy OpenNOW Badge */}
        <div
          style={{
            marginTop: 32,
            padding: "20px 36px",
            borderRadius: 26,
            background: "#FFFFFF",
            border: "2px solid rgba(16,185,129,0.40)",
            boxShadow: "0 20px 46px rgba(15,23,42,0.11)",
            display: "flex",
            alignItems: "center",
            gap: 20,
            transform: `translateY(${interpolate(repoPop, [0, 1], [28, 0])}px)`,
            opacity: repoPop,
          }}
        >
          <StudioIconNode kind="custom" customImageSrc="opennow/readme_img_01.png" size={68} shape="squircle" />
          <div>
            <div style={{ fontSize: 27, fontWeight: 900, color: "#0F172A" }}>OpenNOW v1.0.6 · MIT</div>
            <div style={{ fontSize: 21, fontWeight: 700, color: "#059669" }}>github.com/OpenCloudGaming/OpenNOW</div>
          </div>
        </div>
      </div>

      <MacCursor x={cursorX} y={cursorY} clicking={frame >= 43 && frame <= 48} opacity={cursorOpacity} />
      <Style1Subtitle words={scene.words} top={1240} />
    </Style1Canvas>
  );
};
