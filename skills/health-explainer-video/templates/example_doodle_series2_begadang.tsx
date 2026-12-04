import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { seg, sm, eio, eout, lerp, hv, useT } from "../shorts-science/common";
import { Brain, INK, RED, pop } from "../yawn/Yawn";
import timing from "./timing.json";

const WORDS = (timing as any).words as { w: string; s: number; e: number }[];
const KEYS = ["sakit", "kebetulan", "berpatroli", "kuman", "pelindung", "melemah", "lolos", "minimal", "7", "30", "gelap", "sejuk", "dokter", "begadang"];
const FB = "PoppinsB";
const G = 1210;
const by = (s: number) => G - 160 * s;
const YEL = "#ffd84a";
const BLUE = "#4a90d9";

const SCENES = [
  { a: 0, lab: "tahukah kamu?" },
  { a: 3.94, lab: "saat tidur" },
  { a: 9.28, lab: "zat pelindung" },
  { a: 13.06, lab: "kurang tidur" },
  { a: 17.42, lab: "targetnya" },
  { a: 21.44, lab: "3 langkah kecil" },
  { a: 33.66, lab: "susah tidur?" },
  { a: 36.6, lab: "mulai malam ini" },
  { a: 40.5, lab: "catatan" },
];
const PUNCH = [0.14, 3.94, 9.28, 13.06, 17.42, 21.44, 23.76, 27.84, 30.86, 33.66, 36.6];

/* ------------------------------------------------------------- small props */
const Germ: React.FC<{ x: number; y: number; s?: number; rot?: number; o?: number }> = ({ x, y, s = 1, rot = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    {Array.from({ length: 10 }, (_, i) => {
      const a = (i / 10) * 6.283;
      return (
        <g key={i}>
          <line x1={Math.cos(a) * 38} y1={Math.sin(a) * 38} x2={Math.cos(a) * 54} y2={Math.sin(a) * 54} stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <circle cx={Math.cos(a) * 58} cy={Math.sin(a) * 58} r={7} fill="#7bc24a" stroke={INK} strokeWidth={4} />
        </g>
      );
    })}
    <circle r={42} fill="#8fd356" stroke={INK} strokeWidth={6} />
    <circle cx={-14} cy={-4} r={8} fill="#fff" stroke={INK} strokeWidth={3} />
    <circle cx={14} cy={-4} r={8} fill="#fff" stroke={INK} strokeWidth={3} />
    <circle cx={-12} cy={-2} r={3.5} fill={INK} />
    <circle cx={12} cy={-2} r={3.5} fill={INK} />
    <path d="M -26,-20 L -8,-12 M 26,-20 L 8,-12" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    <path d="M -14,18 Q 0,8 14,18" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
  </g>
);

const Guard: React.FC<{ x: number; y: number; s?: number; asleep?: number; t: number; face?: number }> = ({ x, y, s = 1, asleep = 0, t, face = 1 }) => (
  <g transform={`translate(${x} ${y + asleep * 16}) rotate(${asleep * 16 * face}) scale(${s * face} ${s})`}>
    <path d="M -22,64 L -26,92 M 22,64 L 26,92" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    <path d="M -34,-44 L 34,-44 L 34,10 Q 34,48 0,64 Q -34,48 -34,10 Z" fill={BLUE} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -32,-44 A 32 28 0 0 1 32,-44 Z" fill="#2f6cb0" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -8,14 L 8,14 M 0,6 L 0,22" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
    {asleep > 0.5 ? (
      <g>
        <path d="M -20,-14 Q -12,-6 -4,-14 M 4,-14 Q 12,-6 20,-14" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <text x={30} y={-52 - 6 * Math.sin(t * 3)} fontFamily={FB} fontSize={34} fill={INK}>z</text>
      </g>
    ) : (
      <g>
        <circle cx={-12} cy={-10} r={5.5} fill={INK} />
        <circle cx={12} cy={-10} r={5.5} fill={INK} />
        <path d="M 34,-2 L 62,-26" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <path d="M 62,-44 L 66,-32 L 78,-28 L 66,-24 L 62,-12 L 58,-24 L 46,-28 L 58,-32 Z" fill={YEL} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      </g>
    )}
  </g>
);

const Burst: React.FC<{ x: number; y: number; k: number; c?: string }> = ({ x, y, k, c = YEL }) =>
  k <= 0 || k >= 1 ? null : (
    <g transform={`translate(${x} ${y})`} opacity={1 - k}>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * 6.283;
        return <line key={i} x1={Math.cos(a) * lerp(20, 50, k)} y1={Math.sin(a) * lerp(20, 50, k)} x2={Math.cos(a) * lerp(40, 90, k)} y2={Math.sin(a) * lerp(40, 90, k)} stroke={c} strokeWidth={9} strokeLinecap="round" />;
      })}
    </g>
  );

const Moon: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M 0,-60 A 60 60 0 1 0 0 60 A 46 46 0 1 1 0 -60 Z" fill="#f6d45a" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  </g>
);
const Spark: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} opacity={o} d="M 0,-14 L 4,-4 L 14,0 L 4,4 L 0,14 L -4,4 L -14,0 L -4,-4 Z" fill={YEL} stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
);
const Zs: React.FC<{ x: number; y: number; t: number; o?: number }> = ({ x, y, t, o = 1 }) => (
  <g opacity={o}>
    {[0, 1, 2].map((i) => {
      const k = ((t * 0.7 + i / 3) % 1 + 1) % 1;
      return (
        <text key={i} x={x + k * 50} y={y - k * 150} fontFamily={FB} fontSize={44 + i * 12} fill={INK} opacity={Math.sin(Math.PI * k)}>
          z
        </text>
      );
    })}
  </g>
);
const Stamp2: React.FC<{ x: number; y: number; t: number; t0: number; text: string; w?: number; size?: number; rot?: number }> = ({ x, y, t, t0, text, w = 800, size = 64, rot = -6 }) => {
  const k = seg(t, t0, t0 + 0.14);
  if (k <= 0) return null;
  const shake = t - t0 < 0.25 ? 7 * Math.sin((t - t0) * 140) : 0;
  return (
    <g transform={`translate(${x + shake} ${y}) rotate(${rot}) scale(${lerp(2.4, 1, k)})`} opacity={Math.min(1, k * 1.6)}>
      <rect x={-w / 2} y={-62} width={w} height={124} rx={14} fill="#f3e8cf" fillOpacity={0.8} stroke={RED} strokeWidth={10} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={FB} fontSize={size} fill={RED} letterSpacing={3}>
        {text}
      </text>
    </g>
  );
};
const Clock: React.FC<{ x: number; y: number; r: number; hAng: number; mAng: number }> = ({ x, y, r, hAng, mAng }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#fffbea" stroke={INK} strokeWidth={7} />
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * 6.283;
      return <line key={i} x1={Math.sin(a) * r * 0.82} y1={-Math.cos(a) * r * 0.82} x2={Math.sin(a) * r * 0.92} y2={-Math.cos(a) * r * 0.92} stroke={INK} strokeWidth={4} strokeLinecap="round" />;
    })}
    <line x1={0} y1={0} x2={Math.sin((hAng * Math.PI) / 180) * r * 0.5} y2={-Math.cos((hAng * Math.PI) / 180) * r * 0.5} stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <line x1={0} y1={0} x2={Math.sin((mAng * Math.PI) / 180) * r * 0.75} y2={-Math.cos((mAng * Math.PI) / 180) * r * 0.75} stroke={INK} strokeWidth={5} strokeLinecap="round" />
    <circle r={7} fill={INK} />
  </g>
);
const Thermo: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => {
  const h = lerp(140, 40, k);
  const col = k < 0.5 ? "#e0523a" : "#3a8fd8";
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-18} y={-150} width={36} height={190} rx={18} fill="#fff" stroke={INK} strokeWidth={6} />
      <circle cx={0} cy={80} r={34} fill={INK} />
      <circle cx={0} cy={80} r={26} fill={col} />
      <rect x={-8} y={80 - h} width={16} height={h} fill={col} />
    </g>
  );
};
const Plane: React.FC<{ x: number; y: number; rot: number }> = ({ x, y, rot }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d="M -50,0 L 60,-24 L 14,34 L 4,8 Z" fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 4,8 L 60,-24" stroke={INK} strokeWidth={4} />
  </g>
);

/* ---------------------------------------------------------------- captions */
const FIXNOTE = (w: string) => w;
const chunks = (() => {
  const out: (typeof WORDS)[] = [];
  let cur: typeof WORDS = [];
  for (const w of WORDS) {
    cur.push(FIXNOTE(w.w) === w.w ? w : w);
    if (/[.?!,:]$/.test(w.w) || cur.length >= 3) {
      out.push(cur);
      cur = [];
    }
  }
  if (cur.length) out.push(cur);
  return out;
})();
const Captions: React.FC<{ t: number }> = ({ t }) => {
  let idx = -1;
  for (let i = 0; i < chunks.length; i++) {
    const start = chunks[i][0].s - 0.04;
    const end = i + 1 < chunks.length ? chunks[i + 1][0].s - 0.04 : chunks[i][chunks[i].length - 1].e + 0.4;
    if (t >= start && t < end) idx = i;
  }
  if (idx < 0) return null;
  return (
    <div style={{ position: "absolute", left: 60, width: 790, top: 1245, textAlign: "center", fontSize: 60, lineHeight: 1.12, color: INK }}>
      {chunks[idx].map((w, i) => {
        const key = KEYS.includes(w.w.toLowerCase().replace(/[^a-z0-9]/g, ""));
        const k = seg(t, w.s - 0.03, w.s + 0.12);
        const sc = 0.7 + 0.3 * (1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2));
        return (
          <span key={i} style={{ opacity: Math.min(1, k * 2), transform: `scale(${sc})`, marginRight: 14, display: "inline-block", fontFamily: key ? FB : "PoppinsM", background: key ? `linear-gradient(transparent 52%, ${YEL} 52%, ${YEL} 92%, transparent 92%)` : undefined, padding: "0 4px" }}>
            {w.w}
          </span>
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------- video */
export const Begadang: React.FC = () => {
  const t = useT();
  let sc = 0;
  SCENES.forEach((s, i) => { if (t >= s.a) sc = i; });
  const P = (t0: number, d = 0.35) => pop(t, t0, d);
  const punch = PUNCH.reduce((m, s) => (t >= s ? Math.max(m, Math.exp(-(t - s) / 0.1)) : m), 0);
  const zoom = 1 + 0.028 * punch;
  const wipeK = (() => {
    for (let i = 1; i < SCENES.length; i++) if (t >= SCENES[i].a && t < SCENES[i].a + 0.24) return seg(t, SCENES[i].a, SCENES[i].a + 0.24);
    return -1;
  })();

  // shared bits
  const sleepBrain = (s: number, y?: number) => (
    <Brain x={540} y={y ?? by(s)} s={s} eyes="flat" mouth={0} armL={20} armR={20} tilt={1.5 * Math.sin(t * 1.4)} />
  );

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="paper" cx="50%" cy="40%" r="75%">
            <stop offset="0" stopColor="#f5ebd3" />
            <stop offset="1" stopColor="#ddcca4" />
          </radialGradient>
          <filter id="wob" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.016" numOctaves="2" seed="7" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
          </filter>
          <radialGradient id="glow">
            <stop offset="0" stopColor="#fff6c0" stopOpacity="0.9" />
            <stop offset="1" stopColor="#fff6c0" stopOpacity="0" />
          </radialGradient>
          <clipPath id="winClip">
            <rect x={350} y={590} width={380} height={460} rx={10} />
          </clipPath>
        </defs>
        <rect width={1080} height={1920} fill="url(#paper)" />
        {Array.from({ length: 220 }, (_, i) => (
          <circle key={i} cx={hv(i, 1) * 1080} cy={hv(i, 2) * 1920} r={1 + hv(i, 3) * 2} fill="#8a7448" opacity={0.12} />
        ))}
        {Array.from({ length: 27 }, (_, i) => (
          <g key={i}>
            <line x1={30 + i * 40} y1={0} x2={30 + i * 40} y2={34} stroke="#6a5a42" strokeWidth={6} strokeLinecap="round" />
            <circle cx={30 + i * 40} cy={46} r={7} fill="#cdbb92" stroke="#6a5a42" strokeWidth={3} />
          </g>
        ))}

        <g transform={`translate(540 800) scale(${zoom}) translate(-540 -800)`}>
          <g filter="url(#wob)">
            <text x={64} y={316} fontFamily={FB} fontSize={46} fill={INK}>{SCENES[sc].lab}</text>
            <path d={`M 64,334 Q 120,346 ${64 + SCENES[sc].lab.length * 26},332`} fill="none" stroke={RED} strokeWidth={5} strokeLinecap="round" />
            <path d="M 70,1222 Q 540,1214 1010,1222" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
            {[0, 1, 2, 3, 4].map((i) => (
              <Spark key={i} x={120 + hv(i, 5) * 840} y={420 + hv(i, 6) * 500 + 14 * Math.sin(t * 2 + i)} s={0.5 + 0.3 * Math.sin(t * 3 + i)} o={0.35} />
            ))}

            {/* ================= A HOOK */}
            {sc === 0 && (
              <g>
                {([["BEGADANG", 0.14, 435], ["= GAMPANG", 1.62, 558], ["SAKIT?", 2.11, 681]] as [string, number, number][]).map(([tx, t0, y], i) => {
                  const p = pop(t, t0, 0.28);
                  if (p <= 0) return null;
                  const w = tx.length * 72 + 50;
                  const shake = t - t0 < 0.18 ? 7 * Math.sin(t * 130) : 0;
                  return (
                    <g key={i} transform={`translate(${540 + shake} ${y}) scale(${p})`}>
                      {i > 0 && <rect x={-w / 2} y={-86} width={w} height={108} fill={YEL} opacity={0.9} rx={8} />}
                      <text textAnchor="middle" fontFamily={FB} fontSize={112} fill={INK}>{tx}</text>
                    </g>
                  );
                })}
                <Brain x={540} y={by(1.3)} s={1.3} bags eyes={t < 0.55 ? "squint" : "flat"} mouth={t < 0.5 ? 0.9 * (1 - seg(t, 0.3, 0.55)) : 0} armL={20} armR={20} tilt={t < 0.5 ? -5 * Math.sin(t * 22) : 2 * Math.sin(t * 2)} sweat={t > 0.8} />
                {t < 0.85 &&
                  Array.from({ length: 18 }, (_, i) => {
                    const side = i % 2 ? 1 : -1;
                    const ang = ((hv(i, 9) - 0.5) * 70 * Math.PI) / 180;
                    const v = 420 + hv(i, 10) * 600;
                    const x = 540 + side * Math.cos(ang) * v * t * 0.7;
                    const y = by(1.3) + 90 + Math.sin(ang) * v * t * 0.7 + 260 * t * t;
                    return <circle key={i} cx={x} cy={y} r={Math.max(0, 11 * (1 - t / 0.85))} fill="#8fd3ff" stroke={INK} strokeWidth={2} />;
                  })}
                {t < 1.0 && (
                  <text x={850} y={940} textAnchor="middle" fontFamily={FB} fontSize={78} fill={RED} transform={`rotate(10 850 940) scale(1)`} opacity={1 - seg(t, 0.7, 1.0)}>
                    ATSYUU!
                  </text>
                )}
                <Stamp2 x={540} y={822} t={t} t0={2.9} text="BUKAN KEBETULAN" w={800} size={62} />
              </g>
            )}

            {/* ================= B IMMUNE PATROL */}
            {sc === 1 && (() => {
              const hits = [
                { h: 7.5, f: [-70, 830], to: [300, 1010] },
                { h: 8.15, f: [1150, 900], to: [790, 1030] },
                { h: 8.75, f: [-70, 1150], to: [340, 1130] },
              ];
              const guards = [0, 1, 2].map((k) => {
                const a = (t - 5.95) * 0.9 + k * 2.094;
                return { k, x: 540 + 340 * Math.cos(a), y: 1060 + 75 * Math.sin(a), d: Math.sin(a), f: Math.cos(a) > 0 ? 1 : -1 };
              });
              const gOn = P(5.95, 0.4);
              return (
                <g>
                  <Moon x={840} y={480 + 8 * Math.sin(t * 2)} s={1.2 * P(4.0, 0.4)} />
                  {[0, 1, 2].map((i) => <Spark key={i} x={640 + i * 90} y={430 + i * 40} s={0.8 * P(4.2 + i * 0.1)} />)}
                  {guards.filter((g) => g.d < 0).map((g) => gOn > 0 && <Guard key={g.k} x={g.x} y={g.y} s={0.62 * gOn} t={t} face={g.f} />)}
                  {sleepBrain(1.15)}
                  <Zs x={640} y={930} t={t} />
                  {guards.filter((g) => g.d >= 0).map((g) => gOn > 0 && <Guard key={g.k} x={g.x} y={g.y} s={0.78 * gOn} t={t} face={g.f} />)}
                  {hits.map((h, i) => {
                    const k = eio(seg(t, h.h - 1.3, h.h));
                    const gx = guards[0].x, gy = guards[0].y;
                    return (
                      <g key={i}>
                        {t >= h.h - 1.3 && t < h.h && <Germ x={lerp(h.f[0], h.to[0], k)} y={lerp(h.f[1], h.to[1], k)} s={0.8} rot={t * 60 + i * 40} />}
                        {t >= h.h - 0.14 && t < h.h && <polyline points={`${gx},${gy} ${(gx + h.to[0]) / 2 + 18},${(gy + h.to[1]) / 2 - 24} ${(gx + h.to[0]) / 2 - 14},${(gy + h.to[1]) / 2 + 10} ${h.to[0]},${h.to[1]}`} fill="none" stroke={YEL} strokeWidth={9} strokeLinejoin="round" />}
                        <Burst x={h.to[0]} y={h.to[1]} k={seg(t, h.h, h.h + 0.32)} />
                      </g>
                    );
                  })}
                </g>
              );
            })()}

            {/* ================= C PROTECTIVE SHIELD */}
            {sc === 2 && (() => {
              const domeO = seg(t, 10.7, 11.4);
              const dr = lerp(40, 1, 1) && eout(seg(t, 10.6, 12.2));
              const bounce = (t0: number, f: number[], to: number[], i: number) => {
                const k = t < t0 ? eio(seg(t, t0 - 0.7, t0)) : 1 - eio(seg(t, t0, t0 + 0.7));
                const x = lerp(f[0], to[0], k), y = lerp(f[1], to[1], k);
                return (
                  <g key={i}>
                    {t >= t0 - 0.7 && t < t0 + 0.7 && <Germ x={x} y={y} s={0.75} rot={(t - t0) * 300} />}
                    <Burst x={to[0]} y={to[1]} k={seg(t, t0, t0 + 0.3)} c="#6cc4f5" />
                  </g>
                );
              };
              return (
                <g>
                  <Moon x={850} y={470} s={1.0} />
                  <ellipse cx={540} cy={960} rx={310 * dr} ry={265 * dr} fill="#6cc4f5" opacity={0.14 * domeO} />
                  <ellipse cx={540} cy={960} rx={310 * dr} ry={265 * dr} fill="none" stroke={BLUE} strokeWidth={9} strokeDasharray="30 14" strokeDashoffset={-t * 30} opacity={domeO} />
                  {sleepBrain(1.1, by(1.1))}
                  <Zs x={650} y={930} t={t} />
                  {Array.from({ length: 12 }, (_, i) => {
                    const b = 9.84 + i * 0.16;
                    const th = ((-200 + i * (220 / 11)) * Math.PI) / 180;
                    const ex = 540 + 310 * Math.cos(th), ey = 960 + 265 * Math.sin(th);
                    const k = eout(seg(t, b, b + 0.6));
                    if (t < b) return null;
                    return <path key={i} transform={`translate(${lerp(540, ex, k)} ${lerp(880, ey, k) - 40 * Math.sin(Math.PI * k)})`} d="M 0,-16 Q 13,2 0,12 Q -13,2 0,-16 Z" fill="#6cc4f5" stroke={INK} strokeWidth={3} />;
                  })}
                  {bounce(12.3, [-60, 680], [275, 860], 0)}
                  {bounce(12.75, [1140, 760], [810, 900], 1)}
                  <g opacity={seg(t, 10.9, 11.3) * (1 - seg(t, 12.8, 13.0))}>
                    <line x1={250} y1={880} x2={190} y2={640} stroke={INK} strokeWidth={3} />
                    <text x={90} y={620} fontFamily="PoppinsM" fontSize={38} fill={INK}>zat pelindung</text>
                  </g>
                </g>
              );
            })()}

            {/* ================= D LACK OF SLEEP */}
            {sc === 3 && (() => {
              const asleep = sm(seg(t, 14.49, 15.0));
              const domeO = 0.9 * (1 - sm(seg(t, 14.49, 15.4)));
              const slip = (t0: number, f: number[], i: number) => {
                const k = eio(seg(t, t0, t0 + 1.0));
                if (t < t0) return null;
                return <Germ key={i} x={lerp(f[0], 540, k)} y={lerp(f[1], 930, k)} s={0.8 * (1 - 0.35 * seg(k, 0.85, 1))} rot={t * 90 + i * 30} o={1 - seg(k, 0.92, 1)} />;
              };
              const sneeze = seg(t, 16.55, 16.65) * (1 - seg(t, 16.95, 17.1));
              return (
                <g>
                  <Moon x={850} y={470} s={0.9} o={0.45} />
                  <ellipse cx={540} cy={960} rx={310} ry={265} fill="none" stroke={BLUE} strokeWidth={9} strokeDasharray="30 14" opacity={domeO * (0.7 + 0.3 * Math.sin(t * 25))} />
                  {asleep > 0.3 && (
                    <g opacity={seg(t, 14.7, 15.0) * 0.9}>
                      <path d="M 300,760 L 330,820 L 300,880 L 340,950" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
                      <path d="M 790,780 L 760,840 L 800,900" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
                    </g>
                  )}
                  <Guard x={250} y={1090} s={0.8} t={t} asleep={asleep} />
                  <Guard x={830} y={1090} s={0.8} t={t} asleep={asleep} face={-1} />
                  <Brain x={540} y={by(1.15)} s={1.15} bags eyes={t > 16.55 ? "squint" : "flat"} mouth={0.5 * sneeze} armL={20} armR={20} tilt={t > 16.55 ? 4 * Math.sin(t * 40) * (1 - seg(t, 16.55, 17)) : 2 * Math.sin(t * 1.5)} sweat={t > 15.5} />
                  {slip(15.58, [-70, 700], 0)}
                  {slip(15.78, [1150, 760], 1)}
                  {slip(15.98, [540, 560], 2)}
                  {t > 16.7 && (
                    <g transform={`translate(820 600) scale(${pop(t, 16.7, 0.3)})`}>
                      <path d="M 0,-60 L 56,40 L -56,40 Z" fill={RED} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
                      <text x={0} y={28} textAnchor="middle" fontFamily={FB} fontSize={64} fill="#fff">!</text>
                    </g>
                  )}
                </g>
              );
            })()}

            {/* ================= E TARGET 7 HOURS */}
            {sc === 4 && (() => {
              const ang = 210 * eio(seg(t, 19.49, 20.9));
              const a0 = -90, cx = 540, cy = 720, r = 230;
              const pt = (d: number): [number, number] => [cx + r * Math.cos(((a0 + d) * Math.PI) / 180), cy + r * Math.sin(((a0 + d) * Math.PI) / 180)];
              const [ex, ey] = pt(ang);
              const [sx, sy] = pt(0);
              return (
                <g>
                  <g transform={`translate(540 440) scale(${P(18.5, 0.35)})`}>
                    <rect x={-190} y={-40} width={380} height={80} rx={40} fill={YEL} stroke={INK} strokeWidth={5} />
                    <text textAnchor="middle" y={14} fontFamily={FB} fontSize={44} fill={INK}>orang dewasa</text>
                  </g>
                  <g opacity={P(19.4, 0.3)}>
                    <circle cx={cx} cy={cy} r={r} fill="#fffbea" stroke={INK} strokeWidth={8} />
                    {Array.from({ length: 12 }, (_, i) => {
                      const a = (i / 12) * 6.283;
                      return <line key={i} x1={cx + Math.sin(a) * (r - 26)} y1={cy - Math.cos(a) * (r - 26)} x2={cx + Math.sin(a) * (r - 8)} y2={cy - Math.cos(a) * (r - 8)} stroke={INK} strokeWidth={5} strokeLinecap="round" />;
                    })}
                  </g>
                  {ang > 1 && <path d={`M ${sx} ${sy} A ${r - 30} ${r - 30} 0 ${ang > 180 ? 1 : 0} 1 ${ex - (ex - cx) * 30 / r} ${ey - (ey - cy) * 30 / r}`} fill="none" stroke="#5b6fd6" strokeWidth={44} strokeLinecap="round" opacity={0.0} />}
                  {ang > 1 && (() => {
                    const rr = r - 52;
                    const p0: [number, number] = [cx + rr * Math.cos((a0 * Math.PI) / 180), cy + rr * Math.sin((a0 * Math.PI) / 180)];
                    const p1: [number, number] = [cx + rr * Math.cos(((a0 + ang) * Math.PI) / 180), cy + rr * Math.sin(((a0 + ang) * Math.PI) / 180)];
                    return <path d={`M ${p0[0]} ${p0[1]} A ${rr} ${rr} 0 ${ang > 180 ? 1 : 0} 1 ${p1[0]} ${p1[1]}`} fill="none" stroke="#5b6fd6" strokeWidth={46} strokeLinecap="round" />;
                  })()}
                  {Array.from({ length: 8 }, (_, i) => {
                    const [x, y] = pt(30 * i);
                    const k = pop(t, 19.55 + i * 0.17, 0.25);
                    return k > 0 ? <circle key={i} cx={x} cy={y} r={15 * k} fill={YEL} stroke={INK} strokeWidth={4} /> : null;
                  })}
                  <Moon x={cx} y={cy} s={0.9 * P(19.6, 0.4)} />
                  <g transform={`translate(540 1080) scale(${P(20.1, 0.25)})`}>
                    <rect x={-290} y={-92} width={580} height={124} rx={10} fill={YEL} opacity={0.92} />
                    <text textAnchor="middle" y={0} fontFamily={FB} fontSize={106} fill={INK}>≥ 7 JAM</text>
                  </g>
                  <text x={540} y={1170} textAnchor="middle" fontFamily="PoppinsM" fontSize={44} fill={INK} opacity={P(20.62, 0.3)}>per malam</text>
                </g>
              );
            })()}

            {/* ================= F THREE STEPS */}
            {sc === 5 && (() => {
              const act = t < 23.76 ? 0 : t < 27.84 ? 1 : t < 30.86 ? 2 : 3;
              const badge = [330, 540, 750].map((x, i) => {
                const on = act === i + 1;
                const s = P(22.45 + i * 0.1, 0.3) * (on ? 1.22 : 0.9);
                return (
                  <g key={i} transform={`translate(${x} 400) scale(${s})`} opacity={on ? 1 : 0.7}>
                    <circle r={46} fill={on ? YEL : "#efe2bd"} stroke={INK} strokeWidth={6} />
                    <text textAnchor="middle" y={19} fontFamily={FB} fontSize={56} fill={INK}>{i + 1}</text>
                  </g>
                );
              });
              return (
                <g>
                  <path d="M 380,400 L 490,400 M 590,400 L 700,400" stroke={INK} strokeWidth={4} strokeDasharray="4 12" strokeLinecap="round" />
                  {badge}
                  {/* step 1: phone off */}
                  {act === 1 && (() => {
                    const on = 1 - sm(seg(t, 26.95, 27.1));
                    const ringK = seg(t, 25.39, 27.0);
                    return (
                      <g opacity={P(23.8, 0.3)}>
                        <circle cx={540} cy={830} r={270} fill="none" stroke="#e8d9ae" strokeWidth={16} />
                        <circle cx={540} cy={830} r={270} fill="none" stroke={YEL} strokeWidth={16} strokeLinecap="round" strokeDasharray={2 * Math.PI * 270} strokeDashoffset={2 * Math.PI * 270 * ringK} transform="rotate(-90 540 830)" opacity={t > 25.3 ? 1 : 0} />
                        <circle cx={540} cy={830} r={250} fill="url(#glow)" opacity={0.7 * on} />
                        <rect x={430} y={650} width={220} height={360} rx={30} fill={on > 0.5 ? "#fff3b8" : "#2a2a35"} stroke={INK} strokeWidth={8} />
                        {[0, 1, 2].map((i) => <rect key={i} x={452 + (i % 2) * 90} y={690 + i * 70} width={64} height={52} rx={12} fill={BLUE} opacity={0.7 * on} />)}
                        <rect x={510} y={662} width={60} height={8} rx={4} fill={INK} />
                        <Burst x={540} y={830} k={seg(t, 27.0, 27.35)} />
                        {t > 27.2 && <Moon x={760} y={640} s={0.7 * pop(t, 27.2, 0.3)} />}
                        <text x={540} y={1130} textAnchor="middle" fontFamily={FB} fontSize={70} fill={INK} opacity={P(25.39, 0.25)}>30 menit</text>
                      </g>
                    );
                  })()}
                  {/* step 2: same hours */}
                  {act === 2 && (
                    <g opacity={P(27.9, 0.3)}>
                      <Moon x={360} y={600} s={0.7} />
                      <circle cx={720} cy={600} r={34} fill="#ffc83a" stroke={INK} strokeWidth={5} />
                      {Array.from({ length: 8 }, (_, i) => <line key={i} x1={720 + Math.cos(i * 0.785) * 46} y1={600 + Math.sin(i * 0.785) * 46} x2={720 + Math.cos(i * 0.785) * 64} y2={600 + Math.sin(i * 0.785) * 64} stroke={INK} strokeWidth={5} strokeLinecap="round" />)}
                      <Clock x={360} y={820} r={120} hAng={330} mAng={0} />
                      <Clock x={720} y={820} r={120} hAng={210} mAng={0} />
                      <text x={540} y={845} textAnchor="middle" fontFamily={FB} fontSize={90} fill={RED}>=</text>
                      {[0, 1, 2, 3, 4].map((i) => {
                        const k = pop(t, 28.95 + i * 0.4, 0.25);
                        return (
                          <g key={i} transform={`translate(${340 + i * 100} 1030) scale(${k})`}>
                            <circle r={34} fill="#fffbea" stroke={INK} strokeWidth={5} />
                            <path d="M -14,2 L -4,13 L 16,-12" fill="none" stroke="#2e9e55" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
                          </g>
                        );
                      })}
                      <text x={540} y={1140} textAnchor="middle" fontFamily={FB} fontSize={50} fill={INK} opacity={P(29.7, 0.3)}>tiap hari</text>
                    </g>
                  )}
                  {/* step 3: dark & cool room */}
                  {act === 3 && (() => {
                    const cur = eio(seg(t, 32.3, 33.1));
                    const cw = lerp(30, 192, cur);
                    return (
                      <g opacity={P(31.5, 0.3)}>
                        <rect x={350} y={590} width={380} height={460} rx={10} fill="#1d2a55" />
                        <g clipPath="url(#winClip)">
                          <Moon x={600} y={700} s={0.8} />
                          <Spark x={420} y={680} s={0.9} />
                          <Spark x={500} y={780} s={0.7} />
                          <rect x={350} y={590} width={cw} height={460} fill="#b3485f" stroke={INK} strokeWidth={5} />
                          <rect x={730 - cw} y={590} width={cw} height={460} fill="#b3485f" stroke={INK} strokeWidth={5} />
                          {[1, 2, 3].map((i) => <line key={i} x1={350 + cw * (i / 4)} y1={590} x2={350 + cw * (i / 4)} y2={1050} stroke={INK} strokeOpacity={0.3} strokeWidth={4} />)}
                          {[1, 2, 3].map((i) => <line key={i} x1={730 - cw * (i / 4)} y1={590} x2={730 - cw * (i / 4)} y2={1050} stroke={INK} strokeOpacity={0.3} strokeWidth={4} />)}
                        </g>
                        <rect x={350} y={590} width={380} height={460} rx={10} fill="none" stroke={INK} strokeWidth={10} />
                        <line x1={540} y1={590} x2={540} y2={1050} stroke={INK} strokeWidth={6} opacity={0.6} />
                        <Thermo x={880} y={830} k={sm(seg(t, 32.88, 33.6))} />
                        <g transform={`translate(190 760) rotate(${t * 25})`} opacity={seg(t, 32.88, 33.2)}>
                          {[0, 60, 120].map((a) => <line key={a} x1={-34} y1={0} x2={34} y2={0} stroke="#3a8fd8" strokeWidth={8} strokeLinecap="round" transform={`rotate(${a})`} />)}
                        </g>
                      </g>
                    );
                  })()}
                </g>
              );
            })()}

            {/* ================= G SEE A DOCTOR */}
            {sc === 6 && (() => {
              const dk = P(35.6, 0.35);
              return (
                <g>
                  <Clock x={260} y={600} r={92} hAng={t * 70} mAng={t * 420} />
                  <g transform="translate(800 600)">
                    <text fontFamily={FB} fontSize={96} fill={INK} textAnchor="middle">Z</text>
                    <line x1={-50} y1={-70} x2={50} y2={20} stroke={RED} strokeWidth={12} strokeLinecap="round" />
                    <line x1={50} y1={-70} x2={-50} y2={20} stroke={RED} strokeWidth={12} strokeLinecap="round" />
                  </g>
                  <Brain x={dk > 0 ? 400 : 540} y={by(1.1)} s={1.1} bags eyes="surprised" mouth={0} armL={20} armR={20} tilt={7 * Math.sin(t * 3)} sweat />
                  {dk > 0 && (
                    <g transform={`translate(810 ${by(1.0) - 40}) scale(${dk})`}>
                      <rect x={-70} y={10} width={140} height={150} rx={30} fill="#fff" stroke={INK} strokeWidth={6} />
                      <circle cx={0} cy={-34} r={52} fill="#f5c9a0" stroke={INK} strokeWidth={6} />
                      <path d="M -50,-44 A 52 40 0 0 1 50,-44" fill="#3a2a1e" stroke={INK} strokeWidth={4} />
                      <circle cx={-18} cy={-32} r={5} fill={INK} /><circle cx={18} cy={-32} r={5} fill={INK} />
                      <path d="M -14,-12 Q 0,0 14,-12" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
                      <path d="M -10,70 L 10,70 M 0,60 L 0,80" stroke={RED} strokeWidth={10} strokeLinecap="round" />
                      <path d="M -70,40 Q -90,100 -80,150 M 70,40 Q 90,100 80,150" fill="none" stroke={INK} strokeWidth={6} />
                    </g>
                  )}
                  {t > 36.0 && (
                    <g transform={`translate(700 ${by(1.0) - 250}) scale(${pop(t, 36.0, 0.3)})`}>
                      <path d="M -120,-60 L 120,-60 Q 140,-60 140,-40 L 140,30 Q 140,50 120,50 L 40,50 L 20,90 L 10,50 L -120,50 Q -140,50 -140,30 L -140,-40 Q -140,-60 -120,-60 Z" fill="#fffbea" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
                      <path d="M -14,-24 L 14,-24 M 0,-38 L 0,-10" stroke={RED} strokeWidth={12} strokeLinecap="round" transform="translate(0 6)" />
                      <text x={0} y={30} textAnchor="middle" fontFamily="PoppinsM" fontSize={30} fill={INK}>periksa</text>
                    </g>
                  )}
                </g>
              );
            })()}

            {/* ================= H CTA */}
            {sc === 7 && (() => {
              const pk = seg(t, 37.9, 39.2);
              const e = eio(pk);
              const px = lerp(360, 740, e), py = lerp(930, 940, e) - 300 * Math.sin(Math.PI * e);
              const rot = lerp(-25, 25, e);
              const perk = t > 39.3;
              return (
                <g>
                  <Stamp2 x={540} y={500} t={t} t0={36.6} text="MULAI MALAM INI" w={820} size={66} />
                  <Brain x={300} y={by(0.95)} s={0.95} eyes="happy" armL={20} armR={110 + 20 * Math.sin(t * 8)} mouth={0} />
                  <Brain x={790} y={by(0.95)} s={0.95} bags={!perk} eyes={perk ? "happy" : "flat"} armL={perk ? 120 : 20} armR={perk ? 120 : 20} tilt={perk ? 3 * Math.sin(t * 10) : 3} />
                  {!perk && <Zs x={850} y={930} t={t} />}
                  {pk > 0 && pk < 1 && (
                    <g>
                      <path d={`M 360,930 Q 550,${930 - 560} 740,940`} fill="none" stroke={INK} strokeWidth={4} strokeDasharray="6 14" opacity={0.6} />
                      <Plane x={px} y={py} rot={rot} />
                    </g>
                  )}
                  {perk && (
                    <g>
                      <Burst x={790} y={840} k={seg(t, 39.3, 39.7)} />
                      <g transform={`translate(790 700) scale(${pop(t, 39.4, 0.35)})`}>
                        <path d="M 0,40 C -70,-10 -50,-60 0,-25 C 50,-60 70,-10 0,40 Z" fill="#ef5a7a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
                      </g>
                    </g>
                  )}
                </g>
              );
            })()}

            {/* ================= I NOTES */}
            {sc === 8 && (
              <g>
                <g transform={`translate(540 700) scale(${P(40.6, 0.4)})`}>
                  <rect x={-440} y={-240} width={880} height={500} rx={12} fill="#000" opacity={0.15} transform="translate(8 10)" />
                  <rect x={-440} y={-250} width={880} height={500} rx={12} fill="#fffbea" stroke={INK} strokeWidth={5} />
                  <text x={0} y={-160} textAnchor="middle" fontFamily={FB} fontSize={56} fill={INK}>Catatan</text>
                  <text x={0} y={-80} textAnchor="middle" fontFamily="PoppinsM" fontSize={40} fill={INK}>Informasi umum, bukan pengganti</text>
                  <text x={0} y={-30} textAnchor="middle" fontFamily="PoppinsM" fontSize={40} fill={INK}>saran dokter.</text>
                  <text x={0} y={70} textAnchor="middle" fontFamily="PoppinsM" fontSize={34} fill="#5a4a38">Dasar: Cohen dkk. (2009);</text>
                  <text x={0} y={118} textAnchor="middle" fontFamily="PoppinsM" fontSize={34} fill="#5a4a38">AASM &amp; SRS (2015)</text>
                </g>
                <Brain x={540} y={by(0.85)} s={0.85} eyes="happy" armL={20} armR={130 + 15 * Math.sin(t * 8)} mouth={0} />
              </g>
            )}
          </g>
        </g>

        {/* page-turn wipe */}
        {wipeK >= 0 && (
          <g>
            <rect x={-1080 * eio(wipeK) + 1080 - 1080} y={0} width={1080} height={1920} fill="#e8dcbc" />
            <rect x={1075 - 1080 * eio(wipeK)} y={0} width={10} height={1920} fill={INK} opacity={0.8} />
          </g>
        )}
      </svg>
      <Captions t={t} />
      <Audio src={staticFile("begadang/audio_begadang.wav")} />
    </AbsoluteFill>
  );
};
