import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { seg, sm, eio, eout, lerp, hv, useT } from "../shorts-science/common";
import { Brain, INK, RED, pop } from "../yawn/Yawn";
import { Burst, Moon, Spark, Zs, Stamp2, Plane } from "../begadang/Begadang";
import timing from "./timing.json";

const WORDS = (timing as any).words as { w: string; s: number; e: number }[];
const KEYS = ["cegukan", "hik", "diafragma", "tiba-tiba", "pita", "menutup", "bersoda", "cepat", "mendadak", "dokter", "2", "tidur", "napas", "sendiri"];
const FB = "PoppinsB";
const G = 1210;
const by = (s: number) => G - 160 * s;
const YEL = "#ffd84a";
const BLUE = "#4a90d9";
const MUSCLE = "#d9786c";

const SCENES = [
  { a: 0, lab: "tahukah kamu?" },
  { a: 2.19, lab: "dari mana?" },
  { a: 6.42, lab: "saat cegukan" },
  { a: 11.29, lab: "pita suara" },
  { a: 13.82, lab: "pemicunya" },
  { a: 19.14, lab: "kenapa?" },
  { a: 22.75, lab: "biasanya" },
  { a: 24.42, lab: "kapan ke dokter?" },
  { a: 30.78, lab: "bagikan" },
  { a: 34.02, lab: "catatan" },
];
const PUNCH = [0.14, 2.19, 6.42, 11.29, 13.82, 19.14, 22.75, 24.42, 30.78];
const HIKS = [0.12, 0.85, 1.43, 13.35];

const chunks = (() => {
  const out: (typeof WORDS)[] = [];
  let cur: typeof WORDS = [];
  for (const w of WORDS) {
    cur.push(w);
    if (/[.?!,:]$/.test(w.w) || cur.length >= 3) { out.push(cur); cur = []; }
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
        const key = KEYS.includes(w.w.toLowerCase().replace(/[^a-z0-9-]/g, ""));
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

/* hiccup jump: returns [dy, squash] for time t given hik times */
const hic = (t: number, times: number[]) => {
  let dy = 0, sq = 0;
  for (const h of times) {
    const k = seg(t, h, h + 0.3);
    if (k > 0 && k < 1) { dy = Math.max(dy, 55 * Math.sin(Math.PI * k)); sq = Math.max(sq, Math.sin(Math.PI * k)); }
  }
  return { dy, sq };
};
const HikText: React.FC<{ x: number; y: number; t: number; t0: number; size?: number }> = ({ x, y, t, t0, size = 70 }) => {
  const k = seg(t, t0, t0 + 0.5);
  if (k <= 0 || k >= 1) return null;
  return (
    <text x={x} y={y - 60 * k} textAnchor="middle" fontFamily={FB} fontSize={size * (0.6 + 0.6 * Math.sin(Math.min(1, k * 2) * 1.57))} fill={RED} opacity={1 - k * k} transform={`rotate(${-8 + 16 * hv(Math.round(t0 * 10), 3)} ${x} ${y})`}>
      HIK!
    </text>
  );
};

/* torso cutaway */
const Torso: React.FC<{ t: number; contract: number; inh: number; dim?: number; gap?: number }> = ({ t, contract, inh, dim = 1 }) => {
  const apex = lerp(790, 865, contract);
  const ctrl = 2 * apex - 915;
  return (
    <g opacity={dim}>
      <path d="M 340,500 Q 340,470 380,470 L 700,470 Q 740,470 740,500 L 760,1010 Q 760,1070 700,1070 L 380,1070 Q 320,1070 320,1010 Z" fill="#fbeedd" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M 540,470 L 540,640 M 540,640 Q 500,660 470,690 M 540,640 Q 580,660 610,690" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <g transform={`translate(450 740) scale(${1 + 0.22 * inh} ${1 + 0.14 * inh})`}>
        <path d="M 30,-120 C -60,-120 -90,0 -70,100 C -60,140 10,140 40,110 C 60,60 60,-60 30,-120 Z" fill="#f4a0b4" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      </g>
      <g transform={`translate(630 740) scale(${-(1 + 0.22 * inh)} ${1 + 0.14 * inh})`}>
        <path d="M 30,-120 C -60,-120 -90,0 -70,100 C -60,140 10,140 40,110 C 60,60 60,-60 30,-120 Z" fill="#f4a0b4" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      </g>
      <path d={`M 322,915 Q 540,${ctrl} 758,915 L 758,960 Q 540,${ctrl + 45} 322,960 Z`} fill={MUSCLE} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <ellipse cx={540} cy={1010} rx={150} ry={40} fill="#f1d59a" stroke={INK} strokeWidth={5} opacity={0.8} />
    </g>
  );
};

export const Cegukan: React.FC = () => {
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

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="paper" cx="50%" cy="40%" r="75%">
            <stop offset="0" stopColor="#f5ebd3" />
            <stop offset="1" stopColor="#ddcca4" />
          </radialGradient>
          <filter id="wob" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.016" numOctaves="2" seed="11" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
          </filter>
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

            {/* ============ A HOOK */}
            {sc === 0 && (() => {
              const h = hic(t, HIKS);
              return (
                <g>
                  <g transform={`translate(540 520) scale(${pop(t, 0.14, 0.3)})`}>
                    <rect x={-330} y={-96} width={660} height={118} fill={YEL} opacity={0.9} rx={8} />
                    <text textAnchor="middle" fontFamily={FB} fontSize={112} fill={INK}>CEGUKAN?</text>
                  </g>
                  <Brain x={540} y={by(1.3) - h.dy * 1.6} s={1.3} eyes={h.sq > 0.2 ? "squint" : "open"} mouth={0.28 * h.sq} armL={20 + 40 * h.sq} armR={20 + 40 * h.sq} tilt={5 * (h.sq) * Math.sin(t * 40)} />
                  {HIKS.map((x, i) => <HikText key={i} x={i % 2 ? 330 : 770} y={by(1.3) - 40} t={t} t0={x} size={84} />)}
                  <ellipse cx={540} cy={1216} rx={190 - 35 * (h.dy / 55)} ry={14} fill="#000" opacity={0.18} />
                </g>
              );
            })()}

            {/* ============ B DIAPHRAGM INTRO */}
            {sc === 1 && (() => {
              const pulse = 1 + 0.04 * Math.sin(t * 6);
              return (
                <g>
                  <g transform="translate(540 800) scale(0.93) translate(-540 -800)">
                    <Torso t={t} contract={0} inh={0} />
                    <g opacity={P(3.3, 0.3) > 0 ? 1 : 0}>
                      <path d="M 322,915 Q 540,790 758,915 L 758,960 Q 540,835 322,960 Z" fill="none" stroke={YEL} strokeWidth={12} opacity={0.8 * (0.6 + 0.4 * Math.sin(t * 7))} transform={`translate(540 900) scale(${pulse}) translate(-540 -900)`} />
                    </g>
                  </g>
                  <g opacity={seg(t, 3.37, 3.7)}>
                    <line x1={760} y1={900} x2={860} y2={620} stroke={INK} strokeWidth={4} />
                    <circle cx={760} cy={900} r={7} fill={INK} />
                    <text x={780} y={590} fontFamily={FB} fontSize={52} fill={INK}>diafragma</text>
                  </g>
                  <g opacity={seg(t, 5.2, 5.5)}>
                    <line x1={330} y1={700} x2={230} y2={560} stroke={INK} strokeWidth={4} />
                    <circle cx={330} cy={700} r={7} fill={INK} />
                    <text x={70} y={540} fontFamily="PoppinsM" fontSize={44} fill={INK}>paru-paru</text>
                  </g>
                </g>
              );
            })()}

            {/* ============ C CONTRACTION */}
            {sc === 2 && (() => {
              const c = sm(seg(t, 7.69, 7.9)) * (1 - sm(seg(t, 11.0, 11.29)));
              const inh = sm(seg(t, 7.8, 9.9)) * (1 - sm(seg(t, 11.0, 11.29)));
              return (
                <g>
                  <g transform="translate(540 800) scale(0.93) translate(-540 -800)">
                    <Torso t={t} contract={c} inh={inh} />
                  </g>
                  {t > 7.69 && t < 8.3 && (
                    <g stroke={YEL} strokeWidth={9} strokeLinecap="round" fill="none">
                      <path d="M 300,960 L 270,985 L 300,1000 L 268,1030" />
                      <path d="M 780,960 L 810,985 L 780,1000 L 812,1030" />
                    </g>
                  )}
                  <g opacity={P(7.69, 0.3)}>
                    <g transform="translate(540 580) rotate(-4)">
                      <rect x={-280} y={-48} width={560} height={86} rx={12} fill="#fffbea" stroke={INK} strokeWidth={5} />
                      <text textAnchor="middle" y={14} fontFamily={FB} fontSize={44} fill={RED}>kontraksi tiba-tiba!</text>
                    </g>
                  </g>
                  {/* air arrows */}
                  {t > 9.67 && [0, 1, 2].map((i) => {
                    const k = ((t * 0.9 + i / 3) % 1);
                    return <path key={i} transform={`translate(${540} ${lerp(330, 640, k)})`} d="M -22,-16 L 0,10 L 22,-16" fill="none" stroke={BLUE} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(Math.PI * k)} />;
                  })}
                  <g opacity={seg(t, 9.67, 9.95)}>
                    <text x={540} y={300} textAnchor="middle" fontFamily={FB} fontSize={0} fill={INK}>.</text>
                    <text x={700} y={400} fontFamily={FB} fontSize={50} fill={BLUE}>udara</text>
                  </g>
                </g>
              );
            })()}

            {/* ============ D VOCAL FOLDS */}
            {sc === 3 && (() => {
              const close = sm(seg(t, 12.1, 12.3));
              const g = lerp(60, 0, close);
              const blocked = t > 12.2;
              const arrowK = ((t * 1.2) % 1);
              return (
                <g>
                  <path d="M 450,420 L 450,1050 M 630,420 L 630,1050" stroke={INK} strokeWidth={9} strokeLinecap="round" fill="none" />
                  <rect x={452} y={420} width={176} height={630} fill="#fbeedd" opacity={0.8} />
                  <path d={`M 452,690 Q ${540 - g},720 ${540 - g},740 Q 470,780 452,790 Z`} fill="#e58aa0" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
                  <path d={`M 628,690 Q ${540 + g},720 ${540 + g},740 Q 610,780 628,790 Z`} fill="#e58aa0" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
                  <g opacity={seg(t, 11.5, 11.8)}>
                    <line x1={452} y1={740} x2={300} y2={620} stroke={INK} strokeWidth={4} />
                    <text x={60} y={600} fontFamily={FB} fontSize={52} fill={INK}>pita suara</text>
                  </g>
                  {!blocked && [0, 1].map((i) => {
                    const k = ((arrowK + i * 0.5) % 1);
                    return <path key={i} transform={`translate(540 ${lerp(450, 650, k)})`} d="M -22,-16 L 0,10 L 22,-16" fill="none" stroke={BLUE} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(Math.PI * k)} />;
                  })}
                  {blocked && <Burst x={540} y={760} k={seg(t, 12.2, 12.55)} />}
                  {t > 12.3 && t < 13.35 && (
                    <g transform={`translate(540 560)`}>
                      <path d="M -24,-40 L 24,-40 M -24,-40 L 0,-10 L 24,-40" fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  )}
                  <HikText x={800} y={640} t={t} t0={13.35} size={100} />
                  <Brain x={800} y={by(0.7)} s={0.7} eyes={t > 13.3 ? "squint" : "open"} mouth={t > 13.35 && t < 13.7 ? 0.35 : 0} armL={20} armR={20} />
                </g>
              );
            })()}

            {/* ============ E TRIGGERS */}
            {sc === 4 && (() => {
              const rows = [
                { y: 520, t0: 14.45, label: "makan terlalu cepat" },
                { y: 740, t0: 16.0, label: "minuman bersoda" },
                { y: 960, t0: 17.3, label: "suhu mendadak" },
              ];
              return (
                <g>
                  {rows.map((r, i) => {
                    const k = pop(t, r.t0, 0.35);
                    if (k <= 0) return null;
                    return (
                      <g key={i} transform={`translate(540 ${r.y}) scale(${k})`}>
                        <rect x={-440} y={-92} width={880} height={184} rx={20} fill="#fffbea" stroke={INK} strokeWidth={6} />
                        <text x={-210} y={16} fontFamily={FB} fontSize={50} fill={INK}>{r.label}</text>
                        {i === 0 && (
                          <g transform="translate(-340 0)">
                            <circle r={56} fill="#fff" stroke={INK} strokeWidth={6} />
                            <circle r={36} fill="none" stroke={INK} strokeWidth={4} />
                            <path d="M -92,-34 L -64,-34 M -100,0 L -66,0 M -92,34 L -64,34" stroke={INK} strokeWidth={6} strokeLinecap="round" transform={`translate(${-6 * Math.sin(t * 20)} 0)`} />
                            <path d="M 70,-30 L 70,40 M 62,-30 L 62,-6 M 78,-30 L 78,-6" stroke={INK} strokeWidth={5} strokeLinecap="round" />
                          </g>
                        )}
                        {i === 1 && (
                          <g transform="translate(-340 0)">
                            <path d="M -36,-60 L 36,-60 L 28,60 L -28,60 Z" fill="#c98a3a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
                            <path d="M 14,-60 L 30,-96" stroke={RED} strokeWidth={7} strokeLinecap="round" />
                            {[0, 1, 2, 3].map((b) => <circle key={b} cx={-14 + b * 9} cy={40 - ((t * 50 + b * 22) % 90)} r={5} fill="#fff" stroke={INK} strokeWidth={2} />)}
                          </g>
                        )}
                        {i === 2 && (
                          <g transform="translate(-340 0)">
                            <rect x={-70} y={-30} width={50} height={64} rx={8} fill="#fff" stroke={INK} strokeWidth={5} />
                            <path d="M -62,-44 Q -56,-60 -62,-76 M -44,-44 Q -38,-60 -44,-76" fill="none" stroke={RED} strokeWidth={5} strokeLinecap="round" />
                            <rect x={22} y={-24} width={46} height={46} rx={8} fill="#bfe3ff" stroke={INK} strokeWidth={5} />
                            <path d="M -12,2 L 12,2 M 4,-8 L 14,2 L 4,12" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
                          </g>
                        )}
                      </g>
                    );
                  })}
                  <Brain x={540} y={by(0.65) + 4} s={0.65} eyes="open" mouth={0} armL={20} armR={20} />
                </g>
              );
            })()}

            {/* ============ F MYSTERY */}
            {sc === 5 && (
              <g>
                {[[330, 640, 1.3, 0], [770, 580, 1.6, 1.5], [560, 450, 1, 3]].map(([x, y, s, ph], i) => {
                  const p = pop(t, 19.3 + i * 0.25, 0.35);
                  return p > 0 ? <text key={i} x={x} y={y + 8 * Math.sin(t * 3 + ph)} textAnchor="middle" fontFamily={FB} fontSize={120 * s * p} fill={RED} transform={`rotate(${8 * Math.sin(t * 2 + ph)} ${x} ${y})`}>?</text> : null;
                })}
                <Brain x={540} y={by(1.25)} s={1.25} eyes="open" armL={70} armR={70} tilt={-4 + 3 * Math.sin(t * 3)} mouth={0} />
              </g>
            )}

            {/* ============ G USUALLY GOES AWAY */}
            {sc === 6 && (
              <g>
                {[0, 1, 2, 3].map((i) => {
                  const k = seg(t, 22.9 + i * 0.25, 24.2);
                  return <text key={i} x={300 + i * 150} y={900 - 400 * k - i * 40} textAnchor="middle" fontFamily={FB} fontSize={54 * (1 - 0.5 * k)} fill={RED} opacity={(1 - k) * P(22.8, 0.2)}>hik</text>;
                })}
                <Brain x={540} y={by(1.2)} s={1.2} eyes="happy" armL={20} armR={20} mouth={0} tilt={2 * Math.sin(t * 2)} />
                <g transform={`translate(780 700) scale(${pop(t, 23.7, 0.35)})`}>
                  <circle r={60} fill="#fff" stroke={INK} strokeWidth={6} />
                  <path d="M -26,4 L -8,24 L 28,-20" fill="none" stroke="#2e9e55" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </g>
            )}

            {/* ============ H WHEN TO SEE A DOCTOR */}
            {sc === 7 && (() => {
              const tiles = [
                { x: 270, n: "1", t0: 24.9, red: false },
                { x: 540, n: "2", t0: 25.6, red: false },
                { x: 810, n: "3+", t0: 26.12, red: true },
              ];
              const icons = [
                { x: 270, t0: 27.69, kind: "makan" },
                { x: 540, t0: 28.21, kind: "tidur" },
                { x: 810, t0: 28.8, kind: "napas" },
              ];
              const doc = P(29.32, 0.3);
              return (
                <g>
                  {tiles.map((tl, i) => {
                    const k = pop(t, tl.t0, 0.3);
                    if (k <= 0) return null;
                    const sh = tl.red && t < tl.t0 + 0.4 ? 6 * Math.sin(t * 90) : 0;
                    return (
                      <g key={i} transform={`translate(${tl.x + sh} 520) scale(${k})`}>
                        <rect x={-110} y={-100} width={220} height={200} rx={14} fill="#fffbea" stroke={tl.red ? RED : INK} strokeWidth={tl.red ? 9 : 6} />
                        <rect x={-110} y={-100} width={220} height={56} rx={14} fill={tl.red ? RED : "#c98a3a"} stroke={tl.red ? RED : INK} strokeWidth={6} />
                        <text textAnchor="middle" y={64} fontFamily={FB} fontSize={96} fill={tl.red ? RED : INK}>{tl.n}</text>
                        <text textAnchor="middle" y={-58} fontFamily="PoppinsM" fontSize={30} fill="#fff">hari</text>
                      </g>
                    );
                  })}
                  {icons.map((ic, i) => {
                    const k = pop(t, ic.t0, 0.3);
                    if (k <= 0) return null;
                    return (
                      <g key={i} transform={`translate(${ic.x} 840) scale(${k})`}>
                        <circle r={78} fill="#fffbea" stroke={INK} strokeWidth={6} />
                        {ic.kind === "makan" && (<g><circle r={34} fill="#fff" stroke={INK} strokeWidth={5} /><path d="M -58,-30 L -58,34 M -66,-30 L -66,-6 M -50,-30 L -50,-6" stroke={INK} strokeWidth={5} strokeLinecap="round" /></g>)}
                        {ic.kind === "tidur" && <Moon x={0} y={0} s={0.55} />}
                        {ic.kind === "napas" && (<g><path d="M -10,-40 C -50,-40 -60,10 -50,38 C -40,52 -14,44 -8,28 Z" fill="#f4a0b4" stroke={INK} strokeWidth={4} /><path d="M 10,-40 C 50,-40 60,10 50,38 C 40,52 14,44 8,28 Z" fill="#f4a0b4" stroke={INK} strokeWidth={4} /></g>)}
                        <path d="M -62,-62 L 62,62" stroke={RED} strokeWidth={10} strokeLinecap="round" opacity={0.9} />
                      </g>
                    );
                  })}
                  <Stamp2 x={540} y={1060} t={t} t0={29.32} text="PERIKSA KE DOKTER" w={900} size={60} rot={-4} />
                  {doc > 0 && <circle cx={940} cy={980} r={0} />}
                </g>
              );
            })()}

            {/* ============ I CTA */}
            {sc === 8 && (() => {
              const pk = seg(t, 31.4, 32.9);
              const e = eio(pk);
              const px = lerp(360, 740, e), py = lerp(930, 940, e) - 300 * Math.sin(Math.PI * e);
              const fh = hic(t, [33.35, 33.9]);
              return (
                <g>
                  <Stamp2 x={540} y={500} t={t} t0={30.78} text="KIRIM KE TEMANMU" w={860} size={58} />
                  <Brain x={300} y={by(0.95)} s={0.95} eyes="happy" armL={20} armR={110 + 20 * Math.sin(t * 8)} mouth={0} />
                  <Brain x={790} y={by(0.95) - fh.dy} s={0.95} eyes={t > 33.3 ? "squint" : "open"} mouth={0.3 * fh.sq} armL={20} armR={20} />
                  {pk > 0 && pk < 1 && (
                    <g>
                      <path d="M 360,930 Q 550,370 740,940" fill="none" stroke={INK} strokeWidth={4} strokeDasharray="6 14" opacity={0.6} />
                      <Plane x={px} y={py} rot={lerp(-25, 25, e)} />
                    </g>
                  )}
                  <HikText x={790} y={by(0.95) - 150} t={t} t0={33.35} />
                </g>
              );
            })()}

            {/* ============ J NOTES */}
            {sc === 9 && (
              <g>
                <g transform={`translate(540 700) scale(${P(34.1, 0.4)})`}>
                  <rect x={-440} y={-240} width={880} height={500} rx={12} fill="#000" opacity={0.15} transform="translate(8 10)" />
                  <rect x={-440} y={-250} width={880} height={500} rx={12} fill="#fffbea" stroke={INK} strokeWidth={5} />
                  <text x={0} y={-160} textAnchor="middle" fontFamily={FB} fontSize={56} fill={INK}>Catatan</text>
                  <text x={0} y={-80} textAnchor="middle" fontFamily="PoppinsM" fontSize={40} fill={INK}>Informasi umum, bukan pengganti</text>
                  <text x={0} y={-30} textAnchor="middle" fontFamily="PoppinsM" fontSize={40} fill={INK}>saran dokter.</text>
                  <text x={0} y={70} textAnchor="middle" fontFamily="PoppinsM" fontSize={34} fill="#5a4a38">Dasar: Mayo Clinic;</text>
                  <text x={0} y={118} textAnchor="middle" fontFamily="PoppinsM" fontSize={34} fill="#5a4a38">MSD Manual (cegukan)</text>
                </g>
                <Brain x={540} y={by(0.85)} s={0.85} eyes="happy" armL={20} armR={130 + 15 * Math.sin(t * 8)} mouth={0} />
              </g>
            )}
          </g>
        </g>

        {wipeK >= 0 && (
          <g>
            <rect x={-1080 * eio(wipeK)} y={0} width={1080} height={1920} fill="#e8dcbc" />
            <rect x={1075 - 1080 * eio(wipeK)} y={0} width={10} height={1920} fill={INK} opacity={0.8} />
          </g>
        )}
      </svg>
      <Captions t={t} />
      <Audio src={staticFile("cegukan/audio_cegukan.wav")} />
    </AbsoluteFill>
  );
};
void sm; void eout;
