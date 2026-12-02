import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";

/**
 * Peak v4.0 Deterministic 30fps macOS Genie/Suck Engine (built on SuckEffect v1.15.0 + Hourglass Liquid Waist).
 * Parameters:
 *   - 36 contiguous silky slices (zero gaps, zero stair-step artifacts)
 *   - 464ms total duration (`14 frames @ 30fps`), `336ms` slice flight + `128ms` top-to-bottom stagger
 *     so the bottom edge visibly dives straight into the Dock icon first while the window glides smoothly ("trôi tuột")!
 *   - Smooth quintic-cubic S-curve + genuine macOS Genie hourglass pinch waist (`sin(pi*prog)*sin(pi*u^0.72)`)
 *   - Targets exact Dock tile center `(target.cx, target.cy)` matching `PersistentMacDock` down to 0.1px.
 */
export const SUCK_DEFAULTS = {
  strips: 36,
  stripDurationMs: 336,
  totalStaggerMs: 128,
  bezierX: 0.46,
  bezierY: 0.62,
  minScale: 0.045,
  maxScale: 0.28,
  totalMs: 464,
};

export const SUCK_FRAMES_30FPS = Math.ceil((SUCK_DEFAULTS.totalMs / 1000) * 30); // 14 frames

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

/** Ultra-fluid quintic-cubic S-curve: effortless glide ("trôi tuột") with zero robotic snap. */
function easeSilkGenie(v: number): number {
  const c = clamp(v, 0, 1);
  const cubic = c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
  const quad = c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
  return 0.68 * cubic + 0.32 * quad;
}

export interface WindowRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface DockTargetPoint {
  cx: number;
  cy: number;
  width: number;
}

/**
 * Computes exact center (cx, cy) of Dock tile `index` inside the 1080x1920 PersistentMacDock
 * so SuckWindow strips, bouncing Dock tile, and jumping mini DuyGem share EXACT pixel coordinates!
 */
export function getDockTileTarget(
  index: number,
  totalTiles: number,
  dockBottomPx = 76
): DockTargetPoint {
  const safeCount = Math.max(1, totalTiles);
  const tileSize = safeCount <= 6 ? 74 : safeCount <= 8 ? 66 : 58;
  const gap = safeCount <= 6 ? 18 : safeCount <= 8 ? 14 : 10;
  const padX = 24;
  const innerW = safeCount * tileSize + (safeCount - 1) * gap;
  const dockW = innerW + padX * 2;
  const dockLeft = (1080 - dockW) / 2;
  const clampedIdx = clamp(index, 0, safeCount - 1);
  const cx = dockLeft + padX + clampedIdx * (tileSize + gap) + tileSize / 2;
  const dockTop = 1920 - dockBottomPx - 108;
  const cy = dockTop + 14 + tileSize / 2;
  return { cx, cy, width: tileSize };
}

export const SuckWindow: React.FC<{
  rect: WindowRect;
  target: DockTargetPoint;
  borderRadius?: number;
  expandStartFrame?: number;
  minimizeStartFrame?: number;
  sliceLiveContent?: boolean;
  children: React.ReactNode;
}> = ({
  rect,
  target,
  borderRadius = 26,
  expandStartFrame,
  minimizeStartFrame,
  sliceLiveContent = true,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalFrames = (SUCK_DEFAULTS.totalMs / 1000) * fps;

  let phase: "hidden_before" | "expand" | "idle" | "minimize" | "hidden_after" = "idle";
  let elapsedMs = 0;

  if (expandStartFrame !== undefined && frame < expandStartFrame) {
    phase = "hidden_before";
  } else if (
    expandStartFrame !== undefined &&
    frame >= expandStartFrame &&
    frame < expandStartFrame + totalFrames
  ) {
    phase = "expand";
    elapsedMs = ((frame - expandStartFrame) / fps) * 1000;
  } else if (
    minimizeStartFrame !== undefined &&
    frame >= minimizeStartFrame &&
    frame < minimizeStartFrame + totalFrames
  ) {
    phase = "minimize";
    elapsedMs = ((frame - minimizeStartFrame) / fps) * 1000;
  } else if (minimizeStartFrame !== undefined && frame >= minimizeStartFrame + totalFrames) {
    phase = "hidden_after";
  }

  if (phase === "hidden_before" || phase === "hidden_after") {
    return null;
  }

  if (phase === "idle") {
    return (
      <div
        style={{
          position: "absolute",
          left: rect.left,
          top: rect.top,
          width: rect.width,
          height: rect.height,
          zIndex: 35,
        }}
      >
        {children}
      </div>
    );
  }

  // Peak Hourglass Contiguous Liquid-Glass Genie Funnel (Zero Gaps, Ultra-Fluid!)
  const reverse = phase === "expand";
  const count = SUCK_DEFAULTS.strips;
  const origStripH = rect.height / count;
  const panelCX = rect.left + rect.width / 2;
  const finalScale = clamp(target.width / rect.width, SUCK_DEFAULTS.minScale, SUCK_DEFAULTS.maxScale);

  const edges = Array.from({ length: count + 1 }).map((_, k) => {
    const u = k / count; // 0 = top edge, 1 = bottom edge
    // Minimize: bottom (u=1) dives into Dock first; Expand: top (u=0) blossoms out first!
    const delay = reverse ? u * SUCK_DEFAULTS.totalStaggerMs : (1 - u) * SUCK_DEFAULTS.totalStaggerMs;
    const local = clamp((elapsedMs - delay) / SUCK_DEFAULTS.stripDurationMs, 0, 1);
    const prog = reverse ? 1 - easeSilkGenie(local) : easeSilkGenie(local);

    const startY = rect.top + u * rect.height;
    const endX = target.cx - panelCX;
    const endY = target.cy - startY;
    const ctrlX = endX * SUCK_DEFAULTS.bezierX;
    const ctrlY = endY * SUCK_DEFAULTS.bezierY;

    const dx = 2 * (1 - prog) * prog * ctrlX + prog * prog * endX;
    const curY = startY + 2 * (1 - prog) * prog * ctrlY + prog * prog * endY;

    // Genuine macOS Genie hourglass pinch waist tapering smoothly into the Dock tile
    const baseSx = 1 - prog * (1 - finalScale);
    const waistPinch = Math.sin(Math.PI * prog) * Math.sin(Math.PI * Math.pow(u, 0.72)) * 0.2;
    const sx = Math.max(finalScale * 0.85, baseSx - waistPinch);
    const op = 1 - clamp((prog - 0.87) / 0.13, 0, 1);
    return { dx, curY, sx, op };
  });

  return (
    <div
      style={{
        position: "absolute",
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
        zIndex: 85,
        pointerEvents: "none",
        overflow: "visible",
        filter: "drop-shadow(0 20px 36px rgba(18, 43, 36, 0.16))",
      }}
    >
      {Array.from({ length: count }).map((_, i) => {
        const e0 = edges[i];
        const e1 = edges[i + 1];
        const yTop = e0.curY - rect.top;
        const rawH = Math.max(0.5, e1.curY - e0.curY);
        const sliceH = rawH + 2.2;
        const midDx = (e0.dx + e1.dx) / 2;
        const midSx = (e0.sx + e1.sx) / 2;
        const midOp = (e0.op + e1.op) / 2;
        const scaleY = rawH / origStripH;

        if (midOp <= 0.01 || rawH < 0.6) return null;

        const radius =
          i === 0
            ? `${borderRadius}px ${borderRadius}px 0 0`
            : i === count - 1
            ? `0 0 ${borderRadius}px ${borderRadius}px`
            : "0px";

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 0,
              top: yTop,
              width: rect.width,
              height: sliceH,
              overflow: "hidden",
              borderRadius: radius,
              transform: `translateX(${midDx}px) scaleX(${midSx})`,
              transformOrigin: "center top",
              opacity: midOp,
              backgroundImage: sliceLiveContent
                ? undefined
                : "linear-gradient(180deg, #161B22 0%, #161B22 4.6%, #FFFFFF 4.6%, #F8F6F0 100%)",
              backgroundSize: sliceLiveContent ? undefined : `${rect.width}px ${rect.height}px`,
              backgroundPosition: sliceLiveContent ? undefined : `0px ${-i * origStripH}px`,
            }}
          >
            {sliceLiveContent && (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: rect.width,
                  height: origStripH,
                  transform: `scaleY(${scaleY})`,
                  transformOrigin: "top center",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: -i * origStripH,
                    width: rect.width,
                    height: rect.height,
                  }}
                >
                  {children}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
