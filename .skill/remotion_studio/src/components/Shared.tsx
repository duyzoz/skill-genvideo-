import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { MacDockTile, StudioIconKind } from "./StudioIcons";

/**
 * v6.0 FORENSIC TECH ZINE — Shared helpers + legacy Style 1/2 stage shells.
 * The banned mascot / desktop components (`DuyGemProfessor`, `GemMascot`,
 * `GeminiStarGlyph`, `SuckWindow`, `EditorialDesktopStage`) were DELETED from
 * this repo in the v6.0 cleanup and MUST NOT be reintroduced. New videos MUST
 * build with `TactileStage.tsx` + `SketchProps.tsx` only.
 * `EDITORIAL_COLORS` / `EDITORIAL_FONTS` are defined here (values unchanged
 * from the deleted `EditorialDesktop.tsx`) because `ShotRecipes.tsx` and the
 * kept v5demo scenes still use them.
 */
export const EDITORIAL_COLORS = {
  creamTop: "#F7F3EA",
  creamBottom: "#EDE5D7",
  forest: "#122B24",
  terracotta: "#D9483B",
  sageBg: "#E3ECE7",
  sageBorder: "#BDD0C6",
  honeyBg: "#F4D182",
  honeyBorder: "#D9A84B",
  ink: "#0F172A",
  mutedInk: "#64748B",
  warmMuted: "#78716C",
  darkChrome: "#161B22",
};

export const EDITORIAL_FONTS = {
  display: "'Playfair Display', Georgia, serif",
  sans: "'Be Vietnam Pro', 'Segoe UI', -apple-system, sans-serif",
  mono: "'JetBrains Mono', Consolas, monospace",
};

export {
  GitHubBlurCounterHero,
  TypedSearchBarToTree,
  LiveCodeToLivePreview,
  AudioWaveformFrameTimeline,
  GiantPercentLicenseBadge,
  FullRecapFlowchartMap,
} from "./ShotRecipes";

export interface WordItem {
  word: string;
  startFrame: number;
  endFrame: number;
  phraseId?: number;
}

export interface SceneData {
  id: number;
  startFrame: number;
  durationInFrames: number;
  voiceStartSec: number;
  voiceDurSec: number;
  words: WordItem[];
}

export interface TerminalTab {
  name: string;
  badge: string;
  color: string;
}

// ============================================================================
// RELATIVE TIMING & WORD-ANCHOR HELPERS (Eliminates hardcoded frame cutoffs!)
// ============================================================================

/** Returns an integer frame strictly inside [0, durationInFrames - 8] by fraction (0.0..1.0). */
export const atPct = (scene: SceneData, pct: number): number => {
  const clamped = Math.max(0, Math.min(0.96, pct));
  return Math.max(0, Math.min(scene.durationInFrames - 8, Math.round(scene.durationInFrames * clamped)));
};

/**
 * Finds the EXACT frame when the narrator speaks `keyword` (case-insensitive substring match).
 * Falls back smoothly to `atPct(scene, fallbackPct)` if keyword is absent.
 */
export const atWord = (scene: SceneData, keyword: string, fallbackPct = 0.35, offsetFrames = 0): number => {
  const needle = keyword.toLowerCase();
  const hit = scene.words.find((w) => w.word.toLowerCase().includes(needle));
  const base = hit ? hit.startFrame : atPct(scene, fallbackPct);
  return Math.max(0, Math.min(scene.durationInFrames - 8, base + offsetFrames));
};

// ============================================================================
// IMMUTABLE @Duyvibecoding TOP-CENTER LIQUID GLASS WATERMARK (Y: 68-74px)
// ============================================================================

export const WatermarkPill: React.FC<{ darkSurface?: boolean; top?: number }> = ({
  top = 68,
}) => (
  <div
    style={{
      position: "absolute",
      top,
      left: "50%",
      transform: "translateX(-50%)",
      height: 54,
      padding: "0 26px 0 18px",
      borderRadius: 999,
      background:
        "linear-gradient(135deg, rgba(16, 34, 30, 0.58) 0%, rgba(28, 48, 44, 0.44) 55%, rgba(16, 34, 30, 0.56) 100%)",
      backdropFilter: "blur(24px) saturate(190%)",
      WebkitBackdropFilter: "blur(24px) saturate(190%)",
      border: "1.5px solid rgba(255, 255, 255, 0.50)",
      boxShadow:
        "0 14px 32px rgba(18, 43, 36, 0.22), inset 0 1.8px 1px rgba(255, 255, 255, 0.56), inset 0 -1.5px 2px rgba(250, 204, 21, 0.28)",
      display: "flex",
      alignItems: "center",
      gap: 10,
      overflow: "hidden",
      zIndex: 92,
    }}
  >
    {/* Apple Liquid Glass Top Curved Specular Highlight */}
    <div
      style={{
        position: "absolute",
        top: 1.5,
        left: 16,
        right: 16,
        height: 18,
        borderRadius: 999,
        background: "linear-gradient(180deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0) 100%)",
        pointerEvents: "none",
      }}
    />
    <div
      style={{
        width: 11,
        height: 11,
        borderRadius: "50%",
        background: "#56E6A5",
        boxShadow: "0 0 12px #56E6A5, 0 0 4px #FFFFFF",
        zIndex: 1,
      }}
    />
    <span
      style={{
        color: "#FFFFFF",
        fontSize: 23,
        fontWeight: 800,
        letterSpacing: -0.3,
        textShadow: "0 1px 6px rgba(0, 0, 0, 0.35)",
        zIndex: 1,
      }}
    >
      @Duyvibecoding
    </span>
  </div>
);

// ============================================================================
// STYLE 1 — MINIMALIST MATTE PAPER EDITORIAL SUBTITLE & CANVAS
// ============================================================================

export const Style1Subtitle: React.FC<{ words: WordItem[]; top?: number }> = ({
  words,
  top = 1230,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mid = Math.ceil(words.length / 2);
  const firstHalf = words.slice(0, mid);
  const secondHalf = words.slice(mid);
  const switchFrame = secondHalf.length > 0 ? secondHalf[0].startFrame : 999999;
  const activeChunk = frame < switchFrame ? firstHalf : secondHalf;

  const chunkStart = activeChunk[0]?.startFrame ?? 0;
  const enter = spring({ frame: frame - chunkStart, fps, config: { damping: 18, stiffness: 220 } });

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 68,
        right: 68,
        textAlign: "center",
        fontSize: 44,
        lineHeight: 1.44,
        letterSpacing: -0.4,
        opacity: interpolate(enter, [0, 1], [0.2, 1]),
        transform: `translateY(${interpolate(enter, [0, 1], [14, 0])}px)`,
      }}
    >
      {activeChunk.map((w, idx) => {
        const spoken = frame >= w.startFrame;
        const active = frame >= w.startFrame && frame <= w.endFrame + 2;
        return (
          <span
            key={idx}
            style={{
              display: "inline-block",
              marginRight: 15,
              fontWeight: spoken ? 800 : 500,
              color: active ? "#0F172A" : spoken ? "#1E293B" : "#A1A1AA",
              transform: active ? "scale(1.02)" : "scale(1)",
            }}
          >
            {w.word}
          </span>
        );
      })}
    </div>
  );
};

export const Style1Canvas: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      width: 1080,
      height: 1920,
      position: "relative",
      overflow: "hidden",
      background: "linear-gradient(180deg, #F3EBD3 0%, #E6DAC0 100%)",
      backgroundImage: "radial-gradient(rgba(90,72,46,0.07) 1.3px, transparent 1.3px)",
      backgroundSize: "34px 34px",
      fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif",
    }}
  >
    <div
      style={{
        position: "absolute",
        top: -90,
        left: -90,
        width: 260,
        height: 260,
        borderRadius: "50%",
        border: "22px solid rgba(120, 90, 40, 0.08)",
      }}
    />
    <div
      style={{
        position: "absolute",
        bottom: -110,
        right: -90,
        width: 280,
        height: 280,
        borderRadius: "50%",
        border: "22px solid rgba(217, 72, 59, 0.08)",
      }}
    />
    <WatermarkPill top={76} />
    {children}
  </div>
);

// ============================================================================
// STYLE 2 — WARM CREAM macOS DESKTOP + MULTI-TAB TERMINAL + DUYGEM DOCK
// ============================================================================

export const Style2Subtitle: React.FC<{ words: WordItem[] }> = ({ words }) => {
  const frame = useCurrentFrame();
  const mid = Math.ceil(words.length / 2);
  const firstHalf = words.slice(0, mid);
  const secondHalf = words.slice(mid);
  const switchFrame = secondHalf.length > 0 ? secondHalf[0].startFrame : 999999;
  const activeChunk = frame < switchFrame ? firstHalf : secondHalf;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 196,
        left: 60,
        right: 60,
        display: "flex",
        justifyContent: "center",
        zIndex: 80,
      }}
    >
      <div
        style={{
          background: "rgba(24, 24, 27, 0.92)",
          border: "1.5px solid rgba(255, 255, 255, 0.14)",
          boxShadow: "0 18px 44px rgba(0, 0, 0, 0.32)",
          borderRadius: 24,
          padding: "20px 32px",
          textAlign: "center",
          maxWidth: 940,
          lineHeight: 1.4,
        }}
      >
        {activeChunk.map((w, idx) => {
          const active = frame >= w.startFrame && frame <= w.endFrame + 2;
          const spoken = frame >= w.startFrame;
          return (
            <span
              key={idx}
              style={{
                display: "inline-block",
                marginRight: 12,
                fontSize: 36,
                fontWeight: active ? 900 : 700,
                color: active ? "#FACC15" : spoken ? "#FFFFFF" : "#94A3B8",
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};

const DEFAULT_TABS: TerminalTab[] = [
  { name: "overview", badge: "LIVE", color: "#56E6A5" },
  { name: "core", badge: "FAST", color: "#60A5FA" },
  { name: "engine", badge: "PRO", color: "#A855F7" },
  { name: "demo", badge: "REAL", color: "#FACC15" },
];

const DEFAULT_DOCK: StudioIconKind[] = ["terminal", "github", "gpu", "shield"];

export const Style2MacDesktop: React.FC<{
  activeDockIndex: number;
  activeTab: number;
  projectLabel?: string;
  repoPath?: string;
  footerStatus?: string;
  tabs?: TerminalTab[];
  dockIcons?: StudioIconKind[];
  cameraScale?: number;
  cameraX?: number;
  cameraY?: number;
  children: React.ReactNode;
}> = ({
  activeDockIndex,
  activeTab,
  projectLabel = "@Duyvibecoding",
  repoPath = "~/workspace/project (main)",
  footerStatus = "● Native Studio Engine",
  tabs = DEFAULT_TABS,
  dockIcons = DEFAULT_DOCK,
  cameraScale = 1,
  cameraX = 0,
  cameraY = 0,
  children,
}) => {

  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(180deg, #F6EFE7 0%, #EFE5D9 100%)",
        fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* Authentic macOS Top Menu Bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 54,
          background: "rgba(255, 255, 255, 0.78)",
          borderBottom: "1px solid rgba(15, 23, 42, 0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 30px",
          fontSize: 21,
          fontWeight: 700,
          color: "#334155",
          zIndex: 85,
        }}
      >
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <svg width="20" height="22" viewBox="0 0 64 64" fill="#0F172A">
            <path d="M42.8 33.8c-.07-6.3 5.15-9.35 5.38-9.5-2.94-4.3-7.5-4.88-9.12-4.95-3.84-.39-7.56 2.29-9.52 2.29-1.99 0-5-2.24-8.24-2.18-4.22.06-8.14 2.47-10.31 6.26-4.44 7.7-1.13 19.06 3.15 25.3 2.11 3.06 4.61 6.49 7.89 6.37 3.18-.13 4.38-2.04 8.21-2.04 3.82 0 4.92 2.04 8.24 1.97 3.43-.06 5.58-3.1 7.66-6.17 2.44-3.54 3.43-6.98 3.48-7.16-.08-.03-6.66-2.56-6.72-10.19zM36.5 15.1c1.73-2.12 2.91-5.04 2.59-7.97-2.5.1-5.58 1.68-7.36 3.78-1.59 1.84-2.99 4.83-2.62 7.69 2.8.22 5.65-1.42 7.39-3.5z" />
          </svg>
          <span style={{ fontWeight: 900, color: "#0F172A" }}>Terminal</span>
          <span>Shell</span>
          <span>Edit</span>
          <span>View</span>
          <span>Window</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 18, color: "#475569", fontWeight: 700 }}>
          <svg width="20" height="16" viewBox="0 0 24 20" fill="none">
            <path d="M2 7 C8 1.5 16 1.5 22 7" stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M6 11.5 C9.5 8 14.5 8 18 11.5" stroke="#334155" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="12" cy="16.5" r="2.2" fill="#334155" />
          </svg>
          <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
            <div style={{ width: 28, height: 14, borderRadius: 4, border: "2px solid #334155", padding: 2 }}>
              <div style={{ width: "86%", height: "100%", borderRadius: 1.5, background: "#10B981" }} />
            </div>
            <div style={{ width: 3, height: 6, borderRadius: 1, background: "#334155" }} />
          </div>
          <span>{projectLabel}</span>
        </div>
      </div>

      {/* Immutable Top-Center Watermark */}
      <WatermarkPill top={74} />

      {/* Camera-Zoomable Interactive macOS Terminal Stage */}
      <div
        style={{
          position: "absolute",
          top: 186,
          left: 44,
          right: 44,
          height: 1350,
          transform: `translate(${cameraX}px, ${cameraY}px) scale(${Math.min(1.03, cameraScale)})`,
          transformOrigin: "center center",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 28,
            background: "#161618",
            border: "1.5px solid rgba(255,255,255,0.12)",
            boxShadow: "0 36px 85px rgba(15,23,42,0.28), 0 6px 20px rgba(15,23,42,0.12)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* Multi-Tab Terminal Titlebar */}
          <div
            style={{
              height: 64,
              background: "#1E1E22",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              alignItems: "center",
              padding: "0 20px",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", gap: 9, marginRight: 10 }}>
              <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#EF4444" }} />
              <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#FACC15" }} />
              <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#10B981" }} />
            </div>
            {tabs.map((tb, i) => {
              const isAct = i === activeTab;
              return (
                <div
                  key={tb.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "7px 14px",
                    borderRadius: 12,
                    background: isAct ? "#2A2A30" : "transparent",
                    border: isAct ? "1px solid rgba(255,255,255,0.14)" : "1px solid transparent",
                    color: isAct ? "#FFFFFF" : "#71717A",
                    fontSize: 18,
                    fontWeight: 700,
                    fontFamily: "Consolas, monospace",
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                  }}
                >
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: isAct ? tb.color : "#52525B",
                      boxShadow: isAct ? `0 0 8px ${tb.color}` : "none",
                    }}
                  />
                  <span>{tb.name}</span>
                  <span
                    style={{
                      fontSize: 13,
                      padding: "2px 7px",
                      borderRadius: 6,
                      background: isAct ? tb.color : "rgba(255,255,255,0.08)",
                      color: isAct ? "#111827" : "#A1A1AA",
                      fontWeight: 900,
                    }}
                  >
                    {tb.badge}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Terminal / Interactive Content Area */}
          <div style={{ flex: 1, position: "relative", overflow: "hidden", padding: 34 }}>
            {children}
          </div>

          {/* Terminal Footer Bar */}
          <div
            style={{
              height: 44,
              background: "#121214",
              borderTop: "1px solid rgba(255,255,255,0.07)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 24px",
              fontFamily: "Consolas, monospace",
              fontSize: 17,
              color: "#71717A",
            }}
          >
            <span>{repoPath}</span>
            <span style={{ color: "#56E6A5", fontWeight: 700 }}>{footerStatus}</span>
          </div>
        </div>
      </div>

      {/* Desktop Dock (product icon tiles only — v6.0: NO mascot above the dock) */}
      <div
        style={{
          position: "absolute",
          bottom: 52,
          left: "50%",
          transform: "translateX(-50%)",
          height: 108,
          padding: "14px 22px 10px",
          borderRadius: 30,
          background: "rgba(255, 255, 255, 0.84)",
          border: "1.5px solid rgba(255, 255, 255, 0.98)",
          boxShadow: "0 22px 52px rgba(15, 23, 42, 0.16), inset 0 2px 0 rgba(255,255,255,0.9)",
          display: "flex",
          alignItems: "center",
          gap: 18,
          zIndex: 85,
        }}
      >
        {dockIcons.map((kind, idx) => (
          <MacDockTile key={`${kind}-${idx}`} kind={kind} active={idx === activeDockIndex} />
        ))}
      </div>
    </div>
  );
};
