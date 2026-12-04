import React from "react";
import { Shell, Tag, clamp, seg, eio, eout, lerp, rnd, useT } from "./common";

const KERNEL = "M 0,-170 C 120,-170 150,-60 130,40 C 115,110 50,170 0,200 C -50,170 -115,110 -130,40 C -150,-60 -120,-170 0,-170 Z";
const inside = (x: number, y: number) =>
  (x / 112) ** 2 + ((y + 35) / 128) ** 2 < 1 || (y >= 30 && y < 175 && Math.abs(x) < 104 * (1 - (y - 30) / 150));

const pts = (n: number, seed: number) => {
  const r = rnd(seed);
  const a: { x: number; y: number; r: number; k: number }[] = [];
  let g = 0;
  while (a.length < n && g++ < 20000) {
    const x = (r() - 0.5) * 260,
      y = -170 + r() * 360;
    if (inside(x, y)) a.push({ x, y, r: r(), k: r() });
  }
  return a;
};
const GRAINS = pts(300, 11);
const MOIST = pts(78, 23);

const LOBES = (() => {
  const r = rnd(5);
  const a: { x: number; y: number; r: number }[] = [];
  const n = 10;
  for (let i = 0; i < n; i++) {
    const ang = (i / n) * Math.PI * 2 + r() * 0.4;
    const d = 100 + r() * 70;
    a.push({ x: Math.cos(ang) * d * 1.08, y: Math.sin(ang) * d * 0.92, r: 62 + r() * 34 });
  }
  a.push({ x: 0, y: -5, r: 112 }, { x: -34, y: 30, r: 92 }, { x: 42, y: -32, r: 88 });
  return a;
})();
const BITS = (() => {
  const r = rnd(77);
  return Array.from({ length: 34 }, () => ({ a: r() * Math.PI * 2, d: 0.6 + r() * 0.8, r: 5 + r() * 11, o: 0.5 + r() * 0.5 }));
})();

const Flake: React.FC<{ g: number }> = ({ g }) => (
  <g>
    <ellipse cx={0} cy={250} rx={230 * g + 20} ry={26 * g + 6} fill="#000" opacity={0.35} />
    {LOBES.map((l, i) => (
      <g key={i}>
        <circle cx={l.x * g} cy={l.y * g} r={l.r * g} fill="url(#lobe)" stroke="rgba(150,95,35,.28)" strokeWidth={3} />
        <circle cx={l.x * g} cy={l.y * g} r={l.r * g} fill="url(#lobeRim)" />
      </g>
    ))}
  </g>
);
const HullPiece: React.FC<{ o: number }> = ({ o }) => (
  <g opacity={o} transform="translate(-70 168) rotate(-24)">
    <path d="M -44,6 C -32,-30 28,-38 50,-6 C 34,-8 4,-2 -44,6 Z" fill="url(#hullG)" stroke="#6b3a08" strokeWidth={2} />
  </g>
);

export const Popcorn: React.FC = () => {
  const t = useT();
  const CY = 780;
  const RUP = 19.5;
  // ---- camera
  let s = 1,
    rot = -8;
  if (t >= 3) {
    s =
      t < 5.2
        ? lerp(1, 1.9, eio(seg(t, 3, 5.2)))
        : t < 10
          ? lerp(1.9, 1.95, seg(t, 5.2, 10))
          : t < RUP
            ? lerp(1.95, 2.2, seg(t, 10, RUP))
            : lerp(2.2, 1, eio(seg(t, RUP, 25)));
    rot = t < RUP ? -8 * (1 - eio(seg(t, 3, 4.6))) : -8 * eio(seg(t, RUP, 25));
  } else {
    const slowT = t < 1.1 ? t : t < 1.9 ? 1.1 : 1.1 + (t - 1.9) * 0.45;
    s = 1 + 0.02 * slowT;
  }
  const heat = t < RUP ? seg(t, 10, RUP) : 1 - eout(seg(t, RUP, 21));
  const shake = t >= 10 && t < RUP ? heat * heat * 2.6 : 0;
  const sx = shake * Math.sin(t * 58),
    sy = shake * Math.cos(t * 47);

  const phaseA = t < 2.2;
  const flakeOn = phaseA || t >= RUP;
  let g = 1;
  if (phaseA) {
    const tt = clamp(t / 0.75);
    g = 0.72 + 0.28 * eout(tt) + 0.035 * Math.sin(Math.PI * tt) * (t < 1.1 ? 1 : 0);
  } else if (t >= RUP) g = 0.18 + 0.82 * eout(seg(t, RUP, 24));
  const flakeO = phaseA ? 1 : seg(t, RUP, RUP + 0.35);
  const coreO = t < RUP ? 1 : 1 - seg(t, RUP + 0.3, RUP + 1.6);
  const hullSplit = eout(seg(t, RUP, 22));
  const extOn = !phaseA && t < RUP;
  const reveal = lerp(0, 620, eio(seg(t, 3.5, 5.2)));
  const crackP = seg(t, 17.6, RUP);
  const moistO = seg(t, 5.3, 6.4) * (t < RUP ? 1 : coreO);
  const hullPieceO = phaseA ? 1 : seg(t, 22.5, 24);

  // pressure gauge
  const pr = t < RUP ? Math.pow(seg(t, 10, RUP), 1.5) : lerp(1, 0.06, eout(seg(t, RUP, 20.8)));
  const gaugeO = seg(t, 9.8, 10.5) * (1 - seg(t, 21.6, 22.4));
  const lab = (a: number, b: number) => seg(t, a, a + 0.6) * (1 - seg(t, b, b + 0.5));

  return (
    <Shell ep="popcorn" glow={0.55 + 0.5 * heat}>
      <defs>
        <radialGradient id="lobe" cx=".38" cy=".3" r=".85">
          <stop offset="0" stopColor="#fffdf7" />
          <stop offset=".55" stopColor="#f8ebd0" />
          <stop offset="1" stopColor="#d6b988" />
        </radialGradient>
        <linearGradient id="lobeRim" x1="0" y1="0" x2="1" y2="0">
          <stop offset=".55" stopColor="#ffb561" stopOpacity="0" />
          <stop offset="1" stopColor="#ffb561" stopOpacity=".6" />
        </linearGradient>
        <radialGradient id="kerG" cx=".38" cy=".3" r=".9">
          <stop offset="0" stopColor="#f7bd48" />
          <stop offset=".5" stopColor="#c9801a" />
          <stop offset="1" stopColor="#6d3a08" />
        </radialGradient>
        <linearGradient id="kerRim" gradientUnits="userSpaceOnUse" x1="20" y1="0" x2="150" y2="0">
          <stop offset="0" stopColor="#ffd9a0" stopOpacity="0" />
          <stop offset="1" stopColor="#ffd9a0" stopOpacity=".85" />
        </linearGradient>
        <linearGradient id="hullG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6a233" />
          <stop offset=".6" stopColor="#b8650f" />
          <stop offset="1" stopColor="#7a410a" />
        </linearGradient>
        <radialGradient id="coreG" cx=".45" cy=".4" r=".7">
          <stop offset="0" stopColor="#fff6e0" />
          <stop offset=".7" stopColor="#f0daa8" />
          <stop offset="1" stopColor="#d6b073" />
        </radialGradient>
        <radialGradient id="heatG" cx=".5" cy=".42" r=".62">
          <stop offset=".35" stopColor="#ff7a1c" stopOpacity="0" />
          <stop offset="1" stopColor="#ff6a10" stopOpacity=".85" />
        </radialGradient>
        <radialGradient id="mCyan">
          <stop offset="0" stopColor="#b8e8ff" stopOpacity=".9" />
          <stop offset=".4" stopColor="#6cc4f5" stopOpacity=".38" />
          <stop offset="1" stopColor="#6cc4f5" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="mWarm">
          <stop offset="0" stopColor="#fffaf0" stopOpacity=".95" />
          <stop offset=".45" stopColor="#ffd9a8" stopOpacity=".4" />
          <stop offset="1" stopColor="#ffb870" stopOpacity="0" />
        </radialGradient>
        <clipPath id="kerClip">
          <path d={KERNEL} />
        </clipPath>
        <clipPath id="revClip">
          <circle cx={0} cy={10} r={reveal} />
        </clipPath>
        <clipPath id="leftHalf">
          <rect x={-400} y={-400} width={404} height={800} />
        </clipPath>
        <clipPath id="rightHalf">
          <rect x={4} y={-400} width={400} height={800} />
        </clipPath>
        <filter id="bl3">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      <g transform={`translate(540 ${CY}) scale(${s}) rotate(${rot})`}>
        {/* exterior */}
        {extOn && (
          <g transform={`translate(${sx} ${sy})`}>
            <path d={KERNEL} fill="url(#kerG)" />
            <path d={KERNEL} fill="url(#kerRim)" />
            <path d="M -70,-120 C -20,-150 40,-140 70,-110" stroke="#ffe2a8" strokeOpacity=".5" strokeWidth={9} fill="none" strokeLinecap="round" filter="url(#bl3)" />
            <path d="M -60,-20 C -50,30 -30,80 -10,120" stroke="#7a410a" strokeOpacity=".35" strokeWidth={3} fill="none" />
            <path d="M 40,-60 C 55,-10 50,40 30,90" stroke="#7a410a" strokeOpacity=".3" strokeWidth={3} fill="none" />
          </g>
        )}
        {/* cross-section */}
        {t >= 3.5 && coreO > 0 && (
          <g clipPath="url(#revClip)" opacity={coreO} transform={`translate(${sx} ${sy})`}>
            <path d={KERNEL} fill="url(#coreG)" />
            <g clipPath="url(#kerClip)">
              {GRAINS.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r={1.4 + p.r * 2.4} fill="#b88f4f" opacity={0.18 + p.k * 0.18} />
              ))}
              <ellipse cx={-34} cy={122} rx={40} ry={27} transform="rotate(24 -34 122)" fill="#e2b66f" stroke="#bf8c42" strokeWidth={3} opacity={0.9} />
              {MOIST.map((p, i) => {
                const pulse = 0.8 + 0.2 * Math.sin(t * 2.2 + p.k * 9);
                const rr = (3 + p.r * 4.5) * (1 + 1.5 * heat) * pulse;
                return (
                  <g key={i} opacity={moistO * 0.75}>
                    <circle cx={p.x} cy={p.y} r={rr * 2.6} fill="url(#mCyan)" opacity={1 - heat} />
                    <circle cx={p.x} cy={p.y} r={rr * 2.9} fill="url(#mWarm)" opacity={heat} />
                  </g>
                );
              })}
              <path d={KERNEL} fill="url(#heatG)" opacity={heat * 0.85} />
            </g>
            {/* intact hull band */}
            {t < RUP && <path d={KERNEL} fill="none" stroke="url(#hullG)" strokeWidth={24} strokeLinejoin="round" />}
            {t < RUP && <path d={KERNEL} fill="none" stroke="url(#kerRim)" strokeWidth={24} />}
            {crackP > 0 && (
              <g>
                <path d="M 124,-96 L 100,-72 L 110,-48 L 86,-20 L 94,4" fill="none" stroke="#ff8a2a" strokeWidth={10} opacity={0.6} filter="url(#bl3)" strokeDasharray={170} strokeDashoffset={170 * (1 - crackP)} />
                <path d="M 124,-96 L 100,-72 L 110,-48 L 86,-20 L 94,4" fill="none" stroke="#2a1204" strokeWidth={3.5} strokeDasharray={170} strokeDashoffset={170 * (1 - crackP)} />
              </g>
            )}
          </g>
        )}
        {/* hull plates splitting */}
        {t >= RUP && t < 23.5 && (
          <g opacity={1 - seg(t, 20.5, 22.2)}>
            <g transform={`translate(${-95 * hullSplit} ${30 * hullSplit}) rotate(${-16 * hullSplit})`}>
              <g clipPath="url(#leftHalf)">
                <path d={KERNEL} fill="none" stroke="url(#hullG)" strokeWidth={24} />
              </g>
            </g>
            <g transform={`translate(${95 * hullSplit} ${24 * hullSplit}) rotate(${16 * hullSplit})`}>
              <g clipPath="url(#rightHalf)">
                <path d={KERNEL} fill="none" stroke="url(#hullG)" strokeWidth={24} />
              </g>
            </g>
          </g>
        )}
        {/* flake */}
        {flakeOn && (
          <g opacity={flakeO}>
            <Flake g={g} />
            <HullPiece o={hullPieceO} />
          </g>
        )}
        {/* starch bits */}
        {phaseA &&
          (() => {
            const k = t < 1.1 ? t : 1.1;
            const o = 1 - seg(t, 1.9, 2.2);
            return BITS.map((b, i) => {
              const d = 250 + b.d * 260 * eout(clamp(k / 1.1));
              return <circle key={i} cx={Math.cos(b.a) * d} cy={Math.sin(b.a) * d * 0.9} r={b.r} fill="#fff8ea" opacity={b.o * o * 0.85} />;
            });
          })()}
        {t >= RUP &&
          t < 24.5 &&
          BITS.map((b, i) => {
            const k = eout(seg(t, RUP, 23.5));
            const d = 150 + b.d * 300 * k;
            return <circle key={i} cx={Math.cos(b.a) * d} cy={Math.sin(b.a) * d * 0.9} r={b.r * 0.9} fill="#fff8ea" opacity={b.o * (1 - seg(t, 22.5, 24.5)) * seg(t, RUP, RUP + 0.3) * 0.8} />;
          })}
      </g>

      {/* pop shock ring, soft */}
      {t < 0.8 && <circle cx={540} cy={CY} r={260 + 420 * eout(t / 0.8)} fill="none" stroke="#ffd7a0" strokeOpacity={0.22 * (1 - t / 0.8)} strokeWidth={3} />}

      {/* labels */}
      <Tag x={279} y={761} tx={86} ty={560} text="Tough hull" o={lab(5.6, 9.6)} />
      <Tag x={559} y={570} tx={600} ty={470} text="Starchy core" o={lab(6.2, 9.6)} />
      <Tag x={636} y={914} tx={830} ty={1060} text="Trapped water" o={lab(6.8, 9.9)} anchor="end" />

      {/* pressure gauge */}
      <g opacity={gaugeO}>
        <text x={290} y={318} fontFamily="PoppinsM" fontSize={26} fill="#ffe2b8" letterSpacing={4}>
          PRESSURE
        </text>
        <rect x={290} y={336} width={500} height={12} rx={6} fill="#ffffff" opacity={0.12} />
        <rect x={290} y={336} width={500 * pr} height={12} rx={6} fill="#ff9a3c" />
        <rect x={290} y={336} width={500 * pr} height={12} rx={6} fill="#ffd9a0" opacity={0.35} />
      </g>
    </Shell>
  );
};
