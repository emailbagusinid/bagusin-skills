/**
 * Gaya 2 "clean illustrated" - pengganti notebook doodle + maskot otak.
 * Latar mint klinis (bukan kertas), TANPA maskot: adegan dipimpin ilustrasi vektor yang relevan dengan topik.
 * Pakai: <CleanShell label progress captions> + komponen ilustrasi di bawah.
 */
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { seg, sm, eio, eout, lerp, hv, useT } from "../shorts-science/common";

export const OUT = "#12384a";
export const TEAL = "#0f7c78";
export const CORAL = "#ef6f5e";
export const SUN = "#ffc94a";
export const SKY = "#4aa3df";
export const FB = "PoppinsB";

export const back = (x: number) => {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
export const pop = (t: number, t0: number, d = 0.4) => back(seg(t, t0, t0 + d));

/* ----------------------------------------------------------- background */
export const CleanBG: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <linearGradient id="cbg" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stopColor="#f2fbf8" />
        <stop offset="0.55" stopColor="#dff3f1" />
        <stop offset="1" stopColor="#cfe8ef" />
      </linearGradient>
      <radialGradient id="orb1"><stop offset="0" stopColor="#9fe0d4" stopOpacity="0.55" /><stop offset="1" stopColor="#9fe0d4" stopOpacity="0" /></radialGradient>
      <radialGradient id="orb2"><stop offset="0" stopColor="#9ccaf2" stopOpacity="0.5" /><stop offset="1" stopColor="#9ccaf2" stopOpacity="0" /></radialGradient>
      <radialGradient id="orb3"><stop offset="0" stopColor="#ffe3a3" stopOpacity="0.45" /><stop offset="1" stopColor="#ffe3a3" stopOpacity="0" /></radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#cbg)" />
    <circle cx={200 + 40 * Math.sin(t * 0.4)} cy={520 + 30 * Math.cos(t * 0.5)} r={420} fill="url(#orb1)" />
    <circle cx={900 + 40 * Math.cos(t * 0.35)} cy={900 + 40 * Math.sin(t * 0.3)} r={460} fill="url(#orb2)" />
    <circle cx={520 + 30 * Math.sin(t * 0.3)} cy={1250 + 20 * Math.cos(t * 0.4)} r={380} fill="url(#orb3)" />
    {Array.from({ length: 13 }, (_, r) =>
      Array.from({ length: 9 }, (_, c) => (
        <g key={`${r}-${c}`} transform={`translate(${60 + c * 120 + (r % 2) * 60} ${60 + r * 150})`} opacity={0.13}>
          <path d="M -9,0 L 9,0 M 0,-9 L 0,9" stroke={TEAL} strokeWidth={4} strokeLinecap="round" />
        </g>
      )),
    )}
    {/* ground shadow zone */}
    <ellipse cx={540} cy={1222} rx={420} ry={16} fill={OUT} opacity={0.08} />
  </g>
);

/* ------------------------------------------------------ chrome: label etc */
export const TopLabel: React.FC<{ text: string; t: number; sceneStart: number }> = ({ text, t, sceneStart }) => {
  const k = pop(t, sceneStart, 0.3);
  const w = text.length * 24 + 70;
  return (
    <g transform={`translate(64 ${334}) scale(${Math.max(0.01, k)})`} style={{ transformOrigin: "0 0" }}>
      <rect x={0} y={-44} width={w} height={64} rx={32} fill={TEAL} />
      <circle cx={30} cy={-12} r={9} fill={SUN} />
      <text x={52} y={-1} fontFamily={FB} fontSize={32} fill="#fff" letterSpacing={2}>{text.toUpperCase()}</text>
    </g>
  );
};
export const ProgressDots: React.FC<{ starts: number[]; t: number; total: number }> = ({ starts, t, total }) => (
  <g>
    <rect x={64} y={252} width={952} height={6} rx={3} fill={OUT} opacity={0.12} />
    <rect x={64} y={252} width={952 * Math.min(1, t / total)} height={6} rx={3} fill={TEAL} />
    {starts.map((s, i) => (
      <circle key={i} cx={64 + 952 * (s / total)} cy={255} r={t >= s ? 8 : 6} fill={t >= s ? TEAL : "#fff"} stroke={TEAL} strokeWidth={3} />
    ))}
  </g>
);

/* --------------------------------------------------------------- captions */
type Word = { w: string; s: number; e: number };
export const CleanCaptions: React.FC<{ t: number; words: Word[]; keys: string[] }> = ({ t, words, keys }) => {
  const chunks = React.useMemo(() => {
    const out: Word[][] = [];
    let cur: Word[] = [];
    for (const w of words) {
      cur.push(w);
      if (/[.?!,:]$/.test(w.w) || cur.length >= 3) { out.push(cur); cur = []; }
    }
    if (cur.length) out.push(cur);
    return out;
  }, [words]);
  let idx = -1;
  for (let i = 0; i < chunks.length; i++) {
    const start = chunks[i][0].s - 0.04;
    const end = i + 1 < chunks.length ? chunks[i + 1][0].s - 0.04 : chunks[i][chunks[i].length - 1].e + 0.4;
    if (t >= start && t < end) idx = i;
  }
  if (idx < 0) return null;
  return (
    <div style={{ position: "absolute", left: 60, width: 790, top: 1250, display: "flex", justifyContent: "center" }}>
      <div style={{ background: "rgba(255,255,255,0.78)", borderRadius: 30, padding: "10px 26px", boxShadow: "0 8px 24px rgba(18,56,74,0.12)", fontSize: 58, lineHeight: 1.15, color: OUT, textAlign: "center" }}>
        {chunks[idx].map((w, i) => {
          const key = keys.includes(w.w.toLowerCase().replace(/[^a-z0-9-]/g, ""));
          const k = seg(t, w.s - 0.03, w.s + 0.12);
          const sc = 0.7 + 0.3 * (1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2));
          return (
            <span key={i} style={{ opacity: Math.min(1, k * 2), transform: `scale(${sc})`, marginRight: 12, display: "inline-block", fontFamily: key ? FB : "PoppinsM", color: key ? TEAL : OUT, background: key ? `linear-gradient(transparent 58%, ${SUN}aa 58%, ${SUN}aa 92%, transparent 92%)` : undefined, padding: "0 4px" }}>
              {w.w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------ transitions */
export const SlideWipe: React.FC<{ k: number }> = ({ k }) =>
  k < 0 ? null : (
    <g>
      <polygon points={`${-200 + 1500 * eio(k) - 1500},0 ${1280 + 1500 * eio(k) - 1500},0 ${1080 + 1500 * eio(k) - 1500},1920 ${-400 + 1500 * eio(k) - 1500},1920`} fill={TEAL} />
    </g>
  );
export const wipeProgress = (t: number, starts: number[], d = 0.26) => {
  for (let i = 1; i < starts.length; i++) if (t >= starts[i] && t < starts[i] + d) return seg(t, starts[i], starts[i] + d);
  return -1;
};

/* ============================================================ ILLUSTRATIONS */
const Defs: React.FC = () => (
  <defs>
    <linearGradient id="gLung" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffb3bf" /><stop offset="1" stopColor="#f0788e" /></linearGradient>
    <linearGradient id="gMuscle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f08f7e" /><stop offset="1" stopColor="#c9594a" /></linearGradient>
    <linearGradient id="gHeart" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff7a7a" /><stop offset="1" stopColor="#c93b4f" /></linearGradient>
    <linearGradient id="gBrain" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffc2d1" /><stop offset="1" stopColor="#e88aa8" /></linearGradient>
    <linearGradient id="gGerm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#b6e86b" /><stop offset="1" stopColor="#5fa83a" /></linearGradient>
    <linearGradient id="gGlass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" stopOpacity="0.9" /><stop offset="1" stopColor="#d8ecf5" stopOpacity="0.7" /></linearGradient>
    <linearGradient id="gMoon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9a0" /><stop offset="1" stopColor="#f4c24a" /></linearGradient>
    <linearGradient id="gBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff4ea" /><stop offset="1" stopColor="#f6d9c3" /></linearGradient>
  </defs>
);
export const IllustrationDefs = Defs;

const sh = { stroke: OUT, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const Lung: React.FC<{ x: number; y: number; s?: number; flip?: boolean; inh?: number }> = ({ x, y, s = 1, flip, inh = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s * (1 + 0.22 * inh)} ${s * (1 + 0.14 * inh)})`}>
    <path d="M 30,-130 C -60,-130 -100,-10 -78,100 C -66,146 12,146 44,112 C 66,60 66,-64 30,-130 Z" fill="url(#gLung)" {...sh} />
    <path d="M 12,-100 C 0,-40 4,20 0,70 M 12,-40 C -20,-20 -40,0 -56,30 M 8,10 C -16,30 -30,50 -40,80" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={5} strokeLinecap="round" />
  </g>
);
export const Torso: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M -200,-290 Q -200,-320 -160,-320 L 160,-320 Q 200,-320 200,-290 L 220,240 Q 220,300 160,300 L -160,300 Q -220,300 -220,240 Z" fill="url(#gBody)" {...sh} />
  </g>
);
export const Diaphragm: React.FC<{ x: number; y: number; s?: number; contract?: number; glow?: number }> = ({ x, y, s = 1, contract = 0, glow = 0 }) => {
  const apex = lerp(-120, -45, contract);
  const c = 2 * apex + 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M -218,0 Q 0,${c} 218,0 L 218,48 Q 0,${c + 52} -218,48 Z`} fill="url(#gMuscle)" {...sh} />
      {glow > 0 && <path d={`M -218,0 Q 0,${c} 218,0 L 218,48 Q 0,${c + 52} -218,48 Z`} fill="none" stroke={SUN} strokeWidth={10} opacity={glow} />}
    </g>
  );
};
export const Heart: React.FC<{ x: number; y: number; s?: number; beat?: number }> = ({ x, y, s = 1, beat = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.08 * beat)})`}>
    <path d="M 0,90 C -130,10 -110,-100 -40,-90 C -15,-86 0,-66 0,-60 C 0,-66 15,-86 40,-90 C 110,-100 130,10 0,90 Z" fill="url(#gHeart)" {...sh} />
    <path d="M -60,-60 C -80,-40 -78,-10 -62,6" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={9} strokeLinecap="round" />
  </g>
);
export const BrainOrgan: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <circle r={190} fill={SUN} opacity={0.25 * glow} />}
    <path d="M -120,10 C -150,-60 -90,-130 -30,-110 C 0,-150 80,-140 95,-95 C 150,-90 160,-10 120,20 C 140,70 80,112 30,97 C 0,125 -70,120 -80,82 C -130,85 -150,40 -120,10 Z" fill="url(#gBrain)" {...sh} />
    <path d="M 0,-108 C -14,-76 12,-46 0,-14 M -70,-70 C -52,-62 -50,-40 -66,-30 M 66,-82 C 90,-72 92,-46 72,-38 M -40,30 C -20,50 10,40 30,56" fill="none" stroke="#c9668a" strokeWidth={5} strokeLinecap="round" />
  </g>
);
export const GermCell: React.FC<{ x: number; y: number; s?: number; rot?: number; o?: number }> = ({ x, y, s = 1, rot = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * 6.283;
      return (
        <g key={i}>
          <line x1={Math.cos(a) * 36} y1={Math.sin(a) * 36} x2={Math.cos(a) * 56} y2={Math.sin(a) * 56} stroke={OUT} strokeWidth={5} strokeLinecap="round" />
          <circle cx={Math.cos(a) * 60} cy={Math.sin(a) * 60} r={7} fill="#5fa83a" stroke={OUT} strokeWidth={3} />
        </g>
      );
    })}
    <circle r={42} fill="url(#gGerm)" {...sh} />
    <circle cx={-12} cy={-10} r={7} fill="#fff" opacity={0.6} />
    <circle cx={14} cy={12} r={5} fill="#3f7f25" opacity={0.6} />
  </g>
);
export const ShieldIcon: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M 0,-70 L 56,-48 L 56,6 Q 56,50 0,76 Q -56,50 -56,6 L -56,-48 Z" fill={SKY} {...sh} />
    <path d="M -22,4 L -6,22 L 26,-18" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
export const MoonIcon: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M 0,-60 A 60 60 0 1 0 0 60 A 46 46 0 1 1 0 -60 Z" fill="url(#gMoon)" {...sh} />
  </g>
);
export const ClockFace: React.FC<{ x: number; y: number; r?: number; h?: number; m?: number }> = ({ x, y, r = 110, h = 300, m = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#fff" {...sh} />
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * 6.283;
      return <line key={i} x1={Math.sin(a) * r * 0.82} y1={-Math.cos(a) * r * 0.82} x2={Math.sin(a) * r * 0.93} y2={-Math.cos(a) * r * 0.93} stroke={OUT} strokeWidth={4} strokeLinecap="round" />;
    })}
    <line x1={0} y1={0} x2={Math.sin((h * Math.PI) / 180) * r * 0.5} y2={-Math.cos((h * Math.PI) / 180) * r * 0.5} stroke={OUT} strokeWidth={8} strokeLinecap="round" />
    <line x1={0} y1={0} x2={Math.sin((m * Math.PI) / 180) * r * 0.75} y2={-Math.cos((m * Math.PI) / 180) * r * 0.75} stroke={CORAL} strokeWidth={5} strokeLinecap="round" />
    <circle r={7} fill={OUT} />
  </g>
);
export const PhoneIcon: React.FC<{ x: number; y: number; s?: number; on?: number }> = ({ x, y, s = 1, on = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {on > 0 && <circle r={190} fill="#fff6c0" opacity={0.55 * on} />}
    <rect x={-100} y={-170} width={200} height={340} rx={30} fill={on > 0.5 ? "#e8f4ff" : "#26323d"} {...sh} />
    {on > 0.5 && [0, 1, 2].map((i) => <rect key={i} x={-70 + (i % 2) * 74} y={-130 + i * 64} width={56} height={46} rx={12} fill={SKY} opacity={0.75} />)}
    <rect x={-24} y={-158} width={48} height={7} rx={3.5} fill={OUT} opacity={0.7} />
  </g>
);
export const Thermo: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => {
  const h = lerp(140, 40, k), col = k < 0.5 ? CORAL : SKY;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-18} y={-150} width={36} height={190} rx={18} fill="#fff" {...sh} />
      <circle cx={0} cy={80} r={34} fill={OUT} />
      <circle cx={0} cy={80} r={26} fill={col} />
      <rect x={-8} y={80 - h} width={16} height={h} fill={col} />
    </g>
  );
};
export const CrossIcon: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={70} fill="#fff" {...sh} />
    <path d="M -14,-38 L 14,-38 L 14,-14 L 38,-14 L 38,14 L 14,14 L 14,38 L -14,38 L -14,14 L -38,14 L -38,-14 L -14,-14 Z" fill={CORAL} />
  </g>
);
export const Droplet: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} opacity={o} d="M 0,-30 Q 22,2 0,20 Q -22,2 0,-30 Z" fill="#7cc8f5" {...sh} strokeWidth={4} />
);
export const AirArrow: React.FC<{ x: number; y: number; o?: number; s?: number }> = ({ x, y, o = 1, s = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M -22,-16 L 0,10 L 22,-16" fill="none" stroke={SKY} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" opacity={o} />
);
export const Tag: React.FC<{ x: number; y: number; tx: number; ty: number; text: string; o: number; anchor?: "start" | "end" }> = ({ x, y, tx, ty, text, o, anchor = "start" }) => (
  <g opacity={o}>
    <line x1={x} y1={y} x2={tx} y2={ty} stroke={OUT} strokeWidth={3} />
    <circle cx={x} cy={y} r={8} fill="#fff" stroke={OUT} strokeWidth={4} />
    <text x={tx + (anchor === "start" ? 12 : -12)} y={ty + 12} textAnchor={anchor} fontFamily={FB} fontSize={44} fill={OUT}>{text}</text>
  </g>
);
export const Stamp: React.FC<{ x: number; y: number; t: number; t0: number; text: string; w?: number; size?: number; rot?: number }> = ({ x, y, t, t0, text, w = 800, size = 62, rot = -5 }) => {
  const k = seg(t, t0, t0 + 0.14);
  if (k <= 0) return null;
  const shake = t - t0 < 0.25 ? 7 * Math.sin((t - t0) * 140) : 0;
  return (
    <g transform={`translate(${x + shake} ${y}) rotate(${rot}) scale(${lerp(2.4, 1, k)})`} opacity={Math.min(1, k * 1.6)}>
      <rect x={-w / 2} y={-62} width={w} height={124} rx={22} fill={CORAL} stroke={OUT} strokeWidth={6} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={FB} fontSize={size} fill="#fff" letterSpacing={3}>{text}</text>
    </g>
  );
};
export const InfoCard: React.FC<{ x: number; y: number; w: number; h: number; t: number; t0: number; lines: string[]; size?: number }> = ({ x, y, w, h, t, t0, lines, size = 48 }) => {
  const p = pop(t, t0);
  if (p <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-w / 2 + 6} y={-h / 2 + 10} width={w} height={h} rx={26} fill={OUT} opacity={0.12} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill="#fff" stroke={OUT} strokeWidth={5} />
      <rect x={-w / 2} y={-h / 2} width={14} height={h} rx={7} fill={TEAL} />
      {lines.map((l, i) => (
        <text key={i} x={0} y={-((lines.length - 1) * size * 0.55) + i * size * 1.1 + size * 0.34} textAnchor="middle" fontFamily={FB} fontSize={size} fill={OUT}>{l}</text>
      ))}
    </g>
  );
};
export const EndNote: React.FC<{ t: number; t0: number; source: string[] }> = ({ t, t0, source }) => (
  <g transform={`translate(540 700) scale(${Math.max(0.01, pop(t, t0, 0.4))})`}>
    <rect x={-440} y={-240} width={880} height={500} rx={34} fill={OUT} opacity={0.12} transform="translate(8 10)" />
    <rect x={-440} y={-250} width={880} height={500} rx={34} fill="#fff" stroke={OUT} strokeWidth={5} />
    <rect x={-440} y={-250} width={880} height={96} rx={34} fill={TEAL} />
    <text x={0} y={-182} textAnchor="middle" fontFamily={FB} fontSize={52} fill="#fff">Catatan</text>
    <text x={0} y={-72} textAnchor="middle" fontFamily="PoppinsM" fontSize={40} fill={OUT}>Informasi umum, bukan pengganti</text>
    <text x={0} y={-22} textAnchor="middle" fontFamily="PoppinsM" fontSize={40} fill={OUT}>saran dokter.</text>
    {source.map((s, i) => <text key={i} x={0} y={70 + i * 48} textAnchor="middle" fontFamily="PoppinsM" fontSize={34} fill="#4b6b7a">{s}</text>)}
  </g>
);

export const CleanShell: React.FC<{ t: number; children: React.ReactNode; label: string; sceneStart: number; starts: number[]; total: number; wipeK: number; audio: string; words: Word[]; keys: string[]; zoom?: number }> = ({
  t, children, label, sceneStart, starts, total, wipeK, audio, words, keys, zoom = 1,
}) => (
  <AbsoluteFill>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <Defs />
      <CleanBG t={t} />
      <ProgressDots starts={starts} t={t} total={total} />
      <TopLabel text={label} t={t} sceneStart={sceneStart} />
      <g transform={`translate(540 800) scale(${zoom}) translate(-540 -800)`}>{children}</g>
      <SlideWipe k={wipeK} />
    </svg>
    <CleanCaptions t={t} words={words} keys={keys} />
    <Audio src={staticFile(audio)} />
  </AbsoluteFill>
);
void sm; void eout; void hv; void useT;
