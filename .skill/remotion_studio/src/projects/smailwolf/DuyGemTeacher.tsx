import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { GemMascot, GemMascotMood } from "../../components/GemMascot";

export interface TeacherWaypoint {
  frame: number;
  x: number; // center X on stage
  y: number; // center Y on stage
  mood?: GemMascotMood;
  alert?: boolean;
  bubble?: string;
  bubbleSide?: "top" | "left" | "right";
}

/**
 * Animated 2D AI Teacher Wrapper for DuyGem (@Duyvibecoding × Gemini).
 * Smoothly glides DuyGem across multiple stage waypoints with dynamic banking tilt,
 * glowing Gemini sparkle motion trail, expressive mood transitions, and crisp floating
 * teaching callout bubbles synced to narration!
 */
export const DuyGemTeacher: React.FC<{
  waypoints: TeacherWaypoint[];
  scale?: number;
  showShadow?: boolean;
  zIndex?: number;
}> = ({ waypoints, scale = 0.72, showShadow = true, zIndex = 65 }) => {
  const frame = useCurrentFrame();
  if (waypoints.length === 0) return null;

  // Ensure strictly ascending frames for Remotion interpolate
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

  // Compute instantaneous horizontal velocity for realistic forward banking tilt + sparkle trail
  const prevX =
    frames.length === 1
      ? xs[0]
      : interpolate(Math.max(0, frame - 2), frames, xs, {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const vx = (x - prevX) / 2;
  const tiltDeg = Math.max(-13, Math.min(13, vx * 0.65));
  const moving = Math.abs(vx) > 1.4;

  // Resolve active waypoint mood & teaching bubble
  let activeWp = sorted[0];
  for (let i = 0; i < frames.length; i++) {
    if (frame >= frames[i] - 4) {
      activeWp = sorted[i];
    }
  }

  const boxW = Math.round(240 * scale);
  const boxH = Math.round(236 * scale);
  // Auto-safe bubble placement anchored strictly to the scaled visual bounding box!
  const bubbleSide =
    x > 680 ? "left" : x < 310 ? "right" : activeWp.bubbleSide ?? "top";
  const bubbleStyle: React.CSSProperties =
    bubbleSide === "left"
      ? { right: boxW + 14, top: "50%", transform: "translateY(-50%)" }
      : bubbleSide === "right"
      ? { left: boxW + 14, top: "50%", transform: "translateY(-50%)" }
      : { bottom: boxH + 10, left: "50%", transform: "translateX(-50%)" };

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex }}>
      {/* Soft Gemini Sparkle Motion Trail when gliding between points */}
      {moving && (
        <>
          <div
            style={{
              position: "absolute",
              left: x - vx * 3.2 - 7,
              top: y + 6,
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: "radial-gradient(circle, #38BDF8 0%, rgba(66,133,244,0) 72%)",
              opacity: 0.78,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: x - vx * 6.0 - 5,
              top: y + 12,
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "radial-gradient(circle, #A855F7 0%, rgba(139,92,246,0) 72%)",
              opacity: 0.55,
            }}
          />
        </>
      )}

      {/* Positioned DuyGem Character Inside Exact Scaled Visual Bounding Box */}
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
            mood={activeWp.mood ?? "normal"}
            alert={Boolean(activeWp.alert)}
            showShadow={showShadow}
          />
        </div>

        {/* Crisp Floating Teaching Callout Pill */}
        {activeWp.bubble && (
          <div
            style={{
              position: "absolute",
              ...bubbleStyle,
              padding: "9px 18px",
              borderRadius: 999,
              background: "linear-gradient(135deg, rgba(15,23,42,0.95), rgba(30,41,59,0.95))",
              border: "2px solid #60A5FA",
              boxShadow: "0 12px 28px rgba(37,99,235,0.30)",
              color: "#FFFFFF",
              fontSize: 21,
              fontWeight: 900,
              whiteSpace: "nowrap",
              letterSpacing: -0.2,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span style={{ color: "#38BDF8", fontSize: 18 }}>✦</span>
            <span>{activeWp.bubble}</span>
          </div>
        )}
      </div>
    </div>
  );
};
