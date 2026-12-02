import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export interface HighlightSweep {
  xPct: number; // % from left of image viewport (DOM-exact from evidence_manifest.json!)
  yPct: number; // % from top of image viewport
  wPct: number; // width %
  hPx?: number; // legacy fixed height px
  hPct?: number; // DOM-exact height % (preferred — scales identically at any card height!)
  color?: string;
  atFrame: number;
}

export interface SpotlightBox {
  xPct: number;
  yPct: number;
  wPct: number;
  hPct: number;
  label?: string;
  color?: string;
  atFrame: number;
}

/**
 * KineticWebCard — ZERO-STATIC-IMAGE Documentary Engine (@Duyvibecoding)
 * Guarantees EVERY real web article screenshot or official benchmark chart has:
 *   - 3D perspective flying spring entrance (rotateX / rotateY)
 *   - Continuous smooth Ken Burns Zoom (zoomFrom -> zoomTo) + Camera Pan (panFrom -> panTo)
 *   - Optional Vox-style animated neon highlighter bars sweeping over exact real headlines
 *   - Optional glowing animated target spotlight box isolating exact chart numbers/spikes
 */
export const KineticWebCard: React.FC<{
  src: string;
  sourceDomain: string;
  sourceTag?: string;
  width?: number;
  height?: number;
  enterFrame?: number;
  durationFrames?: number;
  zoomFrom?: number;
  zoomTo?: number;
  panXFrom?: number; // % translate
  panXTo?: number;
  panYFrom?: number;
  panYTo?: number;
  origin?: string;
  tiltYStart?: number; // 3D Y tilt degrees on entry -> settles to subtle live drift
  tiltYEnd?: number;
  borderColor?: string;
  darkChrome?: boolean;
  objectFit?: "cover" | "contain";
  objectPosition?: string;
  highlights?: HighlightSweep[];
  spotlights?: SpotlightBox[];
}> = ({
  src,
  sourceDomain,
  sourceTag = "LIVE SOURCE",
  width = 920,
  height = 540,
  enterFrame = 4,
  durationFrames = 220,
  zoomFrom = 1.03,
  zoomTo = 1.24,
  panXFrom = 0,
  panXTo = 0,
  panYFrom = 0,
  panYTo = -4,
  origin = "center center",
  tiltYStart = -10,
  tiltYEnd = 3,
  borderColor = "rgba(59,130,246,0.45)",
  darkChrome = true,
  objectFit = "cover",
  objectPosition = "top center",
  highlights = [],
  spotlights = [],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 14, stiffness: 165 },
  });
  const localF = Math.max(0, frame - enterFrame);
  const progress = Math.min(1, localF / Math.max(30, durationFrames));

  // Smooth continuous Ken Burns zoom & camera pan (NEVER static!)
  const zoom = interpolate(progress, [0, 1], [zoomFrom, zoomTo]);
  const panX = interpolate(progress, [0, 1], [panXFrom, panXTo]);
  const panY = interpolate(progress, [0, 1], [panYFrom, panYTo]);
  const rotY = interpolate(enter, [0, 1], [tiltYStart, 0]) + interpolate(progress, [0, 1], [0, tiltYEnd]);
  const rotX = interpolate(enter, [0, 1], [12, 0]) + Math.sin(frame * 0.04) * 1.4;
  const floatY = Math.sin(frame * 0.07) * 5;

  return (
    <div
      style={{
        width,
        borderRadius: 26,
        overflow: "hidden",
        background: darkChrome ? "#141418" : "#FFFFFF",
        border: `2.5px solid ${borderColor}`,
        boxShadow: "0 30px 75px rgba(15,23,42,0.34), 0 8px 24px rgba(37,99,235,0.18)",
        transform: `perspective(1150px) translateY(${interpolate(enter, [0, 1], [48, 0]) + floatY}px) rotateY(${rotY}deg) rotateX(${rotX}deg) scale(${interpolate(enter, [0, 1], [0.84, 1])})`,
        opacity: enter,
      }}
    >
      {/* Editorial Source Chrome Header */}
      <div
        style={{
          height: 44,
          background: darkChrome ? "#18181F" : "#F8FAFC",
          borderBottom: darkChrome ? "1px solid rgba(255,255,255,0.10)" : "1px solid #E2E8F0",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 18px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#EF4444" }} />
          <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#FACC15" }} />
          <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#10B981" }} />
          <span
            style={{
              marginLeft: 10,
              fontFamily: "Consolas, monospace",
              fontSize: 17,
              fontWeight: 700,
              color: darkChrome ? "#CBD5E1" : "#334155",
            }}
          >
            {sourceDomain}
          </span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            padding: "3px 12px",
            borderRadius: 999,
            background: "rgba(16,185,129,0.16)",
            border: "1px solid rgba(16,185,129,0.45)",
            color: "#34D399",
            fontSize: 14,
            fontWeight: 900,
            fontFamily: "Consolas, monospace",
          }}
        >
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#34D399", display: "inline-block" }} />
          {sourceTag}
        </div>
      </div>

      {/* Live Zooming & Panning Viewport with Synchronized Highlights & Spotlights */}
      <div style={{ position: "relative", width: "100%", height: height - 44, overflow: "hidden", background: "#FFFFFF" }}>
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            transform: `translate(${panX}%, ${panY}%) scale(${zoom})`,
            transformOrigin: origin,
          }}
        >
          <Img
            src={staticFile(src)}
            style={{
              width: "100%",
              height: "100%",
              objectFit,
              objectPosition,
              display: "block",
            }}
          />

          {/* Vox-Style Animated Highlighter Marker Sweeps Locked to Image Space! */}
          {highlights.map((hl, idx) => {
            const p = interpolate(frame, [hl.atFrame, hl.atFrame + 22], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            if (p <= 0.01) return null;
            return (
              <div
                key={`hl-${idx}`}
                style={{
                  position: "absolute",
                  left: `${hl.xPct}%`,
                  top: `${hl.yPct}%`,
                  width: `${hl.wPct * p}%`,
                  height: hl.hPct !== undefined ? `${hl.hPct}%` : `${hl.hPx ?? 28}px`,
                  borderRadius: 6,
                  background: hl.color ?? "rgba(250, 204, 21, 0.44)",
                  mixBlendMode: "multiply",
                  boxShadow: "0 0 14px rgba(250, 204, 21, 0.35)",
                }}
              />
            );
          })}

          {/* Glowing Spotlight Target Callout Boxes Locked to Image Space! */}
          {spotlights.map((sp, idx) => {
            const p = spring({ frame: frame - sp.atFrame, fps, config: { damping: 12, stiffness: 200 } });
            if (frame < sp.atFrame) return null;
            const col = sp.color ?? "#EF4444";
            return (
              <div
                key={`sp-${idx}`}
                style={{
                  position: "absolute",
                  left: `${sp.xPct}%`,
                  top: `${sp.yPct}%`,
                  width: `${sp.wPct}%`,
                  height: `${sp.hPct}%`,
                  borderRadius: 14,
                  border: `4px solid ${col}`,
                  background: `${col}18`,
                  boxShadow: `0 0 26px ${col}88`,
                  transform: `scale(${interpolate(p, [0, 1], [1.18, 1])})`,
                  opacity: p,
                }}
              >
                {sp.label && (
                  <div
                    style={{
                      position: "absolute",
                      top: -34,
                      left: 0,
                      padding: "4px 12px",
                      borderRadius: 8,
                      background: col,
                      color: "#FFFFFF",
                      fontSize: 16,
                      fontWeight: 900,
                      whiteSpace: "nowrap",
                      boxShadow: "0 6px 14px rgba(0,0,0,0.35)",
                    }}
                  >
                    {sp.label}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/**
 * Glossy 3D Brand Logo Tile loading any official SimpleIcons SVG cleanly with ambient glow.
 */
export const BrandLogoBadge: React.FC<{
  svgPath: string;
  label?: string;
  bg?: string;
  ring?: string;
  invert?: boolean;
  size?: number;
  scale?: number;
  opacity?: number;
  rotateDeg?: number;
}> = ({
  svgPath,
  label,
  bg = "linear-gradient(145deg, #FFFFFF 0%, #F1F5F9 100%)",
  ring = "#3B82F6",
  invert = false,
  size = 112,
  scale = 1,
  opacity = 1,
  rotateDeg = 0,
}) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 8,
      transform: `scale(${scale}) rotate(${rotateDeg}deg)`,
      opacity,
    }}
  >
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.28),
        background: bg,
        border: `2.5px solid ${ring}`,
        boxShadow: `0 18px 36px ${ring}38, 0 6px 14px rgba(15,23,42,0.14), inset 0 2px 0 rgba(255,255,255,0.75)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Img
        src={staticFile(svgPath)}
        style={{
          width: Math.round(size * 0.56),
          height: Math.round(size * 0.56),
          objectFit: "contain",
          filter: invert ? "brightness(0) invert(1)" : "none",
        }}
      />
    </div>
    {label && (
      <div style={{ fontSize: 19, fontWeight: 900, color: "#1E293B", whiteSpace: "nowrap" }}>
        {label}
      </div>
    )}
  </div>
);
