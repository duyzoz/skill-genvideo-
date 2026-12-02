import React, { useId } from "react";
import { useCurrentFrame } from "remotion";

export type GemMascotMood =
  | "normal"
  | "teaching"
  | "shocked"
  | "thinking"
  | "cool"
  | "happy"
  | "proud"
  | "searching";

export type GemMascotProp = "none" | "pointer" | "ruler" | "magnifier";

// Reusable Authentic 4-Point Curved Gemini Sparkle Path centered at (cx, cy)
export const GeminiStarGlyph: React.FC<{
  size?: number;
  idSuffix?: string;
  rotateDeg?: number;
}> = ({ size = 48, idSuffix = "gstar", rotateDeg = 0 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    style={{ transform: `rotate(${rotateDeg}deg)`, overflow: "visible" }}
  >
    <defs>
      <linearGradient id={`gemStar_${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="48%" stopColor="#4285F4" />
        <stop offset="100%" stopColor="#A855F7" />
      </linearGradient>
    </defs>
    <path
      d="M32 3 C34.5 21 43 29.5 61 32 C43 34.5 34.5 43 32 61 C29.5 43 21 34.5 3 32 C21 29.5 29.5 21 32 3 Z"
      fill={`url(#gemStar_${idSuffix})`}
    />
    <path
      d="M32 13 C33.4 24 40 30.6 51 32 C40 33.4 33.4 40 32 51 C30.6 40 24 33.4 13 32 C24 30.6 30.6 24 32 13 Z"
      fill="rgba(255,255,255,0.42)"
    />
  </svg>
);

/**
 * Signature @Duyvibecoding 2D Animated Gemini Mascot ("DuyGem" v3.0)
 * 100% original 2D vector character — NEVER Claude coral crab.
 * v3.0 adds expressive teaching props ("ruler" | "pointer" | "magnifier"),
 * directional aiming (`pointerAngleDeg`), and 8 animated expressions with ZERO text bubbles!
 */
export const GemMascot: React.FC<{
  scale?: number;
  mood?: GemMascotMood;
  alert?: boolean;
  bobOffset?: number;
  showShadow?: boolean;
  prop?: GemMascotProp;
  pointerAngleDeg?: number;
  tapPulse?: boolean;
}> = ({
  scale = 1,
  mood = "normal",
  alert = false,
  bobOffset,
  showShadow = true,
  prop = "none",
  pointerAngleDeg = -35,
  tapPulse = false,
}) => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const effectiveMood: GemMascotMood = alert ? "shocked" : mood;

  // Organic 2D breathing float, crown star pulse, articulated hand motion & natural blinking
  const floatY = bobOffset !== undefined ? bobOffset : Math.sin(frame * 0.11) * 7;
  const shadowScale = 1 - floatY * 0.015;
  const starPulse = 1 + Math.sin(frame * 0.16) * 0.09;
  const starTilt = Math.sin(frame * 0.07) * 8;
  const blink = (effectiveMood === "normal" || effectiveMood === "teaching") && frame % 92 >= 88;
  const shockJitter = effectiveMood === "shocked" ? Math.sin(frame * 1.4) * 2.2 : 0;

  // Energetic pointer/ruler tapping angle oscillation
  const tapOsc = tapPulse ? Math.sin(frame * 0.42) * 8 : Math.sin(frame * 0.14) * 3.5;
  const aimRad = (pointerAngleDeg * Math.PI) / 180;
  const pointingLeft = Math.cos(aimRad) < -0.15;

  // Articulated 2D floating capsule hands
  const leftHandY =
    effectiveMood === "shocked"
      ? 100 - Math.abs(Math.sin(frame * 0.45)) * 10
      : effectiveMood === "happy" || effectiveMood === "proud"
      ? 104 - Math.sin(frame * 0.32) * 16
      : effectiveMood === "thinking"
      ? 142
      : 130 + Math.sin(frame * 0.12) * 5;
  const rightHandY =
    effectiveMood === "shocked"
      ? 100 - Math.abs(Math.cos(frame * 0.45)) * 10
      : effectiveMood === "happy" || effectiveMood === "proud"
      ? 104 + Math.sin(frame * 0.32) * 16
      : prop !== "none"
      ? 118 + Math.sin(frame * 0.18) * 4
      : 130 - Math.sin(frame * 0.12) * 5;
  const leftHandRot =
    effectiveMood === "happy" || effectiveMood === "proud"
      ? -28 + Math.sin(frame * 0.32) * 18
      : effectiveMood === "shocked"
      ? -38
      : effectiveMood === "thinking"
      ? 22
      : -14;
  const rightHandRot =
    effectiveMood === "happy" || effectiveMood === "proud"
      ? 28 - Math.sin(frame * 0.32) * 18
      : effectiveMood === "shocked"
      ? 38
      : 14;

  // Eye gaze tracks pointer target or glances analytically when searching/thinking
  const eyeShiftX =
    effectiveMood === "searching" || effectiveMood === "thinking"
      ? Math.sin(frame * 0.14) * 6
      : prop !== "none"
      ? Math.cos(aimRad) * 5.5
      : 0;
  const eyeShiftY = prop !== "none" ? Math.sin(aimRad) * 3.5 : 0;
  const glintX = ((frame * 4.5) % 140) - 35;

  // Anchor coordinates for prop hand (switches naturally left/right based on aim direction!)
  const propPivotX = pointingLeft ? 34 : 206;
  const propPivotY = pointingLeft ? leftHandY + 14 : rightHandY + 14;
  const finalPropAngle = pointerAngleDeg + tapOsc;

  return (
    <div
      style={{
        position: "relative",
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        transform: `translate(${shockJitter}px, ${floatY}px) scale(${scale})`,
        filter: "drop-shadow(0 16px 24px rgba(66, 133, 244, 0.24))",
      }}
    >
      <svg width="240" height="236" viewBox="0 0 240 236" style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id={`bodyGrad_${uid}`} x1="12%" y1="4%" x2="88%" y2="96%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="46%" stopColor="#4285F4" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          <linearGradient id={`bodyRim_${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="50%" stopColor="#93C5FD" />
            <stop offset="100%" stopColor="#C4B5FD" />
          </linearGradient>
          <linearGradient id={`visorGrad_${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#090D16" />
          </linearGradient>
          <linearGradient id={`starGrad_${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67E8F9" />
            <stop offset="50%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#C084FC" />
          </linearGradient>
          <linearGradient id={`coolLens_${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="50%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>
          <linearGradient id={`rulerWood_${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D97706" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#FBBF24" />
          </linearGradient>
          <radialGradient id={`aura_${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
          </radialGradient>
          <clipPath id={`visorClip_${uid}`}>
            <rect x="64" y="96" width="112" height="66" rx="28" />
          </clipPath>
        </defs>

        {showShadow && (
          <ellipse
            cx="120"
            cy="222"
            rx={56 * shadowScale}
            ry={10 * shadowScale}
            fill="rgba(18, 43, 36, 0.14)"
          />
        )}

        {/* Orbiting Happy / Proud Micro-Sparkles */}
        {(effectiveMood === "happy" || effectiveMood === "proud") && (
          <>
            <g transform={`translate(30, ${60 + Math.sin(frame * 0.2) * 6}) scale(${0.78 + Math.sin(frame * 0.25) * 0.2})`}>
              <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill="#F59E0B" />
            </g>
            <g transform={`translate(186, ${54 + Math.cos(frame * 0.22) * 6}) scale(${0.68 + Math.cos(frame * 0.25) * 0.2})`}>
              <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill="#38BDF8" />
            </g>
          </>
        )}

        {/* Thinking Sparkle Question Mark (pure icon, zero text bubble!) */}
        {effectiveMood === "thinking" && (
          <g transform={`translate(182, ${42 + Math.sin(frame * 0.18) * 5})`}>
            <circle cx="14" cy="14" r="15" fill="#122B24" stroke="#F59E0B" strokeWidth="2.5" />
            <path d="M10 10 C10 7 18 7 18 11 C18 13.5 14 14 14 16.5" fill="none" stroke="#FDE047" strokeWidth="3" strokeLinecap="round" />
            <circle cx="14" cy="21" r="1.8" fill="#FDE047" />
          </g>
        )}

        {/* Crown Gemini 4-Point Sparkle Aura + Floating Star */}
        <circle cx="120" cy="34" r="32" fill={`url(#aura_${uid})`} opacity={0.8} />
        <g transform={`translate(120, 34) rotate(${starTilt}) scale(${starPulse}) translate(-26, -26)`}>
          <path
            d="M26 2 C28 16.5 35.5 24 50 26 C35.5 28 28 35.5 26 50 C24 35.5 16.5 28 2 26 C16.5 24 24 16.5 26 2 Z"
            fill={`url(#starGrad_${uid})`}
            stroke="#FFFFFF"
            strokeWidth="2.2"
          />
          <path
            d="M26 11 C27.2 19.5 32.5 24.8 41 26 C32.5 27.2 27.2 32.5 26 41 C24.8 32.5 19.5 27.2 11 26 C19.5 24.8 24.8 19.5 26 11 Z"
            fill="rgba(255,255,255,0.58)"
          />
        </g>

        <circle cx="120" cy="64" r="3.5" fill="#93C5FD" opacity="0.85" />

        {/* Cute Side Ear/Headphone Pods */}
        <rect x="38" y="106" width="16" height="42" rx="8" fill="#1E293B" stroke="#60A5FA" strokeWidth="2.2" />
        <rect x="42" y="114" width="6" height="26" rx="3" fill="#38BDF8" />
        <rect x="186" y="106" width="16" height="42" rx="8" fill="#1E293B" stroke="#A855F7" strokeWidth="2.2" />
        <rect x="192" y="114" width="6" height="26" rx="3" fill="#C084FC" />

        {/* Main Sculpted 2D Glossy Crystal Capsule Body */}
        <rect
          x="48"
          y="72"
          width="144"
          height="122"
          rx="48"
          fill={`url(#bodyGrad_${uid})`}
          stroke={`url(#bodyRim_${uid})`}
          strokeWidth="3.5"
        />

        <path d="M78 82 Q120 74 162 82" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="6" strokeLinecap="round" />

        <path
          d="M120 172 C121 177 123 179 128 180 C123 181 121 183 120 188 C119 183 117 181 112 180 C117 179 119 177 120 172 Z"
          fill="rgba(255,255,255,0.88)"
        />

        {/* Glossy Dark Obsidian LED Visor Screen */}
        <rect
          x="64"
          y="96"
          width="112"
          height="66"
          rx="28"
          fill={`url(#visorGrad_${uid})`}
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="2.4"
        />
        <path d="M76 104 Q120 98 164 104" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="4" strokeLinecap="round" />

        {/* Rosy Hologram Cheeks */}
        <ellipse cx="80" cy="144" rx="8.5" ry="4.8" fill="#F472B6" opacity={effectiveMood === "happy" || effectiveMood === "proud" ? 0.68 : 0.42} />
        <ellipse cx="160" cy="144" rx="8.5" ry="4.8" fill="#F472B6" opacity={effectiveMood === "happy" || effectiveMood === "proud" ? 0.68 : 0.42} />

        {/* Expressive LED Eyes & Mouth by Mood */}
        <g clipPath={`url(#visorClip_${uid})`}>
          {effectiveMood === "cool" ? (
            <>
              <rect x="74" y="114" width="92" height="22" rx="11" fill={`url(#coolLens_${uid})`} />
              <polygon points={`${70 + glintX},110 ${88 + glintX},110 ${72 + glintX},142 ${54 + glintX},142`} fill="rgba(255,255,255,0.62)" />
              <path d="M112 148 Q123 153 132 146" fill="none" stroke="#67E8F9" strokeWidth="3.5" strokeLinecap="round" />
            </>
          ) : effectiveMood === "happy" || effectiveMood === "proud" ? (
            <>
              <path d="M84 128 Q96 112 108 128" fill="none" stroke="#56E6A5" strokeWidth="6" strokeLinecap="round" />
              <path d="M132 128 Q144 112 156 128" fill="none" stroke="#56E6A5" strokeWidth="6" strokeLinecap="round" />
              <path d="M107 140 Q120 154 133 140" fill="none" stroke="#67E8F9" strokeWidth="4.4" strokeLinecap="round" />
            </>
          ) : effectiveMood === "shocked" ? (
            <>
              <circle cx="96" cy="124" r="13.5" fill="#FDE047" />
              <circle cx="96" cy="124" r="6" fill="#0F172A" />
              <circle cx="99.5" cy="120.5" r="2.8" fill="#FFFFFF" />
              <circle cx="144" cy="124" r="13.5" fill="#FDE047" />
              <circle cx="144" cy="124" r="6" fill="#0F172A" />
              <circle cx="147.5" cy="120.5" r="2.8" fill="#FFFFFF" />
              <ellipse cx="120" cy="147" rx="6.5" ry="7.5" fill="#FB7185" />
            </>
          ) : effectiveMood === "thinking" ? (
            <>
              {/* One raised analytical eyebrow + thoughtful glance */}
              <path d="M84 108 Q96 102 108 108" fill="none" stroke="#93C5FD" strokeWidth="3.5" strokeLinecap="round" />
              <rect x={87 + eyeShiftX} y="114" width="18" height="22" rx="9" fill="#38BDF8" />
              <circle cx={99 + eyeShiftX} cy="120" r="3.4" fill="#FFFFFF" />
              <rect x={135 + eyeShiftX} y="117" width="18" height="17" rx="8" fill="#38BDF8" />
              <circle cx={147 + eyeShiftX} cy="122" r="3.2" fill="#FFFFFF" />
              <path d="M113 146 Q120 143 128 146" fill="none" stroke="#67E8F9" strokeWidth="3.5" strokeLinecap="round" />
            </>
          ) : blink ? (
            <>
              <line x1="85" y1="126" x2="107" y2="126" stroke="#38BDF8" strokeWidth="5.5" strokeLinecap="round" />
              <line x1="133" y1="126" x2="155" y2="126" stroke="#38BDF8" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M111 143 Q120 149 129 143" fill="none" stroke="#67E8F9" strokeWidth="3.5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <rect x={87 + eyeShiftX} y={112 + eyeShiftY} width="18" height="25" rx="9" fill="#38BDF8" />
              <circle cx={99 + eyeShiftX} cy={118.5 + eyeShiftY} r="3.6" fill="#FFFFFF" />
              <rect x={135 + eyeShiftX} y={112 + eyeShiftY} width="18" height="25" rx="9" fill="#38BDF8" />
              <circle cx={147 + eyeShiftX} cy={118.5 + eyeShiftY} r="3.6" fill="#FFFFFF" />
              {/* Lively open speaking smile in teaching mode */}
              {effectiveMood === "teaching" ? (
                <path d="M108 141 Q120 153 132 141 Z" fill="#67E8F9" opacity="0.92" />
              ) : (
                <path d="M111 143 Q120 150 129 143" fill="none" stroke="#67E8F9" strokeWidth="3.8" strokeLinecap="round" />
              )}
            </>
          )}
        </g>

        {/* Articulated Teaching Props (Ruler / Pointer Wand / Magnifier — Aims Directly at Target!) */}
        {prop === "ruler" && (
          <g transform={`translate(${propPivotX}, ${propPivotY}) rotate(${finalPropAngle})`}>
            {/* Warm Editorial Wooden-Gold Ruler with Crisp Measurement Ticks */}
            <rect x="0" y="-8" width="118" height="16" rx="4" fill={`url(#rulerWood_${uid})`} stroke="#78350F" strokeWidth="2.4" />
            {[16, 30, 44, 58, 72, 86, 100].map((tx, idx) => (
              <line key={tx} x1={tx} y1="-7" x2={tx} y2={idx % 2 === 0 ? 1 : -2} stroke="#78350F" strokeWidth="2.2" />
            ))}
            {/* Glowing Accent Tip Highlight */}
            <circle cx="118" cy="0" r="6" fill="#D9483B" stroke="#FFFFFF" strokeWidth="2" />
          </g>
        )}

        {prop === "pointer" && (
          <g transform={`translate(${propPivotX}, ${propPivotY}) rotate(${finalPropAngle})`}>
            {/* Sleek Obsidian-Gold Teacher Pointer Stick + Glowing Gemini Star Tip */}
            <rect x="-4" y="-5" width="24" height="10" rx="5" fill="#122B24" stroke="#F59E0B" strokeWidth="2" />
            <polygon points="20,-4 126,-1.6 126,1.6 20,4" fill="#1E293B" stroke="#94A3B8" strokeWidth="1" />
            {/* Glowing Gemini 4-point tip star */}
            <circle cx="128" cy="0" r={10 + Math.sin(frame * 0.35) * 3} fill="rgba(217, 72, 59, 0.24)" />
            <path d="M128 -11 C129.2 -3 131 -1.2 139 0 C131 1.2 129.2 3 128 11 C126.8 3 125 1.2 117 0 C125 -1.2 126.8 -3 128 -11 Z" fill="#D9483B" stroke="#FFFFFF" strokeWidth="1.4" />
          </g>
        )}

        {prop === "magnifier" && (
          <g transform={`translate(${propPivotX}, ${propPivotY}) rotate(${finalPropAngle})`}>
            <rect x="2" y="-5" width="44" height="10" rx="5" fill="#122B24" stroke="#D97706" strokeWidth="2" />
            <circle cx="72" cy="0" r="28" fill="rgba(224, 242, 254, 0.55)" stroke="#122B24" strokeWidth="6" />
            <path d="M58 -12 A18 18 0 0 1 76 -18" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          </g>
        )}

        {/* Articulated Floating 2D Left & Right Capsule Hands */}
        <g transform={`translate(22, ${leftHandY}) rotate(${leftHandRot} 12 18)`}>
          <rect x="0" y="0" width="24" height="36" rx="12" fill="#FFFFFF" stroke="#4285F4" strokeWidth="3" />
          <rect x="6" y="7" width="5" height="14" rx="2.5" fill="rgba(66,133,244,0.28)" />
        </g>
        <g transform={`translate(194, ${rightHandY}) rotate(${rightHandRot} 12 18)`}>
          <rect x="0" y="0" width="24" height="36" rx="12" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="3" />
          <rect x="6" y="7" width="5" height="14" rx="2.5" fill="rgba(124,58,237,0.28)" />
        </g>
      </svg>

      {alert && (
        <div
          style={{
            position: "absolute",
            top: 8,
            right: -6,
            padding: "5px 14px",
            borderRadius: 14,
            background: "linear-gradient(135deg, #D9483B, #B91C1C)",
            color: "#FFFFFF",
            fontSize: 30,
            fontWeight: 900,
            letterSpacing: -1,
            boxShadow: "0 10px 22px rgba(217, 72, 59, 0.42)",
            border: "2.5px solid #FFFFFF",
            transform: "rotate(12deg)",
          }}
        >
          !!!
        </div>
      )}
    </div>
  );
};
