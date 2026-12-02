import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { GemMascot, GemMascotMood, GemMascotProp } from "./GemMascot";

export interface ProfessorWaypoint {
  frame: number;
  x: number; // stage center X (inside parent container)
  y: number; // stage center Y (inside parent container)
  mood?: GemMascotMood;
  prop?: GemMascotProp;
  /** Exact stage point (x, y) DuyGem physically aims its ruler/pointer stick toward! */
  aimAt?: { x: number; y: number };
  tapPulse?: boolean;
  alert?: boolean;
}

/**
 * DuyGemProfessor v3.0 — Expressive Bubble-Free 2D Teaching Companion (@Duyvibecoding × Gemini).
 * HARD RULE: NEVER renders text bubbles or subtitles next to DuyGem!
 * Glides smoothly across waypoints with realistic forward banking tilt, soft Gemini star trail,
 * and automatically rotates its ruler / pointer wand / magnifier directly toward `aimAt`.
 */
export const DuyGemProfessor: React.FC<{
  waypoints: ProfessorWaypoint[];
  scale?: number;
  showShadow?: boolean;
  zIndex?: number;
}> = ({ waypoints, scale = 0.62, showShadow = true, zIndex = 65 }) => {
  const frame = useCurrentFrame();
  if (waypoints.length === 0) return null;

  const sorted = [...waypoints].sort((a, b) => a.frame - b.frame);
  const frames: number[] = [];
  const xs: number[] = [];
  const ys: number[] = [];
  for (let i = 0; i < sorted.length; i++) {
    const f = i === 0 ? sorted[i].frame : Math.max(frames[i - 1] + 1, sorted[i].frame);
    frames.push(f);
    xs.push(sorted[i].x);
    ys.push(sorted[i].y);
  }

  const x =
    frames.length === 1
      ? xs[0]
      : interpolate(frame, frames, xs, { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const y =
    frames.length === 1
      ? ys[0]
      : interpolate(frame, frames, ys, { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const prevX =
    frames.length === 1
      ? xs[0]
      : interpolate(Math.max(0, frame - 2), frames, xs, {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const vx = (x - prevX) / 2;
  const tiltDeg = Math.max(-12, Math.min(12, vx * 0.6));
  const moving = Math.abs(vx) > 1.3;

  let activeWp = sorted[0];
  for (let i = 0; i < frames.length; i++) {
    if (frame >= frames[i] - 3) {
      activeWp = sorted[i];
    }
  }

  // Compute exact aiming angle (deg) from DuyGem to `aimAt` target!
  let pointerAngleDeg = -35;
  if (activeWp.aimAt) {
    const dx = activeWp.aimAt.x - x;
    const dy = activeWp.aimAt.y - y;
    pointerAngleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
  }

  const boxW = Math.round(240 * scale);
  const boxH = Math.round(236 * scale);

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex }}>
      {/* Soft Gemini Sparkle Motion Trail when flying between elements */}
      {moving && (
        <>
          <div
            style={{
              position: "absolute",
              left: x - vx * 3.0 - 7,
              top: y + 6,
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: "radial-gradient(circle, #38BDF8 0%, rgba(66,133,244,0) 72%)",
              opacity: 0.72,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: x - vx * 5.6 - 5,
              top: y + 12,
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "radial-gradient(circle, #A855F7 0%, rgba(139,92,246,0) 72%)",
              opacity: 0.5,
            }}
          />
        </>
      )}

      {/* Positioned Professor DuyGem — Pure Expressive Animation & Pointer Props, ZERO Text Box! */}
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          width: boxW,
          height: boxH,
          transform: "translate(-50%, -50%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ transform: `rotate(${tiltDeg}deg)` }}>
          <GemMascot
            scale={scale}
            mood={activeWp.mood ?? "teaching"}
            prop={activeWp.prop ?? "pointer"}
            pointerAngleDeg={pointerAngleDeg}
            tapPulse={Boolean(activeWp.tapPulse)}
            alert={Boolean(activeWp.alert)}
            showShadow={showShadow}
          />
        </div>
      </div>
    </div>
  );
};
