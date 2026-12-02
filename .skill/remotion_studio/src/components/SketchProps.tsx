import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL_FONTS } from "./Shared";

// ============================================================================
// v6.0 10fps STOP-MOTION DOUBLE-INK BOIL + TORN PAPER + CROSS-HATCH ENGINE
// (Spider-Verse x Handmade Forensic Tech Zine — ZERO Mascots, ZERO Emojis!)
// ============================================================================
export const SketchBoilDefs: React.FC = () => {
  const frame = useCurrentFrame();
  // Step every 3 frames @ 30fps -> lively 10fps hand-drawn stop-motion boil!
  const boilSeed = (Math.floor(frame / 3) % 7) + 1;
  const ghostSeed = ((boilSeed + 3) % 7) + 1;

  return (
    <svg width={0} height={0} style={{ position: "absolute", pointerEvents: "none" }}>
      <defs>
        {/* Primary lively 10fps ink boil for borders, arrows, props & ground waveform */}
        <filter id="sketch-boil" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="turbulence" baseFrequency="0.025" numOctaves="2" seed={boilSeed} result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        {/* Secondary offset ghost pencil stroke boil (Double-Ink Stop-Motion feel!) */}
        <filter id="sketch-boil-ghost" x="-12%" y="-12%" width="124%" height="124%">
          <feTurbulence type="turbulence" baseFrequency="0.029" numOctaves="2" seed={ghostSeed} result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="5.4" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        {/* Crisp subtle boil for headline text, badges, and pure-text top-right credit */}
        <filter id="sketch-boil-soft" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="turbulence" baseFrequency="0.020" numOctaves="2" seed={boilSeed + 14} result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        {/* Jagged organic hand-torn cotton paper cutout edge! */}
        <filter id="torn-edge" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency="0.052" numOctaves="3" seed={boilSeed + 25} result="tear" />
          <feDisplacementMap in="SourceGraphic" in2="tear" scale="10.5" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        {/* Animated 10fps analog paper grain */}
        <filter id="paper-grain-boil">
          <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" seed={boilSeed + 40} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>

        {/* Hand-drawn diagonal pencil cross-hatch shadow pattern (Replaces generic soft CSS blur!) */}
        <pattern id="cross-hatch" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(36)">
          <line x1="0" y1="0" x2="0" y2="11" stroke="#1E293B" strokeWidth="2.1" strokeOpacity="0.28" />
          <line x1="0" y1="5.5" x2="11" y2="5.5" stroke="#1E293B" strokeWidth="1.0" strokeOpacity="0.14" />
        </pattern>
      </defs>
    </svg>
  );
};

// ============================================================================
// BREAKTHROUGH 1: PENCIL CROSS-HATCH SHADOW + DOUBLE-INK FRAME BACKING
// ============================================================================
export const CrossHatchShadow: React.FC<{
  borderRadius?: number;
  offsetX?: number;
  offsetY?: number;
}> = ({ borderRadius = 20, offsetX = 11, offsetY = 11 }) => (
  <svg
    width="100%"
    height="100%"
    style={{
      position: "absolute",
      left: offsetX,
      top: offsetY,
      width: "100%",
      height: "100%",
      pointerEvents: "none",
      filter: "url(#sketch-boil)",
      overflow: "visible",
    }}
  >
    <rect x="0" y="0" width="100%" height="100%" rx={borderRadius} fill="url(#cross-hatch)" />
  </svg>
);

// ============================================================================
// BREAKTHROUGH 2A: TRANSLUCENT ANGLED WASHI MASKING TAPE STRIP
// ============================================================================
export const WashiTapeStrip: React.FC<{
  width?: number;
  height?: number;
  rotate?: number;
  tone?: "gold" | "teal" | "coral";
  enterFrame?: number;
}> = ({ width = 128, height = 34, rotate = -8, tone = "gold", enterFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - enterFrame), fps, config: { damping: 14, stiffness: 250 } });
  const bg =
    tone === "teal"
      ? "rgba(153, 224, 212, 0.72)"
      : tone === "coral"
        ? "rgba(251, 178, 166, 0.72)"
        : "rgba(245, 212, 132, 0.76)";
  const stripe =
    tone === "teal"
      ? "rgba(15, 118, 110, 0.14)"
      : tone === "coral"
        ? "rgba(217, 72, 59, 0.14)"
        : "rgba(180, 120, 20, 0.16)";

  return (
    <div
      style={{
        width,
        height,
        background: `repeating-linear-gradient(45deg, ${bg}, ${bg} 8px, ${stripe} 8px, ${stripe} 13px)`,
        border: "1.8px solid rgba(30, 41, 59, 0.32)",
        boxShadow: "0 2px 5px rgba(15, 23, 42, 0.12)",
        transform: `rotate(${rotate}deg) scale(${Math.max(0.01, pop)})`,
        opacity: pop,
        filter: "url(#torn-edge)",
        pointerEvents: "none",
      }}
    />
  );
};

// ============================================================================
// BREAKTHROUGH 2B: BOILING HAND-DRAWN WIRE PAPERCLIP
// ============================================================================
export const SketchPaperclip: React.FC<{
  size?: number;
  rotate?: number;
  color?: string;
}> = ({ size = 62, rotate = 18, color = "#475569" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    style={{
      transform: `rotate(${rotate}deg)`,
      filter: "url(#sketch-boil)",
      pointerEvents: "none",
    }}
  >
    <path
      d="M22 14 L22 44 C22 52, 34 52, 34 44 L34 18 C34 12, 26 12, 26 18 L26 39 C26 42, 30 42, 30 39 L30 22"
      fill="none"
      stroke="#1E293B"
      strokeWidth="6.5"
      strokeLinecap="round"
    />
    <path
      d="M22 14 L22 44 C22 52, 34 52, 34 44 L34 18 C34 12, 26 12, 26 18 L26 39 C26 42, 30 42, 30 39 L30 22"
      fill="none"
      stroke={color}
      strokeWidth="3.2"
      strokeLinecap="round"
    />
  </svg>
);

// ============================================================================
// BREAKTHROUGH 4A: LIVE FORENSIC RED-PEN HAND-DRAWN CIRCLING (Over 0.0px DOM!)
// ============================================================================
export const ForensicRedPenCircle: React.FC<{
  x: number;
  y: number;
  width: number;
  height: number;
  startFrame: number;
  durationFrames?: number;
  color?: string;
}> = ({ x, y, width, height, startFrame, durationFrames = 18, color = "#DC2626" }) => {
  const frame = useCurrentFrame();
  if (frame < startFrame) return null;
  const prog = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rx = width / 2;
  const ry = height / 2;
  const cx = rx + 12;
  const cy = ry + 12;
  // Slightly imperfect double-pass hand-drawn ellipse path!
  const d = `M ${cx - rx * 0.92} ${cy - ry * 0.25}
             C ${cx - rx * 1.04} ${cy - ry * 1.05}, ${cx + rx * 0.98} ${cy - ry * 1.08}, ${cx + rx * 1.02} ${cy - ry * 0.08}
             C ${cx + rx * 1.05} ${cy + ry * 1.04}, ${cx - rx * 0.96} ${cy + ry * 1.08}, ${cx - rx * 0.98} ${cy + ry * 0.14}
             C ${cx - rx * 1.02} ${cy - ry * 0.52}, ${cx - rx * 0.45} ${cy - ry * 0.98}, ${cx + rx * 0.18} ${cy - ry * 0.96}`;
  const pathLen = Math.round((width + height) * 4.2);

  return (
    <svg
      width={width + 24}
      height={height + 24}
      viewBox={`0 0 ${width + 24} ${height + 24}`}
      style={{
        position: "absolute",
        left: x - 12,
        top: y - 12,
        zIndex: 38,
        pointerEvents: "none",
        filter: "url(#sketch-boil)",
      }}
    >
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeDasharray={pathLen}
        strokeDashoffset={(1 - prog) * pathLen}
      />
    </svg>
  );
};

// ============================================================================
// BREAKTHROUGH 4B: LIVE FORENSIC RED-PEN MARGIN BRACKET & HANDWRITTEN NOTE
// ============================================================================
export const ForensicMarginBracket: React.FC<{
  x: number;
  y: number;
  height?: number;
  note: string;
  startFrame: number;
  color?: string;
}> = ({ x, y, height = 74, note, startFrame, color = "#DC2626" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < startFrame) return null;
  const pop = spring({ frame: Math.max(0, frame - startFrame), fps, config: { damping: 12, stiffness: 240 } });
  const wobble = Math.sin(Math.floor(frame / 3) * 1.8) * 0.6;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        display: "flex",
        alignItems: "center",
        gap: 8,
        zIndex: 40,
        opacity: pop,
        transform: `scale(${Math.max(0.01, pop)}) rotate(${-3 + wobble}deg)`,
        pointerEvents: "none",
      }}
    >
      <svg width={24} height={height} viewBox="0 0 24 80" style={{ filter: "url(#sketch-boil)" }}>
        <path
          d="M 4 4 Q 16 4, 14 24 Q 13 38, 22 40 Q 13 42, 14 56 Q 16 76, 4 76"
          fill="none"
          stroke={color}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </svg>
      <div
        style={{
          padding: "5px 12px",
          borderRadius: 10,
          background: "#FEF2F2",
          border: `2.5px solid ${color}`,
          fontFamily: EDITORIAL_FONTS.mono,
          fontSize: 17,
          fontWeight: 900,
          color,
          boxShadow: "3px 3px 0 #1E293B",
          filter: "url(#sketch-boil-soft)",
          whiteSpace: "nowrap",
        }}
      >
        {note}
      </div>
    </div>
  );
};

// ============================================================================
// BREAKTHROUGH 5A: DETECTIVE RED-STRING PINBOARD CONNECTOR (Brass Thumbtacks!)
// ============================================================================
export const PinboardRedString: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  startFrame: number;
  durationFrames?: number;
  sag?: number;
  zIndex?: number;
}> = ({ x1, y1, x2, y2, startFrame, durationFrames = 16, sag = 34, zIndex = 34 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < startFrame) return null;

  const pin1Pop = spring({ frame: Math.max(0, frame - startFrame), fps, config: { damping: 11, stiffness: 280 } });
  const prog = interpolate(frame, [startFrame + 3, startFrame + 3 + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pin2Pop = spring({
    frame: Math.max(0, frame - (startFrame + Math.round(durationFrames * 0.78))),
    fps,
    config: { damping: 11, stiffness: 280 },
  });

  // Subtle taut string vibration right after pinning!
  const pluckDt = Math.max(0, frame - (startFrame + durationFrames));
  const vibrate = pluckDt < 14 ? Math.sin(pluckDt * 2.1) * Math.exp(-pluckDt * 0.25) * 14 : 0;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + sag + vibrate;
  const d = `M ${x1} ${y1} Q ${mx} ${my}, ${x2} ${y2}`;

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, zIndex, pointerEvents: "none", filter: "url(#sketch-boil)" }}
    >
      {/* Subtle drop shadow under red string */}
      <path
        d={`M ${x1 + 3} ${y1 + 6} Q ${mx + 3} ${my + 8}, ${x2 + 3} ${y2 + 6}`}
        fill="none"
        stroke="rgba(15, 23, 42, 0.20)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="1600"
        strokeDashoffset={(1 - prog) * 1600}
      />
      {/* Taut red detective yarn string */}
      <path
        d={d}
        fill="none"
        stroke="#DC2626"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeDasharray="1600"
        strokeDashoffset={(1 - prog) * 1600}
      />
      {/* Brass/Crimson Thumbtack #1 */}
      <g transform={`translate(${x1}, ${y1}) scale(${Math.max(0.01, pin1Pop)})`}>
        <circle cx="3" cy="5" r="13" fill="rgba(15,23,42,0.28)" />
        <circle cx="0" cy="0" r="13" fill="#DC2626" stroke="#1E293B" strokeWidth="3.5" />
        <circle cx="-4" cy="-4" r="4.5" fill="#FCA5A5" />
        <circle cx="0" cy="0" r="3" fill="#FBBF24" />
      </g>
      {/* Brass/Crimson Thumbtack #2 */}
      {pin2Pop > 0.02 && (
        <g transform={`translate(${x2}, ${y2}) scale(${Math.max(0.01, pin2Pop)})`}>
          <circle cx="3" cy="5" r="13" fill="rgba(15,23,42,0.28)" />
          <circle cx="0" cy="0" r="13" fill="#D97706" stroke="#1E293B" strokeWidth="3.5" />
          <circle cx="-4" cy="-4" r="4.5" fill="#FDE68A" />
          <circle cx="0" cy="0" r="3" fill="#1E293B" />
        </g>
      )}
    </svg>
  );
};

// ============================================================================
// BREAKTHROUGH 5B: PHYSICAL PAGE-PEEL CORNER FOLD TRANSITION (On Parchment!)
// ============================================================================
export const PagePeelTransition: React.FC<{
  startFrame: number;
  durationFrames?: number;
}> = ({ startFrame, durationFrames = 16 }) => {
  const frame = useCurrentFrame();
  if (frame < startFrame || frame > startFrame + durationFrames) return null;

  const prog = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eased = 1 - Math.pow(1 - prog, 2.2);
  // Fold sweeps diagonally from bottom-right (1080, 1468) up across the page
  const foldSize = eased * 1450;
  const cx = 1080 - foldSize * 0.85;
  const cy = 1468 - foldSize * 0.72;
  const fade = interpolate(prog, [0.72, 1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 82,
        opacity: fade,
        pointerEvents: "none",
        filter: "url(#sketch-boil-soft)",
      }}
    >
      {/* Crease shadow cast underneath lifted parchment corner */}
      <polygon
        points={`${cx - 26},1468 1080,${cy - 26} 1080,1468`}
        fill="rgba(30, 41, 59, 0.24)"
      />
      {/* Curled back side of warm parchment paper */}
      <polygon
        points={`${cx},1468 1080,${cy} ${cx + foldSize * 0.24},${cy + foldSize * 0.20}`}
        fill="#FAF4E1"
        stroke="#1E293B"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
    </svg>
  );
};

// ============================================================================
// 1. SELF-DRAWING HAND-DRAWN CURVED INK ARROW (10fps Boil + ZERO EMOJIS!)
// ============================================================================
export const SketchArrow: React.FC<{
  d: string;
  tipX: number;
  tipY: number;
  tipAngle: number;
  startFrame: number;
  durationFrames?: number;
  color?: string;
  dashed?: boolean;
  strokeWidth?: number;
  zIndex?: number;
}> = ({
  d,
  tipX,
  tipY,
  tipAngle,
  startFrame,
  durationFrames = 16,
  color = "#1E293B",
  dashed = false,
  strokeWidth = 4.2,
  zIndex = 30,
}) => {
  const frame = useCurrentFrame();
  if (frame < startFrame) return null;
  const prog = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tipOpacity = interpolate(prog, [0.74, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, zIndex, pointerEvents: "none", filter: "url(#sketch-boil)" }}
    >
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dashed ? "12 10" : "1200"}
        strokeDashoffset={dashed ? (1 - prog) * 180 : (1 - prog) * 1200}
        opacity={dashed ? prog : 1}
      />
      <g transform={`translate(${tipX}, ${tipY}) rotate(${tipAngle})`} opacity={tipOpacity}>
        <path
          d="M -16 -10 L 4 0 L -16 10"
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth + 0.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
};

// ============================================================================
// 2. DOUBLE-INK BOILING PILL TAG + CROSS-HATCH SHADOW (10fps!)
// ============================================================================
export const SketchPillTag: React.FC<{
  text: string;
  icon?: React.ReactNode;
  bg?: string;
  textColor?: string;
  borderColor?: string;
  enterFrame?: number;
  rotate?: number;
  fontSize?: number;
}> = ({
  text,
  icon,
  bg = "#FFFDF6",
  textColor = "#1E293B",
  borderColor = "#1E293B",
  enterFrame = 0,
  rotate = -1.5,
  fontSize = 23,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - enterFrame), fps, config: { damping: 12, stiffness: 225 } });
  const wobble = Math.sin(Math.floor(frame / 3) * 1.9 + fontSize) * 0.72;

  return (
    <div
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "11px 24px",
        transform: `scale(${Math.max(0.01, pop)}) rotate(${rotate + wobble}deg)`,
        opacity: pop,
      }}
    >
      {/* Pencil cross-hatch shadow */}
      <CrossHatchShadow borderRadius={999} offsetX={7} offsetY={7} />
      {/* Secondary ghost pencil outline (Double-Ink!) */}
      <div
        style={{
          position: "absolute",
          inset: -2,
          borderRadius: 999,
          border: `2px solid ${borderColor}`,
          opacity: 0.36,
          filter: "url(#sketch-boil-ghost)",
          pointerEvents: "none",
        }}
      />
      {/* Primary boiling ink pill */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 999,
          background: bg,
          border: `3.4px solid ${borderColor}`,
          filter: "url(#sketch-boil)",
          pointerEvents: "none",
        }}
      />
      <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", gap: 10 }}>
        {icon}
        <span style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize, fontWeight: 900, color: textColor, letterSpacing: -0.2 }}>
          {text}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// 3. HAND-DRAWN SHOCKWAVE / SPARK BURST (10fps Boil!)
// ============================================================================
export const SketchShockBurst: React.FC<{
  size?: number;
  color?: string;
  enterFrame?: number;
}> = ({ size = 110, color = "#D9483B", enterFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - enterFrame), fps, config: { damping: 10, stiffness: 260 } });
  const pulse = 1 + Math.sin(Math.floor(frame / 3) * 1.7) * 0.08;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      style={{
        transform: `scale(${Math.max(0.01, pop) * pulse})`,
        opacity: pop,
        filter: "url(#sketch-boil)",
      }}
    >
      <path d="M60 8 L60 28" stroke={color} strokeWidth="6" strokeLinecap="round" />
      <path d="M98 22 L83 37" stroke="#F59E0B" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M112 60 L92 60" stroke={color} strokeWidth="6" strokeLinecap="round" />
      <path d="M22 22 L37 37" stroke="#F59E0B" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M8 60 L28 60" stroke={color} strokeWidth="6" strokeLinecap="round" />
      <path d="M96 96 L82 82" stroke="#0F766E" strokeWidth="5" strokeLinecap="round" />
      <path d="M24 96 L38 82" stroke="#0F766E" strokeWidth="5" strokeLinecap="round" />
      <path
        d="M66 30 L42 65 L59 65 L52 94 L80 56 L62 56 Z"
        fill="#FBBF24"
        stroke="#1E293B"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
    </svg>
  );
};

// ============================================================================
// 4. HAND-DRAWN MEGAPHONE BROADCASTING SHOCKWAVES (10fps!)
// ============================================================================
export const SketchMegaphone: React.FC<{ enterFrame: number; size?: number }> = ({ enterFrame, size = 148 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - enterFrame), fps, config: { damping: 11, stiffness: 220 } });
  const wavePhase = Math.floor(frame / 3) % 3;
  const jitter = Math.sin(Math.floor(frame / 3) * 2.1) * 1.4;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 150"
      style={{
        transform: `scale(${Math.max(0.01, pop)}) rotate(${-12 + jitter}deg)`,
        opacity: pop,
        filter: "url(#sketch-boil)",
      }}
    >
      <path d="M44 92 L54 128 L72 124 L62 88 Z" fill="#CBD5E1" stroke="#1E293B" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M26 62 L106 32 L106 106 L26 84 Z" fill="#FFFDF6" stroke="#1E293B" strokeWidth="4.5" strokeLinejoin="round" />
      <ellipse cx="108" cy="69" rx="13" ry="37" fill="#D9483B" stroke="#1E293B" strokeWidth="4.5" />
      <rect x="20" y="60" width="16" height="26" rx="6" fill="#0F766E" stroke="#1E293B" strokeWidth="4" />
      <path d="M126 50 Q138 69 126 88" fill="none" stroke="#D9483B" strokeWidth="5" strokeLinecap="round" opacity={wavePhase >= 0 ? 1 : 0.3} />
      <path d="M138 38 Q154 69 138 100" fill="none" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" opacity={wavePhase >= 1 ? 1 : 0.25} />
    </svg>
  );
};

// ============================================================================
// 5. HAND-DRAWN SINGULARITY INK VORTEX (Stepped 10fps Stop-Motion Rotation!)
// ============================================================================
export const SketchSingularityVortex: React.FC<{ size?: number; enterFrame?: number }> = ({ size = 210, enterFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - enterFrame), fps, config: { damping: 14, stiffness: 170 } });
  const rot = Math.floor(frame / 3) * 4.5;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      style={{
        transform: `scale(${Math.max(0.01, pop)})`,
        opacity: pop,
        filter: "url(#sketch-boil)",
      }}
    >
      <g transform={`rotate(${rot}, 110, 110)`}>
        <circle cx="110" cy="110" r="92" fill="none" stroke="#0F766E" strokeWidth="4.2" strokeDasharray="24 14" />
        <circle cx="110" cy="110" r="72" fill="none" stroke="#D9483B" strokeWidth="4.8" strokeDasharray="34 18" />
        <circle cx="110" cy="110" r="52" fill="none" stroke="#D97706" strokeWidth="4.2" strokeDasharray="16 12" />
      </g>
      <circle cx="110" cy="110" r="34" fill="#1E293B" stroke="#FBBF24" strokeWidth="5" />
      <circle cx="99" cy="99" r="7" fill="#FFFDF6" opacity="0.7" />
    </svg>
  );
};

// ============================================================================
// 6. HAND-DRAWN PADLOCK CRACKING OPEN ("AI phá giải!")
// ============================================================================
export const SketchPadlockBreak: React.FC<{
  enterFrame: number;
  breakFrame: number;
  size?: number;
}> = ({ enterFrame, breakFrame, size = 148 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - enterFrame), fps, config: { damping: 12, stiffness: 200 } });
  const openSpring = spring({ frame: Math.max(0, frame - breakFrame), fps, config: { damping: 11, stiffness: 230 } });
  const shackleLift = interpolate(openSpring, [0, 1], [0, -24]);
  const shackleRot = interpolate(openSpring, [0, 1], [0, -26]);
  const isBroken = frame >= breakFrame;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 150 160"
      style={{
        transform: `scale(${Math.max(0.01, pop)})`,
        opacity: pop,
        filter: "url(#sketch-boil)",
      }}
    >
      <g transform={`translate(0, ${shackleLift}) rotate(${shackleRot}, 52, 68)`}>
        <path
          d="M46 72 L46 42 C46 22, 104 22, 104 42 L104 72"
          fill="none"
          stroke={isBroken ? "#059669" : "#475569"}
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M46 72 L46 42 C46 22, 104 22, 104 42 L104 72"
          fill="none"
          stroke="#1E293B"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
      <rect
        x="28"
        y="70"
        width="94"
        height="74"
        rx="16"
        fill={isBroken ? "#D1FAE5" : "#FDE68A"}
        stroke="#1E293B"
        strokeWidth="5"
      />
      {isBroken ? (
        <path d="M54 108 L68 122 L98 92" fill="none" stroke="#059669" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <>
          <circle cx="75" cy="100" r="10" fill="#1E293B" />
          <path d="M71 106 L67 126 L83 126 L79 106 Z" fill="#1E293B" />
        </>
      )}
      {isBroken && (
        <>
          <path d="M126 32 L140 20" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
          <path d="M132 52 L146 50" stroke="#059669" strokeWidth="5" strokeLinecap="round" />
          <path d="M16 34 L4 22" stroke="#D9483B" strokeWidth="5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};

// ============================================================================
// 7. DOUBLE-INK MILLION-DOLLAR PRIZE CHEQUE + CROSS-HATCH SHADOW
// ============================================================================
export const SketchPrizeCheque: React.FC<{ enterFrame: number; rotate?: number }> = ({ enterFrame, rotate = -3 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - enterFrame), fps, config: { damping: 12, stiffness: 195 } });
  const wobble = Math.sin(Math.floor(frame / 3) * 1.5) * 0.65;

  return (
    <div
      style={{
        position: "relative",
        width: 390,
        padding: "16px 20px",
        transform: `scale(${Math.max(0.01, pop)}) rotate(${rotate + wobble}deg)`,
        opacity: pop,
      }}
    >
      <CrossHatchShadow borderRadius={16} offsetX={9} offsetY={9} />
      <div
        style={{
          position: "absolute",
          inset: -2,
          borderRadius: 16,
          border: "2px solid #1E293B",
          opacity: 0.35,
          filter: "url(#sketch-boil-ghost)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#FEF9E7",
          border: "3.6px solid #1E293B",
          borderRadius: 16,
          filter: "url(#sketch-boil)",
        }}
      />
      <div style={{ position: "relative", zIndex: 2 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "2px dashed #94A3B8", paddingBottom: 8 }}>
          <span style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 15, fontWeight: 900, color: "#0F766E" }}>
            CLAY MILLENNIUM PRIZE
          </span>
          <span style={{ padding: "3px 10px", borderRadius: 8, background: "#D9483B", color: "#FFF", fontFamily: EDITORIAL_FONTS.mono, fontSize: 15, fontWeight: 900 }}>
            1859–2026
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginTop: 10 }}>
          <span style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 17, fontWeight: 800, color: "#475569" }}>
            GIẢI THƯỞNG:
          </span>
          <span style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 34, fontWeight: 900, color: "#B45309" }}>
            $1,000,000
          </span>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 8. HAND-DRAWN GROWING BOOK STACK ("> 250.000 TRANG SÁCH!")
// ============================================================================
export const SketchBookStack: React.FC<{ enterFrame: number }> = ({ enterFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const books = [
    { color: "#D9483B", w: 148, label: "VOL. 500" },
    { color: "#0F766E", w: 142, label: "VOL. 400" },
    { color: "#D97706", w: 152, label: "VOL. 300" },
    { color: "#2563EB", w: 144, label: "VOL. 200" },
    { color: "#7C3AED", w: 150, label: "VOL. 100" },
    { color: "#1E293B", w: 156, label: "LEAN 4" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.mono,
          fontSize: 18,
          fontWeight: 900,
          color: "#B91C1C",
          background: "#FFFDF6",
          border: "2.8px solid #1E293B",
          borderRadius: 12,
          padding: "4px 12px",
          marginBottom: 6,
          filter: "url(#sketch-boil-soft)",
          opacity: spring({ frame: Math.max(0, frame - (enterFrame + 20)), fps }),
        }}
      >
        &gt; 250.000 TRANG!
      </div>
      {books.map((b, i) => {
        const delay = (books.length - 1 - i) * 4;
        const p = spring({ frame: Math.max(0, frame - (enterFrame + delay)), fps, config: { damping: 12, stiffness: 240 } });
        return (
          <div
            key={b.label}
            style={{
              width: b.w,
              height: 30,
              borderRadius: 6,
              background: b.color,
              border: "3px solid #1E293B",
              boxShadow: "4px 4px 0 rgba(30, 41, 59, 0.85)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 12px",
              transform: `translateY(${interpolate(p, [0, 1], [-80, 0])}px) scale(${Math.max(0.01, p)})`,
              opacity: p,
              filter: "url(#sketch-boil)",
            }}
          >
            <div style={{ width: 8, height: 18, background: "rgba(255,255,255,0.45)", borderRadius: 2 }} />
            <span style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 13, fontWeight: 900, color: "#FFFDF6" }}>
              {b.label}
            </span>
            <div style={{ width: 8, height: 18, background: "rgba(255,255,255,0.45)", borderRadius: 2 }} />
          </div>
        );
      })}
    </div>
  );
};

// ============================================================================
// 9. HAND-DRAWN SERVER RACK WITH BLINKING LEDS (10fps!)
// ============================================================================
export const SketchServerRack: React.FC<{ enterFrame: number; size?: number }> = ({ enterFrame, size = 140 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - enterFrame), fps, config: { damping: 13, stiffness: 200 } });
  const blink = Math.floor(frame / 4) % 3;

  return (
    <svg
      width={size}
      height={size * 1.45}
      viewBox="0 0 120 174"
      style={{
        transform: `scale(${Math.max(0.01, pop)})`,
        opacity: pop,
        filter: "url(#sketch-boil)",
      }}
    >
      <rect x="12" y="10" width="96" height="156" rx="12" fill="#334155" stroke="#1E293B" strokeWidth="5" />
      {[0, 1, 2, 3].map((row) => {
        const y = 24 + row * 34;
        return (
          <g key={row}>
            <rect x="22" y={y} width="76" height="24" rx="5" fill="#1E293B" stroke="#64748B" strokeWidth="2.5" />
            <line x1="30" y1={y + 12} x2="62" y2={y + 12} stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="76" cy={y + 12} r="4" fill={(row + blink) % 2 === 0 ? "#34D399" : "#0F766E"} />
            <circle cx="88" cy={y + 12} r="4" fill={(row + blink) % 3 === 0 ? "#FBBF24" : "#38BDF8"} />
          </g>
        );
      })}
    </svg>
  );
};

// ============================================================================
// 10. HAND-DRAWN QUESTION MARKS DOODLE (10fps Stepped Bounce!)
// ============================================================================
export const SketchQuestionBurst: React.FC<{ enterFrame: number }> = ({ enterFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stepF = Math.floor(frame / 3) * 3;
  const items = [
    { x: 0, y: 20, s: 56, rot: -16, c: "#D9483B", d: 0 },
    { x: 54, y: 0, s: 72, rot: 4, c: "#0F766E", d: 4 },
    { x: 116, y: 24, s: 52, rot: 18, c: "#D97706", d: 8 },
  ];
  return (
    <div style={{ position: "relative", width: 175, height: 105, filter: "url(#sketch-boil)" }}>
      {items.map((it, idx) => {
        const p = spring({ frame: Math.max(0, frame - (enterFrame + it.d)), fps, config: { damping: 10, stiffness: 260 } });
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: it.x,
              top: it.y + Math.sin((stepF + idx * 14) * 0.16) * 6,
              fontFamily: EDITORIAL_FONTS.display,
              fontSize: it.s,
              fontWeight: 900,
              color: it.c,
              WebkitTextStroke: "2.5px #1E293B",
              transform: `scale(${Math.max(0.01, p)}) rotate(${it.rot}deg)`,
              opacity: p,
            }}
          >
            ?
          </div>
        );
      })}
    </div>
  );
};

// ============================================================================
// 11. HAND-DRAWN RED INK CROSS-OUT SLASH + CROSS-HATCH SHADOW
// ============================================================================
export const SketchCrossOutBadge: React.FC<{
  text: string;
  enterFrame: number;
  slashFrame: number;
}> = ({ text, enterFrame, slashFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - enterFrame), fps, config: { damping: 13, stiffness: 210 } });
  const slashProg = interpolate(frame, [slashFrame, slashFrame + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "relative",
        display: "inline-block",
        padding: "10px 26px",
        transform: `scale(${Math.max(0.01, pop)}) rotate(-2deg)`,
        opacity: pop,
      }}
    >
      <CrossHatchShadow borderRadius={16} offsetX={7} offsetY={7} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#FFFDF6",
          border: "3.2px solid #1E293B",
          borderRadius: 16,
          filter: "url(#sketch-boil)",
        }}
      />
      <span
        style={{
          position: "relative",
          zIndex: 2,
          fontFamily: EDITORIAL_FONTS.mono,
          fontSize: 30,
          fontWeight: 900,
          color: slashProg > 0.3 ? "#64748B" : "#1E293B",
        }}
      >
        {text}
      </span>
      {slashProg > 0 && (
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 260 64"
          preserveAspectRatio="none"
          style={{ position: "absolute", inset: 0, zIndex: 4, filter: "url(#sketch-boil)" }}
        >
          <path
            d="M10 52 L250 12"
            stroke="#DC2626"
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeDasharray="280"
            strokeDashoffset={(1 - slashProg) * 280}
          />
          <path
            d="M14 14 L246 52"
            stroke="#DC2626"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeDasharray="280"
            strokeDashoffset={(1 - Math.max(0, (slashProg - 0.35) / 0.65)) * 280}
          />
        </svg>
      )}
    </div>
  );
};
