import React from "react";
import { seg, sm, eio, eout, lerp, hv, useT } from "../shorts-science/common";
import {
  CleanShell, Torso, Lung, Diaphragm, BrainOrgan, GermCell, CrossIcon, PhoneIcon, AirArrow, Tag, Stamp, InfoCard, EndNote,
  wipeProgress, pop, OUT, TEAL, CORAL, SUN, SKY, FB,
} from "../style2/Clean";
import timing from "./timing.json";

const WORDS = (timing as any).words as { w: string; s: number; e: number }[];
const KEYS = ["hatsyi", "bersin", "saraf", "otak", "diafragma", "tenggorokan", "tisu", "lengan", "cuci", "dokter", "tetesan", "debu", "pengganggu"];
const STARTS = [0, 2.13, 6.52, 9.02, 13.08, 16.78, 19.64, 23.81, 27.67, 30.7];
const LABELS = ["hatsyi!", "pemicu", "sinyal saraf", "kerja sama", "hasilnya", "penyebaran", "cara aman", "kapan ke dokter?", "bagikan", "catatan"];
const TOTAL = 34;
const SKIN = "#f2c4a0";
const sh = { stroke: OUT, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/* ------------------------------------------------------- illustrations */
const NoseFront: React.FC<{ x: number; y: number; s?: number; blast?: number; t: number }> = ({ x, y, s = 1, blast = 0, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* closed eyes (reflex) */}
    <path d="M -210,-150 Q -165,-120 -120,-150 M 120,-150 Q 165,-120 210,-150" fill="none" stroke={OUT} strokeWidth={7} strokeLinecap="round" />
    <path d="M -220,-190 Q -165,-215 -110,-185 M 110,-185 Q 165,-215 220,-190" fill="none" stroke={OUT} strokeWidth={8} strokeLinecap="round" />
    <path d="M -34,-200 C -52,-70 -96,20 -126,62 C -156,102 -112,146 -62,134 C -30,154 30,154 62,134 C 112,146 156,102 126,62 C 96,20 52,-70 34,-200 Z" fill={SKIN} {...sh} />
    <path d="M -10,-170 C -18,-80 -40,-10 -70,40" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={9} strokeLinecap="round" />
    <ellipse cx={-46} cy={112} rx={24} ry={15} fill="#5a2f2a" />
    <ellipse cx={46} cy={112} rx={24} ry={15} fill="#5a2f2a" />
    <path d="M -126,62 C -96,84 -70,92 -52,84 M 126,62 C 96,84 70,92 52,84" fill="none" stroke="#d99a72" strokeWidth={5} strokeLinecap="round" />
    {blast > 0 && (
      <g>
        {Array.from({ length: 34 }, (_, i) => {
          const a = ((60 + hv(i, 2) * 60) * Math.PI) / 180;
          const sp = 380 + hv(i, 3) * 700;
          const k = blast;
          const cx = (i % 2 ? 46 : -46) + Math.cos(a) * sp * k * 0.9 * (hv(i, 4) > 0.5 ? 1 : -1);
          const cy = 120 + Math.sin(a) * sp * k * 0.75 + 140 * k * k;
          return <circle key={i} cx={cx} cy={cy} r={Math.max(0, (6 + hv(i, 5) * 12) * (1 - k * 0.6))} fill="#9edcff" stroke={OUT} strokeWidth={2.5} opacity={1 - k * 0.7} />;
        })}
        {[-1, 0, 1].map((d) => (
          <path key={d} d={`M ${d * 40},170 L ${d * 110},${170 + 160 * blast}`} stroke={SKY} strokeWidth={10} strokeLinecap="round" opacity={0.8 * (1 - blast)} />
        ))}
      </g>
    )}
  </g>
);
const Dust: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={(hv(i, 1) - 0.5) * 70} cy={(hv(i, 2) - 0.5) * 60} r={5 + hv(i, 3) * 9} fill="#9a8f84" stroke={OUT} strokeWidth={3} />)}
  </g>
);
const Pollen: React.FC<{ x: number; y: number; s?: number; o?: number; rot?: number }> = ({ x, y, s = 1, o = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    {Array.from({ length: 10 }, (_, i) => {
      const a = (i / 10) * 6.283;
      return <g key={i}><line x1={Math.cos(a) * 24} y1={Math.sin(a) * 24} x2={Math.cos(a) * 40} y2={Math.sin(a) * 40} stroke={OUT} strokeWidth={4} strokeLinecap="round" /><circle cx={Math.cos(a) * 44} cy={Math.sin(a) * 44} r={6} fill={SUN} stroke={OUT} strokeWidth={3} /></g>;
    })}
    <circle r={28} fill={SUN} {...sh} />
  </g>
);
const Perfume: React.FC<{ x: number; y: number; s?: number; o?: number; t: number }> = ({ x, y, s = 1, o = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-26} y={-8} width={52} height={64} rx={12} fill="#c8a2f0" {...sh} />
    <rect x={-10} y={-34} width={20} height={26} fill="#fff" {...sh} />
    <rect x={-16} y={-46} width={32} height={14} rx={5} fill={OUT} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-30 + i * 30},-60 q 14,-18 0,-34 q -14,-16 0,-32`} fill="none" stroke="#a679d8" strokeWidth={5} strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(t * 4 + i)} transform={`translate(${i * 2} ${-2 * Math.sin(t * 3 + i)})`} />)}
  </g>
);
const Cavity: React.FC<{ irritation: number; t: number }> = ({ irritation, t }) => (
  <g>
    <path d="M 270,830 C 300,730 430,690 570,710 C 710,730 810,800 830,900 C 810,985 710,1010 570,990 C 440,980 330,950 270,900 Z" fill="#ffe3dc" {...sh} />
    <path d="M 300,820 C 330,750 440,722 570,738 C 690,756 780,810 800,900 C 782,962 700,980 570,964 C 450,956 360,930 300,890" fill="none" stroke={`rgb(${240 + 15 * irritation},${120 - 50 * irritation * (0.6 + 0.4 * Math.sin(t * 9))},${150 - 70 * irritation})`} strokeWidth={22} strokeLinecap="round" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${292 + i * 4},${838 + i * 6} l -20,${-8 + i * 2}`} stroke={OUT} strokeWidth={3.5} strokeLinecap="round" opacity={0.8} />)}
    <path d="M 270,830 L 230,830 Q 190,850 200,880 Q 215,905 270,900" fill="#f2c4a0" {...sh} />
  </g>
);
const Eye: React.FC<{ x: number; y: number; close: number; s?: number }> = ({ x, y, close, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {close < 0.6 ? (
      <g>
        <ellipse rx={54} ry={32 * (1 - close * 1.3)} fill="#fff" {...sh} />
        <circle r={16 * (1 - close * 1.2)} fill={SKY} stroke={OUT} strokeWidth={4} />
      </g>
    ) : (
      <path d="M -54,0 Q 0,26 54,0" fill="none" stroke={OUT} strokeWidth={8} strokeLinecap="round" />
    )}
  </g>
);

export const Sneeze: React.FC = () => {
  const t = useT();
  let sc = 0;
  STARTS.forEach((s, i) => { if (t >= s) sc = i; });
  const wipe = wipeProgress(t, STARTS);
  const punch = STARTS.reduce((m, s) => (t >= s ? Math.max(m, Math.exp(-(t - s) / 0.1)) : m), 0);
  const P = (t0: number, d = 0.35) => pop(t, t0, d);
  const bez = (p: number[][], k: number): [number, number] => {
    const u = 1 - k;
    return [u ** 3 * p[0][0] + 3 * u * u * k * p[1][0] + 3 * u * k * k * p[2][0] + k ** 3 * p[3][0], u ** 3 * p[0][1] + 3 * u * u * k * p[1][1] + 3 * u * k * k * p[2][1] + k ** 3 * p[3][1]];
  };

  return (
    <CleanShell t={t} label={LABELS[sc]} sceneStart={STARTS[sc]} starts={STARTS} total={TOTAL} wipeK={wipe} audio="bersin/audio_bersin.wav" words={WORDS} keys={KEYS} zoom={1 + 0.028 * punch}>
      {/* ============== A HOOK */}
      {sc === 0 && (
        <g>
          <NoseFront x={540} y={760} s={1.5} blast={Math.min(1, (t + 0.35) / 1.5)} t={t} />
          <g transform={`translate(540 440) rotate(-6) scale(${pop(t, 0.0, 0.2)})`}>
            <text textAnchor="middle" fontFamily={FB} fontSize={120} fill={CORAL} stroke={OUT} strokeWidth={7} style={{ paintOrder: "stroke" }}>HATSYI!</text>
          </g>
        </g>
      )}

      {/* ============== B IRRITANTS */}
      {sc === 1 && (() => {
        const irr = seg(t, 4.78, 5.3) * (1 - seg(t, 6.3, 6.52) * 0.3);
        const entr = [292, 868];
        const item = (t0: number, t1: number, sx: number, sy: number) => {
          const k = eio(seg(t, t0 + 0.4, t1));
          return [lerp(sx, entr[0] + 40, k), lerp(sy, entr[1], k) + 12 * Math.sin(t * 5 + sx), k] as const;
        };
        const [dx, dy, dk] = item(2.13, 3.6, 270, 520);
        const [px, py, pk] = item(2.85, 4.4, 540, 470);
        const [sx, sy, sk] = item(4.04, 5.3, 810, 540);
        return (
          <g transform="translate(540 880) scale(1.2) translate(-540 -880)">
            <Cavity irritation={irr} t={t} />
            <Dust x={dx} y={dy} s={1.5 * P(2.13, 0.3) * (1 - 0.3 * dk)} o={1 - seg(dk, 0.9, 1)} />
            <Pollen x={px} y={py} s={1.5 * P(2.85, 0.3) * (1 - 0.3 * pk)} rot={t * 40} o={1 - seg(pk, 0.9, 1)} />
            <Perfume x={sx} y={sy} s={1.5 * P(4.04, 0.3) * (1 - 0.3 * sk)} t={t} o={1 - seg(sk, 0.9, 1)} />
            <Tag x={500} y={965} tx={560} ty={1090} text="lapisan hidung" o={seg(t, 5.45, 5.8)} />
          </g>
        );
      })()}

      {/* ============== C NERVE SIGNAL */}
      {sc === 2 && (() => {
        const path = [[690, 730], [700, 620], [760, 600], [800, 590]];
        const arrive = seg(t, 8.3, 8.6);
        return (
          <g transform="translate(540 880) scale(1.1) translate(-540 -880)">
            <Cavity irritation={0.8} t={t} />
            <BrainOrgan x={800} y={470} s={0.9} glow={arrive} />
            <path d={`M ${path[0][0]},${path[0][1]} C ${path[1][0]},${path[1][1]} ${path[2][0]},${path[2][1]} ${path[3][0]},${path[3][1]}`} fill="none" stroke={SUN} strokeWidth={10} strokeLinecap="round" opacity={P(6.6, 0.3) > 0 ? 1 : 0} />
            {[0, 1, 2, 3].map((i) => {
              const k = ((t - 7.0) * 0.8 + i * 0.25) % 1;
              const [qx, qy] = bez(path, Math.max(0, k));
              return t > 7.0 && t < 9.0 ? <circle key={i} cx={qx} cy={qy} r={13} fill="#fff" stroke={OUT} strokeWidth={4} /> : null;
            })}
            <Tag x={730} y={650} tx={420} ty={600} text="saraf" o={seg(t, 6.6, 6.9)} anchor="end" />
            <Tag x={760} y={420} tx={760} ty={310} text="" o={0} />
            <text x={800} y={650} textAnchor="middle" fontFamily={FB} fontSize={0} fill={OUT}>.</text>
            <g opacity={seg(t, 8.55, 8.85)}>
              <text x={540} y={1150} textAnchor="middle" fontFamily={FB} fontSize={0}>.</text>
              <Tag x={880} y={440} tx={1040} ty={360} text="otak" o={1} anchor="end" />
            </g>
          </g>
        );
      })()}

      {/* ============== D COORDINATION */}
      {sc === 3 && (() => {
        const eyeClose = sm(seg(t, 10.41, 10.6));
        const chest = seg(t, 10.67, 10.95) * (1 - seg(t, 12.9, 13.05));
        const dia = seg(t, 11.37, 11.7) * (1 - seg(t, 12.9, 13.05));
        const thr = seg(t, 12.23, 12.5) * (1 - seg(t, 12.9, 13.05));
        const sig = (x2: number, y2: number, t0: number) => {
          const k = seg(t, t0 - 0.4, t0);
          return <path d={`M 540,520 L ${lerp(540, x2, k)},${lerp(520, y2, k)}`} stroke={SUN} strokeWidth={8} strokeLinecap="round" strokeDasharray="12 14" opacity={t > t0 - 0.4 ? 0.9 : 0} />;
        };
        return (
          <g>
            <BrainOrgan x={540} y={470} s={0.55} glow={seg(t, 9.31, 9.7)} />
            {sig(300, 500, 10.41)}{sig(780, 500, 10.41)}
            <Eye x={290} y={500} close={eyeClose} s={0.9} />
            <Eye x={790} y={500} close={eyeClose} s={0.9} />
            <Torso x={540} y={950} s={0.78} />
            <rect x={512} y={600} width={56} height={170} rx={26} fill={thr > 0 ? "#ffb59f" : "#ffe3dc"} stroke={OUT} strokeWidth={5} />
            <Lung x={450} y={880} s={0.8} inh={0.1 * dia} />
            <Lung x={630} y={880} s={0.8} flip inh={0.1 * dia} />
            <Diaphragm x={540} y={1030} s={0.78} contract={dia} glow={dia} />
            <path d="M 400,760 q -20,40 0,80 M 680,760 q 20,40 0,80" fill="none" stroke={CORAL} strokeWidth={9} strokeLinecap="round" opacity={chest} />
            <Tag x={300} y={780} tx={70} ty={700} text="otot dada" o={seg(t, 10.67, 10.9)} />
            <Tag x={760} y={1060} tx={1010} ty={1130} text="diafragma" o={seg(t, 11.37, 11.7)} anchor="end" />
            <Tag x={540} y={700} tx={880} ty={680} text="tenggorokan" o={seg(t, 12.23, 12.5)} anchor="end" />
            <Tag x={290} y={525} tx={150} ty={610} text="mata" o={seg(t, 10.41, 10.7)} />
          </g>
        );
      })()}

      {/* ============== E EXPULSION */}
      {sc === 4 && (() => {
        const k = seg(t, 13.35, 15.0);
        return (
          <g>
            <NoseFront x={540} y={620} s={1.1} blast={Math.min(1, k + 0.05)} t={t} />
            {[0, 1, 2].map((i) => {
              const kk = eout(seg(t, 13.6 + i * 0.1, 15.4));
              const sx = [350, 540, 730][i], ex = [150, 540, 930][i];
              return (
                <g key={i} opacity={1 - seg(t, 15.0, 15.6)}>
                  {i === 0 && <Dust x={lerp(sx, ex, kk)} y={lerp(800, 1020, kk)} s={0.9} />}
                  {i === 1 && <Pollen x={lerp(sx, ex, kk)} y={lerp(820, 1120, kk)} s={0.9} rot={t * 90} />}
                  {i === 2 && <Perfume x={lerp(sx, ex, kk)} y={lerp(800, 1000, kk)} s={0.9} t={t} />}
                </g>
              );
            })}
            <g transform={`translate(540 330) scale(${P(13.5, 0.25)})`} opacity={0}>
              <text textAnchor="middle" fontFamily={FB} fontSize={0}>.</text>
            </g>
            <InfoCard x={540} y={1090} w={760} h={110} t={t} t0={14.0} lines={["pengganggu terusir"]} size={44} />
          </g>
        );
      })()}

      {/* ============== F SPREAD */}
      {sc === 5 && (() => {
        const k = seg(t, 16.9, 19.0);
        return (
          <g>
            <g transform="translate(260 760) scale(0.55) rotate(90)">
              <NoseFront x={0} y={0} s={1} blast={0} t={t} />
            </g>
            {Array.from({ length: 46 }, (_, i) => {
              const a = ((hv(i, 7) - 0.5) * 70 * Math.PI) / 180;
              const d = 120 + k * (300 + hv(i, 8) * 560);
              const px = 330 + Math.cos(a) * d, py = 800 + Math.sin(a) * d * 0.8 + 90 * k * k * hv(i, 9);
              const r = 5 + hv(i, 10) * 10;
              return (
                <g key={i} opacity={Math.min(1, k * 4)}>
                  <circle cx={px} cy={py} r={r} fill="#9edcff" stroke={OUT} strokeWidth={2.5} opacity={0.85} />
                  {i % 7 === 0 && <GermCell x={px} y={py} s={0.28} rot={i * 30} />}
                </g>
              );
            })}
            <Stamp x={540} y={450} t={t} t0={18.57} text="TETESAN KECIL" w={760} size={56} rot={-4} />
          </g>
        );
      })()}

      {/* ============== G SAFE WAYS */}
      {sc === 6 && (() => {
        const rows = [
          { y: 520, t0: 20.2, label: "tisu, lalu buang" },
          { y: 740, t0: 21.0, label: "atau lengan atas" },
          { y: 960, t0: 22.3, label: "cuci tangan" },
        ];
        return (
          <g>
            {rows.map((r, i) => {
              const k = pop(t, r.t0, 0.35);
              if (k <= 0) return null;
              return (
                <g key={i} transform={`translate(540 ${r.y}) scale(${k})`}>
                  <rect x={-440} y={-92} width={880} height={184} rx={28} fill="#fff" stroke={OUT} strokeWidth={5} />
                  <rect x={-440} y={-92} width={16} height={184} rx={8} fill={TEAL} />
                  <text x={-200} y={16} fontFamily={FB} fontSize={52} fill={OUT}>{r.label}</text>
                  <g transform="translate(-320 0)">
                    {i === 0 && (<g><rect x={-54} y={-14} width={108} height={64} rx={10} fill="#e8f4ff" {...sh} /><path d="M -30,-14 q 10,-40 30,-30 q 20,-10 30,30 Z" fill="#fff" {...sh} /></g>)}
                    {i === 1 && (<g><path d="M -60,30 L -20,-30 L 40,-20 L 60,40" fill="none" stroke={SKIN} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" /><path d="M 20,-22 L 50,-8 L 62,44" fill="none" stroke={TEAL} strokeWidth={36} strokeLinecap="round" strokeLinejoin="round" /></g>)}
                    {i === 2 && (<g><path d="M -40,-40 L 40,-40 L 40,-30 L 0,-30 L 0,-10" fill="none" stroke={OUT} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /><path d="M -2,2 q -8,16 0,24 q 8,-8 0,-24 Z" fill="#7cc8f5" {...sh} strokeWidth={3} />{[0, 1, 2].map((b) => <circle key={b} cx={-30 + b * 30} cy={46 - ((t * 30 + b * 10) % 30)} r={8} fill="#fff" stroke={OUT} strokeWidth={3} />)}</g>)}
                  </g>
                  <g transform="translate(360 0)">
                    <circle r={40} fill="#2e9e55" stroke={OUT} strokeWidth={4} />
                    <path d="M -16,2 L -4,14 L 18,-12" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                </g>
              );
            })}
          </g>
        );
      })()}

      {/* ============== H DOCTOR */}
      {sc === 7 && (
        <g>
          <CrossIcon x={540} y={640} s={pop(t, 26.95, 0.4) * 1.8} />
          <InfoCard x={540} y={980} w={820} h={150} t={t} t0={23.96} lines={["sering bersin dan mengganggu?"]} size={42} />
          <g opacity={seg(t, 26.95, 27.3)}>
            <path d="M 540,1060 L 540,1110" stroke={OUT} strokeWidth={6} strokeLinecap="round" />
          </g>
        </g>
      )}

      {/* ============== I CTA */}
      {sc === 8 && (() => {
        const k = eio(seg(t, 28.3, 29.8));
        return (
          <g>
            <Stamp x={540} y={500} t={t} t0={27.67} text="KIRIM KE TEMANMU" w={860} size={58} />
            <PhoneIcon x={800} y={880} s={1.0} on={1} />
            <g transform={`translate(${lerp(220, 760, k)} ${lerp(980, 840, k) - 280 * Math.sin(Math.PI * k)}) rotate(${lerp(-25, 15, k)})`}>
              <path d="M -50,0 L 60,-24 L 14,34 L 4,8 Z" fill="#fff" {...sh} />
              <path d="M 4,8 L 60,-24" stroke={OUT} strokeWidth={4} />
            </g>
            {t > 29.8 && (
              <g transform={`translate(800 700) scale(${pop(t, 29.8, 0.35)})`}>
                <circle r={46} fill={CORAL} stroke={OUT} strokeWidth={5} />
                <text textAnchor="middle" y={16} fontFamily={FB} fontSize={52} fill="#fff">1</text>
              </g>
            )}
          </g>
        );
      })()}

      {/* ============== J NOTES */}
      {sc === 9 && <EndNote t={t} t0={30.8} source={["Dasar: CDC (etika batuk & bersin);", "Li dkk. (2021), Cell"]} />}
    </CleanShell>
  );
};
void eout;
