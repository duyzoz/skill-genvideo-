import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { atPct, atWord, SceneData, Style2MacDesktop, Style2Subtitle, TerminalTab } from "../../components/Shared";
import { CascadePopSfx, CounterTicksSfx, SfxCue, TypingSfx } from "../../components/Sfx";
import { KineticWebCard } from "../../components/KineticMedia";
import { StudioGlyph, StudioIconKind, StudioIconNode } from "../../components/StudioIcons";
import { DuyGemTeacher } from "../smailwolf/DuyGemTeacher";

const RUST_TABS: TerminalTab[] = [
  { name: "cve-70%", badge: "CVE", color: "#EF4444" },
  { name: "kernel", badge: "OS", color: "#38BDF8" },
  { name: "borrow", badge: "SAFE", color: "#56E6A5" },
  { name: "bench", badge: "-70%", color: "#F97316" },
];
const RUST_DOCK: StudioIconKind[] = ["gemini", "rust", "windows", "linux", "terminal"];
const RUST_DESKTOP = {
  projectLabel: "Why Big Tech → Rust",
  repoPath: "~/bigtech/memory-safety-2026 (main)",
  footerStatus: "● Zero GC · Memory Safe · Native Speed",
  tabs: RUST_TABS,
  dockIcons: RUST_DOCK,
};

// SCENE 3 (Style 2 — LIVE RAM HEAP EXPLOSION + MICROSOFT MSRC REAL BLOG ZOOM): 70% C/C++ Memory Vulnerabilities!
export const Scene03Memory70Percent: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const f70 = atWord(scene, "70", 0.34);
  const fCpp = atWord(scene, "C++", 0.68);
  const cveVal = Math.round(interpolate(frame, [f70, f70 + 36], [0, 70], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const bannerPop = spring({ frame: frame - f70, fps, config: { damping: 12, stiffness: 200 } });

  // 8 Simulated RAM Heap Cells — 6 of them CORRUPT / EXPLODE in red ("Buffer Overflow", "Use-After-Free"!)
  const cells = [
    { addr: "0x04A0", tag: "OVERFLOW!", bad: true, at: f70 },
    { addr: "0x04A4", tag: "SAFE", bad: false, at: f70 + 4 },
    { addr: "0x04A8", tag: "USE-AFTER-FREE", bad: true, at: f70 + 10 },
    { addr: "0x04AC", tag: "DANGLING PTR", bad: true, at: f70 + 16 },
    { addr: "0x04B0", tag: "SAFE", bad: false, at: f70 + 20 },
    { addr: "0x04B4", tag: "HEAP CORRUPT", bad: true, at: f70 + 24 },
    { addr: "0x04B8", tag: "RACE COND!", bad: true, at: f70 + 30 },
    { addr: "0x04BC", tag: "SEGFAULT!", bad: true, at: f70 + 36 },
  ];

  return (
    <Style2MacDesktop {...RUST_DESKTOP} activeDockIndex={1} activeTab={0} mascotMood="shocked">
      <SfxCue name="tab_switch" from={0} volume={0.42} />
      <SfxCue name="card_pop_heavy" from={4} volume={0.44} />
      <SfxCue name="impact_pill" from={f70} volume={0.48} />
      <CounterTicksSfx startFrame={f70} endFrame={f70 + 36} step={4} volume={0.22} finishDing={false} />
      <SfxCue name="alert_double" from={f70 + 24} volume={0.44} />

      {/* Top Real Microsoft Security Response Center (MSRC) Zooming Web Card */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <KineticWebCard
          src="whyrust/web_microsoft_msrc.png"
          sourceDomain="msrc.microsoft.com/blog"
          sourceTag="MSRC REPORT"
          width={890}
          height={375}
          enterFrame={4}
          durationFrames={scene.durationInFrames}
          zoomFrom={1.05}
          zoomTo={1.26}
          panYFrom={0}
          panYTo={-8}
          origin="35% 32%"
          tiltYStart={-8}
          tiltYEnd={3}
          borderColor="#EF4444"
          highlights={[{ xPct: 5, yPct: 37, wPct: 54, hPx: 42, color: "rgba(239,68,68,0.45)", atFrame: f70 }]}
        />
      </div>

      {/* Explosive 70% Metric Strip + Live RAM Heap Corruption Simulator */}
      <div style={{ marginTop: 20, background: "#1B1215", border: "2px solid #EF4444", borderRadius: 22, padding: "18px 22px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <StudioGlyph kind="ram" size={38} />
            <span style={{ fontSize: 23, fontWeight: 900, color: "#FCA5A5", fontFamily: "Consolas, monospace" }}>
              C / C++ MANUAL RAM HEAP
            </span>
          </div>
          <div
            style={{
              padding: "6px 20px",
              borderRadius: 12,
              background: "linear-gradient(135deg, #EF4444, #B91C1C)",
              color: "#FFFFFF",
              fontSize: 32,
              fontWeight: 900,
              transform: `scale(${bannerPop})`,
              boxShadow: "0 0 24px rgba(239,68,68,0.65)",
            }}
          >
            ~{cveVal}% LỖ HỔNG BỘ NHỚ
          </div>
        </div>

        {/* 8 Live Exploding RAM Blocks */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10 }}>
          {cells.map((c) => {
            const tripped = frame >= c.at;
            const shake = tripped && c.bad && frame < c.at + 10 ? Math.sin(frame * 2.4) * 4 : 0;
            return (
              <div
                key={c.addr}
                style={{
                  padding: "10px 8px",
                  borderRadius: 12,
                  background: tripped && c.bad ? "rgba(239,68,68,0.28)" : "#141418",
                  border: `2px solid ${tripped && c.bad ? "#EF4444" : "#27272A"}`,
                  textAlign: "center",
                  fontFamily: "Consolas, monospace",
                  transform: `translateX(${shake}px) scale(${tripped && c.bad ? 1.04 : 1})`,
                  boxShadow: tripped && c.bad ? "0 0 18px rgba(239,68,68,0.45)" : "none",
                }}
              >
                <div style={{ fontSize: 14, color: "#94A3B8" }}>{c.addr}</div>
                <div style={{ fontSize: 15, fontWeight: 900, color: tripped && c.bad ? "#FCA5A5" : "#56E6A5", marginTop: 3 }}>
                  {tripped ? c.tag : "ALLOC OK"}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* DuyGem Gliding Cleanly Along Open Lane Above Subtitle */}
      <DuyGemTeacher
        scale={0.46}
        showShadow={false}
        waypoints={[
          { frame: 0, x: 195, y: 805, mood: "shocked", alert: true, bubble: "70% lỗi bảo mật!" },
          { frame: f70 + 18, x: 520, y: 805, mood: "shocked", alert: true, bubble: "Tràn bộ nhớ C/C++!" },
          { frame: fCpp, x: 760, y: 805, mood: "searching", bubble: "Phải thay tận gốc!" },
        ]}
      />

      <Style2Subtitle words={scene.words} />
    </Style2MacDesktop>
  );
};

// SCENE 5 (Style 2 — MICROSOFT WINDOWS KERNEL RUST REWRITE): Real Register Article Zooming + Glowing Windows Kernel Layers!
export const Scene05MicrosoftWindows: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fHl = atWord(scene, "dừng", 0.24);
  const fWin = atWord(scene, "Windows", 0.48);
  const fAz = atWord(scene, "Azure", 0.72);

  const l1 = spring({ frame: frame - fWin, fps, config: { damping: 13, stiffness: 185 } });
  const l2 = spring({ frame: frame - (fWin + 14), fps, config: { damping: 13, stiffness: 185 } });
  const l3 = spring({ frame: frame - fAz, fps, config: { damping: 13, stiffness: 185 } });

  return (
    <Style2MacDesktop {...RUST_DESKTOP} activeDockIndex={2} activeTab={1} mascotMood="cool">
      <SfxCue name="tab_switch" from={0} volume={0.42} />
      <SfxCue name="card_pop_heavy" from={4} volume={0.44} />
      <SfxCue name="brush_stroke" from={fHl} volume={0.46} />
      <CascadePopSfx frames={[fWin, fWin + 14, fAz]} startIndex={1} volume={0.42} />
      <SfxCue name="success_chime" from={fAz + 12} volume={0.40} />

      {/* Real The Register Article Zooming Straight Into Microsoft Windows Kernel Rust Headline! */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <KineticWebCard
          src="whyrust/web_ms_windows_rust.png"
          sourceDomain="theregister.com · Microsoft Windows Kernel"
          sourceTag="WINDOWS BOOTING RUST"
          width={890}
          height={455}
          enterFrame={4}
          durationFrames={scene.durationInFrames}
          zoomFrom={1.06}
          zoomTo={1.32}
          panYFrom={0}
          panYTo={-10}
          origin="45% 42%"
          tiltYStart={10}
          tiltYEnd={-3}
          borderColor="#0284C7"
          highlights={[
            { xPct: 16, yPct: 37, wPct: 68, hPx: 30, color: "rgba(250, 204, 21, 0.55)", atFrame: fHl },
            { xPct: 16, yPct: 43, wPct: 26, hPx: 30, color: "rgba(249, 115, 22, 0.50)", atFrame: fHl + 12 },
          ]}
        />
      </div>

      {/* 3 Live Glowing Microsoft Rust Architecture Modules */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginTop: 22 }}>
        {[
          { kind: "windows" as const, t: "win32kbase_rs.sys", s: "Nhân Windows viết Rust", col: "#38BDF8", p: l1 },
          { kind: "rust" as const, t: "DirectWriteCore", s: "Tier-1 Official Language", col: "#F97316", p: l2 },
          { kind: "gpu" as const, t: "Azure Boost", s: "CTO Mark Russinovich", col: "#56E6A5", p: l3 },
        ].map((m) => (
          <div
            key={m.t}
            style={{
              background: "#1E1E26",
              border: `2px solid ${m.col}`,
              borderRadius: 20,
              padding: "16px 12px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              transform: `translateY(${interpolate(m.p, [0, 1], [30, 0])}px) scale(${m.p})`,
              opacity: m.p,
            }}
          >
            <StudioIconNode kind={m.kind} size={62} shape="squircle" badgeType="check" />
            <div style={{ fontSize: 19, fontWeight: 900, color: m.col, marginTop: 10, fontFamily: "Consolas, monospace" }}>{m.t}</div>
            <div style={{ fontSize: 15, color: "#CBD5E1", marginTop: 3 }}>{m.s}</div>
          </div>
        ))}
      </div>

      <DuyGemTeacher
        scale={0.46}
        showShadow={false}
        waypoints={[
          { frame: 0, x: 200, y: 805, mood: "shocked", bubble: "CTO Azure dừng C++ mới!" },
          { frame: fWin, x: 500, y: 805, mood: "cool", bubble: "Rust chạy thẳng nhân Windows!" },
          { frame: fAz, x: 760, y: 805, mood: "happy", bubble: "Azure & Win11 dùng thật!" },
        ]}
      />

      <Style2Subtitle words={scene.words} />
    </Style2MacDesktop>
  );
};

// SCENE 7 (Style 2 — RUST FOR LINUX KERNEL): Real `rust-for-linux.com` Tux+Rust Zoom + Live Kernel Commit Terminal!
export const Scene07RustForLinux: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fLinus = atWord(scene, "Linus", 0.34);
  const fDrv = atWord(scene, "GPU", 0.62);

  const lines = [
    { txt: "$ git log --grep='rust' linux-v6.12+ --oneline", col: "#FACC15", at: 10 },
    { txt: "+ drivers/gpu/nova-core/   (NVIDIA Rust GPU Driver)", col: "#56E6A5", at: fLinus },
    { txt: "+ drivers/block/rnull.rs   (NVMe & Android Binder Rust)", col: "#38BDF8", at: fDrv },
    { txt: "✓ 30+ NĂM CHỈ THUẦN C → RUST LÀ NGÔN NGỮ THỨ 2!", col: "#F97316", at: fDrv + 18 },
  ];

  return (
    <Style2MacDesktop {...RUST_DESKTOP} activeDockIndex={3} activeTab={1} mascotMood="cool">
      <SfxCue name="tab_switch" from={0} volume={0.42} />
      <SfxCue name="card_pop_heavy" from={4} volume={0.44} />
      <TypingSfx startFrame={10} charCount={44} charsPerFrame={2.6} tickEveryFrames={3} volume={0.24} endEnter={true} />
      <SfxCue name="wire_pulse" from={fLinus} volume={0.34} />
      <SfxCue name="impact_pill" from={fDrv + 18} volume={0.46} />

      {/* Real Rust-for-Linux Official Website Zooming & Panning Across Tux + Rust Gear + Kernel Subprojects! */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <KineticWebCard
          src="whyrust/screenshot_extra_4_desktop.png"
          sourceDomain="rust-for-linux.com"
          sourceTag="LINUX KERNEL v6.12+"
          width={890}
          height={440}
          enterFrame={4}
          durationFrames={scene.durationInFrames}
          zoomFrom={1.06}
          zoomTo={1.34}
          panXFrom={4}
          panXTo={-6}
          panYFrom={0}
          panYTo={-10}
          origin="25% 38%"
          tiltYStart={-12}
          tiltYEnd={4}
          borderColor="#F59E0B"
          spotlights={[
            { xPct: 5, yPct: 48, wPct: 24, hPct: 42, label: "NVMe · Binder · GPU!", color: "#F97316", atFrame: fDrv },
          ]}
        />
      </div>

      {/* Live Kernel Terminal Output */}
      <div style={{ marginTop: 20, background: "#111116", border: "2px solid rgba(245,158,11,0.45)", borderRadius: 20, padding: "18px 22px", fontFamily: "Consolas, monospace", fontSize: 21, lineHeight: 1.9 }}>
        {lines.map((ln, idx) => {
          if (frame < ln.at) return null;
          const n = Math.min(ln.txt.length, Math.floor((frame - ln.at) * 2.8));
          return (
            <div key={idx} style={{ color: ln.col, fontWeight: idx === 3 ? 900 : 700 }}>
              {ln.txt.slice(0, n)}
            </div>
          );
        })}
      </div>

      <DuyGemTeacher
        scale={0.46}
        showShadow={false}
        waypoints={[
          { frame: 0, x: 185, y: 800, mood: "searching", bubble: "30 năm Linux chỉ thuần C!" },
          { frame: fLinus, x: 500, y: 800, mood: "cool", bubble: "Linus chính thức mở cửa!" },
          { frame: fDrv, x: 760, y: 800, mood: "happy", bubble: "Driver GPU & NVMe bằng Rust!" },
        ]}
      />

      <Style2Subtitle words={scene.words} />
    </Style2MacDesktop>
  );
};

// SCENE 8 (Style 2 — BREAKTHROUGH BORROW CHECKER ENERGY SHIELD BATTLE + LIVE `rustc` TERMINAL)!
export const Scene08BorrowChecker: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fErr = atWord(scene, "chặn", 0.24);
  const fSpeed = atPct(scene, 0.30);
  const fNoGc = atWord(scene, "dọn rác", 0.76);

  const errPop = spring({ frame: frame - fErr, fps, config: { damping: 12, stiffness: 200 } });
  const shieldPop = spring({ frame: frame - (fErr + 6), fps, config: { damping: 12, stiffness: 190 } });
  const badgePop = spring({ frame: frame - fSpeed, fps, config: { damping: 13, stiffness: 190 } });

  // Animated red bug missiles flying left -> hitting the emerald Borrow Checker Shield and shattering!
  const bugs = [
    { name: "Use-After-Free", y: 60, offset: 0 },
    { name: "Buffer Overflow", y: 135, offset: 18 },
    { name: "Data Race", y: 210, offset: 36 },
  ];

  return (
    <Style2MacDesktop {...RUST_DESKTOP} activeDockIndex={1} activeTab={2} mascotMood="cool">
      <SfxCue name="tab_switch" from={0} volume={0.40} />
      <TypingSfx startFrame={6} charCount={48} charsPerFrame={2.8} tickEveryFrames={3} volume={0.24} endEnter={true} />
      <SfxCue name="lock_clack" from={fErr} volume={0.48} />
      <SfxCue name="impact_pill" from={fErr + 10} volume={0.46} />
      <SfxCue name="success_chime" from={fSpeed} volume={0.44} />

      {/* Top: Live `rustc` Compiler Catching Memory Bug AT COMPILE TIME */}
      <div style={{ background: "#111116", border: "2px solid #56E6A5", borderRadius: 22, padding: "18px 24px", fontFamily: "Consolas, monospace", fontSize: 21, lineHeight: 1.75 }}>
        <div style={{ color: "#94A3B8" }}>// main.rs — Rust Borrow Checker</div>
        <div style={{ color: "#E4E4E7" }}>let data = vec![1, 2, 3]; let moved = data;</div>
        <div style={{ color: "#FCA5A5" }}>println!(&quot;&#123;:?&#125;&quot;, data); <span style={{ color: "#EF4444" }}>// ← Use-After-Free!</span></div>
        <div
          style={{
            marginTop: 10,
            padding: "10px 16px",
            borderRadius: 12,
            background: "rgba(239,68,68,0.18)",
            border: "1.5px solid #EF4444",
            color: "#FCA5A5",
            fontWeight: 900,
            transform: `scale(${errPop})`,
            opacity: errPop,
          }}
        >
          error[E0382]: borrow of moved value: `data` — CHẶN NGAY LÚC COMPILE!
        </div>
      </div>

      {/* Middle: LIVE ANIMATED ENERGY SHIELD BATTLE (Red Bug Missiles Deflected by Emerald Borrow Checker!) */}
      <div
        style={{
          position: "relative",
          marginTop: 22,
          height: 295,
          borderRadius: 24,
          background: "linear-gradient(135deg, #090D16 0%, #0F172A 100%)",
          border: "2px solid rgba(56,189,248,0.4)",
          overflow: "hidden",
        }}
      >
        {/* Flying Red Bug Missiles Striking the Shield Cleanly at X=465 and Bouncing/Shattering */}
        {bugs.map((b) => {
          const cycle = ((frame + b.offset) % 52) / 52;
          const x = interpolate(cycle, [0, 0.72, 1], [18, 228, 198]);
          const op = cycle < 0.78 ? 1 : interpolate(cycle, [0.78, 1], [1, 0]);
          const hit = cycle > 0.68 && cycle < 0.86;
          return (
            <React.Fragment key={b.name}>
              <div
                style={{
                  position: "absolute",
                  left: x,
                  top: b.y,
                  padding: "8px 16px",
                  borderRadius: 999,
                  background: "linear-gradient(135deg, #EF4444, #991B1B)",
                  border: "2px solid #FCA5A5",
                  color: "#FFFFFF",
                  fontSize: 18,
                  fontWeight: 900,
                  fontFamily: "Consolas, monospace",
                  opacity: op,
                  boxShadow: "0 0 18px rgba(239,68,68,0.65)",
                }}
              >
                ☠ {b.name} →
              </div>
              {hit && (
                <div
                  style={{
                    position: "absolute",
                    left: 445,
                    top: b.y - 6,
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    border: "4px solid #56E6A5",
                    boxShadow: "0 0 28px #56E6A5",
                  }}
                />
              )}
            </React.Fragment>
          );
        })}

        {/* Glowing Emerald Borrow Checker Energy Barrier */}
        <div
          style={{
            position: "absolute",
            left: 465,
            top: 22,
            bottom: 22,
            width: 10,
            borderRadius: 8,
            background: "linear-gradient(180deg, #38BDF8, #56E6A5, #34D399)",
            boxShadow: "0 0 30px 6px rgba(86,230,165,0.75)",
            transform: `scaleY(${shieldPop})`,
          }}
        />

        {/* Protected Native Binary Zone on the Right */}
        <div
          style={{
            position: "absolute",
            right: 28,
            top: 38,
            width: 360,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            transform: `scale(${badgePop})`,
            opacity: badgePop,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, background: "#14241E", border: "2px solid #56E6A5", borderRadius: 18, padding: "14px 18px" }}>
            <StudioIconNode kind="shield" size={56} shape="squircle" />
            <div>
              <div style={{ fontSize: 22, fontWeight: 900, color: "#56E6A5" }}>BORROW CHECKER</div>
              <div style={{ fontSize: 16, color: "#D1FAE5" }}>0 Crash · 0 Memory Leak</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, background: "#172033", border: "2px solid #38BDF8", borderRadius: 18, padding: "14px 18px" }}>
            <StudioIconNode kind="gpu" size={56} shape="squircle" />
            <div>
              <div style={{ fontSize: 22, fontWeight: 900, color: "#38BDF8" }}>TỐC ĐỘ NGANG C++</div>
              <div style={{ fontSize: 16, color: "#BAE6FD" }}>0 Garbage Collector!</div>
            </div>
          </div>
        </div>
      </div>

      <DuyGemTeacher
        scale={0.46}
        showShadow={false}
        waypoints={[
          { frame: 0, x: 185, y: 795, mood: "searching", bubble: "Bí mật: Borrow Checker!" },
          { frame: fErr, x: 480, y: 795, mood: "cool", bubble: "Chặn lỗi ngay lúc compile!" },
          { frame: fNoGc, x: 760, y: 795, mood: "happy", bubble: "Không cần bộ dọn rác GC!" },
        ]}
      />

      <Style2Subtitle words={scene.words} />
    </Style2MacDesktop>
  );
};

// SCENE 9 (Style 2 — DISCORD REAL VIETNAMESE BLOG + ACTUAL GO GC SPIKES VS RUST FLATLINE BENCHMARK GRAPH ZOOM!)
export const Scene09DiscordLatency: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fChart = atWord(scene, "giật lag", 0.34);
  const fFlat = atWord(scene, "phẳng lì", 0.72);
  const flatPop = spring({ frame: frame - fFlat, fps, config: { damping: 12, stiffness: 200 } });

  return (
    <Style2MacDesktop {...RUST_DESKTOP} activeDockIndex={1} activeTab={3} mascotMood="cool">
      <SfxCue name="tab_switch" from={0} volume={0.42} />
      <SfxCue name="card_pop" from={4} volume={0.40} />
      <SfxCue name="whoosh_zoom" from={fChart} volume={0.42} />
      <SfxCue name="impact_pill" from={fFlat} volume={0.48} />
      <SfxCue name="sparkle_ding" from={fFlat + 14} volume={0.40} />

      {/* Top: Discord's ACTUAL Vietnamese Engineering Blog Zooming Directly on the Vietnamese Headline! */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <KineticWebCard
          src="whyrust/web_discord_go_rust.png"
          sourceDomain="discord.com/blog/why-discord-is-switching-from-go-to-rust"
          sourceTag="DISCORD ENGINEERING"
          width={890}
          height={295}
          enterFrame={4}
          durationFrames={scene.durationInFrames}
          objectPosition="50% 92%"
          zoomFrom={1.03}
          zoomTo={1.16}
          panYFrom={0}
          panYTo={-5}
          origin="50% 72%"
          tiltYStart={-8}
          tiltYEnd={3}
          borderColor="#5865F2"
          highlights={[{ xPct: 14, yPct: 68, wPct: 72, hPx: 34, color: "rgba(250,204,21,0.52)", atFrame: 16 }]}
        />
      </div>

      {/* Bottom: DISCORD'S WORLD-FAMOUS REAL GO-VS-RUST LATENCY SPIKE BENCHMARK CHART WITH AGGRESSIVE ZOOM & SPOTLIGHT! */}
      <div style={{ display: "flex", justifyContent: "center", marginTop: 16 }}>
        <KineticWebCard
          src="whyrust/discord_charts_10.png"
          sourceDomain="Discord Read States · Live Production Telemetry"
          sourceTag="GO (TÍM) vs RUST (XANH)"
          width={890}
          height={385}
          enterFrame={Math.max(10, fChart - 12)}
          durationFrames={scene.durationInFrames}
          zoomFrom={1.05}
          zoomTo={1.30}
          panXFrom={4}
          panXTo={-6}
          panYFrom={0}
          panYTo={-6}
          origin="72% 40%"
          tiltYStart={10}
          tiltYEnd={-3}
          borderColor="#38BDF8"
          spotlights={[
            { xPct: 50, yPct: 14, wPct: 46, hPct: 36, label: "× Go GC giật đỉnh mỗi 2 phút!", color: "#EF4444", atFrame: fChart },
            { xPct: 50, yPct: 36, wPct: 46, hPct: 16, label: "✓ RUST PHẲNG LÌ 0 SPIKE!", color: "#10B981", atFrame: fFlat },
          ]}
        />
      </div>

      <DuyGemTeacher
        scale={0.44}
        showShadow={false}
        waypoints={[
          { frame: 0, x: 185, y: 815, mood: "searching", bubble: "Blog kỹ thuật thật Discord!" },
          { frame: fChart, x: 495, y: 815, mood: "shocked", alert: true, bubble: "Đỉnh tím Go GC giật liên tục!" },
          { frame: fFlat, x: 765, y: 815, mood: "happy", bubble: "Đổi Rust → Phẳng lì luôn!" },
        ]}
      />

      {/* Crisp Floating Comparison Badge */}
      <div
        style={{
          position: "absolute",
          top: 318,
          right: 48,
          padding: "8px 18px",
          borderRadius: 12,
          background: "#10B981",
          color: "#09090B",
          fontSize: 21,
          fontWeight: 900,
          boxShadow: "0 10px 26px rgba(16,185,129,0.5)",
          transform: `scale(${flatPop})`,
          opacity: flatPop,
          zIndex: 55,
        }}
      >
        ✓ ZERO GC SPIKES!
      </div>

      <Style2Subtitle words={scene.words} />
    </Style2MacDesktop>
  );
};

// SCENE 10 (Style 2 — CLOUDFLARE PINGORA): Real Blog Zoom + Real NGINX→Pingora Architecture + Explosive -70% CPU & -67% RAM Race Bars!
export const Scene10CloudflarePingora: React.FC<{ scene: SceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fTril = atWord(scene, "1 nghìn tỷ", 0.32);
  const fCpu = atWord(scene, "70", 0.56);
  const fRam = atWord(scene, "67", 0.72);

  const cpuW = interpolate(frame, [fCpu, fCpu + 32], [100, 30], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ramW = interpolate(frame, [fRam, fRam + 32], [100, 33], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const trilPop = spring({ frame: frame - fTril, fps, config: { damping: 12, stiffness: 195 } });

  return (
    <Style2MacDesktop {...RUST_DESKTOP} activeDockIndex={1} activeTab={3} mascotMood="cool">
      <SfxCue name="tab_switch" from={0} volume={0.42} />
      <SfxCue name="card_pop_heavy" from={4} volume={0.44} />
      <SfxCue name="impact_pill" from={fTril} volume={0.46} />
      <SfxCue name="meter_rev" from={fCpu} volume={0.36} />
      <SfxCue name="success_chime" from={fRam + 16} volume={0.44} />

      {/* Top Row: Cloudflare Pingora Real Blog + Real Pingora Architecture Diagram Side-by-Side Zooming! */}
      <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
        <KineticWebCard
          src="whyrust/web_cloudflare_pingora.png"
          sourceDomain="blog.cloudflare.com"
          sourceTag="PINGORA RUST"
          width={450}
          height={370}
          enterFrame={4}
          durationFrames={scene.durationInFrames}
          zoomFrom={1.08}
          zoomTo={1.30}
          origin="50% 35%"
          tiltYStart={-12}
          tiltYEnd={3}
          borderColor="#F97316"
          highlights={[{ xPct: 24, yPct: 30, wPct: 54, hPx: 26, color: "rgba(249,115,22,0.48)", atFrame: 16 }]}
        />
        <KineticWebCard
          src="whyrust/pingora_charts_07.png"
          sourceDomain="Pingora Shared Pool"
          sourceTag="THAY NGINX"
          width={420}
          height={370}
          enterFrame={14}
          durationFrames={scene.durationInFrames}
          zoomFrom={1.03}
          zoomTo={1.20}
          origin="50% 50%"
          tiltYStart={12}
          tiltYEnd={-3}
          borderColor="#38BDF8"
        />
      </div>

      {/* Explosive 1 Trillion Requests Banner + Live Shrinking -70% CPU & -67% RAM Race Bars! */}
      <div style={{ marginTop: 18, background: "#1B1B22", border: "2px solid #F97316", borderRadius: 24, padding: "18px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <span style={{ fontSize: 23, fontWeight: 900, color: "#FFFFFF" }}>CLOUDFLARE PINGORA (RUST)</span>
          <span
            style={{
              padding: "6px 18px",
              borderRadius: 999,
              background: "linear-gradient(135deg, #F97316, #EA580C)",
              color: "#FFFFFF",
              fontSize: 21,
              fontWeight: 900,
              transform: `scale(${trilPop})`,
            }}
          >
            ⚡ 1+ NGHÌN TỶ REQUEST / NGÀY
          </span>
        </div>

        {/* CPU Bar Shrinking 100% -> 30% (-70% CPU!) */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Consolas, monospace", fontSize: 21, fontWeight: 900, marginBottom: 6 }}>
            <span style={{ color: "#CBD5E1" }}>CPU USAGE (vs NGINX)</span>
            <span style={{ color: "#56E6A5" }}>GIẢM 70% CPU!</span>
          </div>
          <div style={{ height: 26, borderRadius: 13, background: "#111115", overflow: "hidden" }}>
            <div style={{ width: `${cpuW}%`, height: "100%", borderRadius: 13, background: cpuW < 60 ? "linear-gradient(90deg, #10B981, #56E6A5)" : "linear-gradient(90deg, #F97316, #EF4444)" }} />
          </div>
        </div>

        {/* RAM Bar Shrinking 100% -> 33% (-67% RAM!) */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Consolas, monospace", fontSize: 21, fontWeight: 900, marginBottom: 6 }}>
            <span style={{ color: "#CBD5E1" }}>MEMORY USAGE (vs NGINX)</span>
            <span style={{ color: "#38BDF8" }}>GIẢM 67% RAM!</span>
          </div>
          <div style={{ height: 26, borderRadius: 13, background: "#111115", overflow: "hidden" }}>
            <div style={{ width: `${ramW}%`, height: "100%", borderRadius: 13, background: ramW < 60 ? "linear-gradient(90deg, #2563EB, #38BDF8)" : "linear-gradient(90deg, #F97316, #EF4444)" }} />
          </div>
        </div>
      </div>

      <DuyGemTeacher
        scale={0.45}
        showShadow={false}
        waypoints={[
          { frame: 0, x: 185, y: 795, mood: "cool", bubble: "Cloudflare thay luôn NGINX!" },
          { frame: fCpu, x: 500, y: 795, mood: "happy", bubble: "Giảm ngay 70% CPU!" },
          { frame: fRam, x: 765, y: 795, mood: "happy", bubble: "Tiết kiệm 67% RAM!" },
        ]}
      />

      <Style2Subtitle words={scene.words} />
    </Style2MacDesktop>
  );
};
