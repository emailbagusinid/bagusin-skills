import React from "react";
import { seg, sm, eio, eout, lerp, hv, useT } from "../shorts-science/common";
import { CleanShell, CrossIcon, MoonIcon, Tag, Stamp, InfoCard, EndNote, wipeProgress, pop, OUT, TEAL, CORAL, SUN, SKY, FB } from "../style2/Clean";
import timing from "./timing.json";
import warpData from "./warp.json";

/* maps real time (new eleven_v3 narration) -> scene time (layout was built on the first narration) */
const ANCH = (warpData as any).anchors as [number, number][];
const warp = (tn: number) => {
  for (let i = 0; i < ANCH.length - 1; i++) {
    const [a, b] = ANCH[i], [c, d] = ANCH[i + 1];
    if (tn < c) return b + ((tn - a) / (c - a)) * (d - b);
  }
  const [a, b] = ANCH[ANCH.length - 1];
  return b + (tn - a);
};

const WORDS = (timing as any).words as { w: string; s: number; e: number }[];
const KEYS = ["pegal", "laktat", "mitos", "faktanya", "kerusakan", "serat", "memanjang", "peradangan", "perbaikan", "diteliti", "bertahap", "ringan", "istirahat", "dokter", "gelap", "normal", "simpan", "1-3", "1–3"];
const STARTS = [0, 2.81, 7.68, 11.58, 20.79, 28.01, 35.44, 44.93, 48.88, 58.4, 66.4, 73.8, 80.56, 83.4];
const LABELS = ["pegal?", "kata orang", "mitos #1", "fakta", "sumbernya", "gerakan pemicu", "respons tubuh", "mitos #2", "fakta", "tips", "waspada", "ringkasnya", "simpan", "catatan"];
const TOTAL = 87;
const SKIN = "#f2c4a0";
const MUS = "#ef8a7a";
const sh = { stroke: OUT, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/* --------------------------------------------------------- illustrations */
const Arm: React.FC<{ x: number; y: number; s?: number; sore?: number; t: number; lower?: number }> = ({ x, y, s = 1, sore = 0, t, lower = 0 }) => {
  const ang = lerp(-70, 10, lower);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* upper arm */}
      <path d="M -170,40 C -150,-10 -40,-30 20,-10 L 30,50 C -40,60 -140,80 -170,40 Z" fill={SKIN} {...sh} />
      <path d="M -120,-8 C -90,-60 -20,-50 0,-12" fill={sore > 0 ? `rgb(${239},${138 - 40 * sore},${122 - 40 * sore})` : MUS} {...sh} />
      {/* forearm */}
      <g transform={`translate(20 20) rotate(${ang})`}>
        <path d="M 0,-30 L 170,-24 Q 190,0 170,24 L 0,30 Z" fill={SKIN} {...sh} />
        <g transform="translate(200 0)">
          <rect x={-12} y={-70} width={24} height={140} rx={8} fill="#6b7b86" {...sh} />
          <rect x={-40} y={-90} width={80} height={36} rx={10} fill={OUT} />
          <rect x={-40} y={54} width={80} height={36} rx={10} fill={OUT} />
        </g>
      </g>
      {sore > 0 && [0, 1, 2].map((i) => (
        <path key={i} d={`M ${-90 + i * 40},-70 l 10,-24 l -14,0 l 10,-24`} fill="none" stroke={CORAL} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={sore * (0.5 + 0.5 * Math.sin(t * 9 + i))} />
      ))}
    </g>
  );
};
const Molecule: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M 0,-40 L 35,-20 L 35,20 L 0,40 L -35,20 L -35,-20 Z" fill="#c8ecf0" {...sh} />
    <text textAnchor="middle" y={11} fontFamily={FB} fontSize={30} fill={TEAL}>La</text>
  </g>
);
const Fibers: React.FC<{ x: number; y: number; s?: number; tears?: number; patch?: number; glow?: number; t: number }> = ({ x, y, s = 1, tears = 0, patch = 0, glow = 0, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <ellipse rx={420} ry={230} fill={CORAL} opacity={0.16 * glow * (0.8 + 0.2 * Math.sin(t * 5))} />}
    {Array.from({ length: 6 }, (_, i) => {
      const yy = -150 + i * 60;
      return (
        <g key={i}>
          <rect x={-360} y={yy - 24} width={720} height={48} rx={24} fill={i % 2 ? "#f49c8c" : MUS} {...sh} />
          {[-240, -80, 80, 240].map((xx, j) => <line key={j} x1={xx} y1={yy - 22} x2={xx + 12} y2={yy + 22} stroke="#fff" strokeOpacity={0.3} strokeWidth={4} />)}
          {tears > 0 && hv(i, 3) < 0.75 && (() => {
            const tx = -250 + hv(i, 4) * 500;
            const k = seg(tears, hv(i, 5) * 0.6, hv(i, 5) * 0.6 + 0.4);
            return k > 0 ? (
              <g>
                <path d={`M ${tx - 18 * k},${yy - 20} l 10,14 l -12,10 l 12,16`} fill="none" stroke="#8a1f2d" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
                {patch > 0 && <rect x={tx - 34} y={yy - 20} width={60} height={40} rx={10} fill="#ffe7b0" stroke={OUT} strokeWidth={3} opacity={seg(patch, hv(i, 6) * 0.5, hv(i, 6) * 0.5 + 0.4)} />}
              </g>
            ) : null;
          })()}
        </g>
      );
    })}
  </g>
);
const Stairs: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => {
  const k = (t * 0.4) % 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -160,-120 L -80,-120 L -80,-60 L 0,-60 L 0,0 L 80,0 L 80,60 L 160,60 L 160,120 L -160,120 Z" fill="#dbe9ee" {...sh} />
      <circle cx={lerp(-120, 120, k)} cy={lerp(-150, 30, k)} r={22} fill={CORAL} {...sh} />
      <path d={`M ${lerp(-120, 120, k)},${lerp(-128, 52, k)} l 0,40`} stroke={OUT} strokeWidth={8} strokeLinecap="round" />
    </g>
  );
};
const Card3: React.FC<{ y: number; t: number; t0: number; label: string; icon: React.ReactNode; tone?: string; badge?: React.ReactNode }> = ({ y, t, t0, label, icon, tone = TEAL, badge }) => {
  const k = pop(t, t0, 0.3);
  if (k <= 0) return null;
  return (
    <g transform={`translate(540 ${y}) scale(${k})`}>
      <rect x={-440} y={-82} width={880} height={164} rx={28} fill="#fff" stroke={tone === CORAL ? CORAL : OUT} strokeWidth={tone === CORAL ? 6 : 5} />
      <rect x={-440} y={-82} width={16} height={164} rx={8} fill={tone} />
      <text x={-230} y={15} fontFamily={FB} fontSize={44} fill={OUT}>{label}</text>
      <g transform="translate(-330 0)">{icon}</g>
      {badge && <g transform="translate(370 0)">{badge}</g>}
    </g>
  );
};
const Check: React.FC = () => (
  <g><circle r={36} fill="#2e9e55" stroke={OUT} strokeWidth={4} /><path d="M -15,2 L -4,13 L 16,-11" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g>
);
const Bang: React.FC = () => (
  <g><circle r={36} fill={CORAL} stroke={OUT} strokeWidth={4} /><text textAnchor="middle" y={16} fontFamily={FB} fontSize={48} fill="#fff">!</text></g>
);
const MythCard: React.FC<{ t: number; t0: number; n: string; lines: string[] }> = ({ t, t0, n, lines }) => {
  const k = pop(t, t0, 0.35);
  return (
    <g transform={`translate(540 760) scale(${k}) rotate(${-2 + 1.5 * Math.sin(t * 2)})`}>
      <rect x={-420} y={-250} width={840} height={500} rx={36} fill="#fff" stroke={OUT} strokeWidth={6} />
      <rect x={-420} y={-250} width={840} height={120} rx={36} fill={OUT} />
      <text textAnchor="middle" y={-168} fontFamily={FB} fontSize={64} fill={SUN} letterSpacing={6}>MITOS {n}</text>
      {lines.map((l, i) => <text key={i} textAnchor="middle" y={-20 + i * 80} fontFamily={FB} fontSize={62} fill={OUT}>{l}</text>)}
      <g transform="translate(330 170)"><circle r={54} fill={CORAL} stroke={OUT} strokeWidth={5} /><text textAnchor="middle" y={24} fontFamily={FB} fontSize={72} fill="#fff">?</text></g>
    </g>
  );
};

export const Pegal: React.FC = () => {
  const t = warp(useT());
  let sc = 0;
  STARTS.forEach((s, i) => { if (t >= s) sc = i; });
  const wipe = wipeProgress(t, STARTS);
  const punch = STARTS.reduce((m, s) => (t >= s ? Math.max(m, Math.exp(-(t - s) / 0.1)) : m), 0);
  const P = (t0: number, d = 0.35) => pop(t, t0, d);

  return (
    <CleanShell t={t} label={LABELS[sc]} sceneStart={STARTS[sc]} starts={STARTS} total={TOTAL} wipeK={wipe} audio="pegal/audio_pegal.wav" words={WORDS} keys={KEYS} zoom={1 + 0.025 * punch}>
      {/* 0 HOOK */}
      {sc === 0 && (
        <g>
          <Arm x={600} y={800} s={1.6} sore={1} t={t} />
          <g transform={`translate(540 450) rotate(-5) scale(${pop(t, 0.0, 0.25)})`}>
            <text textAnchor="middle" fontFamily={FB} fontSize={108} fill={CORAL} stroke={OUT} strokeWidth={7} style={{ paintOrder: "stroke" }}>PEGAL!</text>
          </g>
        </g>
      )}

      {/* 1 WHAT PEOPLE SAY: lactic acid piles up */}
      {sc === 1 && (
        <g>
          <Arm x={600} y={880} s={1.3} sore={0.6} t={t} />
          {Array.from({ length: 9 }, (_, i) => {
            const t0 = 4.23 + i * 0.1;
            const k = eout(seg(t, t0, t0 + 0.7));
            return t > t0 ? <Molecule key={i} x={lerp(540 + (i - 4) * 90, 340 + (i % 3) * 70, k)} y={lerp(380, 780 - Math.floor(i / 3) * 60, k)} s={0.9} /> : null;
          })}
          <g transform={`translate(800 470) scale(${P(6.05, 0.35)})`}>
            <circle r={70} fill={SUN} stroke={OUT} strokeWidth={6} />
            <text textAnchor="middle" y={34} fontFamily={FB} fontSize={96} fill={OUT}>?</text>
          </g>
          <Tag x={360} y={760} tx={80} ty={600} text="asam laktat" o={seg(t, 4.23, 4.5)} />
        </g>
      )}

      {/* 2 MYTH 1 */}
      {sc === 2 && <MythCard t={t} t0={7.75} n="#1" lines={["Pegal karena", "asam laktat?"]} />}

      {/* 3 FACT: timeline chart */}
      {sc === 3 && (() => {
        const x0 = 150, x1 = 950, yb = 1010, h = 360;
        const X = (d: number) => x0 + (x1 - x0) * d; // 0 = olahraga, 0.12 = 1 jam, 0.33/0.55/0.77 = hari 1/2/3
        const lacK = seg(t, 12.43, 15.8), soreK = seg(t, 16.64, 19.9);
        const lac = (d: number) => (d < 0.02 ? lerp(0.2, 0.95, d / 0.02) : d < 0.13 ? lerp(0.95, 0.1, (d - 0.02) / 0.11) : 0.1);
        const sore = (d: number) => (d < 0.15 ? 0.05 : 0.05 + 0.85 * Math.exp(-Math.pow((d - 0.5) / 0.2, 2)));
        const path = (f: (d: number) => number, k: number) => {
          const pts: string[] = [];
          for (let i = 0; i <= 60 * k; i++) { const d = i / 60; pts.push(`${i ? "L" : "M"} ${X(d).toFixed(1)},${(yb - f(d) * h).toFixed(1)}`); }
          return pts.join(" ");
        };
        return (
          <g>
            <rect x={110} y={560} width={880} height={560} rx={30} fill="#fff" {...sh} />
            <line x1={x0} y1={yb} x2={x1} y2={yb} stroke={OUT} strokeWidth={5} />
            {[["0", 0], ["1 jam", 0.12], ["hari 1", 0.33], ["hari 2", 0.55], ["hari 3", 0.77]].map(([l, d], i) => (
              <g key={i}><line x1={X(d as number)} y1={yb} x2={X(d as number)} y2={yb + 14} stroke={OUT} strokeWidth={4} /><text x={X(d as number)} y={yb + 56} textAnchor="middle" fontFamily="PoppinsM" fontSize={30} fill={OUT}>{l}</text></g>
            ))}
            {lacK > 0 && <path d={path(lac, lacK)} fill="none" stroke={TEAL} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />}
            {soreK > 0 && <path d={path(sore, soreK)} fill="none" stroke={CORAL} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />}
            <g opacity={seg(t, 12.43, 12.8)}><rect x={150} y={600} width={30} height={30} rx={8} fill={TEAL} /><text x={196} y={626} fontFamily={FB} fontSize={34} fill={OUT}>laktat</text></g>
            <g opacity={seg(t, 16.64, 17.0)}><rect x={430} y={600} width={30} height={30} rx={8} fill={CORAL} /><text x={476} y={626} fontFamily={FB} fontSize={34} fill={OUT}>rasa pegal</text></g>
            <g transform={`translate(${X(0.12)} 520) scale(${P(14.79, 0.3)})`}><rect x={-140} y={-40} width={280} height={74} rx={37} fill={TEAL} /><text textAnchor="middle" y={12} fontFamily={FB} fontSize={34} fill="#fff">normal ~1 jam</text></g>
            <g transform={`translate(${X(0.55)} 450) scale(${P(19.05, 0.3)})`}><rect x={-160} y={-40} width={320} height={74} rx={37} fill={CORAL} /><text textAnchor="middle" y={12} fontFamily={FB} fontSize={34} fill="#fff">puncak 1–3 hari</text></g>
          </g>
        );
      })()}

      {/* 4 SOURCE: micro-tears in fibers */}
      {sc === 4 && (
        <g>
          <g transform={`translate(540 520) scale(${P(21.0, 0.3)})`}>
            <rect x={-300} y={-46} width={600} height={92} rx={46} fill={OUT} />
            <text textAnchor="middle" y={16} fontFamily={FB} fontSize={44} fill="#fff">dari mana pegalnya?</text>
          </g>
          <Fibers x={540} y={870} s={1.05} tears={seg(t, 25.65, 27.6)} t={t} />
          <Tag x={430} y={760} tx={150} ty={1150} text="kerusakan kecil" o={seg(t, 26.35, 26.7)} />
          <Tag x={760} y={840} tx={990} ty={1150} text="serat otot" o={seg(t, 26.99, 27.3)} anchor="end" />
        </g>
      )}

      {/* 5 ECCENTRIC: lengthening under load */}
      {sc === 5 && (() => {
        const low = 0.5 + 0.5 * Math.sin((t - 28) * 1.6);
        return (
          <g>
            <Arm x={560} y={640} s={1.0} t={t} lower={low} />
            <g opacity={seg(t, 29.19, 29.5)}>
              <path d={`M ${330},${520} L ${330 + 160 + 40 * low},${520}`} stroke={TEAL} strokeWidth={10} strokeLinecap="round" />
              <path d={`M ${330 + 160 + 40 * low},${520} l -20,-16 m 20,16 l -20,16 M 330,520 l 20,-16 m -20,16 l 20,16`} stroke={TEAL} strokeWidth={10} strokeLinecap="round" fill="none" />
              <text x={420} y={490} textAnchor="middle" fontFamily={FB} fontSize={36} fill={TEAL}>memanjang</text>
            </g>
            <g opacity={P(32.21, 0.3) > 0 ? 1 : 0}><Stairs x={300} y={1000} s={0.85} t={t} /></g>
            <InfoCard x={760} y={1000} w={400} h={190} t={t} t0={33.28} lines={["turunkan", "pelan-pelan"]} size={42} />
          </g>
        );
      })()}

      {/* 6 RESPONSE: inflammation + repair */}
      {sc === 6 && (
        <g>
          <Fibers x={540} y={800} s={1.05} tears={1} patch={seg(t, 37.85, 39.0)} glow={seg(t, 36.93, 37.4) * (1 - 0.5 * seg(t, 41.28, 42))} t={t} />
          <g transform={`translate(270 470) scale(${P(36.93, 0.3)})`}><rect x={-180} y={-40} width={360} height={80} rx={40} fill={CORAL} /><text textAnchor="middle" y={14} fontFamily={FB} fontSize={38} fill="#fff">peradangan</text></g>
          <g transform={`translate(800 470) scale(${P(38.29, 0.3)})`}><rect x={-180} y={-40} width={360} height={80} rx={40} fill={TEAL} /><text textAnchor="middle" y={14} fontFamily={FB} fontSize={38} fill="#fff">perbaikan</text></g>
          {t > 42.4 && (
            <g transform={`translate(540 1120) scale(${P(42.55, 0.3)})`}>
              <rect x={-330} y={-50} width={660} height={100} rx={50} fill="#fff" stroke={OUT} strokeWidth={5} />
              <circle cx={-260} cy={0} r={26} fill="none" stroke={OUT} strokeWidth={7} />
              <path d="M -242,18 L -222,38" stroke={OUT} strokeWidth={9} strokeLinecap="round" />
              <text x={30} y={14} textAnchor="middle" fontFamily={FB} fontSize={38} fill={OUT}>mekanisme masih diteliti</text>
            </g>
          )}
        </g>
      )}

      {/* 7 MYTH 2 */}
      {sc === 7 && <MythCard t={t} t0={45.0} n="#2" lines={["Tidak pegal =", "latihan gagal?"]} />}

      {/* 8 FACT 2: soreness falls, benefit rises */}
      {sc === 8 && (
        <g>
          <rect x={110} y={520} width={860} height={600} rx={30} fill="#fff" {...sh} />
          {[0, 1, 2, 3].map((i) => {
            const k = seg(t, 52.0 + i * 0.6, 52.6 + i * 0.6);
            const soreH = [300, 210, 130, 80][i] * k;
            const benH = [90, 160, 230, 300][i] * seg(t, 55.44 + i * 0.35, 56.0 + i * 0.35);
            const cx = 250 + i * 200;
            return (
              <g key={i}>
                <rect x={cx - 60} y={1030 - soreH} width={52} height={soreH} rx={10} fill={CORAL} stroke={OUT} strokeWidth={3} />
                <rect x={cx + 6} y={1030 - benH} width={52} height={benH} rx={10} fill={TEAL} stroke={OUT} strokeWidth={3} />
                <text x={cx} y={1080} textAnchor="middle" fontFamily="PoppinsM" fontSize={30} fill={OUT}>latihan {i + 1}</text>
              </g>
            );
          })}
          <g opacity={seg(t, 52.0, 52.4)}><rect x={150} y={560} width={30} height={30} rx={8} fill={CORAL} /><text x={196} y={586} fontFamily={FB} fontSize={34} fill={OUT}>pegal</text></g>
          <g opacity={seg(t, 55.44, 55.8)}><rect x={400} y={560} width={30} height={30} rx={8} fill={TEAL} /><text x={446} y={586} fontFamily={FB} fontSize={34} fill={OUT}>manfaat latihan</text></g>
          <text x={540} y={680} textAnchor="middle" fontFamily="PoppinsM" fontSize={28} fill="#4b6b7a" opacity={seg(t, 52, 52.4)}>ilustrasi, bukan data</text>
        </g>
      )}

      {/* 9 TIPS */}
      {sc === 9 && (
        <g>
          <Card3 y={520} t={t} t0={60.63} label="naik bertahap" icon={<path d="M -50,30 L -20,30 L -20,0 L 10,0 L 10,-30 L 50,-30" fill="none" stroke={TEAL} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />} badge={<Check />} />
          <Card3 y={740} t={t} t0={63.17} label="tetap bergerak ringan" icon={<g><circle cx={0} cy={-34} r={14} fill={OUT} /><path d="M 0,-18 L 0,16 M 0,16 L -18,46 M 0,16 L 20,44 M 0,-8 L -22,10 M 0,-8 L 24,4" stroke={OUT} strokeWidth={8} strokeLinecap="round" transform={`rotate(${6 * Math.sin(t * 6)})`} /></g>} badge={<Check />} />
          <Card3 y={960} t={t} t0={64.63} label="istirahat cukup" icon={<MoonIcon x={0} y={0} s={0.55} />} badge={<Check />} />
        </g>
      )}

      {/* 10 WARNING */}
      {sc === 10 && (
        <g>
          <Card3 y={500} t={t} t0={67.05} tone={CORAL} label="nyeri sangat hebat" icon={<path d="M 10,-46 L -16,0 L 8,0 L -12,46" fill="none" stroke={SUN} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />} badge={<Bang />} />
          <Card3 y={700} t={t} t0={68.39} tone={CORAL} label="otot bengkak" icon={<circle r={44} fill="#ffd0c4" {...sh} />} badge={<Bang />} />
          <Card3 y={900} t={t} t0={69.38} tone={CORAL} label="urin gelap seperti teh" icon={<g><path d="M -40,-30 L 40,-30 L 32,40 L -32,40 Z" fill="#8a4b1f" {...sh} /><path d="M 40,-14 q 26,4 0,30" fill="none" stroke={OUT} strokeWidth={6} /></g>} badge={<Bang />} />
          <CrossIcon x={540} y={1100} s={pop(t, 71.56, 0.35) * 1.0} />
        </g>
      )}

      {/* 11 RECAP */}
      {sc === 11 && (
        <g>
          <Card3 y={520} t={t} t0={75.77} label="umumnya normal" icon={<Check />} />
          <Card3 y={740} t={t} t0={76.83} label="bukan asam laktat" icon={<Molecule x={0} y={0} s={0.9} />} badge={<g><circle r={36} fill="#fff" stroke={CORAL} strokeWidth={6} /><path d="M -22,-22 L 22,22" stroke={CORAL} strokeWidth={8} strokeLinecap="round" /></g>} />
          <Card3 y={960} t={t} t0={78.53} label="membaik seiring latihan" icon={<path d="M -50,30 L -10,0 L 10,14 L 50,-30" fill="none" stroke={TEAL} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />} />
        </g>
      )}

      {/* 12 CTA save */}
      {sc === 12 && (
        <g>
          <Stamp x={540} y={500} t={t} t0={80.56} text="SIMPAN VIDEO INI" w={820} size={58} />
          <g transform={`translate(540 860) scale(${P(80.97, 0.4)})`}>
            <path d="M -90,-130 L 90,-130 L 90,140 L 0,80 L -90,140 Z" fill={SUN} stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
          </g>
          <Arm x={600} y={1110} s={0.6} t={t} lower={0.5 + 0.5 * Math.sin(t * 3)} />
        </g>
      )}

      {/* 13 NOTES */}
      {sc === 13 && <EndNote t={t} t0={83.5} source={["Dasar: tinjauan DOMS (PubMed 7830383;", "PMC9505902); QUT; Scientific American"]} />}
    </CleanShell>
  );
};
void sm; void SKY;
