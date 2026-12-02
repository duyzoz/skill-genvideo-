import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Check, CheckCircle2, Play, Sparkles, Star } from "lucide-react";
import { MacCursor } from "./StudioIcons";
import { CounterTicksSfx, SfxCue, TypingSfx } from "./Sfx";

// Editorial palette / type scale (moved here from the deleted
// `EditorialDesktop.tsx`; values unchanged so existing recipe visuals
// render identically). Also exported from `Shared.tsx` for other scenes.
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

/**
 * Peak v4.0 Reusable Motion Shot Recipes Library (@Duyvibecoding).
 * Captures ALL 12 signature interactive animation recipes from Reference Video #5
 * harmonized seamlessly inside the bright white editorial aesthetic!
 */

// 1. GitHubBlurCounterHero — Blurred Real Web/Repo Backdrop + Giant Rolling Counter + Spinning Star
export const GitHubBlurCounterHero: React.FC<{
  bgScreenshotSrc: string;
  pillText: string;
  targetNumber: number;
  suffix?: string;
  decimals?: number;
  subtitle: string;
  domainCaption?: string;
  startFrame?: number;
  endFrame?: number;
}> = ({
  bgScreenshotSrc,
  pillText,
  targetNumber,
  suffix = "k",
  decimals = 1,
  subtitle,
  domainCaption,
  startFrame = 12,
  endFrame = 72,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pillPop = spring({ frame: Math.max(0, frame - startFrame), fps, config: { damping: 14, stiffness: 200 } });
  const val = interpolate(frame, [startFrame + 4, endFrame], [0, targetNumber], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const formatted = decimals > 0 ? val.toFixed(decimals).replace(".", ",") : Math.round(val).toString();
  const starPop = spring({ frame: Math.max(0, frame - (endFrame - 6)), fps, config: { damping: 10, stiffness: 220 } });
  const bgScale = interpolate(frame, [0, endFrame + 60], [1.02, 1.12], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: 760,
        borderRadius: 24,
        overflow: "hidden",
        border: "1.5px solid #E2E8E4",
        background: "#FAF8F4",
      }}
    >
      <CounterTicksSfx startFrame={startFrame + 4} endFrame={endFrame} step={5} volume={0.2} finishDing={true} />
      {/* Soft Frosted Real Repo/Page Background */}
      <Img
        src={staticFile(bgScreenshotSrc)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "top center",
          opacity: 0.28,
          filter: "blur(2.5px)",
          transform: `scale(${bgScale})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at 50% 48%, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.45) 70%)",
        }}
      />

      {/* Centered Hero Counter */}
      <div
        style={{
          position: "relative",
          zIndex: 4,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
        }}
      >
        <div
          style={{
            padding: "9px 24px",
            borderRadius: 999,
            background: "rgba(239, 246, 255, 0.92)",
            border: "1.5px solid #93C5FD",
            color: "#1D4ED8",
            fontSize: 21,
            fontWeight: 900,
            letterSpacing: 1.2,
            transform: `scale(${pillPop})`,
          }}
        >
          {pillText}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span
            style={{
              fontFamily: EDITORIAL_FONTS.sans,
              fontSize: 132,
              fontWeight: 900,
              color: "#EA580C",
              letterSpacing: -4,
              lineHeight: 1,
              textShadow: "0 16px 36px rgba(234, 88, 12, 0.22)",
            }}
          >
            {formatted}
            {suffix}
          </span>
          <div style={{ transform: `scale(${starPop}) rotate(${interpolate(starPop, [0, 1], [-50, 0])}deg)` }}>
            <Star size={78} fill="#FACC15" color="#EAB308" strokeWidth={2} />
          </div>
        </div>
        <div style={{ fontSize: 30, fontWeight: 900, color: "#122B24" }}>{subtitle}</div>
        {domainCaption && (
          <div style={{ fontSize: 20, fontWeight: 700, color: "#64748B", fontFamily: EDITORIAL_FONTS.mono }}>
            {domainCaption}
          </div>
        )}
      </div>
    </div>
  );
};

// 2. TypedSearchBarToTree — Animated Typing Bar -> Lifts Up -> CLI Pills + 4 Role Cards
export const TypedSearchBarToTree: React.FC<{
  typedQuery: string;
  ownerLabel: string;
  cliPills: { cmd: string; sub: string }[];
  roles: { label: string; icon: React.ReactNode }[];
  startFrame?: number;
}> = ({ typedQuery, ownerLabel, cliPills, roles, startFrame = 10 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const chars = Math.min(typedQuery.length, Math.max(0, Math.floor((frame - startFrame) * 0.85)));
  const doneTypingFrame = startFrame + Math.ceil(typedQuery.length / 0.85) + 8;
  const liftP = spring({ frame: Math.max(0, frame - doneTypingFrame), fps, config: { damping: 14, stiffness: 170 } });
  const barY = interpolate(liftP, [0, 1], [230, 68]);

  return (
    <div style={{ position: "relative", width: "100%", height: 700 }}>
      <TypingSfx startFrame={startFrame} charCount={typedQuery.length} charsPerFrame={0.85} tickEveryFrames={3} volume={0.2} endEnter={true} />
      {/* Owner Eyebrow */}
      <div
        style={{
          position: "absolute",
          top: 24,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: EDITORIAL_FONTS.mono,
          fontSize: 18,
          fontWeight: 800,
          letterSpacing: 2.2,
          color: "#2563EB",
          opacity: liftP,
        }}
      >
        {ownerLabel}
      </div>

      {/* Typing Command / Search Pill */}
      <div
        style={{
          position: "absolute",
          top: barY,
          left: "50%",
          transform: "translateX(-50%)",
          width: 680,
          height: 82,
          borderRadius: 22,
          background: "#FFFFFF",
          border: "2.5px solid #3B82F6",
          boxShadow: "0 16px 38px rgba(59, 130, 246, 0.16)",
          display: "flex",
          alignItems: "center",
          padding: "0 28px",
          fontFamily: EDITORIAL_FONTS.mono,
          fontSize: 34,
          fontWeight: 900,
          color: "#0F172A",
        }}
      >
        <span>{typedQuery.slice(0, chars)}</span>
        <span
          style={{
            display: "inline-block",
            width: 4,
            height: 38,
            marginLeft: 4,
            background: "#2563EB",
            opacity: frame % 16 < 9 ? 1 : 0.1,
          }}
        />
      </div>

      {/* Dark CLI Pills Sliding Out Underneath */}
      <div
        style={{
          position: "absolute",
          top: 184,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 20,
        }}
      >
        {cliPills.map((c, idx) => {
          const p = spring({ frame: Math.max(0, frame - (doneTypingFrame + 8 + idx * 8)), fps, config: { damping: 14, stiffness: 190 } });
          return (
            <div
              key={c.cmd}
              style={{
                width: 310,
                padding: "16px 24px",
                borderRadius: 20,
                background: "#161B22",
                border: "1.5px solid #334155",
                boxShadow: "0 16px 32px rgba(15, 23, 42, 0.18)",
                transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px) scale(${p})`,
                opacity: p,
              }}
            >
              <div style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 25, fontWeight: 900, color: "#56E6A5" }}>
                $ {c.cmd}
              </div>
              <div style={{ fontSize: 17, fontWeight: 700, color: "#94A3B8", marginTop: 4 }}>{c.sub}</div>
            </div>
          );
        })}
      </div>

      {/* 4 Crisp Horizontal Role Cards Cascading Below */}
      <div
        style={{
          position: "absolute",
          top: 334,
          left: 24,
          right: 24,
          display: "grid",
          gridTemplateColumns: `repeat(${Math.max(1, roles.length)}, 1fr)`,
          gap: 16,
        }}
      >
        {roles.map((r, idx) => {
          const p = spring({ frame: Math.max(0, frame - (doneTypingFrame + 24 + idx * 7)), fps, config: { damping: 13, stiffness: 200 } });
          return (
            <div
              key={r.label}
              style={{
                background: "#FFFFFF",
                border: "2px solid #93C5FD",
                borderRadius: 22,
                padding: "22px 12px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
                boxShadow: "0 14px 30px rgba(37, 99, 235, 0.10)",
                transform: `translateY(${interpolate(p, [0, 1], [28, 0])}px) scale(${p})`,
                opacity: p,
              }}
            >
              {r.icon}
              <div style={{ fontSize: 20, fontWeight: 900, color: "#122B24", textAlign: "center" }}>{r.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 3. LiveCodeToLivePreview — Video #5 Signature! 3D Tilted IDE Typing Live -> Bottom Preview Morphs in Real Time!
export const LiveCodeToLivePreview: React.FC<{
  filename: string;
  topBadges?: string[];
  codeLines: { text: string; color?: string; atFrame: number }[];
  triggerActionFrame: number;
  triggerTransformFrame: number;
  previewLabelBefore: string;
  previewLabelAfter: string;
  previewAccentBefore?: string;
  previewAccentAfter?: string;
  equationFooter?: string;
}> = ({
  filename,
  topBadges = ["rustc", "Zero-Cost"],
  codeLines,
  triggerActionFrame,
  triggerTransformFrame,
  previewLabelBefore,
  previewLabelAfter,
  previewAccentBefore = "#EF4444",
  previewAccentAfter = "#10B981",
  equationFooter = "compile-time check = 0 runtime crash",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardEnter = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 175 } });
  const actionPop = spring({ frame: Math.max(0, frame - triggerActionFrame), fps, config: { damping: 12, stiffness: 190 } });
  const morphPop = spring({ frame: Math.max(0, frame - triggerTransformFrame), fps, config: { damping: 12, stiffness: 200 } });
  const isTransformed = frame >= triggerTransformFrame;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22, marginTop: 14 }}>
      <TypingSfx startFrame={12} charCount={64} charsPerFrame={1.8} tickEveryFrames={4} volume={0.18} endEnter={true} />
      <SfxCue name="lock_clack" from={triggerActionFrame} volume={0.36} durationInFrames={14} />
      <SfxCue name="success_chime" from={triggerTransformFrame} volume={0.38} durationInFrames={22} />

      {/* Crisp Top Tag Pills */}
      <div style={{ display: "flex", gap: 14 }}>
        {topBadges.map((b, i) => (
          <div
            key={b}
            style={{
              padding: "7px 20px",
              borderRadius: 999,
              background: i === 0 ? "#EFF6FF" : "#F3F4F6",
              border: `1.5px solid ${i === 0 ? "#93C5FD" : "#CBD5E1"}`,
              color: i === 0 ? "#2563EB" : "#1E293B",
              fontFamily: EDITORIAL_FONTS.mono,
              fontSize: 19,
              fontWeight: 900,
            }}
          >
            {b}
          </div>
        ))}
      </div>

      {/* 3D Tilted Dark Code Editor Card */}
      <div
        style={{
          width: 850,
          borderRadius: 24,
          background: "#131926",
          border: "2px solid #334155",
          boxShadow: "0 24px 52px rgba(15, 23, 42, 0.24)",
          padding: "18px 26px 24px",
          transform: `perspective(1100px) rotateX(4deg) rotateZ(-1.3deg) scale(${cardEnter})`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#EF4444" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#FACC15" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#22C55E" }} />
          <span style={{ marginLeft: 10, fontFamily: EDITORIAL_FONTS.mono, fontSize: 17, color: "#94A3B8", fontWeight: 700 }}>
            {filename}
          </span>
        </div>
        <div style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 22, lineHeight: 1.75 }}>
          {codeLines.map((ln, idx) => {
            const elapsed = Math.max(0, frame - ln.atFrame);
            const shown = ln.text.slice(0, Math.min(ln.text.length, Math.floor(elapsed * 2.1)));
            return (
              <div key={idx} style={{ display: "flex", gap: 18 }}>
                <span style={{ color: "#475569", width: 22, textAlign: "right", userSelect: "none" }}>{idx + 1}</span>
                <span style={{ color: ln.color ?? "#E2E8F0", fontWeight: 700 }}>{shown}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3D Tilted Live Interactive PREVIEW Canvas Responding Directly to Code Above! */}
      <div
        style={{
          width: 780,
          borderRadius: 24,
          background: "#FFFFFF",
          border: `2.5px solid ${isTransformed ? previewAccentAfter : "#3B82F6"}`,
          boxShadow: isTransformed
            ? "0 22px 50px rgba(16, 185, 129, 0.22)"
            : "0 22px 48px rgba(59, 130, 246, 0.16)",
          padding: "18px 26px 26px",
          transform: "perspective(1100px) rotateX(4deg) rotateZ(-0.8deg)",
          overflow: "hidden",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: EDITORIAL_FONTS.mono, fontSize: 17, fontWeight: 900, color: "#2563EB" }}>
            <Play size={16} fill="#2563EB" />
            LIVE PREVIEW · {String(frame).padStart(3, "0")}
          </div>
          <span
            style={{
              padding: "4px 14px",
              borderRadius: 999,
              background: isTransformed ? "#ECFDF5" : "#FEF2F2",
              color: isTransformed ? "#059669" : "#DC2626",
              fontSize: 15,
              fontWeight: 900,
              fontFamily: EDITORIAL_FONTS.mono,
            }}
          >
            {isTransformed ? "✓ SAFE BINARY" : "● ANALYZING"}
          </span>
        </div>

        {/* Morphing Live Reactive Core */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: 156 }}>
          <div
            style={{
              padding: "26px 46px",
              borderRadius: 24,
              background: isTransformed
                ? `linear-gradient(135deg, ${previewAccentAfter}, #059669)`
                : `linear-gradient(135deg, ${previewAccentBefore}, #B91C1C)`,
              color: "#FFFFFF",
              fontSize: 32,
              fontWeight: 900,
              boxShadow: isTransformed
                ? "0 18px 40px rgba(16, 185, 129, 0.36)"
                : "0 18px 40px rgba(239, 68, 68, 0.34)",
              transform: `scale(${0.86 + actionPop * 0.14 + (isTransformed ? Math.sin(Math.min(1, morphPop) * Math.PI) * 0.1 : 0)})`,
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            {isTransformed ? <CheckCircle2 size={36} /> : <Sparkles size={34} />}
            <span>{isTransformed ? previewLabelAfter : previewLabelBefore}</span>
          </div>
        </div>

        {/* Animated Bottom Playhead Progress Bar */}
        <div style={{ marginTop: 14, height: 8, borderRadius: 4, background: "#E2E8F0", overflow: "hidden" }}>
          <div
            style={{
              width: `${interpolate(frame, [0, triggerTransformFrame + 45], [8, 100], { extrapolateRight: "clamp" })}%`,
              height: "100%",
              background: isTransformed ? "#10B981" : "#2563EB",
            }}
          />
        </div>
      </div>

      <div style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 22, fontWeight: 800, color: "#475569" }}>
        {equationFooter}
      </div>
    </div>
  );
};

// 4. AudioWaveformFrameTimeline — Video #5 Signature! Stereo Waveform + Sweeping Playhead + Frame Cells 01..08!
export const AudioWaveformFrameTimeline: React.FC<{
  bpmLabel?: string;
  chips?: string[];
  caption?: string;
  startFrame?: number;
}> = ({ bpmLabel = "SYNC · 30 FPS", chips = ["VOICE", "SFX", "FRAME"], caption = "khớp từng frame", startFrame = 10 }) => {
  const frame = useCurrentFrame();
  const sweep = ((Math.max(0, frame - startFrame) * 0.022) % 1);
  const activeCell = Math.min(7, Math.floor(sweep * 8));

  const bars = [24, 52, 74, 38, 64, 86, 48, 30, 72, 92, 56, 34, 62, 82, 44, 28, 78, 96, 60, 42, 68, 84, 50, 36, 70, 52, 32, 46];

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, marginTop: 16 }}>
      {/* 3 Colored Status Chips */}
      <div style={{ display: "flex", gap: 14 }}>
        {chips.map((c, i) => {
          const cols = [
            { bg: "#EFF6FF", bd: "#93C5FD", tx: "#2563EB" },
            { bg: "#FFF7ED", bd: "#FDBA74", tx: "#EA580C" },
            { bg: "#ECFDF5", bd: "#6EE7B7", tx: "#059669" },
          ][i % 3];
          return (
            <div
              key={c}
              style={{
                padding: "7px 20px",
                borderRadius: 999,
                background: cols.bg,
                border: `1.5px solid ${cols.bd}`,
                color: cols.tx,
                fontSize: 19,
                fontWeight: 900,
              }}
            >
              {c}
            </div>
          );
        })}
      </div>

      {/* 3D Tilted Waveform Card with Sweeping Orange Playhead + MacCursor */}
      <div
        style={{
          position: "relative",
          width: 840,
          height: 215,
          borderRadius: 24,
          background: "#FFFFFF",
          border: "2px solid #3B82F6",
          boxShadow: "0 20px 44px rgba(59, 130, 246, 0.14)",
          padding: "18px 28px",
          transform: "perspective(1100px) rotateX(4deg) rotateZ(-1.2deg)",
        }}
      >
        <div style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 16, fontWeight: 800, color: "#3B82F6" }}>
          {bpmLabel}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 148, paddingTop: 10 }}>
          {bars.map((h, i) => {
            const passed = i / bars.length <= sweep;
            const liveH = h + Math.sin(frame * 0.25 + i) * 7;
            return (
              <div
                key={i}
                style={{
                  width: 11,
                  height: `${Math.max(18, Math.min(100, liveH))}%`,
                  borderRadius: 6,
                  background: passed ? "#3B82F6" : "#CBD5E1",
                }}
              />
            );
          })}
        </div>
        {/* Sweeping Orange Playhead Line */}
        <div
          style={{
            position: "absolute",
            top: 22,
            bottom: 22,
            left: `${8 + sweep * 84}%`,
            width: 4,
            borderRadius: 2,
            background: "#F97316",
            boxShadow: "0 0 14px rgba(249, 115, 22, 0.7)",
          }}
        />
        <MacCursor x={60 + sweep * 700} y={120} opacity={0.95} />
      </div>

      {/* Synchronized Frame Cells 01..08 Lighting Up Emerald */}
      <div
        style={{
          width: 840,
          borderRadius: 20,
          background: "#161B22",
          padding: 14,
          display: "grid",
          gridTemplateColumns: "repeat(8, 1fr)",
          gap: 10,
          boxShadow: "0 18px 36px rgba(15, 23, 42, 0.22)",
          transform: "perspective(1100px) rotateX(4deg) rotateZ(-1deg)",
        }}
      >
        {Array.from({ length: 8 }).map((_, i) => {
          const isLit = i === activeCell;
          return (
            <div
              key={i}
              style={{
                height: 74,
                borderRadius: 12,
                background: isLit ? "#22C55E" : "#273244",
                border: isLit ? "2px solid #86EFAC" : "1px solid #334155",
                boxShadow: isLit ? "0 0 22px rgba(34, 197, 94, 0.6)" : "none",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                paddingBottom: 10,
                fontFamily: EDITORIAL_FONTS.mono,
                fontSize: 16,
                fontWeight: 900,
                color: isLit ? "#052E16" : "#94A3B8",
              }}
            >
              {String(i + 1).padStart(2, "0")}
            </div>
          );
        })}
      </div>

      <div style={{ fontSize: 30, fontWeight: 900, color: "#122B24" }}>
        {caption.split(" ")[0]}{" "}
        <span style={{ color: "#16A34A" }}>{caption.split(" ").slice(1).join(" ")}</span>
      </div>
    </div>
  );
};

// 5. GiantPercentLicenseBadge — Rolling 0->100% + Glowing Emerald Commercial License Badge
export const GiantPercentLicenseBadge: React.FC<{
  eyebrow?: string;
  targetPct?: number;
  licenseTitle: string;
  licenseSubtitle?: string;
  startFrame?: number;
}> = ({
  eyebrow = "MÃ NGUỒN MỞ MIỄN PHÍ",
  targetPct = 100,
  licenseTitle,
  licenseSubtitle = "dùng thương mại miễn phí ✓",
  startFrame = 10,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const val = Math.round(interpolate(frame, [startFrame, startFrame + 32], [0, targetPct], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const cardPop = spring({ frame: Math.max(0, frame - (startFrame + 24)), fps, config: { damping: 12, stiffness: 195 } });

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26, height: 680 }}>
      <CounterTicksSfx startFrame={startFrame} endFrame={startFrame + 32} step={4} volume={0.2} finishDing={true} />
      <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: 2, color: "#64748B", textTransform: "uppercase" }}>
        {eyebrow}
      </div>
      <div
        style={{
          fontSize: 146,
          fontWeight: 900,
          color: "#EA580C",
          lineHeight: 0.95,
          letterSpacing: -5,
          textShadow: "0 18px 36px rgba(234, 88, 12, 0.22)",
        }}
      >
        {val}%
      </div>
      <div
        style={{
          padding: "26px 46px",
          borderRadius: 26,
          background: "#ECFDF5",
          border: "2.5px solid #34D399",
          boxShadow: "0 22px 48px rgba(16, 185, 129, 0.24)",
          textAlign: "center",
          transform: `scale(${cardPop})`,
          opacity: cardPop,
        }}
      >
        <div style={{ fontSize: 16, fontWeight: 900, letterSpacing: 1.6, color: "#059669" }}>GIẤY PHÉP</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginTop: 8 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: "#10B981",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Check size={22} color="#FFFFFF" strokeWidth={3.5} />
          </div>
          <span style={{ fontFamily: EDITORIAL_FONTS.mono, fontSize: 40, fontWeight: 900, color: "#064E3B" }}>
            {licenseTitle}
          </span>
        </div>
        <div style={{ fontSize: 21, fontWeight: 800, color: "#059669", marginTop: 8 }}>{licenseSubtitle}</div>
      </div>
    </div>
  );
};

// 6. FullRecapFlowchartMap — Clean Vertical Full-Video Summary Map + CTA Pill
export const FullRecapFlowchartMap: React.FC<{
  topBadge: string;
  steps: string[];
  ctaText?: string;
  startFrame?: number;
}> = ({ topBadge, steps, ctaText = "+ Theo dõi @Duyvibecoding", startFrame = 8 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ctaPop = spring({ frame: Math.max(0, frame - (startFrame + steps.length * 8 + 6)), fps, config: { damping: 12, stiffness: 195 } });

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, marginTop: 18 }}>
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 28px",
          borderRadius: 999,
          background: "#FFFFFF",
          border: "2.5px solid #10B981",
          color: "#122B24",
          fontSize: 26,
          fontWeight: 900,
          boxShadow: "0 12px 28px rgba(16, 185, 129, 0.16)",
          marginBottom: 8,
        }}
      >
        <CheckCircle2 size={28} color="#10B981" />
        {topBadge}
      </div>

      {steps.map((st, idx) => {
        const p = spring({ frame: Math.max(0, frame - (startFrame + idx * 7)), fps, config: { damping: 14, stiffness: 200 } });
        return (
          <React.Fragment key={st}>
            <div
              style={{
                width: 620,
                padding: "16px 26px",
                borderRadius: 18,
                background: idx === steps.length - 1 ? EDITORIAL_COLORS.forest : "#FFFFFF",
                border: idx === steps.length - 1 ? "2px solid #122B24" : "2px solid #D4DDD8",
                color: idx === steps.length - 1 ? "#FFFFFF" : "#122B24",
                fontSize: 23,
                fontWeight: 800,
                textAlign: "center",
                boxShadow: "0 10px 24px rgba(18, 43, 36, 0.08)",
                transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px) scale(${p})`,
                opacity: p,
              }}
            >
              {st}
            </div>
            {idx < steps.length - 1 && (
              <div style={{ width: 3, height: 18, background: "#94A89F", opacity: p }} />
            )}
          </React.Fragment>
        );
      })}

      <div
        style={{
          marginTop: 14,
          padding: "15px 38px",
          borderRadius: 999,
          background: "linear-gradient(135deg, #EA580C, #D9483B)",
          color: "#FFFFFF",
          fontSize: 26,
          fontWeight: 900,
          boxShadow: "0 16px 36px rgba(217, 72, 59, 0.34)",
          transform: `scale(${ctaPop})`,
          opacity: ctaPop,
        }}
      >
        {ctaText}
      </div>
    </div>
  );
};
