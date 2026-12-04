import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { seg, sm, lerp, hv, useT } from "../shorts-science/common";
import timing from "./timing.json";

const INK = "#2b2118";
const RED = "#c63b2b";
const WORDS = (timing as any).words as { w: string; s: number; e: number }[];
const KEYS = ["oksigen", "keliru", "mendinginkan", "waspada", "memperdebatkannya", "menular", "sosial", "beragam", "terjawab"];

const back = (x: number) => {
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
const pop = (t: number, t0: number, d = 0.4) => back(seg(t, t0, t0 + d));
const FONT_B = "PoppinsB";

/* ---------------------------------------------------------------- mascot */
const BRAIN = "M -120,10 C -150,-60 -90,-130 -30,-110 C 0,-150 80,-140 95,-95 C 150,-90 160,-10 120,20 C 140,70 80,112 30,97 C 0,125 -70,120 -80,82 C -130,85 -150,40 -120,10 Z";

type Eyes = "open" | "squint" | "surprised" | "happy" | "flat";
const Brain: React.FC<{ x: number; y: number; s?: number; mouth?: number; eyes?: Eyes; armL?: number; armR?: number; tilt?: number; sweat?: boolean; o?: number }> = ({
  x, y, s = 1, mouth = 0, eyes = "open", armL = 15, armR = 15, tilt = 0, sweat = false, o = 1,
}) => {
  const eye = (cx: number, sign: number) => {
    if (eyes === "squint") return <path d={`M ${cx - sign * 18},12 L ${cx + sign * 14},26 L ${cx - sign * 18},40`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />;
    if (eyes === "happy") return <path d={`M ${cx - 17},30 Q ${cx},8 ${cx + 17},30`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />;
    if (eyes === "flat") return <path d={`M ${cx - 17},26 L ${cx + 17},26`} stroke={INK} strokeWidth={6} strokeLinecap="round" />;
    const r = eyes === "surprised" ? 19 : 14;
    return (
      <g>
        <ellipse cx={cx} cy={24} rx={r} ry={r + 3} fill="#fff" stroke={INK} strokeWidth={4} />
        <circle cx={cx + sign * 3} cy={26} r={eyes === "surprised" ? 5 : 6.5} fill={INK} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt})`} opacity={o}>
      {/* legs */}
      <path d="M -40,100 L -46,150" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d="M 40,100 L 46,150" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <ellipse cx={-56} cy={156} rx={24} ry={11} fill={INK} />
      <ellipse cx={56} cy={156} rx={24} ry={11} fill={INK} />
      {/* arms */}
      <g transform={`translate(-128 20) rotate(${armL})`}>
        <path d="M 0,0 Q -22,38 -10,78" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <circle cx={-10} cy={82} r={10} fill="#f7aebd" stroke={INK} strokeWidth={4} />
      </g>
      <g transform={`translate(128 20) rotate(${-armR})`}>
        <path d="M 0,0 Q 22,38 10,78" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <circle cx={10} cy={82} r={10} fill="#f7aebd" stroke={INK} strokeWidth={4} />
      </g>
      {/* body */}
      <path d={BRAIN} fill="#f7aebd" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M 0,-108 C -14,-76 12,-46 0,-14" fill="none" stroke="#d0728a" strokeWidth={5} strokeLinecap="round" />
      <path d="M -70,-70 C -52,-62 -50,-40 -66,-30" fill="none" stroke="#d0728a" strokeWidth={5} strokeLinecap="round" />
      <path d="M 66,-82 C 90,-72 92,-46 72,-38" fill="none" stroke="#d0728a" strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={-62} cy={-62} rx={18} ry={9} fill="#fff" opacity={0.35} transform="rotate(-30 -62 -62)" />
      {/* face */}
      <circle cx={-78} cy={52} r={14} fill="#ff8aa0" opacity={0.5} />
      <circle cx={78} cy={52} r={14} fill="#ff8aa0" opacity={0.5} />
      {eye(-42, 1)}
      {eye(42, -1)}
      {mouth > 0.05 ? (
        <g>
          <ellipse cx={0} cy={66} rx={20 + 16 * mouth} ry={6 + 36 * mouth} fill="#6a2230" stroke={INK} strokeWidth={5} />
          <ellipse cx={0} cy={66 + 22 * mouth} rx={13 + 5 * mouth} ry={7 + 8 * mouth} fill="#f08098" />
        </g>
      ) : (
        <path d="M -22,64 Q 0,82 22,64" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      )}
      {sweat && <path d="M 112,-40 Q 124,-18 112,-8 Q 100,-18 112,-40 Z" fill="#8fd3ff" stroke={INK} strokeWidth={3} />}
    </g>
  );
};

/* ------------------------------------------------------------------ props */
const Card: React.FC<{ x: number; y: number; w: number; h: number; t: number; t0: number; lines: string[]; rot?: number; shake?: number; size?: number }> = ({ x, y, w, h, t, t0, lines, rot = -2, shake = 0, size = 50 }) => {
  const p = pop(t, t0);
  if (p <= 0) return null;
  return (
    <g transform={`translate(${x + shake} ${y}) rotate(${rot}) scale(${p})`}>
      <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} rx={10} fill="#000" opacity={0.16} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="#fffbea" stroke={INK} strokeWidth={5} />
      <rect x={-48} y={-h / 2 - 18} width={96} height={30} fill="#f4efe0" opacity={0.85} transform="rotate(-3)" />
      {lines.map((l, i) => (
        <text key={i} x={0} y={-((lines.length - 1) * size * 0.55) + i * size * 1.1 + size * 0.34} textAnchor="middle" fontFamily={FONT_B} fontSize={size} fill={INK}>
          {l}
        </text>
      ))}
    </g>
  );
};
const Stamp: React.FC<{ x: number; y: number; t: number; t0: number; text: string }> = ({ x, y, t, t0, text }) => {
  const k = seg(t, t0, t0 + 0.16);
  if (k <= 0) return null;
  const sc = lerp(2.4, 1, k);
  return (
    <g transform={`translate(${x} ${y}) rotate(-10) scale(${sc})`} opacity={Math.min(1, k * 1.5)}>
      <rect x={-170} y={-60} width={340} height={120} rx={14} fill="none" stroke={RED} strokeWidth={10} />
      <text x={0} y={30} textAnchor="middle" fontFamily={FONT_B} fontSize={88} fill={RED} letterSpacing={4}>
        {text}
      </text>
    </g>
  );
};
const Q: React.FC<{ x: number; y: number; t: number; t0: number; s?: number; ph?: number }> = ({ x, y, t, t0, s = 1, ph = 0 }) => {
  const p = pop(t, t0, 0.35);
  if (p <= 0) return null;
  return (
    <text x={x} y={y + 8 * Math.sin(t * 3 + ph)} textAnchor="middle" fontFamily={FONT_B} fontSize={120 * s * p} fill={RED} transform={`rotate(${8 * Math.sin(t * 2 + ph)} ${x} ${y})`}>
      ?
    </text>
  );
};
const Heart: React.FC<{ x: number; y: number; k: number; t: number }> = ({ x, y, k, t }) => (
  <g transform={`translate(${x} ${y}) scale(${k * (1 + 0.06 * Math.sin(t * 6))})`}>
    <path d="M 0,40 C -70,-10 -50,-60 0,-25 C 50,-60 70,-10 0,40 Z" fill="#ef5a7a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  </g>
);

/* ---------------------------------------------------------------- captions */
const chunks = (() => {
  const out: { ws: typeof WORDS }[] = [];
  let cur: typeof WORDS = [];
  for (const w of WORDS) {
    cur.push(w);
    if (/[.?!,:]$/.test(w.w) || cur.length >= 4) { out.push({ ws: cur }); cur = []; }
  }
  if (cur.length) out.push({ ws: cur });
  return out;
})();
const Captions: React.FC<{ t: number }> = ({ t }) => {
  let idx = -1;
  for (let i = 0; i < chunks.length; i++) {
    const start = chunks[i].ws[0].s - 0.05;
    const end = i + 1 < chunks.length ? chunks[i + 1].ws[0].s - 0.05 : chunks[i].ws[chunks[i].ws.length - 1].e + 0.5;
    if (t >= start && t < end) idx = i;
  }
  if (idx < 0) return null;
  return (
    <div style={{ position: "absolute", left: 60, width: 790, top: 1245, textAlign: "center", fontFamily: "PoppinsM", fontSize: 54, lineHeight: 1.15, color: INK }}>
      {chunks[idx].ws.map((w, i) => {
        const key = KEYS.includes(w.w.toLowerCase().replace(/[^a-z]/g, ""));
        const o = seg(t, w.s - 0.03, w.s + 0.1);
        return (
          <span key={i} style={{ opacity: o, marginRight: 14, display: "inline-block", fontFamily: key ? FONT_B : "PoppinsM", background: key ? "linear-gradient(transparent 52%, #ffd84a 52%, #ffd84a 92%, transparent 92%)" : undefined, padding: "0 4px" }}>
            {w.w}
          </span>
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ video */
export const Yawn: React.FC = () => {
  const t = useT();
  const lab = t < 2.1 ? "menguap" : t < 9.24 ? "dugaan lama" : t < 18.24 ? "dugaan baru" : t < 25.4 ? "menular?" : t < 29 ? "jadi?" : "catatan";
  const scn = (a: number, b: number) => seg(t, a, a + 0.2) * (1 - seg(t, b - 0.2, b));
  const G = 1210; // ground line y
  const by = (s: number) => G - 160 * s;

  // ---- S1
  const yawn1 = t < 1.7 ? 0.95 - 0.05 * Math.sin(t * 6) : 0.95 * (1 - seg(t, 1.7, 2.05));
  // ---- S3 / S4 mouths
  const mouthS3 = seg(t, 10.8, 11.1) * (1 - seg(t, 12.3, 12.6)) * 0.6;
  const mouthL = sm(seg(t, 18.8, 19.2)) * (1 - sm(seg(t, 20.0, 20.4)));
  const mouthR = sm(seg(t, 20.7, 21.1)) * (1 - sm(seg(t, 21.9, 22.3)));
  const flaskP = seg(t, 5.9, 6.4);

  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="paper" cx="50%" cy="40%" r="75%">
            <stop offset="0" stopColor="#f5ebd3" />
            <stop offset="1" stopColor="#ddcca4" />
          </radialGradient>
          <filter id="wob" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.016" numOctaves="2" seed="4" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
          </filter>
          <clipPath id="flaskClip">
            <path d="M -22,-70 L -22,-20 L -60,50 Q -66,70 -46,70 L 46,70 Q 66,70 60,50 L 22,-20 L 22,-70 Z" />
          </clipPath>
        </defs>
        <rect width={1080} height={1920} fill="url(#paper)" />
        {Array.from({ length: 220 }, (_, i) => (
          <circle key={i} cx={hv(i, 1) * 1080} cy={hv(i, 2) * 1920} r={1 + hv(i, 3) * 2} fill="#8a7448" opacity={0.12} />
        ))}
        {/* spiral binding */}
        {Array.from({ length: 27 }, (_, i) => (
          <g key={i}>
            <line x1={30 + i * 40} y1={0} x2={30 + i * 40} y2={34} stroke="#6a5a42" strokeWidth={6} strokeLinecap="round" />
            <circle cx={30 + i * 40} cy={46} r={7} fill="#cdbb92" stroke="#6a5a42" strokeWidth={3} />
          </g>
        ))}

        <g filter="url(#wob)">
          {/* topic label */}
          <text x={64} y={316} fontFamily={FONT_B} fontSize={46} fill={INK}>
            {lab}
          </text>
          <path d={`M 64,334 Q 120,346 ${64 + lab.length * 26},332`} fill="none" stroke={RED} strokeWidth={5} strokeLinecap="round" />
          {/* ground line */}
          <path d="M 70,1222 Q 540,1214 1010,1222" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />

          {/* ---------------- S1 hook */}
          {t < 2.1 && (
            <g opacity={1 - seg(t, 1.9, 2.1)}>
              <Brain x={540} y={by(1.5)} s={1.5} mouth={yawn1} eyes="squint" armL={150 - 120 * seg(t, 1.7, 2.05)} armR={150 - 120 * seg(t, 1.7, 2.05)} tilt={2 * Math.sin(t * 5)} />
              <text x={540} y={560} textAnchor="middle" fontFamily={FONT_B} fontSize={84} fill={INK} transform={`rotate(-5 540 560)`} opacity={1 - seg(t, 1.5, 1.9)}>
                Huaaah~
              </text>
              {[0, 1, 2].map((i) => (
                <path key={i} d={`M ${400 + i * 140},${640 + (i === 1 ? -20 : 0)} q 10,-40 30,-50`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
              ))}
            </g>
          )}

          {/* ---------------- S2 old guess */}
          {t >= 2.1 && t < 9.24 && (
            <g opacity={scn(2.1, 9.24)}>
              <Card x={540} y={560} w={760} h={300} t={t} t0={2.15} lines={["Dugaan lama:", "otak kurang oksigen"]} shake={t > 8.4 && t < 8.75 ? 8 * Math.sin(t * 90) : 0} size={52} />
              <circle cx={190} cy={850} r={0} />
              <g transform="translate(860 880)" opacity={flaskP}>
                <g clipPath="url(#flaskClip)">
                  <rect x={-70} y={10} width={140} height={70} fill="#7fd1ff" opacity={0.85} />
                  {[0, 1, 2, 3].map((i) => (
                    <circle key={i} cx={-20 + i * 14} cy={50 - ((t * 40 + i * 17) % 55)} r={5} fill="#fff" opacity={0.9} />
                  ))}
                </g>
                <path d="M -22,-70 L -22,-20 L -60,50 Q -66,70 -46,70 L 46,70 Q 66,70 60,50 L 22,-20 L 22,-70 Z" fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
                <line x1={-30} y1={-70} x2={30} y2={-70} stroke={INK} strokeWidth={7} strokeLinecap="round" />
              </g>
              <Brain x={540} y={by(1.0)} s={1.0} eyes={t > 8.4 ? "surprised" : "open"} armL={20} armR={t > 8.4 ? 120 : 20} sweat={t > 4.2 && t < 8.4} mouth={t > 8.4 ? 0.3 : 0} />
              <Stamp x={560} y={600} t={t} t0={8.4} text="KELIRU" />
            </g>
          )}

          {/* ---------------- S3 brain cooling */}
          {t >= 9.24 && t < 18.24 && (
            <g opacity={scn(9.24, 18.24)}>
              <Card x={540} y={520} w={780} h={230} t={t} t0={10.76} lines={["Mungkin: pendingin otak"]} size={50} />
              {/* cool air arrows */}
              {[0, 1, 2].map((i) => {
                const k = seg(t, 11.3 + i * 0.25, 11.9 + i * 0.25) * (1 - seg(t, 13.3, 13.8));
                return (
                  <g key={i} opacity={k}>
                    <path d={`M ${270 + i * 40},${760 + i * 70} Q ${360 + i * 20},${800 + i * 60} ${430 + i * 10},${860 + i * 40}`} fill="none" stroke="#3a8fd8" strokeWidth={8} strokeLinecap="round" strokeDasharray="18 14" strokeDashoffset={-((t * 60) % 32)} />
                    <path d={`M ${430 + i * 10},${860 + i * 40} l -24,-6 l 10,24 z`} fill="#3a8fd8" />
                  </g>
                );
              })}
              {/* thermometer */}
              <g transform="translate(870 860)" opacity={seg(t, 11.2, 11.6)}>
                <rect x={-18} y={-140} width={36} height={190} rx={18} fill="#fff" stroke={INK} strokeWidth={6} />
                <circle cx={0} cy={80} r={34} fill={INK} />
                {(() => {
                  const k = sm(seg(t, 11.8, 13.6));
                  const h = lerp(150, 50, k);
                  const col = k < 0.5 ? "#e0523a" : "#3a8fd8";
                  return (
                    <g>
                      <circle cx={0} cy={80} r={26} fill={col} />
                      <rect x={-8} y={80 - h} width={16} height={h} fill={col} />
                    </g>
                  );
                })()}
              </g>
              {/* snowflake */}
              <g transform={`translate(${650} ${760}) rotate(${t * 20})`} opacity={seg(t, 12.2, 12.6) * (1 - seg(t, 13.6, 14))}>
                {[0, 60, 120].map((a) => (
                  <line key={a} x1={-30} y1={0} x2={30} y2={0} stroke="#3a8fd8" strokeWidth={7} strokeLinecap="round" transform={`rotate(${a})`} />
                ))}
              </g>
              {/* alert rays */}
              {[0, 1, 2, 3, 4].map((i) => {
                const a = (-150 + i * 30) * (Math.PI / 180);
                return <line key={i} x1={540 + Math.cos(a) * 250} y1={by(1) + Math.sin(a) * 200} x2={540 + Math.cos(a) * 300} y2={by(1) + Math.sin(a) * 240} stroke="#f2b01e" strokeWidth={8} strokeLinecap="round" opacity={seg(t, 14.0, 14.3) * (1 - seg(t, 15.6, 16))} />;
              })}
              <Card x={450} y={790} w={600} h={130} t={t} t0={16.3} lines={["masih diperdebatkan"]} rot={2} size={46} />
              <Q x={110} y={900} t={t} t0={16.6} ph={0} />
              <Q x={770} y={960} t={t} t0={16.8} ph={2} s={0.9} />
              <Brain x={540} y={by(1.0)} s={1.0} mouth={mouthS3} eyes={t > 14.0 && t < 15.6 ? "surprised" : mouthS3 > 0.1 ? "squint" : "open"} armL={t > 14 && t < 15.6 ? 90 : 20} armR={t > 14 && t < 15.6 ? 90 : 20} tilt={t > 16.3 ? 6 * Math.sin((t - 16.3) * 4) : 0} />
            </g>
          )}

          {/* ---------------- S4 contagious */}
          {t >= 18.24 && t < 25.4 && (
            <g opacity={scn(18.24, 25.4)}>
              <Brain x={290} y={by(0.9)} s={0.9} mouth={mouthL} eyes={mouthL > 0.1 ? "squint" : "open"} armL={20 + 120 * mouthL} armR={20 + 120 * mouthL} />
              <Brain x={790} y={by(0.9)} s={0.9} mouth={mouthR} eyes={mouthR > 0.1 ? "squint" : "open"} armL={20 + 120 * mouthR} armR={20 + 120 * mouthR} />
              {/* yawn "wave" travelling left to right */}
              {(() => {
                const k = seg(t, 19.9, 20.7);
                if (k <= 0 || k >= 1) return null;
                return (
                  <text x={lerp(360, 720, k)} y={820 - 70 * Math.sin(k * Math.PI)} textAnchor="middle" fontFamily={FONT_B} fontSize={54} fill={INK} opacity={Math.sin(k * Math.PI)}>
                    huaah
                  </text>
                );
              })()}
              <Heart x={540} y={760} k={pop(t, 21.8, 0.4)} t={t} />
              <Card x={540} y={520} w={780} h={150} t={t} t0={23.0} lines={["bukti: masih beragam"]} rot={-2} size={48} />
            </g>
          )}

          {/* ---------------- S5 shrug */}
          {t >= 25.4 && t < 29 && (
            <g opacity={scn(25.4, 29)}>
              <Q x={330} y={620} t={t} t0={25.6} s={1.3} />
              <Q x={770} y={560} t={t} t0={25.8} s={1.6} ph={1.5} />
              <Q x={560} y={430} t={t} t0={26.0} s={1} ph={3} />
              <Brain x={540} y={by(1.25)} s={1.25} eyes="open" armL={70} armR={70} tilt={-4 + 3 * Math.sin(t * 3)} mouth={0} />
            </g>
          )}

          {/* ---------------- S6 notes */}
          {t >= 29 && (
            <g opacity={seg(t, 29, 29.3)}>
              <g transform={`translate(540 640) scale(${pop(t, 29.1)})`}>
                <rect x={-440} y={-240} width={880} height={500} rx={12} fill="#000" opacity={0.15} transform="translate(8 10)" />
                <rect x={-440} y={-250} width={880} height={500} rx={12} fill="#fffbea" stroke={INK} strokeWidth={5} />
                <text x={0} y={-160} textAnchor="middle" fontFamily={FONT_B} fontSize={56} fill={INK}>Catatan</text>
                <text x={0} y={-80} textAnchor="middle" fontFamily="PoppinsM" fontSize={40} fill={INK}>Informasi umum, bukan pengganti</text>
                <text x={0} y={-30} textAnchor="middle" fontFamily="PoppinsM" fontSize={40} fill={INK}>saran dokter.</text>
                <text x={0} y={70} textAnchor="middle" fontFamily="PoppinsM" fontSize={34} fill="#5a4a38">Dasar: Provine dkk. (1987);</text>
                <text x={0} y={118} textAnchor="middle" fontFamily="PoppinsM" fontSize={34} fill="#5a4a38">Gallup &amp; Gallup (2007)</text>
              </g>
              <Brain x={540} y={by(0.85)} s={0.85} eyes="happy" armL={20} armR={130 + 15 * Math.sin(t * 8)} mouth={0} />
            </g>
          )}
        </g>
      </svg>
      <Captions t={t} />
      <Audio src={staticFile("yawn/audio_yawn.wav")} />
    </AbsoluteFill>
  );
};
