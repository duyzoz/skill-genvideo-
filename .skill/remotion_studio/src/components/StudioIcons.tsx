import React from "react";
import { Img, staticFile } from "remotion";
import { Cpu, MemoryStick } from "lucide-react";

export type StudioIconKind =
  | "gemini"
  | "electron"
  | "chrome"
  | "linux"
  | "github"
  | "rust"
  | "qt"
  | "gpu"
  | "ram"
  | "terminal"
  | "json"
  | "cabi"
  | "av1"
  | "mkv"
  | "windows"
  | "macos"
  | "steamdeck"
  | "android"
  | "ios"
  | "switch"
  | "steam"
  | "epic"
  | "gog"
  | "nvidia"
  | "cmake"
  | "star"
  | "download"
  | "custom"
  | "shield"
  | "globe"
  | "code";

interface IconTheme {
  bg: string;
  ring: string;
  glow: string;
}

const THEMES: Record<StudioIconKind, IconTheme> = {
  gemini: { bg: "linear-gradient(145deg, #EFF6FF 0%, #EDE9FE 100%)", ring: "#6366F1", glow: "rgba(99,102,241,0.34)" },
  electron: { bg: "linear-gradient(145deg, #E0F7FA 0%, #BAE6FD 100%)", ring: "#38BDF8", glow: "rgba(56,189,248,0.28)" },
  chrome: { bg: "linear-gradient(145deg, #FFFFFF 0%, #F1F5F9 100%)", ring: "#3B82F6", glow: "rgba(59,130,246,0.24)" },
  linux: { bg: "linear-gradient(145deg, #FEF9C3 0%, #FDE68A 100%)", ring: "#F59E0B", glow: "rgba(245,158,11,0.28)" },
  github: { bg: "linear-gradient(145deg, #27272A 0%, #09090B 100%)", ring: "#52525B", glow: "rgba(15,23,42,0.34)" },
  rust: { bg: "linear-gradient(145deg, #FFEDD5 0%, #FDBA74 100%)", ring: "#F97316", glow: "rgba(249,115,22,0.32)" },
  qt: { bg: "linear-gradient(145deg, #DCFCE7 0%, #86EFAC 100%)", ring: "#22C55E", glow: "rgba(34,197,94,0.32)" },
  gpu: { bg: "linear-gradient(145deg, #1E293B 0%, #0F172A 100%)", ring: "#76B900", glow: "rgba(118,185,0,0.36)" },
  ram: { bg: "linear-gradient(145deg, #FEE2E2 0%, #FECACA 100%)", ring: "#EF4444", glow: "rgba(239,68,68,0.32)" },
  terminal: { bg: "linear-gradient(145deg, #27272A 0%, #111114 100%)", ring: "#56E6A5", glow: "rgba(86,230,165,0.25)" },
  json: { bg: "linear-gradient(145deg, #422006 0%, #1C1917 100%)", ring: "#FACC15", glow: "rgba(250,204,21,0.30)" },
  cabi: { bg: "linear-gradient(145deg, #083344 0%, #0F172A 100%)", ring: "#38BDF8", glow: "rgba(56,189,248,0.34)" },
  av1: { bg: "linear-gradient(145deg, #064E3B 0%, #022C22 100%)", ring: "#34D399", glow: "rgba(52,211,153,0.35)" },
  mkv: { bg: "linear-gradient(145deg, #451A03 0%, #1C1917 100%)", ring: "#F59E0B", glow: "rgba(245,158,11,0.34)" },
  windows: { bg: "linear-gradient(145deg, #E0F2FE 0%, #BAE6FD 100%)", ring: "#0284C7", glow: "rgba(2,132,199,0.28)" },
  macos: { bg: "linear-gradient(145deg, #F8FAFC 0%, #E2E8F0 100%)", ring: "#64748B", glow: "rgba(71,85,105,0.24)" },
  steamdeck: { bg: "linear-gradient(145deg, #1E3A8A 0%, #172554 100%)", ring: "#60A5FA", glow: "rgba(59,130,246,0.35)" },
  android: { bg: "linear-gradient(145deg, #DCFCE7 0%, #BBF7D0 100%)", ring: "#16A34A", glow: "rgba(22,163,74,0.28)" },
  ios: { bg: "linear-gradient(145deg, #EFF6FF 0%, #DBEAFE 100%)", ring: "#2563EB", glow: "rgba(37,99,235,0.28)" },
  switch: { bg: "linear-gradient(145deg, #FEF2F2 0%, #EFF6FF 100%)", ring: "#EF4444", glow: "rgba(239,68,68,0.28)" },
  steam: { bg: "linear-gradient(145deg, #1E3A8A 0%, #0F172A 100%)", ring: "#38BDF8", glow: "rgba(56,189,248,0.30)" },
  epic: { bg: "linear-gradient(145deg, #27272A 0%, #18181B 100%)", ring: "#A1A1AA", glow: "rgba(161,161,170,0.25)" },
  gog: { bg: "linear-gradient(145deg, #4C1D95 0%, #2E1065 100%)", ring: "#A78BFA", glow: "rgba(167,139,250,0.32)" },
  nvidia: { bg: "linear-gradient(145deg, #1A2E05 0%, #0A1402 100%)", ring: "#76B900", glow: "rgba(118,185,0,0.34)" },
  cmake: { bg: "linear-gradient(145deg, #EFF6FF 0%, #E0E7FF 100%)", ring: "#3B82F6", glow: "rgba(59,130,246,0.28)" },
  star: { bg: "linear-gradient(145deg, #FEF9C3 0%, #FDE047 100%)", ring: "#EAB308", glow: "rgba(234,179,8,0.35)" },
  download: { bg: "linear-gradient(145deg, #D1FAE5 0%, #6EE7B7 100%)", ring: "#10B981", glow: "rgba(16,185,129,0.35)" },
  custom: { bg: "linear-gradient(145deg, #FFFFFF 0%, #ECFDF5 100%)", ring: "#10B981", glow: "rgba(16,185,129,0.30)" },
  shield: { bg: "linear-gradient(145deg, #ECFDF5 0%, #A7F3D0 100%)", ring: "#059669", glow: "rgba(5,150,105,0.30)" },
  globe: { bg: "linear-gradient(145deg, #E0F2FE 0%, #C7D2FE 100%)", ring: "#4F46E5", glow: "rgba(79,70,229,0.30)" },
  code: { bg: "linear-gradient(145deg, #1E1B4B 0%, #0F172A 100%)", ring: "#818CF8", glow: "rgba(129,140,248,0.34)" },
};

// Rich Multi-Color Bespoke SVG Artwork (100% self-contained & project-agnostic!)
export const StudioGlyph: React.FC<{
  kind: StudioIconKind;
  size: number;
  customImageSrc?: string;
}> = ({ kind, size, customImageSrc }) => {
  switch (kind) {
    case "gemini":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <defs>
            <linearGradient id="gmG" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#4285F4" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <path d="M32 4 C34.5 21.5 42.5 29.5 60 32 C42.5 34.5 34.5 42.5 32 60 C29.5 42.5 21.5 34.5 4 32 C21.5 29.5 29.5 21.5 32 4 Z" fill="url(#gmG)" />
          <path d="M32 15 C33.5 24.5 39.5 30.5 49 32 C39.5 33.5 33.5 39.5 32 49 C30.5 39.5 24.5 33.5 15 32 C24.5 30.5 30.5 24.5 32 15 Z" fill="rgba(255,255,255,0.45)" />
        </svg>
      );

    case "chrome":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <defs>
            <linearGradient id="chrR" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FF5252" /><stop offset="100%" stopColor="#DC2626" /></linearGradient>
            <linearGradient id="chrG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#4ADE80" /><stop offset="100%" stopColor="#16A34A" /></linearGradient>
            <linearGradient id="chrY" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FDE047" /><stop offset="100%" stopColor="#EAB308" /></linearGradient>
            <linearGradient id="chrB" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#60A5FA" /><stop offset="100%" stopColor="#2563EB" /></linearGradient>
          </defs>
          <path d="M32 6 A26 26 0 0 1 54.5 19 H32 A13 13 0 0 0 20.7 25.5 L9.5 19 A26 26 0 0 1 32 6Z" fill="url(#chrR)" />
          <path d="M9.5 19 L20.7 25.5 A13 13 0 0 0 32 45 L26 57.3 A26 26 0 0 1 9.5 19Z" fill="url(#chrG)" />
          <path d="M54.5 19 A26 26 0 0 1 26 57.3 L32 45 A13 13 0 0 0 43.3 25.5 L32 19 Z" fill="url(#chrY)" />
          <circle cx="32" cy="32" r="13.5" fill="#FFFFFF" />
          <circle cx="32" cy="32" r="10.2" fill="url(#chrB)" />
          <ellipse cx="29.5" cy="28.5" rx="4" ry="2.3" fill="rgba(255,255,255,0.45)" transform="rotate(-20 29.5 28.5)" />
        </svg>
      );

    case "electron":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <defs>
            <radialGradient id="elCore" cx="35%" cy="35%" r="65%"><stop offset="0%" stopColor="#67E8F9" /><stop offset="100%" stopColor="#0284C7" /></radialGradient>
          </defs>
          <ellipse cx="32" cy="32" rx="25" ry="10.5" fill="none" stroke="#0284C7" strokeWidth="3.2" transform="rotate(30 32 32)" />
          <ellipse cx="32" cy="32" rx="25" ry="10.5" fill="none" stroke="#0EA5E9" strokeWidth="3.2" transform="rotate(-30 32 32)" />
          <ellipse cx="32" cy="32" rx="25" ry="10.5" fill="none" stroke="#38BDF8" strokeWidth="3.2" transform="rotate(90 32 32)" />
          <circle cx="32" cy="32" r="6.8" fill="url(#elCore)" />
          <circle cx="52" cy="20" r="3.8" fill="#0284C7" />
          <circle cx="12" cy="20" r="3.8" fill="#0EA5E9" />
          <circle cx="32" cy="56" r="3.8" fill="#38BDF8" />
        </svg>
      );

    case "linux":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          {/* Rich Multi-Color Tux Penguin */}
          <ellipse cx="32" cy="35" rx="18" ry="22" fill="#18181B" />
          <ellipse cx="32" cy="21" rx="13.5" ry="13" fill="#18181B" />
          <ellipse cx="32" cy="40" rx="12" ry="14.5" fill="#FFFFFF" />
          {/* Flippers */}
          <ellipse cx="14" cy="36" rx="5" ry="11" fill="#27272A" transform="rotate(16 14 36)" />
          <ellipse cx="50" cy="36" rx="5" ry="11" fill="#27272A" transform="rotate(-16 50 36)" />
          {/* Eyes */}
          <ellipse cx="26.5" cy="19.5" rx="3.4" ry="4.2" fill="#FFFFFF" />
          <ellipse cx="37.5" cy="19.5" rx="3.4" ry="4.2" fill="#FFFFFF" />
          <circle cx="27.3" cy="20" r="1.8" fill="#0F172A" />
          <circle cx="36.7" cy="20" r="1.8" fill="#0F172A" />
          <circle cx="28" cy="19.2" r="0.7" fill="#FFFFFF" />
          <circle cx="37.4" cy="19.2" r="0.7" fill="#FFFFFF" />
          {/* Golden Beak */}
          <path d="M25.5 25 Q32 22 38.5 25 Q32 31.5 25.5 25 Z" fill="#F59E0B" stroke="#D97706" strokeWidth="1" />
          {/* Golden Feet */}
          <ellipse cx="22.5" cy="54.5" rx="7.5" ry="4.2" fill="#F59E0B" stroke="#D97706" strokeWidth="1.2" />
          <ellipse cx="41.5" cy="54.5" rx="7.5" ry="4.2" fill="#F59E0B" stroke="#D97706" strokeWidth="1.2" />
        </svg>
      );

    case "windows":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <defs>
            <linearGradient id="win11" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#38BDF8" /><stop offset="100%" stopColor="#0284C7" /></linearGradient>
          </defs>
          <rect x="8" y="8" width="22" height="22" rx="4" fill="url(#win11)" />
          <rect x="34" y="8" width="22" height="22" rx="4" fill="url(#win11)" opacity="0.92" />
          <rect x="8" y="34" width="22" height="22" rx="4" fill="url(#win11)" opacity="0.88" />
          <rect x="34" y="34" width="22" height="22" rx="4" fill="#0369A1" />
          <rect x="10" y="10" width="18" height="4" rx="2" fill="rgba(255,255,255,0.35)" />
          <rect x="36" y="10" width="18" height="4" rx="2" fill="rgba(255,255,255,0.28)" />
        </svg>
      );

    case "macos":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <defs>
            <linearGradient id="apGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#475569" /><stop offset="100%" stopColor="#0F172A" /></linearGradient>
          </defs>
          <path
            d="M42.8 33.8c-.07-6.3 5.15-9.35 5.38-9.5-2.94-4.3-7.5-4.88-9.12-4.95-3.84-.39-7.56 2.29-9.52 2.29-1.99 0-5-2.24-8.24-2.18-4.22.06-8.14 2.47-10.31 6.26-4.44 7.7-1.13 19.06 3.15 25.3 2.11 3.06 4.61 6.49 7.89 6.37 3.18-.13 4.38-2.04 8.21-2.04 3.82 0 4.92 2.04 8.24 1.97 3.43-.06 5.58-3.1 7.66-6.17 2.44-3.54 3.43-6.98 3.48-7.16-.08-.03-6.66-2.56-6.72-10.19zM36.5 15.1c1.73-2.12 2.91-5.04 2.59-7.97-2.5.1-5.58 1.68-7.36 3.78-1.59 1.84-2.99 4.83-2.62 7.69 2.8.22 5.65-1.42 7.39-3.5z"
            fill="url(#apGrad)"
          />
        </svg>
      );

    case "android":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <defs>
            <linearGradient id="andG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4ADE80" /><stop offset="100%" stopColor="#16A34A" /></linearGradient>
          </defs>
          <line x1="20" y1="18" x2="14" y2="9" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="44" y1="18" x2="50" y2="9" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M12 36 C12 21 21 15 32 15 C43 15 52 21 52 36 Z" fill="url(#andG)" />
          <rect x="12" y="39" width="40" height="14" rx="5" fill="#15803D" />
          <circle cx="23.5" cy="27" r="3" fill="#FFFFFF" />
          <circle cx="40.5" cy="27" r="3" fill="#FFFFFF" />
        </svg>
      );

    case "ios":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <defs>
            <linearGradient id="iosB" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#38BDF8" /><stop offset="100%" stopColor="#2563EB" /></linearGradient>
          </defs>
          <rect x="8" y="8" width="48" height="48" rx="14" fill="url(#iosB)" />
          <path d="M32 17 L20 42 M32 17 L44 42 M19 36 H45" stroke="#FFFFFF" strokeWidth="4.8" strokeLinecap="round" />
          <rect x="14" y="11" width="36" height="5" rx="2.5" fill="rgba(255,255,255,0.28)" />
        </svg>
      );

    case "switch":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          {/* Authentic Dual-Color Neon Blue & Neon Red Nintendo Switch Joy-Cons */}
          <defs>
            <linearGradient id="swL" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#38BDF8" /><stop offset="100%" stopColor="#0284C7" /></linearGradient>
            <linearGradient id="swR" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FB7185" /><stop offset="100%" stopColor="#E11D48" /></linearGradient>
          </defs>
          <path d="M29 10 H19 C12.4 10 8 14.5 8 21 V43 C8 49.5 12.4 54 19 54 H29 Z" fill="url(#swL)" />
          <path d="M35 10 H45 C51.6 10 56 14.5 56 21 V43 C56 49.5 51.6 54 45 54 H35 Z" fill="url(#swR)" />
          <circle cx="19" cy="24" r="4.5" fill="#FFFFFF" />
          <circle cx="19" cy="24" r="2.2" fill="#0369A1" />
          <circle cx="19" cy="40" r="2" fill="rgba(255,255,255,0.8)" />
          <circle cx="15" cy="40" r="1.4" fill="rgba(255,255,255,0.6)" />
          <circle cx="23" cy="40" r="1.4" fill="rgba(255,255,255,0.6)" />
          <circle cx="45" cy="39" r="4.5" fill="#FFFFFF" />
          <circle cx="45" cy="39" r="2.2" fill="#9F1239" />
          <circle cx="45" cy="21" r="1.8" fill="rgba(255,255,255,0.85)" />
          <circle cx="45" cy="27" r="1.8" fill="rgba(255,255,255,0.85)" />
          <circle cx="42" cy="24" r="1.8" fill="rgba(255,255,255,0.85)" />
          <circle cx="48" cy="24" r="1.8" fill="rgba(255,255,255,0.85)" />
        </svg>
      );

    case "steamdeck":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <defs>
            <linearGradient id="sdScreen" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#10B981" /><stop offset="100%" stopColor="#0EA5E9" /></linearGradient>
          </defs>
          {/* Detailed Handheld Console Chassis */}
          <rect x="4" y="16" width="56" height="32" rx="11" fill="#18181B" stroke="#3F3F46" strokeWidth="2" />
          <rect x="17" y="20" width="30" height="24" rx="4" fill="url(#sdScreen)" />
          {/* Live wave inside screen */}
          <path d="M20 35 L25 30 L30 33 L36 25 L44 29" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Joysticks & Controls */}
          <circle cx="11" cy="26" r="3.3" fill="#52525B" stroke="#94A3B8" strokeWidth="1.2" />
          <circle cx="53" cy="26" r="3.3" fill="#52525B" stroke="#94A3B8" strokeWidth="1.2" />
          <rect x="8.5" y="34" width="5" height="5" rx="1" fill="#3F3F46" />
          <rect x="50.5" y="34" width="5" height="5" rx="1" fill="#3F3F46" />
          <circle cx="51" cy="21" r="1.2" fill="#38BDF8" />
          <circle cx="55" cy="21" r="1.2" fill="#FACC15" />
        </svg>
      );

    case "rust":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <defs>
            <linearGradient id="rsGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FB923C" /><stop offset="100%" stopColor="#C2410C" /></linearGradient>
          </defs>
          {/* Metallic Beveled Rust Gear */}
          <g fill="url(#rsGrad)">
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <rect key={deg} x="28.5" y="4" width="7" height="10" rx="2" transform={`rotate(${deg} 32 32)`} />
            ))}
          </g>
          <circle cx="32" cy="32" r="21" fill="url(#rsGrad)" />
          <circle cx="32" cy="32" r="14.5" fill="#FFF7ED" />
          {/* Bold Stylized R */}
          <path d="M24 41 V23 H34 C38.5 23 41 25.3 41 29 C41 31.8 39.2 33.8 36.2 34.4 L41.5 41 H35.5 L31.2 35 H29 V41 Z M29 27.5 V31.2 H33.4 C35.1 31.2 36 30.4 36 29.3 C36 28.2 35.1 27.5 33.4 27.5 Z" fill="#9A3412" />
        </svg>
      );

    case "qt":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <defs>
            <linearGradient id="qtG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#4ADE80" /><stop offset="100%" stopColor="#15803D" /></linearGradient>
          </defs>
          <path d="M12 18 L20 10 H54 V46 L46 54 H10 V18 Z" fill="url(#qtG)" />
          <path d="M12 18 L20 10 H54 V20 H10 Z" fill="rgba(255,255,255,0.18)" />
          <text x="32" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="26" fontWeight="900" fontFamily="'Segoe UI', sans-serif">Qt</text>
        </svg>
      );

    case "gpu":
      return <Cpu size={size} color="#A3E635" strokeWidth={2.2} />;

    case "ram":
      return <MemoryStick size={size} color="#DC2626" strokeWidth={2.2} />;

    case "terminal":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <rect x="7" y="11" width="50" height="42" rx="10" fill="#18181B" stroke="#3F3F46" strokeWidth="2.2" />
          <circle cx="16" cy="19" r="2.2" fill="#EF4444" />
          <circle cx="23" cy="19" r="2.2" fill="#FACC15" />
          <circle cx="30" cy="19" r="2.2" fill="#22C55E" />
          <path d="M16 32 L25 38 L16 44" fill="none" stroke="#56E6A5" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="29" y1="44" x2="43" y2="44" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case "json":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <path d="M24 14 C18 14 17 18 17 24 C17 28 14 30 11 32 C14 34 17 36 17 40 C17 46 18 50 24 50" fill="none" stroke="#FACC15" strokeWidth="4.8" strokeLinecap="round" />
          <path d="M40 14 C46 14 47 18 47 24 C47 28 50 30 53 32 C50 34 47 36 47 40 C47 46 46 50 40 50" fill="none" stroke="#FACC15" strokeWidth="4.8" strokeLinecap="round" />
          <circle cx="27" cy="32" r="3" fill="#FEF08A" />
          <circle cx="37" cy="32" r="3" fill="#FEF08A" />
        </svg>
      );

    case "cabi":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <rect x="10" y="18" width="44" height="28" rx="7" fill="#0EA5E9" fillOpacity="0.2" stroke="#38BDF8" strokeWidth="3" />
          <path d="M22 28 L16 32 L22 36 M42 28 L48 32 L42 36 M35 24 L29 40" fill="none" stroke="#56E6A5" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "av1":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <defs>
            <linearGradient id="avG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#34D399" /><stop offset="100%" stopColor="#059669" /></linearGradient>
          </defs>
          <rect x="8" y="14" width="48" height="36" rx="9" fill="url(#avG)" />
          <polygon points="26,23 42,32 26,41" fill="#FFFFFF" />
          <rect x="12" y="17" width="40" height="4" rx="2" fill="rgba(255,255,255,0.28)" />
        </svg>
      );

    case "mkv":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <rect x="8" y="14" width="48" height="36" rx="8" fill="#F59E0B" />
          <rect x="8" y="14" width="48" height="10" rx="4" fill="#B45309" />
          <line x1="18" y1="14" x2="24" y2="24" stroke="#FEF3C7" strokeWidth="3" />
          <line x1="30" y1="14" x2="36" y2="24" stroke="#FEF3C7" strokeWidth="3" />
          <line x1="42" y1="14" x2="48" y2="24" stroke="#FEF3C7" strokeWidth="3" />
          <circle cx="32" cy="37" r="7.5" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2.5" />
        </svg>
      );

    case "star":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <defs>
            <linearGradient id="stG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FDE047" /><stop offset="100%" stopColor="#D97706" /></linearGradient>
          </defs>
          <path d="M32 6 L39.8 22.2 L57.6 24.6 L44.6 37 L47.8 54.6 L32 46.1 L16.2 54.6 L19.4 37 L6.4 24.6 L24.2 22.2 Z" fill="url(#stG)" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );

    case "download":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <defs>
            <linearGradient id="dlG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#34D399" /><stop offset="100%" stopColor="#059669" /></linearGradient>
          </defs>
          <path d="M32 10 V40 M19 29 L32 42 L45 29" fill="none" stroke="url(#dlG)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 46 V52 H52 V46" fill="none" stroke="#047857" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "cmake":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <polygon points="32,8 56,52 34,42" fill="#EF4444" />
          <polygon points="32,8 8,52 34,34" fill="#2563EB" />
          <polygon points="8,52 56,52 34,42" fill="#22C55E" />
        </svg>
      );

    case "custom":
      return customImageSrc ? (
        <Img src={staticFile(customImageSrc)} style={{ width: size, height: "auto", objectFit: "contain" }} />
      ) : (
        <StudioGlyph kind="gemini" size={size} />
      );

    case "github":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="#FFFFFF">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      );

    case "steam":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="#FFFFFF">
          <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0z" />
        </svg>
      );

    case "epic":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="#FFFFFF">
          <path d="M4.5 2h15c1.1 0 2 .9 2 2v13.5l-9.5 4.5-9.5-4.5V4c0-1.1.9-2 2-2zm2.8 4v9.5h9.4v-2.2h-6.6v-1.6h5.5V9.5h-5.5V8.2h6.6V6H7.3z" />
        </svg>
      );

    case "gog":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <rect x="8" y="8" width="48" height="48" rx="14" fill="#7C3AED" />
          <text x="32" y="40" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900" fontFamily="'Segoe UI', sans-serif">GOG</text>
        </svg>
      );

    case "nvidia":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <rect x="6" y="12" width="52" height="40" rx="10" fill="#76B900" />
          <path d="M16 32 C22 22 36 20 46 28 C38 36 26 38 16 32 Z" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="31" cy="30" r="5" fill="#FFFFFF" />
        </svg>
      );

    case "globe":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="32" r="24" stroke="#4F46E5" strokeWidth="4" fill="#EFF6FF" />
          <ellipse cx="32" cy="32" rx="11" ry="24" stroke="#4F46E5" strokeWidth="3.5" />
          <line x1="8" y1="32" x2="56" y2="32" stroke="#4F46E5" strokeWidth="3.5" />
          <path d="M13 20 Q32 25 51 20 M13 44 Q32 39 51 44" stroke="#6366F1" strokeWidth="3" />
        </svg>
      );

    case "code":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <path d="M22 18 L8 32 L22 46 M42 18 L56 32 L42 46 M36 14 L28 50" stroke="#818CF8" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "shield":
      return (
        <svg width={size} height={size} viewBox="0 0 64 64">
          <defs>
            <linearGradient id="shG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#34D399" /><stop offset="100%" stopColor="#059669" /></linearGradient>
          </defs>
          <path d="M32 6 L52 14 V30 C52 44 43 53 32 58 C21 53 12 44 12 30 V14 Z" fill="url(#shG)" />
          <path d="M22 32 L29 39 L43 24" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
};

// Crisp Vector Mini Status Badge (Padlock, Checkmark, X, Alert — NEVER plain text ASCII!)
const VectorMiniBadge: React.FC<{ type: "lock" | "x" | "check" | "warn" }> = ({ type }) => {
  const bg =
    type === "check"
      ? "linear-gradient(145deg, #34D399, #059669)"
      : type === "warn"
      ? "linear-gradient(145deg, #FBBF24, #D97706)"
      : "linear-gradient(145deg, #F87171, #DC2626)";
  return (
    <div
      style={{
        position: "absolute",
        bottom: -5,
        right: -5,
        width: 38,
        height: 38,
        borderRadius: "50%",
        background: bg,
        border: "3.5px solid #F4F4F5",
        boxShadow: "0 6px 14px rgba(0,0,0,0.22)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {type === "check" && (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M5 13 L10 18 L19 7" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {type === "x" && (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M6 6 L18 18 M18 6 L6 18" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" />
        </svg>
      )}
      {type === "lock" && (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
          <rect x="5" y="11" width="14" height="10" rx="2.5" fill="#FFFFFF" />
          <path d="M8 11 V8 A4 4 0 0 1 16 8 V11" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      )}
      {type === "warn" && (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
          <line x1="12" y1="6" x2="12" y2="14" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="12" cy="18.5" r="2" fill="#FFFFFF" />
        </svg>
      )}
    </div>
  );
};

// Premium Layered Glossy Studio Icon Node (Style 1 & Style 2 Cards!)
export const StudioIconNode: React.FC<{
  kind: StudioIconKind;
  customImageSrc?: string;
  size?: number;
  shape?: "circle" | "squircle";
  badgeType?: "lock" | "x" | "check" | "warn" | "none";
  label?: string;
  labelColor?: string;
  scale?: number;
  opacity?: number;
}> = ({
  kind,
  customImageSrc,
  size = 118,
  shape = "squircle",
  badgeType = "none",
  label,
  labelColor = "#1E293B",
  scale = 1,
  opacity = 1,
}) => {
  const theme = THEMES[kind];
  const radius = shape === "circle" ? "50%" : Math.round(size * 0.28);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 11,
        transform: `scale(${scale})`,
        opacity,
      }}
    >
      <div
        style={{
          position: "relative",
          width: size,
          height: size,
          borderRadius: radius,
          background: theme.bg,
          border: `2px solid ${theme.ring}`,
          boxShadow: `0 18px 38px ${theme.glow}, 0 6px 14px rgba(15,23,42,0.10), inset 0 2px 0 rgba(255,255,255,0.75)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Top glass specular highlight arc */}
        <div
          style={{
            position: "absolute",
            top: 4,
            left: "14%",
            right: "14%",
            height: "28%",
            borderRadius: 999,
            background: "linear-gradient(180deg, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0) 100%)",
            pointerEvents: "none",
          }}
        />
        <StudioGlyph kind={kind} size={Math.round(size * 0.58)} customImageSrc={customImageSrc} />
        {badgeType !== "none" && <VectorMiniBadge type={badgeType} />}
      </div>
      {label && (
        <div
          style={{
            fontSize: 21,
            fontWeight: 800,
            color: labelColor,
            letterSpacing: -0.3,
            whiteSpace: "nowrap",
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};

// Authentic macOS Glossy Squircle Dock Tile (replaces plain colored text boxes!)
export const MacDockTile: React.FC<{
  kind: StudioIconKind;
  active: boolean;
}> = ({ kind, active }) => {
  const theme = THEMES[kind];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <div
        style={{
          position: "relative",
          width: 72,
          height: 72,
          borderRadius: 19,
          background: theme.bg,
          border: active ? `2.5px solid #18181B` : `1.5px solid ${theme.ring}`,
          boxShadow: active
            ? `0 12px 24px ${theme.glow}, 0 4px 10px rgba(0,0,0,0.18), inset 0 2px 0 rgba(255,255,255,0.75)`
            : `0 6px 14px rgba(15,23,42,0.14), inset 0 2px 0 rgba(255,255,255,0.65)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: active ? "translateY(-4px) scale(1.06)" : "scale(1)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 3,
            left: "12%",
            right: "12%",
            height: "30%",
            borderRadius: 999,
            background: "linear-gradient(180deg, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0) 100%)",
            pointerEvents: "none",
          }}
        />
        <StudioGlyph kind={kind} size={42} />
      </div>
      {/* Classic macOS active indicator dot */}
      <div
        style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: active ? "#18181B" : "transparent",
        }}
      />
    </div>
  );
};

// Authentic macOS Arrow Pointer Cursor with Animated Click Ripple (ref2 signature!)
export const MacCursor: React.FC<{
  x: number;
  y: number;
  clicking?: boolean;
  opacity?: number;
}> = ({ x, y, clicking = false, opacity = 1 }) => {
  if (opacity <= 0.01) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        zIndex: 95,
        opacity,
        pointerEvents: "none",
        transform: `scale(${clicking ? 0.88 : 1})`,
        transformOrigin: "top left",
      }}
    >
      {clicking && (
        <div
          style={{
            position: "absolute",
            left: -18,
            top: -18,
            width: 44,
            height: 44,
            borderRadius: "50%",
            border: "3px solid #FACC15",
            background: "rgba(250,204,21,0.22)",
          }}
        />
      )}
      <svg width="42" height="48" viewBox="0 0 28 32" style={{ filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.35))" }}>
        <path
          d="M2 2 L2 25 L8.5 19.2 L13.2 29 L17.4 27 L12.8 17.5 L21.5 17.2 Z"
          fill="#18181B"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

/**
 * EditorialIconTile v3.0 — Video #4 Style Clean Official Icon Tile.
 * Accepts ONLY authentic harvested Iconify/SimpleIcons SVGs (`svgSrc`) OR crisp `lucide-react` icons!
 * Zero crude hand-drawn boxes.
 */
export const EditorialIconTile: React.FC<{
  svgSrc?: string;
  lucideNode?: React.ReactNode;
  title?: string;
  subtitle?: string;
  tone?: "white" | "sage" | "honey" | "forest";
  size?: number;
  scale?: number;
  opacity?: number;
}> = ({
  svgSrc,
  lucideNode,
  title,
  subtitle,
  tone = "white",
  size = 104,
  scale = 1,
  opacity = 1,
}) => {
  const palette = {
    white: { bg: "#FFFFFF", border: "#E2E8E4", ink: "#122B24", sub: "#64748B" },
    sage: { bg: "#E3ECE7", border: "#B7CCC1", ink: "#122B24", sub: "#33584D" },
    honey: { bg: "#F4D182", border: "#D9A84B", ink: "#122B24", sub: "#6B4C13" },
    forest: { bg: "#122B24", border: "#1E463B", ink: "#FFFFFF", sub: "#F4D182" },
  }[tone];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        transform: `scale(${scale})`,
        opacity,
      }}
    >
      <div
        style={{
          width: size,
          height: size,
          borderRadius: Math.round(size * 0.24),
          background: palette.bg,
          border: `2px solid ${palette.border}`,
          boxShadow: "0 12px 28px rgba(18, 43, 36, 0.09)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {svgSrc ? (
          <Img
            src={staticFile(svgSrc)}
            style={{ width: Math.round(size * 0.56), height: Math.round(size * 0.56), objectFit: "contain" }}
          />
        ) : (
          lucideNode
        )}
      </div>
      {title && (
        <div style={{ textAlign: "center", lineHeight: 1.2 }}>
          <div style={{ fontSize: 21, fontWeight: 800, color: palette.ink }}>{title}</div>
          {subtitle && <div style={{ fontSize: 16, fontWeight: 700, color: palette.sub, marginTop: 2 }}>{subtitle}</div>}
        </div>
      )}
    </div>
  );
};
