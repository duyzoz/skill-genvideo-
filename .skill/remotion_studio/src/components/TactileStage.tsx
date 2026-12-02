import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { EDITORIAL_FONTS, WordItem } from "./Shared";
import { CrossHatchShadow, SketchBoilDefs, SketchPaperclip, WashiTapeStrip } from "./SketchProps";

export const TACTILE_COLORS = {
  // Single Unified Warm Parchment Paper Canvas (NEVER flips background color!)
  parchmentTop: "#F3EBD3",
  parchmentMid: "#EEE5CA",
  parchmentBot: "#E6DAC0",
  ink: "#1E293B",
  inkDark: "#0F172A",
  teal: "#0F766E",
  tealBright: "#14B8A6",
  coral: "#D9483B",
  gold: "#C27803",
  emerald: "#059669",
  paperCard: "#FFFDF6",
};

// ============================================================================
// 1. PURE-TEXT BOILING TOP-RIGHT CREDIT (ZERO GEMINI LOGO! ZERO ICON BOX!)
// ============================================================================
export const CornerBrandMark: React.FC = () => {
  const frame = useCurrentFrame();
  const stepRot = Math.sin(Math.floor(frame / 3) * 1.7) * 0.75;

  return (
    <div
      style={{
        position: "absolute",
        top: 34,
        right: 36,
        textAlign: "right",
        lineHeight: 1.08,
        zIndex: 95,
        opacity: 0.94,
        transform: `rotate(${-1.2 + stepRot}deg)`,
        filter: "url(#sketch-boil-soft)",
      }}
    >
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.sans,
          fontSize: 25,
          fontWeight: 900,
          letterSpacing: -0.4,
          color: "#1E293B",
        }}
      >
        Duyvibecoding
      </div>
      {/* Pure hand-drawn ink underline */}
      <svg width={172} height={8} viewBox="0 0 172 8" style={{ display: "block", marginLeft: "auto", marginTop: 1 }}>
        <path d="M 4 5 Q 86 1, 168 5" fill="none" stroke="#D9483B" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.mono,
          fontSize: 15,
          fontWeight: 800,
          color: "#475569",
          marginTop: 1,
        }}
      >
        @duyvibecoding
      </div>
    </div>
  );
};

// ============================================================================
// 2. LIVE INK GROUND WAVEFORM (Replaces DuyGem Permanently — Syncs to Voice!)
// ============================================================================
export const LiveInkGroundLine: React.FC<{
  words: WordItem[];
  groundY: number;
}> = ({ words, groundY }) => {
  const frame = useCurrentFrame();
  const stepF = Math.floor(frame / 3);

  // Detect active spoken word energy directly from VAD timeline
  const activeWord = words.find((w) => frame >= w.startFrame && frame <= w.endFrame + 2);
  let energy = 0.08;
  if (activeWord) {
    const dur = Math.max(4, activeWord.endFrame - activeWord.startFrame);
    const localP = (frame - activeWord.startFrame) / dur;
    energy = 0.48 + 0.52 * Math.sin(Math.min(1, Math.max(0, localP)) * Math.PI);
  }

  // Build organic boiling seismograph / fountain-pen ink wave along Y = 40 inside 80px tall SVG
  const ptsPrimary: string[] = [];
  const ptsGhost: string[] = [];
  const segments = 54;
  for (let i = 0; i <= segments; i++) {
    const x = (i / segments) * 1080;
    // Focus expressive ink wave cleanly across center-left & center-right (200..880px)
    const distCenter = Math.abs(x - 540) / 360;
    const windowMask = distCenter < 1 ? Math.pow(Math.cos((distCenter * Math.PI) / 2), 1.6) : 0;
    const wave1 = Math.sin(i * 0.85 + stepF * 1.9) * Math.cos(i * 0.37 - stepF * 1.1);
    const wave2 = Math.sin(i * 1.65 - stepF * 2.4) * 0.45;
    const amp = (wave1 + wave2) * 24 * energy * windowMask;
    const y = 40 + amp;
    const yGhost = 40 + amp * 0.65 + (i % 2 === 0 ? 2.4 : -2.4);
    ptsPrimary.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
    ptsGhost.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${yGhost.toFixed(1)}`);
  }

  return (
    <svg
      width={1080}
      height={80}
      viewBox="0 0 1080 80"
      style={{
        position: "absolute",
        top: groundY - 40,
        left: 0,
        zIndex: 28,
        pointerEvents: "none",
      }}
    >
      {/* Ghost offset teal/coral ink echo when voice peaks */}
      <path
        d={ptsGhost.join(" ")}
        fill="none"
        stroke={energy > 0.3 ? "#0F766E" : "#94A3B8"}
        strokeWidth="2.2"
        strokeOpacity={energy > 0.3 ? 0.55 : 0.25}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ filter: "url(#sketch-boil-ghost)" }}
      />
      {/* Primary bold boiling ink ground waveform */}
      <path
        d={ptsPrimary.join(" ")}
        fill="none"
        stroke="#1E293B"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ filter: "url(#sketch-boil)" }}
      />
    </svg>
  );
};

// ============================================================================
// 3. NAKED KINETIC SUBTITLES (Zero Box! Crisp Parchment Halo + Teal/Coral Words)
// ============================================================================
export const NakedSubtitleBar: React.FC<{
  words: WordItem[];
  highlightWords?: Record<string, "teal" | "coral" | "gold">;
  bottom?: number;
}> = ({ words, highlightWords = {}, bottom = 215 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!words || words.length === 0) return null;

  const activeIdx = words.reduce((acc, w, idx) => (frame >= w.startFrame ? idx : acc), 0);
  const currentPhraseId = words[activeIdx]?.phraseId;

  const phraseWords =
    currentPhraseId !== undefined
      ? words.filter((w) => w.phraseId === currentPhraseId)
      : words.slice(Math.floor(activeIdx / 5) * 5, Math.floor(activeIdx / 5) * 5 + 5);

  const phraseStart = phraseWords[0]?.startFrame ?? 0;
  const phrasePop = spring({
    frame: Math.max(0, frame - phraseStart),
    fps,
    config: { damping: 16, stiffness: 240 },
  });

  const getSemanticColor = (rawWord: string): string => {
    const clean = rawWord.toLowerCase().replace(/[.,!?;:()"'“”]/g, "");
    for (const [k, tone] of Object.entries(highlightWords)) {
      if (clean.includes(k.toLowerCase())) {
        if (tone === "coral") return "#D9483B";
        if (tone === "gold") return "#B45309";
        return "#0F766E";
      }
    }
    if (/\d/.test(clean)) return "#D9483B";
    return "#1E293B";
  };

  const halo =
    "0 3px 0 #F4EDD7, 2.5px 0 0 #F4EDD7, -2.5px 0 0 #F4EDD7, 0 -2.5px 0 #F4EDD7, 2px 2px 0 #F4EDD7, -2px -2px 0 #F4EDD7";

  return (
    <div
      style={{
        position: "absolute",
        bottom,
        left: 58,
        right: 58,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "baseline",
        columnGap: 14,
        rowGap: 6,
        zIndex: 94,
        transform: `translateY(${interpolate(phrasePop, [0, 1], [14, 0])}px)`,
        opacity: Math.min(1, phrasePop * 1.4),
      }}
    >
      {phraseWords.map((w, idx) => {
        const spoken = frame >= w.startFrame;
        const isCurrent = frame >= w.startFrame && frame <= w.endFrame + 2;
        const wordPop = spring({
          frame: Math.max(0, frame - w.startFrame),
          fps,
          config: { damping: 12, stiffness: 280 },
        });
        const yLift = spoken ? (isCurrent ? interpolate(wordPop, [0, 1], [8, -6]) : 0) : 4;
        const scale = isCurrent ? interpolate(wordPop, [0, 0.5, 1], [0.92, 1.11, 1.04]) : spoken ? 1.0 : 0.96;
        const color = spoken ? getSemanticColor(w.word) : "rgba(30, 41, 59, 0.35)";

        return (
          <span
            key={`${w.startFrame}_${idx}`}
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 47,
              fontWeight: 900,
              lineHeight: 1.24,
              letterSpacing: -0.6,
              color,
              textShadow: halo,
              transform: `translateY(${yLift}px) scale(${scale})`,
              display: "inline-block",
            }}
          >
            {w.word}
          </span>
        );
      })}
    </div>
  );
};

// ============================================================================
// 4. UNIFIED v6.0 10fps BOILING PARCHMENT STAGE (NEVER SWITCHES BACKGROUND!)
// ============================================================================
export const FullBleedTactileStage: React.FC<{
  words: WordItem[];
  highlightWords?: Record<string, "teal" | "coral" | "gold">;
  videoProgress: number;
  groundY?: number;
  shakeFrame?: number;
  shakeIntensity?: number;
  cameraPanX?: number;
  children: React.ReactNode;
}> = ({
  words,
  highlightWords,
  videoProgress,
  groundY = 1468,
  shakeFrame,
  shakeIntensity = 7,
  cameraPanX = 0,
  children,
}) => {
  const frame = useCurrentFrame();

  let shakeX = 0;
  let shakeY = 0;
  if (shakeFrame !== undefined && frame >= shakeFrame && frame < shakeFrame + 12) {
    const dt = frame - shakeFrame;
    const decay = Math.exp(-dt * 0.34);
    shakeX = Math.sin(dt * 2.5) * shakeIntensity * decay;
    shakeY = Math.cos(dt * 3.2) * shakeIntensity * 0.85 * decay;
  }

  // Subtle 10fps stop-motion ambient paper breathe (barely 0.5px stepped organic life!)
  const stepF = Math.floor(frame / 3);
  const grainX = (stepF * 17) % 96;
  const grainY = (stepF * 23) % 96;

  // Ambient floating 0/1 & tiny math-tech paper marks scrolling softly with parallax!
  const paperGlyphs = [
    { x: 92, y: 175, v: "0" },
    { x: 258, y: 295, v: "1" },
    { x: 890, y: 248, v: "1" },
    { x: 138, y: 520, v: "1" },
    { x: 942, y: 575, v: "0" },
    { x: 76, y: 880, v: "0" },
    { x: 958, y: 905, v: "1" },
    { x: 196, y: 1200, v: "0" },
    { x: 862, y: 1245, v: "1" },
    { x: 525, y: 185, v: "0" },
    { x: 740, y: 1375, v: "0" },
    { x: 318, y: 1405, v: "1" },
  ];

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${TACTILE_COLORS.parchmentTop} 0%, ${TACTILE_COLORS.parchmentMid} 56%, ${TACTILE_COLORS.parchmentBot} 100%)`,
        overflow: "hidden",
        transform: `translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      {/* Mount global 10fps Double-Ink Boil + Torn-Paper + Cross-Hatch defs */}
      <SketchBoilDefs />

      {/* Subtle warm notebook hairline rules */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "linear-gradient(rgba(120, 102, 74, 0.06) 1px, transparent 1px)",
          backgroundSize: "100% 48px",
          pointerEvents: "none",
        }}
      />

      {/* Animated 10fps Analog Paper Grain Overlay (GPU-fast stepped noise tile!) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(90, 72, 46, 0.14) 1px, transparent 0), radial-gradient(rgba(30, 41, 59, 0.08) 1px, transparent 0)",
          backgroundSize: "26px 26px, 37px 37px",
          backgroundPosition: `${grainX}px ${grainY}px, ${-grainY}px ${grainX}px`,
          opacity: 0.48,
          pointerEvents: "none",
          zIndex: 2,
        }}
      />

      {/* Warm editorial vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 44%, transparent 52%, rgba(128, 104, 68, 0.22) 100%)",
          pointerEvents: "none",
          zIndex: 3,
        }}
      />

      {/* Parallax faint 0/1 sketch marks */}
      {paperGlyphs.map((b, i) => {
        const px = ((b.x + cameraPanX * 0.22) % 1080 + 1080) % 1080;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: px,
              top: b.y + Math.sin((stepF + i * 3) * 0.55) * 4.5,
              fontFamily: EDITORIAL_FONTS.mono,
              fontSize: 22,
              fontWeight: 700,
              color: "rgba(100, 86, 62, 0.16)",
              pointerEvents: "none",
              zIndex: 4,
            }}
          >
            {b.v}
          </div>
        );
      })}

      {/* Main Continuous Scene Arena */}
      <AbsoluteFill style={{ zIndex: 10 }}>{children}</AbsoluteFill>

      {/* Breakthrough 6: Live Ink Ground Waveform synced to VAD words (ZERO DuyGem!) */}
      <LiveInkGroundLine words={words} groundY={groundY} />

      {/* Pure-Text Top-Right Credit (ZERO Gemini Logo!) */}
      <CornerBrandMark />

      {/* Naked Kinetic Subtitles (Zero Box!) */}
      <NakedSubtitleBar words={words} highlightWords={highlightWords} />

      {/* Ultra-Thin Bottom Progress Hairline */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 6,
          background: "rgba(30, 41, 59, 0.10)",
          zIndex: 99,
        }}
      >
        <div
          style={{
            width: `${Math.max(0, Math.min(100, videoProgress * 100))}%`,
            height: "100%",
            background: "linear-gradient(90deg, #0F766E, #D9483B)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// 5. BREAKTHROUGH 2: TORN-PAPER REAL-PHOTO COLLAGE + WASHI TAPE & PAPERCLIP!
// ============================================================================
export const RealPhotoPolaroid: React.FC<{
  src: string;
  name: string;
  role: string;
  badge?: string;
  badgeColor?: string;
  width?: number;
  photoHeight?: number;
  rotate?: number;
  enterFrame?: number;
  objectPosition?: string;
  tapeTone?: "gold" | "teal" | "coral";
  showPaperclip?: boolean;
}> = ({
  src,
  name,
  role,
  badge,
  badgeColor = "#D9483B",
  width = 330,
  photoHeight = 310,
  rotate = -2,
  enterFrame = 0,
  objectPosition = "center top",
  tapeTone = "gold",
  showPaperclip = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - enterFrame), fps, config: { damping: 13, stiffness: 195 } });
  const kbScale = interpolate(frame - enterFrame, [0, 240], [1.02, 1.11], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // Lively 10fps stop-motion frame wobble!
  const wobble = Math.sin(Math.floor(frame / 3) * 1.5 + width) * 0.72;

  return (
    <div
      style={{
        width,
        padding: 13,
        position: "relative",
        transform: `scale(${Math.max(0.01, pop)}) rotate(${rotate + wobble}deg)`,
        opacity: pop,
      }}
    >
      {/* Pencil Cross-Hatch Shadow */}
      <CrossHatchShadow borderRadius={16} offsetX={11} offsetY={12} />

      {/* Secondary Offset Ghost Pencil Stroke (Double-Ink!) */}
      <div
        style={{
          position: "absolute",
          inset: -3,
          borderRadius: 16,
          border: "2.2px solid #475569",
          opacity: 0.42,
          filter: "url(#sketch-boil-ghost)",
          pointerEvents: "none",
        }}
      />

      {/* Organic Hand-Torn Paper Cutout Frame Backing */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#FFFDF6",
          border: "3.6px solid #1E293B",
          borderRadius: 14,
          filter: "url(#torn-edge)",
          pointerEvents: "none",
        }}
      />

      {/* Translucent Washi Masking Tape Sticking Top Edge to Parchment */}
      <div style={{ position: "absolute", top: -18, left: "50%", transform: "translateX(-50%)", zIndex: 8 }}>
        <WashiTapeStrip width={Math.min(132, width * 0.46)} height={30} rotate={rotate > 0 ? -5 : 6} tone={tapeTone} enterFrame={enterFrame + 3} />
      </div>

      {/* Optional Boiling Wire Paperclip on Left Corner */}
      {showPaperclip && (
        <div style={{ position: "absolute", top: -22, left: 10, zIndex: 9 }}>
          <SketchPaperclip size={56} rotate={-16} />
        </div>
      )}

      {badge && (
        <div
          style={{
            position: "absolute",
            top: -16,
            right: 14,
            padding: "5px 14px",
            borderRadius: 999,
            background: badgeColor,
            border: "2.8px solid #1E293B",
            color: "#FFFFFF",
            fontFamily: EDITORIAL_FONTS.mono,
            fontSize: 15,
            fontWeight: 900,
            zIndex: 10,
            boxShadow: "3px 3px 0 #1E293B",
            filter: "url(#sketch-boil-soft)",
          }}
        >
          {badge}
        </div>
      )}

      {/* Razor-Sharp Inner Real High-Res Photo */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          height: photoHeight,
          borderRadius: 8,
          overflow: "hidden",
          border: "2.6px solid #1E293B",
          background: "#0F172A",
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition,
            transform: `scale(${kbScale})`,
          }}
        />
      </div>
      <div style={{ position: "relative", zIndex: 2, paddingTop: 10 }}>
        <div style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 22, fontWeight: 900, color: "#0F172A", lineHeight: 1.15 }}>
          {name}
        </div>
        <div style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 16, fontWeight: 700, color: "#475569", marginTop: 3 }}>
          {role}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 6. DOUBLE-INK 10fps SPEECH BUBBLE + CROSS-HATCH SHADOW (ZERO EMOJIS!)
// ============================================================================
export const TactileBubble: React.FC<{
  text: string;
  icon?: React.ReactNode;
  dotColor?: string;
  enterFrame: number;
  rotate?: number;
}> = ({ text, icon, dotColor = "#14B8A6", enterFrame, rotate = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - enterFrame), fps, config: { damping: 12, stiffness: 230 } });
  const wobble = Math.sin(Math.floor(frame / 3) * 1.8 + enterFrame) * 0.72;

  return (
    <div
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "14px 22px",
        transform: `scale(${Math.max(0.01, pop)}) rotate(${rotate + wobble}deg)`,
        opacity: pop,
      }}
    >
      <CrossHatchShadow borderRadius={22} offsetX={8} offsetY={8} />
      <div
        style={{
          position: "absolute",
          inset: -2,
          borderRadius: 22,
          border: "2px solid #475569",
          opacity: 0.38,
          filter: "url(#sketch-boil-ghost)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 22,
          background: "#FFFDF6",
          border: "3.4px solid #1E293B",
          filter: "url(#sketch-boil)",
          pointerEvents: "none",
        }}
      />
      <div style={{ position: "relative", zIndex: 2, display: "flex", alignItems: "center", gap: 12 }}>
        {icon ? (
          icon
        ) : (
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: "50%",
              background: dotColor,
              border: "2.4px solid #1E293B",
              flexShrink: 0,
              filter: "url(#sketch-boil-soft)",
            }}
          />
        )}
        <span style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 24, fontWeight: 800, color: "#0F172A", lineHeight: 1.25 }}>
          {text}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// 7. BREAKTHROUGH 3: PAPER-TEAR X-RAY CODE WINDOW + MECHANICAL ODOMETER!
// ============================================================================
export const CodeWaterfallOdometer: React.FC<{
  label: string;
  fromValue: number;
  toValue: number;
  rollStartFrame: number;
  rollEndFrame: number;
  compressFrame?: number;
  compressedValue?: number;
  codeLines: string[];
  accentTag?: string;
  waterfallWidth?: number;
  waterfallBaseHeight?: number;
}> = ({
  label,
  fromValue,
  toValue,
  rollStartFrame,
  rollEndFrame,
  compressFrame,
  compressedValue,
  codeLines,
  accentTag,
  waterfallWidth = 600,
  waterfallBaseHeight = 565,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isCompressed = compressFrame !== undefined && frame >= compressFrame;
  let displayNum = fromValue;
  if (!isCompressed) {
    const prog = interpolate(frame, [rollStartFrame, rollEndFrame], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const eased = 1 - Math.pow(1 - prog, 2.4);
    displayNum = Math.round(fromValue + (toValue - fromValue) * eased);
  } else if (compressedValue !== undefined && compressFrame !== undefined) {
    const cProg = interpolate(frame, [compressFrame, compressFrame + 22], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const eased = 1 - Math.pow(1 - cProg, 3);
    displayNum = Math.round(toValue + (compressedValue - toValue) * eased);
  }

  const digits = displayNum.toString().padStart(8, "0").split("");
  const scrollY = (frame * 5.2) % 420;
  const heightScale =
    isCompressed && compressFrame !== undefined
      ? interpolate(
          spring({ frame: Math.max(0, frame - compressFrame), fps, config: { damping: 14, stiffness: 170 } }),
          [0, 1],
          [1, 0.54]
        )
      : 1;
  const tearH = Math.round(waterfallBaseHeight * heightScale);

  // Hand-torn paper cavity clip polygon (looks ripped straight through the warm parchment!)
  const tornClip =
    "polygon(2% 0%, 98% 0%, 100% 6%, 98.4% 16%, 100% 28%, 98.2% 41%, 99.8% 55%, 98.3% 69%, 100% 82%, 98.4% 94%, 94% 100%, 84% 97.6%, 73% 100%, 60% 97.8%, 48% 100%, 35% 97.5%, 23% 100%, 11% 97.8%, 3% 99.6%, 0% 91%, 1.8% 78%, 0% 64%, 1.9% 50%, 0% 35%, 1.6% 21%, 0% 9%)";

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      {/* Double-Ink Cross-Hatched Brass Mechanical Odometer */}
      <div style={{ position: "relative", padding: "12px 18px 14px", zIndex: 8 }}>
        <CrossHatchShadow borderRadius={22} offsetX={10} offsetY={10} />
        <div
          style={{
            position: "absolute",
            inset: -2,
            borderRadius: 22,
            border: "2px solid #475569",
            opacity: 0.4,
            filter: "url(#sketch-boil-ghost)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "#DFC99B",
            border: "3.8px solid #1E293B",
            borderRadius: 22,
            filter: "url(#sketch-boil)",
          }}
        />
        <div style={{ position: "relative", zIndex: 2 }}>
          <div
            style={{
              textAlign: "center",
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 17,
              fontWeight: 900,
              color: "#3F2E18",
              marginBottom: 8,
            }}
          >
            {label}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            {digits.map((d, idx) => (
              <React.Fragment key={idx}>
                <div
                  style={{
                    width: 52,
                    height: 68,
                    borderRadius: 10,
                    background: isCompressed ? "#ECFDF5" : "#FFFDF6",
                    border: `3px solid ${isCompressed ? "#059669" : "#1E293B"}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: EDITORIAL_FONTS.mono,
                    fontSize: 40,
                    fontWeight: 900,
                    color: isCompressed ? "#047857" : "#0F172A",
                    position: "relative",
                    filter: "url(#sketch-boil-soft)",
                  }}
                >
                  {d}
                  <div style={{ position: "absolute", left: 0, right: 0, top: "50%", height: 1.5, background: "rgba(30, 41, 59, 0.22)" }} />
                </div>
                {(idx === 1 || idx === 4) && (
                  <span style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 34, fontWeight: 900, color: "#1E293B" }}>.</span>
                )}
              </React.Fragment>
            ))}
          </div>
          {accentTag && (
            <div
              style={{
                textAlign: "center",
                marginTop: 8,
                fontFamily: EDITORIAL_FONTS.sans,
                fontSize: 17,
                fontWeight: 900,
                color: isCompressed ? "#047857" : "#B91C1C",
              }}
            >
              {accentTag}
            </div>
          )}
        </div>
      </div>

      {/* PAPER-TEAR X-RAY CODE CAVITY (Jagged Ripped Parchment Edge Outside x Crisp 30fps Code Inside!) */}
      <div style={{ position: "relative", marginTop: -8, width: waterfallWidth + 18, height: tearH + 16 }}>
        {/* Torn white/cream paper fiber lip peeking underneath torn edge */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "#FFFDF6",
            clipPath: tornClip,
            filter: "url(#torn-edge) drop-shadow(0 12px 20px rgba(15, 23, 42, 0.25))",
          }}
        />
        {/* Deep dark code cavity torn right through the parchment! */}
        <div
          style={{
            position: "absolute",
            inset: 8,
            background: "linear-gradient(180deg, #0E172A 0%, #172546 65%, #1E325C 100%)",
            clipPath: tornClip,
            overflow: "hidden",
            boxShadow: "inset 0 18px 28px rgba(0, 0, 0, 0.65)",
          }}
        >
          {/* Razor-sharp 30fps live scrolling Lean 4 code layer */}
          <div
            style={{
              padding: "18px 24px",
              transform: `translateY(${-scrollY}px)`,
              fontFamily: EDITORIAL_FONTS.mono,
              fontSize: 18,
              lineHeight: 1.66,
              fontWeight: 700,
            }}
          >
            {[...codeLines, ...codeLines, ...codeLines].map((line, i) => {
              const isComment = line.trim().startsWith("--");
              const isKeyword = /^(theorem|lemma|def|noncomputable|have|exact|by|simp)/.test(line.trim());
              return (
                <div
                  key={i}
                  style={{
                    color: isComment ? "#93C5FD" : isKeyword ? "#FDE047" : "#E2E8F0",
                    whiteSpace: "nowrap",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <span style={{ color: "#34D399", fontSize: 15 }}>+</span>
                  <span>{line}</span>
                </div>
              );
            })}
          </div>
          {/* Inner torn paper recess shadow at top & bottom */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              height: 28,
              background: "linear-gradient(180deg, rgba(2, 6, 23, 0.65), transparent)",
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 52,
              background: "linear-gradient(180deg, transparent, rgba(2, 6, 23, 0.58))",
              pointerEvents: "none",
            }}
          />
        </div>
        {/* Boiling ink contour sketching along torn cavity boundary */}
        <svg
          width={waterfallWidth + 18}
          height={tearH + 16}
          viewBox={`0 0 ${waterfallWidth + 18} ${tearH + 16}`}
          style={{ position: "absolute", inset: 0, pointerEvents: "none", filter: "url(#sketch-boil)" }}
        >
          <rect
            x="6"
            y="4"
            width={waterfallWidth + 6}
            height={tearH + 4}
            rx="12"
            fill="none"
            stroke="#1E293B"
            strokeWidth="3.2"
            strokeDasharray="24 9 14 7"
          />
        </svg>
      </div>
    </div>
  );
};

// ============================================================================
// 8. BOILING 10fps WOOD STAMP SLAM REVEAL
// ============================================================================
export const WoodStampSlam: React.FC<{
  slamFrame: number;
  stampTitle: string;
  stampSub: string;
  color?: string;
  top?: number;
  left?: number;
  width?: number;
}> = ({ slamFrame, stampTitle, stampSub, color = "#059669", top = 560, left = 0, width = 1080 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < slamFrame - 12) return null;

  const drop = spring({
    frame: Math.max(0, frame - (slamFrame - 10)),
    fps,
    config: { damping: 11, stiffness: 260 },
  });
  const liftOut = interpolate(frame, [slamFrame + 10, slamFrame + 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const handleY = interpolate(drop, [0, 1], [-420, 0]) - liftOut * 460;
  const handleOpacity = 1 - liftOut;
  const stamped = frame >= slamFrame;
  const inkPop = spring({ frame: Math.max(0, frame - slamFrame), fps, config: { damping: 14, stiffness: 280 } });

  return (
    <div style={{ position: "absolute", top, left, width, display: "flex", justifyContent: "center", zIndex: 45, pointerEvents: "none" }}>
      {stamped && (
        <div
          style={{
            padding: "16px 36px",
            borderRadius: 18,
            border: `6px solid ${color}`,
            background: "rgba(255, 253, 246, 0.95)",
            boxShadow: "0 14px 28px rgba(15, 23, 42, 0.25)",
            transform: `rotate(-7deg) scale(${interpolate(inkPop, [0, 1], [1.24, 1])})`,
            textAlign: "center",
            filter: "url(#sketch-boil)",
          }}
        >
          <div style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 42, fontWeight: 900, color, letterSpacing: 1 }}>
            {stampTitle}
          </div>
          <div style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 20, fontWeight: 800, color: "#1E293B", marginTop: 2 }}>
            {stampSub}
          </div>
        </div>
      )}

      {handleOpacity > 0.02 && (
        <svg
          width={240}
          height={240}
          viewBox="0 0 240 240"
          style={{
            position: "absolute",
            top: -150 + handleY,
            opacity: handleOpacity,
            filter: "url(#sketch-boil) drop-shadow(0 18px 24px rgba(15, 23, 42, 0.35))",
          }}
        >
          <ellipse cx="120" cy="46" rx="36" ry="38" fill="#D4A373" stroke="#1E293B" strokeWidth="5" />
          <path d="M98 76 L92 142 L148 142 L142 76 Z" fill="#C68B59" stroke="#1E293B" strokeWidth="5" />
          <rect x="34" y="138" width="172" height="36" rx="10" fill="#B07A48" stroke="#1E293B" strokeWidth="5" />
          <rect x="44" y="174" width="152" height="18" rx="4" fill={color} stroke="#1E293B" strokeWidth="4.5" />
        </svg>
      )}
    </div>
  );
};

// ============================================================================
// 9. DOUBLE-INK 10fps TEAR-OFF CALENDAR + CROSS-HATCH SHADOW
// ============================================================================
export const TearOffCalendar: React.FC<{
  month: string;
  day: string;
  sub: string;
  enterFrame?: number;
  rotate?: number;
  width?: number;
}> = ({ month, day, sub, enterFrame = 0, rotate = -3, width = 210 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - enterFrame), fps, config: { damping: 12, stiffness: 200 } });
  const wobble = Math.sin(Math.floor(frame / 3) * 1.6) * 0.72;

  return (
    <div
      style={{
        position: "relative",
        width,
        transform: `scale(${Math.max(0.01, pop)}) rotate(${rotate + wobble}deg)`,
        opacity: pop,
      }}
    >
      <CrossHatchShadow borderRadius={20} offsetX={9} offsetY={10} />
      <div
        style={{
          position: "absolute",
          inset: -2,
          borderRadius: 20,
          border: "2px solid #475569",
          opacity: 0.36,
          filter: "url(#sketch-boil-ghost)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#FFFDF6",
          border: "3.6px solid #1E293B",
          borderRadius: 20,
          filter: "url(#sketch-boil)",
        }}
      />
      <div style={{ position: "relative", zIndex: 2, overflow: "hidden", borderRadius: 17 }}>
        <div
          style={{
            background: "#D9483B",
            borderBottom: "3.2px solid #1E293B",
            padding: "9px 12px",
            textAlign: "center",
            fontFamily: EDITORIAL_FONTS.sans,
            fontSize: 20,
            fontWeight: 900,
            color: "#FFFFFF",
            letterSpacing: 1,
          }}
        >
          {month}
        </div>
        <div style={{ padding: "10px 12px 14px", textAlign: "center" }}>
          <div style={{ fontFamily: EDITORIAL_FONTS.display, fontSize: 74, fontWeight: 900, color: "#D9483B", lineHeight: 0.96 }}>
            {day}
          </div>
          <div style={{ fontFamily: EDITORIAL_FONTS.sans, fontSize: 16, fontWeight: 800, color: "#334155", marginTop: 6 }}>
            {sub}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 10. HAND-DRAWN 10fps BIG PUNCH TYPOGRAPHY
// ============================================================================
export const BigPunchWord: React.FC<{
  text: string;
  color?: string;
  strokeColor?: string;
  fontSize?: number;
  enterFrame?: number;
  rotate?: number;
}> = ({ text, color = "#D9483B", strokeColor = "#1E293B", fontSize = 104, enterFrame = 0, rotate = -2 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - enterFrame), fps, config: { damping: 11, stiffness: 240 } });
  const wobble = Math.sin(Math.floor(frame / 3) * 1.7) * 0.72;

  return (
    <div
      style={{
        fontFamily: EDITORIAL_FONTS.sans,
        fontSize,
        fontWeight: 900,
        color,
        letterSpacing: -1.5,
        textAlign: "center",
        lineHeight: 1.05,
        transform: `scale(${Math.max(0.01, pop)}) rotate(${rotate + wobble}deg)`,
        opacity: pop,
        WebkitTextStroke: `4px ${strokeColor}`,
        textShadow: `6px 8px 0 ${strokeColor}`,
        filter: "url(#sketch-boil-soft)",
      }}
    >
      {text}
    </div>
  );
};
