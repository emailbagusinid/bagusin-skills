import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/fonts";
import timing from "./timing.json";

loadFont({ family: "PoppinsB", url: staticFile("fonts/poppins/Poppins-Bold.ttf"), weight: "700" });
loadFont({ family: "PoppinsM", url: staticFile("fonts/poppins/Poppins-Medium.ttf"), weight: "500" });

export const W = 1080, H = 1920;
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const sm = (x: number) => x * x * (3 - 2 * x);
export const eio = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const eout = (x: number) => 1 - Math.pow(1 - x, 3);
export const lerp = (a: number, b: number, x: number) => a + (b - a) * x;
export const rnd = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
/** deterministic value in [0,1) from integer index and salt */
export const hv = (i: number, salt = 0) => rnd(i * 7919 + salt * 104729 + 13)();

export const Stage: React.FC<{ children: React.ReactNode; glow?: number; glowX?: number; glowY?: number }> = ({ children, glow = 0.5, glowX = 880, glowY = 520 }) => (
  <AbsoluteFill style={{ background: "#070504" }}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="bgG" cx="50%" cy="42%" r="75%">
          <stop offset="0" stopColor="#1c120b" />
          <stop offset="0.55" stopColor="#0d0805" />
          <stop offset="1" stopColor="#030201" />
        </radialGradient>
        <radialGradient id="rimG" cx={glowX} cy={glowY} r="760" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ff9a3c" stopOpacity={0.30 * glow} />
          <stop offset="1" stopColor="#ff9a3c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="vig" cx="50%" cy="50%" r="72%">
          <stop offset="0.6" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.62" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bgG)" />
      <rect width={W} height={H} fill="url(#rimG)" />
      {children}
      <rect width={W} height={H} fill="url(#vig)" />
    </svg>
  </AbsoluteFill>
);

type Word = { w: string; s: number; e: number };
const chunkWords = (words: Word[]) => {
  const out: { words: Word[]; s: number; e: number }[] = [];
  let cur: Word[] = [];
  const flush = () => {
    if (cur.length) out.push({ words: cur, s: cur[0].s, e: cur[cur.length - 1].e });
    cur = [];
  };
  for (const w of words) {
    cur.push(w);
    const chars = cur.reduce((a, x) => a + x.w.length, 0);
    if (/[.,?!]$/.test(w.w) || cur.length >= 4 || (cur.length >= 3 && chars > 15) || chars > 22) flush();
  }
  flush();
  return out;
};

export const Captions: React.FC<{ ep: keyof typeof timing }> = ({ ep }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const chunks = React.useMemo(() => chunkWords((timing as any)[ep].words), [ep]);
  let idx = -1;
  for (let i = 0; i < chunks.length; i++) {
    const next = chunks[i + 1]?.s ?? 99;
    if (t >= chunks[i].s - 0.04 && t < Math.min(chunks[i].e + 0.35, next)) idx = i;
  }
  if (idx < 0) return null;
  const c = chunks[idx];
  const a = clamp((t - (c.s - 0.04)) / 0.08);
  return (
    <div style={{ position: "absolute", left: 60, width: 790, bottom: 520, display: "flex", justifyContent: "center", opacity: a, transform: `translateY(${(1 - a) * 8}px)` }}>
      <div style={{ fontFamily: "PoppinsB", fontSize: 66, lineHeight: 1.12, textAlign: "center", color: "#fff", textShadow: "0 3px 14px rgba(0,0,0,.9), 0 0 3px rgba(0,0,0,.9)", WebkitTextStroke: "0px" }}>
        {c.words.map((w, i) => {
          const active = t >= w.s - 0.02 && t < w.e + 0.05;
          return (
            <span key={i} style={{ color: active ? "#ffb457" : "#fff", marginRight: i < c.words.length - 1 ? 16 : 0, display: "inline-block" }}>
              {w.w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/** Small label with leader line (svg), text in PoppinsM */
export const Tag: React.FC<{ x: number; y: number; tx: number; ty: number; text: string; o: number; anchor?: "start" | "end" | "middle"; size?: number }> = ({ x, y, tx, ty, text, o, anchor = "start", size = 36 }) => (
  <g opacity={o}>
    <line x1={x} y1={y} x2={tx} y2={ty} stroke="#ffe2b8" strokeOpacity={0.7} strokeWidth={2} />
    <circle cx={x} cy={y} r={5} fill="#ffe2b8" />
    <text x={tx + (anchor === "start" ? 12 : anchor === "end" ? -12 : 0)} y={ty + 10} textAnchor={anchor} fontFamily="PoppinsM" fontSize={size} fill="#fff1dc" style={{ paintOrder: "stroke" }} stroke="rgba(0,0,0,.75)" strokeWidth={5}>
      {text}
    </text>
  </g>
);

export const Shell: React.FC<{ ep: "popcorn" | "soda" | "pizza"; children: React.ReactNode; glow?: number }> = ({ ep, children, glow }) => (
  <AbsoluteFill>
    <Stage glow={glow}>{children}</Stage>
    <Captions ep={ep} />
    <Audio src={staticFile(`shorts-science/audio_${ep}.wav`)} />
  </AbsoluteFill>
);

export const useT = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return f / fps;
};
