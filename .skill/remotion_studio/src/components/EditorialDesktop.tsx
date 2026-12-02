import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import "@fontsource/playfair-display/700.css";
import "@fontsource/playfair-display/900.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource/be-vietnam-pro/800.css";
import "@fontsource/be-vietnam-pro/900.css";
import { GemMascot, GemMascotMood, GeminiStarGlyph } from "./GemMascot";
import { SfxCue } from "./Sfx";
import { getDockTileTarget, SUCK_FRAMES_30FPS, SuckWindow, WindowRect } from "./SuckWindow";
import { StudioGlyph, StudioIconKind } from "./StudioIcons";
import { WatermarkPill, WordItem } from "./Shared";

export const EDITORIAL_FONTS = {
  display: "'Playfair Display', Georgia, serif",
  sans: "'Be Vietnam Pro', 'Segoe UI', -apple-system, sans-serif",
  mono: "'JetBrains Mono', Consolas, monospace",
};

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

export const EDITORIAL_WINDOW_RECT: WindowRect = {
  left: 44,
  top: 138,
  width: 992,
  height: 1188,
};

export interface EditorialDockItem {
  id: string;
  /** Official harvested SVG path inside public/ (preferred — real brand/Iconify icon!) */
  svgSrc?: string;
  /** Or clean Lucide React icon node */
  lucideNode?: React.ReactNode;
  /** Fallback StudioIconKind (only clean icons like gemini/rust/windows/linux/github/terminal) */
  iconKind?: StudioIconKind;
  bg?: string;
  ring?: string;
}

export interface EditorialWordItem extends WordItem {
  phraseId?: number;
}

/**
 * EditorialSubtitleBar v3.0 — Warm Cream-Orange Frosted Card (Inspired by Reference Video #4).
 * - Automatic 5-8 word clean 1-2 line phrasing (or uses `phraseId` from ASR aligner)
 * - Every SINGLE word bounces up on voice onset (`translateY + scale spring`), snaps to
 *   bold deep ink `#0F172A`, AND sweeps a crisp `#D9483B` underline right beneath it!
 */
export const EditorialSubtitleBar: React.FC<{
  words: EditorialWordItem[];
  top?: number;
}> = ({ words, top = 1362 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!words || words.length === 0) return null;

  // Group into clean short phrases (5-8 words max per card so text is always crisp & airy!)
  const phrases: EditorialWordItem[][] = [];
  const hasPhraseIds = words.some((w) => w.phraseId !== undefined);
  if (hasPhraseIds) {
    let curId: number | undefined = undefined;
    for (const w of words) {
      if (w.phraseId !== curId) {
        phrases.push([w]);
        curId = w.phraseId;
      } else {
        phrases[phrases.length - 1].push(w);
      }
    }
  } else {
    const maxPerPhrase = 7;
    let cur: EditorialWordItem[] = [];
    for (const w of words) {
      cur.push(w);
      const endsClause = /[,.;:!?]$/.test(w.word);
      if ((endsClause && cur.length >= 4) || cur.length >= maxPerPhrase) {
        phrases.push(cur);
        cur = [];
      }
    }
    if (cur.length > 0) phrases.push(cur);
  }

  // Pick active phrase synced to current frame
  let activePhrase = phrases[0];
  for (let i = 0; i < phrases.length; i++) {
    const pStart = phrases[i][0]?.startFrame ?? 0;
    if (frame >= pStart - 1) {
      activePhrase = phrases[i];
    }
  }

  const phraseStart = activePhrase[0]?.startFrame ?? 0;
  const cardEnter = spring({
    frame: Math.max(0, frame - phraseStart),
    fps,
    config: { damping: 18, stiffness: 240 },
  });

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 62,
        right: 62,
        display: "flex",
        justifyContent: "center",
        zIndex: 82,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "relative",
          background:
            "linear-gradient(180deg, rgba(255, 253, 248, 0.72) 0%, rgba(255, 236, 212, 0.56) 100%)",
          backdropFilter: "blur(26px) saturate(185%)",
          WebkitBackdropFilter: "blur(26px) saturate(185%)",
          border: "1.6px solid rgba(255, 255, 255, 0.88)",
          boxShadow:
            "0 20px 46px rgba(120, 53, 15, 0.13), inset 0 2px 1.5px rgba(255, 255, 255, 0.96), inset 0 -1.5px 2px rgba(217, 72, 59, 0.16)",
          borderRadius: 28,
          padding: "24px 36px 26px",
          width: "100%",
          maxWidth: 940,
          textAlign: "center",
          fontFamily: EDITORIAL_FONTS.sans,
          lineHeight: 1.52,
          overflow: "hidden",
          transform: `translateY(${interpolate(cardEnter, [0, 1], [10, 0])}px)`,
          opacity: interpolate(cardEnter, [0, 1], [0.5, 1]),
        }}
      >
        {/* Liquid Glass Top Specular Rim Reflection */}
        <div
          style={{
            position: "absolute",
            top: 2,
            left: 28,
            right: 28,
            height: 22,
            borderRadius: 999,
            background: "linear-gradient(180deg, rgba(255,255,255,0.68) 0%, rgba(255,255,255,0) 100%)",
            pointerEvents: "none",
          }}
        />
        {activePhrase.map((w, idx) => {
          const spoken = frame >= w.startFrame;
          const active = frame >= w.startFrame && frame <= w.endFrame + 2;
          const popProgress = spoken
            ? spring({
                frame: frame - w.startFrame,
                fps,
                config: { damping: 11, stiffness: 320, mass: 0.65 },
              })
            : 0;
          // Crisp upward bounce peaking right as the word is spoken, settling neatly!
          const bounceY = active
            ? -Math.sin(Math.min(1, popProgress) * Math.PI) * 7 - 2
            : 0;
          const wordScale = active
            ? 1 + Math.sin(Math.min(1, popProgress) * Math.PI) * 0.08 + 0.02
            : 1;
          const underlineW = spoken
            ? interpolate(
                frame,
                [w.startFrame, Math.max(w.startFrame + 4, w.endFrame)],
                [18, 100],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              )
            : 0;

          return (
            <span
              key={`${idx}-${w.word}`}
              style={{
                position: "relative",
                display: "inline-block",
                marginRight: 15,
                marginBottom: 4,
                fontSize: 42,
                fontWeight: spoken ? 900 : 700,
                letterSpacing: -0.5,
                color: spoken ? "#0F172A" : "#78716C",
                transform: `translateY(${bounceY}px) scale(${wordScale})`,
                transformOrigin: "center bottom",
                paddingBottom: 5,
              }}
            >
              {w.word}
              {/* Animated Terracotta Editorial Underline Sweeping Under Every Spoken Word */}
              {spoken && (
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    bottom: 0,
                    height: active ? 4.5 : 3.5,
                    width: `${underlineW}%`,
                    borderRadius: 3,
                    background: active
                      ? "linear-gradient(90deg, #D9483B, #EA580C)"
                      : "rgba(217, 72, 59, 0.78)",
                  }}
                />
              )}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/**
 * PersistentMacDock v3.0 — Unified macOS Dock with:
 * - Tile #0 ALWAYS Gemini ✦ (intro/brand anchor)
 * - 1:1 real icon per chapter/tab
 * - Classic macOS dot `●` remaining lit beneath ALL visited tabs (`idx <= maxVisitedIndex`)
 * - Mini DuyGem hopping in a lively parabolic arc from `prevDockIndex` -> `activeDockIndex`!
 */
export const PersistentMacDock: React.FC<{
  items: EditorialDockItem[];
  activeIndex: number;
  prevIndex?: number;
  maxVisitedIndex?: number;
  mascotMood?: GemMascotMood;
  hopDurationFrames?: number;
  expandOnEnter?: boolean;
  minimizeStartFrame?: number;
  bottom?: number;
}> = ({
  items,
  activeIndex,
  prevIndex,
  maxVisitedIndex,
  mascotMood = "happy",
  hopDurationFrames = 14,
  expandOnEnter = true,
  minimizeStartFrame,
  bottom = 76,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const count = Math.max(1, items.length);
  const tileSize = count <= 6 ? 74 : count <= 8 ? 66 : 58;
  const gap = count <= 6 ? 18 : count <= 8 ? 14 : 10;
  const visitedCutoff = maxVisitedIndex !== undefined ? maxVisitedIndex : activeIndex;

  // Parabolic jump arc for mini DuyGem moving between Dock tiles
  const fromIdx = prevIndex !== undefined ? prevIndex : activeIndex;
  const fromPt = getDockTileTarget(fromIdx, count, bottom);
  const toPt = getDockTileTarget(activeIndex, count, bottom);

  const isHopping = fromIdx !== activeIndex && frame < hopDurationFrames;
  const hopT = isHopping
    ? interpolate(frame, [0, hopDurationFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    : 1;
  const smoothHop = hopT < 0.5 ? 2 * hopT * hopT : 1 - Math.pow(-2 * hopT + 2, 2) / 2;
  const mascotCX = fromPt.cx + (toPt.cx - fromPt.cx) * smoothHop;
  const idleBounce = Math.abs(Math.sin(frame * 0.16)) * 8;
  const hopArcY = isHopping ? Math.sin(hopT * Math.PI) * 48 : idleBounce;
  const dockTopY = 1920 - bottom - 108;

  // Synchronized Dock Icon Launch Bounce (on Expand) + Squash-Catch Bounce (on Minimize)!
  let activeIconY = -5;
  let activeIconScaleX = 1.07;
  let activeIconScaleY = 1.07;
  if (expandOnEnter && frame < 24) {
    const launchSp = spring({ frame, fps, config: { damping: 9, stiffness: 260, mass: 0.7 } });
    const leap = Math.sin(Math.min(1, frame / 16) * Math.PI);
    activeIconY = -5 - leap * 18;
    const pop = 1.07 + leap * 0.14 + (launchSp - 1) * 0.08;
    activeIconScaleX = pop;
    activeIconScaleY = pop;
  } else if (minimizeStartFrame !== undefined && frame >= minimizeStartFrame + 5) {
    const dt = frame - (minimizeStartFrame + 5);
    const catchPulse = Math.sin(Math.min(1, dt / 9) * Math.PI);
    activeIconY = -5 + catchPulse * 6;
    activeIconScaleX = 1.07 + catchPulse * 0.12;
    activeIconScaleY = 1.07 - catchPulse * 0.18;
  }

  return (
    <>
      {/* Hopping Mini DuyGem Positioned Precisely Over Exact Dock Tile Coordinates */}
      <div
        style={{
          position: "absolute",
          left: mascotCX - 36,
          top: dockTopY - 64 - hopArcY + (activeIconY < -10 ? activeIconY + 5 : 0),
          width: 72,
          height: 68,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 92,
          pointerEvents: "none",
        }}
      >
        <GemMascot scale={0.28} mood={isHopping ? "happy" : mascotMood} bobOffset={0} showShadow={false} />
      </div>

      {/* True Transparent Apple Liquid Glass macOS Floating Dock */}
      <div
        style={{
          position: "absolute",
          bottom,
          left: "50%",
          transform: "translateX(-50%)",
          height: 108,
          padding: "14px 24px 10px",
          borderRadius: 32,
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.44) 0%, rgba(252, 248, 240, 0.24) 55%, rgba(255, 255, 255, 0.36) 100%)",
          backdropFilter: "blur(30px) saturate(210%)",
          WebkitBackdropFilter: "blur(30px) saturate(210%)",
          border: "1.6px solid rgba(255, 255, 255, 0.86)",
          boxShadow:
            "0 22px 54px rgba(18, 43, 36, 0.16), inset 0 2px 2px rgba(255, 255, 255, 0.96), inset 0 -2px 3px rgba(18, 43, 36, 0.08)",
          display: "flex",
          alignItems: "center",
          gap,
          zIndex: 86,
        }}
      >
        {/* Top Liquid Glass Specular Refraction Streak */}
        <div
          style={{
            position: "absolute",
            top: 2,
            left: 22,
            right: 22,
            height: 22,
            borderRadius: 999,
            background: "linear-gradient(180deg, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0) 100%)",
            pointerEvents: "none",
          }}
        />
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          const isVisited = idx <= visitedCutoff;
          return (
            <div
              key={`${item.id}-${idx}`}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, zIndex: 1 }}
            >
              <div
                style={{
                  position: "relative",
                  width: tileSize,
                  height: tileSize,
                  borderRadius: Math.round(tileSize * 0.27),
                  background: item.bg ?? "linear-gradient(145deg, rgba(255,255,255,0.92) 0%, rgba(244,239,230,0.86) 100%)",
                  border: isActive
                    ? "2.5px solid #122B24"
                    : `1.5px solid ${item.ring ?? "rgba(255, 255, 255, 0.72)"}`,
                  boxShadow: isActive
                    ? "0 14px 28px rgba(18, 43, 36, 0.24), inset 0 2px 1px rgba(255,255,255,0.9)"
                    : "0 6px 14px rgba(18, 43, 36, 0.10), inset 0 2px 1px rgba(255,255,255,0.82)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: isActive
                    ? `translateY(${activeIconY}px) scale(${activeIconScaleX}, ${activeIconScaleY})`
                    : "scale(1)",
                }}
              >
                {item.svgSrc ? (
                  <Img
                    src={staticFile(item.svgSrc)}
                    style={{
                      width: Math.round(tileSize * 0.58),
                      height: Math.round(tileSize * 0.58),
                      objectFit: "contain",
                    }}
                  />
                ) : item.lucideNode ? (
                  item.lucideNode
                ) : item.iconKind === "gemini" ? (
                  <GeminiStarGlyph size={Math.round(tileSize * 0.6)} idSuffix={`dock_${idx}`} />
                ) : (
                  <StudioGlyph kind={item.iconKind ?? "gemini"} size={Math.round(tileSize * 0.56)} />
                )}
              </div>
              {/* macOS Visited / Active Indicator Dot — stays lit under EVERY visited tab! */}
              <div
                style={{
                  width: isActive ? 8 : 6.5,
                  height: isActive ? 8 : 6.5,
                  borderRadius: "50%",
                  background: isActive ? "#D9483B" : isVisited ? "#122B24" : "transparent",
                  boxShadow: isActive ? "0 0 8px rgba(217, 72, 59, 0.65)" : "none",
                }}
              />
            </div>
          );
        })}
      </div>
    </>
  );
};

/**
 * EditorialDesktopStage v3.0 — 100% Unified Warm Cream Desktop + Bright White Window (Dark Top URL Bar Only)
 * + Exact 8-Strip Bezier `SuckWindow` Dock Transitions + Cream-Orange Bouncing Subtitles!
 */
export const EditorialDesktopStage: React.FC<{
  projectLabel: string;
  windowUrl: string;
  windowStatus?: string;
  dockItems: EditorialDockItem[];
  activeDockIndex: number;
  prevDockIndex?: number;
  maxVisitedIndex?: number;
  words: EditorialWordItem[];
  sceneDurationFrames: number;
  /** Play Suck-Expand out of Dock on enter (set false on Scene 1 if you want instant crisp hero or true to burst out of Gemini!) */
  expandOnEnter?: boolean;
  /** Play Suck-Minimize into Dock on exit (set false only on final outro scene) */
  minimizeOnExit?: boolean;
  dockMascotMood?: GemMascotMood;
  /** Overall video progress 0..1 for subtle editorial bottom progress bar */
  videoProgress?: number;
  children: React.ReactNode;
}> = ({
  projectLabel,
  windowUrl,
  windowStatus = "LIVE",
  dockItems,
  activeDockIndex,
  prevDockIndex,
  maxVisitedIndex,
  words,
  sceneDurationFrames,
  expandOnEnter = true,
  minimizeOnExit = true,
  dockMascotMood = "happy",
  videoProgress = 0.25,
  children,
}) => {
  const frame = useCurrentFrame();
  const dockTarget = getDockTileTarget(activeDockIndex, dockItems.length, 76);
  const minimizeStart = minimizeOnExit
    ? Math.max(SUCK_FRAMES_30FPS + 8, sceneDurationFrames - SUCK_FRAMES_30FPS)
    : undefined;
  // Softly dim subtitle bar during the 14-frame Suck Genie sweep so the funnel glides cleanly into the Dock!
  const subFadeIn = expandOnEnter ? interpolate(frame, [4, SUCK_FRAMES_30FPS], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  const subFadeOut = minimizeStart !== undefined ? interpolate(frame, [minimizeStart, minimizeStart + 8], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  const subOpacity = Math.min(subFadeIn, subFadeOut);

  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        position: "relative",
        overflow: "hidden",
        background: `linear-gradient(180deg, ${EDITORIAL_COLORS.creamTop} 0%, ${EDITORIAL_COLORS.creamBottom} 100%)`,
        fontFamily: EDITORIAL_FONTS.sans,
      }}
    >
      {/* Automatic Frame-Locked Suck / Dock Hop Foley SFX */}
      {expandOnEnter && <SfxCue name="suck_out" from={0} volume={0.34} durationInFrames={18} />}
      {prevDockIndex !== undefined && prevDockIndex !== activeDockIndex && (
        <SfxCue name="dock_hop" from={0} volume={0.36} durationInFrames={14} />
      )}
      {minimizeStart !== undefined && (
        <SfxCue name="suck_in" from={minimizeStart} volume={0.34} durationInFrames={18} />
      )}

      {/* Subtle Editorial Botanical Wave, Refractive Glass Bokeh Orbs & Drafting Hairlines */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <radialGradient id="glassWarmOrb" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F5B971" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#F5B971" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="glassSageOrb" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7AB8A8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#7AB8A8" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Soft bokeh orbs positioned intentionally behind Liquid Glass Taskbar, @Duyvibecoding, Subtitle & Dock for crisp refraction! */}
        <circle cx="540" cy="72" r="190" fill="url(#glassWarmOrb)" />
        <circle cx="960" cy="240" r="220" fill="rgba(246, 224, 190, 0.38)" />
        <circle cx="260" cy="1470" r="240" fill="url(#glassWarmOrb)" />
        <circle cx="840" cy="1790" r="250" fill="url(#glassSageOrb)" />
        <circle cx="310" cy="1810" r="220" fill="url(#glassWarmOrb)" />
        {/* Delicate drafting corner circuits */}
        <polyline points="0,470 52,470 52,610 0,610" fill="none" stroke="rgba(18,43,36,0.09)" strokeWidth="2" />
        <polyline points="1080,820 1020,820 1020,960 940,960" fill="none" stroke="rgba(18,43,36,0.09)" strokeWidth="2" />
        <circle cx="940" cy="960" r="4" fill="rgba(18,43,36,0.16)" />
        {/* Flowing soft sage editorial ribbon sweeping behind Liquid Glass Dock */}
        <path
          d="M-20,1890 C240,1840 380,1750 760,1765 L825,1765 C855,1765 870,1740 870,1710 L870,1695 L1100,1695"
          fill="none"
          stroke="rgba(18, 43, 36, 0.085)"
          strokeWidth="48"
          strokeLinecap="round"
        />
      </svg>

      {/* Apple Liquid Glass Translucent Top macOS Menu Bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 50,
          background:
            "linear-gradient(180deg, rgba(255, 254, 250, 0.58) 0%, rgba(248, 243, 234, 0.36) 100%)",
          backdropFilter: "blur(28px) saturate(190%)",
          WebkitBackdropFilter: "blur(28px) saturate(190%)",
          borderBottom: "1.2px solid rgba(255, 255, 255, 0.80)",
          boxShadow: "0 8px 22px rgba(18, 43, 36, 0.06), inset 0 1.5px 0 rgba(255,255,255,0.92)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 28px",
          fontSize: 19,
          fontWeight: 700,
          color: "#122B24",
          zIndex: 88,
        }}
      >
        <div style={{ display: "flex", gap: 22, alignItems: "center" }}>
          <svg width="18" height="20" viewBox="0 0 64 64" fill="#122B24">
            <path d="M42.8 33.8c-.07-6.3 5.15-9.35 5.38-9.5-2.94-4.3-7.5-4.88-9.12-4.95-3.84-.39-7.56 2.29-9.52 2.29-1.99 0-5-2.24-8.24-2.18-4.22.06-8.14 2.47-10.31 6.26-4.44 7.7-1.13 19.06 3.15 25.3 2.11 3.06 4.61 6.49 7.89 6.37 3.18-.13 4.38-2.04 8.21-2.04 3.82 0 4.92 2.04 8.24 1.97 3.43-.06 5.58-3.1 7.66-6.17 2.44-3.54 3.43-6.98 3.48-7.16-.08-.03-6.66-2.56-6.72-10.19zM36.5 15.1c1.73-2.12 2.91-5.04 2.59-7.97-2.5.1-5.58 1.68-7.36 3.78-1.59 1.84-2.99 4.83-2.62 7.69 2.8.22 5.65-1.42 7.39-3.5z" />
          </svg>
          <span style={{ fontWeight: 900, color: "#122B24" }}>Studio</span>
          <span style={{ color: "#475569" }}>File</span>
          <span style={{ color: "#475569" }}>View</span>
          <span style={{ color: "#475569" }}>Window</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 17, color: "#334155" }}>
          <svg width="18" height="14" viewBox="0 0 24 20" fill="none">
            <path d="M2 7 C8 1.5 16 1.5 22 7" stroke="#122B24" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M6 11.5 C9.5 8 14.5 8 18 11.5" stroke="#122B24" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="12" cy="16.5" r="2.2" fill="#122B24" />
          </svg>
          <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
            <div style={{ width: 26, height: 13, borderRadius: 4, border: "2px solid #122B24", padding: 1.5 }}>
              <div style={{ width: "88%", height: "100%", borderRadius: 1.5, background: "#10B981" }} />
            </div>
            <div style={{ width: 3, height: 5, borderRadius: 1, background: "#122B24" }} />
          </div>
          <span style={{ fontWeight: 800, color: "#122B24" }}>{projectLabel}</span>
        </div>
      </div>

      {/* Immutable Top-Center @Duyvibecoding Pill Watermark */}
      <WatermarkPill top={68} />

      {/* Bright White Editorial Window with Dark Top URL/Terminal Bar ONLY + Exact 8-Strip Bezier Suck Transition! */}
      <SuckWindow
        rect={EDITORIAL_WINDOW_RECT}
        target={dockTarget}
        borderRadius={26}
        expandStartFrame={expandOnEnter ? 0 : undefined}
        minimizeStartFrame={minimizeStart}
        sliceLiveContent={true}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 26,
            background: "#FFFFFF",
            border: "1.5px solid rgba(18, 43, 36, 0.14)",
            boxShadow: "0 28px 66px rgba(18, 43, 36, 0.14), 0 6px 18px rgba(18, 43, 36, 0.06)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* ONLY Top Terminal / URL Chrome Bar is Dark (#161B22) */}
          <div
            style={{
              height: 54,
              background: EDITORIAL_COLORS.darkChrome,
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 22px",
              flexShrink: 0,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
              <div style={{ width: 13, height: 13, borderRadius: "50%", background: "#EF4444" }} />
              <div style={{ width: 13, height: 13, borderRadius: "50%", background: "#FACC15" }} />
              <div style={{ width: 13, height: 13, borderRadius: "50%", background: "#22C55E" }} />
              <div
                style={{
                  marginLeft: 14,
                  padding: "5px 16px",
                  borderRadius: 9,
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.10)",
                  fontFamily: EDITORIAL_FONTS.mono,
                  fontSize: 17,
                  fontWeight: 700,
                  color: "#E2E8F0",
                  whiteSpace: "nowrap",
                }}
              >
                {windowUrl}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "4px 12px",
                borderRadius: 999,
                background: "rgba(86, 230, 165, 0.14)",
                border: "1px solid rgba(86, 230, 165, 0.42)",
                color: "#56E6A5",
                fontFamily: EDITORIAL_FONTS.mono,
                fontSize: 14,
                fontWeight: 800,
                whiteSpace: "nowrap",
              }}
            >
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#56E6A5" }} />
              {windowStatus}
            </div>
          </div>

          {/* Spacious Pure White Editorial Interior (30-40% Breathing Room Guaranteed!) */}
          <div
            style={{
              flex: 1,
              position: "relative",
              background: "#FFFFFF",
              overflow: "hidden",
              padding: "36px 42px",
            }}
          >
            {children}
          </div>
        </div>
      </SuckWindow>

      {/* Warm Cream-Orange Bouncing & Underlined Word-Synced Subtitle Bar */}
      <div style={{ opacity: subOpacity }}>
        <EditorialSubtitleBar words={words} top={1360} />
      </div>

      {/* Persistent Liquid Glass macOS Floating Dock with Visited Dots, Elastic Icon Bounce & Hopping Mini DuyGem */}
      <PersistentMacDock
        items={dockItems}
        activeIndex={activeDockIndex}
        prevIndex={prevDockIndex}
        maxVisitedIndex={maxVisitedIndex}
        mascotMood={dockMascotMood}
        expandOnEnter={expandOnEnter}
        minimizeStartFrame={minimizeStart}
        bottom={76}
      />

      {/* Ultra-Clean Editorial Footer Progress Hairline (Video #4 Signature!) */}
      <div
        style={{
          position: "absolute",
          bottom: 24,
          left: 56,
          right: 56,
          display: "flex",
          flexDirection: "column",
          gap: 8,
          zIndex: 80,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: 1.6,
            color: "rgba(18, 43, 36, 0.56)",
            textTransform: "uppercase",
          }}
        >
          <span>@DUYVIBECODING · ĐỒ HỌA MINH HỌA</span>
          <span>{Math.round(Math.max(0, Math.min(1, videoProgress)) * 100)}%</span>
        </div>
        <div style={{ width: "100%", height: 3, borderRadius: 2, background: "rgba(18, 43, 36, 0.12)" }}>
          <div
            style={{
              width: `${Math.max(2, Math.min(100, videoProgress * 100))}%`,
              height: "100%",
              borderRadius: 2,
              background: "#D9483B",
            }}
          />
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// VIDEO #4 SIGNATURE EDITORIAL PRIMITIVES (Reusable Across Every Video!)
// ============================================================================

/** Two-Tone Editorial Display Header (Kicker + Playfair Display Serif in Forest + Terracotta) */
export const EditorialHeader: React.FC<{
  kicker: string;
  line1: string;
  line2: string;
  enterFrame?: number;
}> = ({ kicker, line1, line2, enterFrame = 4 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - enterFrame), fps, config: { damping: 16, stiffness: 200 } });
  return (
    <div
      style={{
        transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px)`,
        opacity: p,
      }}
    >
      <div
        style={{
          fontSize: 18,
          fontWeight: 800,
          letterSpacing: 1.8,
          color: EDITORIAL_COLORS.forest,
          textTransform: "uppercase",
          marginBottom: 8,
        }}
      >
        {kicker}
      </div>
      <div
        style={{
          fontFamily: EDITORIAL_FONTS.display,
          fontSize: 60,
          fontWeight: 900,
          lineHeight: 1.08,
          letterSpacing: -1.4,
        }}
      >
        <div style={{ color: EDITORIAL_COLORS.forest }}>{line1}</div>
        <div style={{ color: EDITORIAL_COLORS.terracotta }}>{line2}</div>
      </div>
    </div>
  );
};

/** Clean Circular Analog Speed/Metric Gauge + Terracotta KPI Card + Forest Progress Bar (Video #4 Signature!) */
export const EditorialGaugePanel: React.FC<{
  gaugeLabel: string;
  targetAngleDeg?: number; // -120 to +120
  kpiTitle: string;
  kpiValue: string;
  barLabel: string;
  barValue: string;
  barPercent: number; // 0..100
  citation?: string;
  startFrame?: number;
}> = ({
  gaugeLabel,
  targetAngleDeg = 58,
  kpiTitle,
  kpiValue,
  barLabel,
  barValue,
  barPercent,
  citation,
  startFrame = 12,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const dialP = spring({ frame: Math.max(0, frame - startFrame), fps, config: { damping: 14, stiffness: 130 } });
  const kpiP = spring({ frame: Math.max(0, frame - (startFrame + 10)), fps, config: { damping: 14, stiffness: 190 } });
  const barP = spring({ frame: Math.max(0, frame - (startFrame + 22)), fps, config: { damping: 15, stiffness: 150 } });
  const needleAngle = interpolate(dialP, [0, 1], [-110, targetAngleDeg]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 26, marginTop: 28 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 28 }}>
        {/* Clean Editorial Analog Dial */}
        <div
          style={{
            width: 260,
            height: 260,
            borderRadius: "50%",
            background: "#F5F7F5",
            border: "5px solid #FFFFFF",
            boxShadow: "0 14px 36px rgba(18,43,36,0.10), inset 0 0 0 2px #D4DDD8",
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${dialP})`,
          }}
        >
          <svg width="240" height="240" viewBox="0 0 240 240">
            {Array.from({ length: 12 }).map((_, i) => {
              const deg = i * 30;
              return (
                <line
                  key={i}
                  x1="120"
                  y1="16"
                  x2="120"
                  y2={i % 3 === 0 ? "30" : "24"}
                  stroke="#94A89F"
                  strokeWidth={i % 3 === 0 ? "3.5" : "2.2"}
                  strokeLinecap="round"
                  transform={`rotate(${deg} 120 120)`}
                />
              );
            })}
            {/* Animated Terracotta Needle */}
            <g transform={`rotate(${needleAngle} 120 120)`}>
              <line x1="120" y1="124" x2="120" y2="34" stroke="#D9483B" strokeWidth="6" strokeLinecap="round" />
            </g>
            <circle cx="120" cy="120" r="10" fill="#122B24" />
            <text
              x="120"
              y="174"
              textAnchor="middle"
              fill="#122B24"
              fontSize="20"
              fontWeight="800"
              fontFamily={EDITORIAL_FONTS.sans}
            >
              {gaugeLabel}
            </text>
          </svg>
        </div>

        {/* Bold Terracotta KPI Box */}
        <div
          style={{
            flex: 1,
            background: "#FFFFFF",
            borderRadius: 24,
            border: "2px solid #E2E8E4",
            boxShadow: "0 14px 32px rgba(18,43,36,0.08)",
            padding: "32px 26px",
            textAlign: "center",
            transform: `translateY(${interpolate(kpiP, [0, 1], [24, 0])}px) scale(${kpiP})`,
            opacity: kpiP,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 800, color: "#122B24", letterSpacing: 1, textTransform: "uppercase" }}>
            {kpiTitle}
          </div>
          <div style={{ fontSize: 82, fontWeight: 900, color: "#D9483B", lineHeight: 1.08, marginTop: 8 }}>
            {kpiValue}
          </div>
        </div>
      </div>

      {/* Clean Editorial Progress Bar Card */}
      <div
        style={{
          background: "#FFFFFF",
          borderRadius: 24,
          border: "2px solid #E2E8E4",
          boxShadow: "0 14px 32px rgba(18,43,36,0.08)",
          padding: "24px 30px",
          transform: `translateY(${interpolate(barP, [0, 1], [24, 0])}px)`,
          opacity: barP,
        }}
      >
        <div style={{ fontSize: 21, fontWeight: 800, color: "#122B24", letterSpacing: 0.8, marginBottom: 14, textTransform: "uppercase" }}>
          {barLabel}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div style={{ flex: 1, height: 42, borderRadius: 12, background: "#EAF0EC", overflow: "hidden", padding: 4 }}>
            <div
              style={{
                width: `${Math.max(6, Math.min(100, barPercent * barP))}%`,
                height: "100%",
                borderRadius: 9,
                background: "#122B24",
              }}
            />
          </div>
          <div style={{ fontSize: 58, fontWeight: 900, color: "#D9483B", lineHeight: 1, whiteSpace: "nowrap" }}>
            {barValue}
          </div>
        </div>
      </div>

      {citation && (
        <div style={{ textAlign: "center", fontSize: 19, fontWeight: 700, color: "#64748B", marginTop: 4 }}>
          {citation}
        </div>
      )}
    </div>
  );
};
