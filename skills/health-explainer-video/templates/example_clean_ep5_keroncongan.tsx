import React from "react";
import { seg, sm, eio, eout, lerp, hv, useT } from "../shorts-science/common";
import { CleanShell, Torso, BrainOrgan, CrossIcon, PhoneIcon, ClockFace, Tag, Stamp, InfoCard, EndNote, wipeProgress, pop, OUT, TEAL, CORAL, SUN, SKY, FB } from "../style2/Clean";
import timing from "./timing.json";

const WORDS = (timing as any).words as { w: string; s: number; e: number }[];
const KEYS = ["kruuuk", "keroncongan", "lambung", "usus", "meremas", "kosong", "keras", "bersih-bersih", "ghrelin", "motilin", "normal", "dokter", "lapar"];
const STARTS = [0, 2.52, 7.6, 14.6, 20.72, 25.2, 26.91, 32.04, 35.5];
const LABELS = ["kruuuk!", "sumber bunyi", "kenapa keras?", "bersih-bersih", "sinyal lapar", "normal", "kapan ke dokter?", "bagikan", "catatan"];
const TOTAL = 39;
const sh = { stroke: OUT, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const STOMACH = "M -60,-110 C 20,-130 80,-90 70,-30 C 60,20 110,40 120,90 C 130,140 60,160 0,140 C -80,115 -120,40 -110,-20 C -105,-60 -90,-90 -60,-110 Z";
const Stomach: React.FC<{ x: number; y: number; s?: number; squeeze?: number; full?: number; t: number; id: string }> = ({ x, y, s = 1, squeeze = 0, full = 0, t, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 - 0.05 * squeeze)} ${s * (1 + 0.04 * squeeze)})`}>
    <defs>
      <linearGradient id={`st${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffc59e" /><stop offset="1" stopColor="#ef7d63" /></linearGradient>
      <clipPath id={`sc${id}`}><path d={STOMACH} /></clipPath>
    </defs>
    <path d="M -52,-112 L -70,-190" stroke={OUT} strokeWidth={34} strokeLinecap="round" />
    <path d="M -52,-112 L -70,-190" stroke="#ffc59e" strokeWidth={24} strokeLinecap="round" />
    <path d={STOMACH} fill={`url(#st${id})`} {...sh} />
    {full > 0 && (
      <g clipPath={`url(#sc${id})`} opacity={full}>
        {Array.from({ length: 14 }, (_, i) => (
          <circle key={i} cx={-70 + hv(i, 1) * 170} cy={10 + hv(i, 2) * 120} r={14 + hv(i, 3) * 16} fill={["#f4d06f", "#a6d36b", "#e7a15b"][i % 3]} stroke={OUT} strokeWidth={3} />
        ))}
      </g>
    )}
    <path d="M -80,-40 C -70,-80 -40,-100 -10,-100" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={10} strokeLinecap="round" />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-60 + i * 50},${-60 + i * 30} q 20,10 0,30`} fill="none" stroke="#c9584a" strokeOpacity={0.4} strokeWidth={4} strokeLinecap="round" transform={`translate(${3 * Math.sin(t * 6 + i)} 0)`} />)}
  </g>
);
const Waves: React.FC<{ x: number; y: number; t: number; amp: number; dir?: number }> = ({ x, y, t, amp, dir = 1 }) => (
  <g opacity={Math.min(1, amp * 1.4)}>
    {[0, 1, 2].map((i) => {
      const k = ((t * 1.4 + i / 3) % 1);
      const r = 40 + k * 140 * Math.max(0.4, amp);
      return <path key={i} d={`M ${x + dir * r * 0.5},${y - r * 0.85} A ${r} ${r} 0 0 ${dir > 0 ? 1 : 0} ${x + dir * r * 0.5},${y + r * 0.85}`} fill="none" stroke={TEAL} strokeWidth={8 * amp + 2} strokeLinecap="round" opacity={(1 - k) * amp} />;
    })}
  </g>
);
/* intestine as serpentine polyline */
const GUT = (() => {
  const pts: [number, number][] = [];
  const rows = 4, x0 = 400, x1 = 680, y0 = 970, dy = 46;
  for (let r = 0; r < rows; r++) {
    const y = y0 + r * dy;
    const L = r % 2 === 0 ? [x0, x1] : [x1, x0];
    for (let i = 0; i <= 12; i++) pts.push([lerp(L[0], L[1], i / 12), y + 6 * Math.sin(i * 1.3)]);
  }
  return pts;
})();
const gutAt = (k: number): [number, number] => {
  const f = Math.max(0, Math.min(0.9999, k)) * (GUT.length - 1);
  const i = Math.floor(f), u = f - i;
  return [lerp(GUT[i][0], GUT[i + 1][0], u), lerp(GUT[i][1], GUT[i + 1][1], u)];
};
const GUTD = GUT.map((p, i) => `${i ? "L" : "M"} ${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
const Gut: React.FC<{ t: number; wave?: number; bubbles?: number; crumbs?: number }> = ({ t, wave = 0, bubbles = 0, crumbs = 0 }) => {
  const wk = (t * 0.35) % 1;
  return (
    <g>
      <path d={GUTD} fill="none" stroke={OUT} strokeWidth={40} strokeLinecap="round" strokeLinejoin="round" />
      <path d={GUTD} fill="none" stroke="#f6aaa2" strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
      <path d={GUTD} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" transform="translate(0 -6)" />
      {wave > 0 && [0, 1].map((j) => {
        const [qx, qy] = gutAt((wk + j * 0.5) % 1);
        return <circle key={j} cx={qx} cy={qy} r={24} fill="none" stroke={SUN} strokeWidth={9} opacity={wave} />;
      })}
      {bubbles > 0 && Array.from({ length: 10 }, (_, i) => {
        const [qx, qy] = gutAt(((t * 0.18 + i / 10) % 1));
        return i % 2 ? <circle key={i} cx={qx} cy={qy - 2} r={9} fill="#fff" stroke={OUT} strokeWidth={3} opacity={bubbles} /> : <ellipse key={i} cx={qx} cy={qy} rx={11} ry={7} fill={SKY} opacity={0.8 * bubbles} />;
      })}
      {crumbs > 0 && Array.from({ length: 8 }, (_, i) => {
        const k0 = hv(i, 5) * 0.9;
        const sweep = (t * 0.25) % 1;
        const k = sweep > k0 ? Math.min(0.999, k0 + (sweep - k0) * 1.0) : k0;
        const [qx, qy] = gutAt(k);
        return <rect key={i} x={qx - 6} y={qy - 6} width={12} height={12} rx={3} fill="#c58b4a" stroke={OUT} strokeWidth={2} opacity={crumbs} />;
      })}
    </g>
  );
};
const Meter: React.FC<{ x: number; y: number; v: number; label: string }> = ({ x, y, v, label }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: 6 }, (_, i) => (
      <rect key={i} x={-90 + i * 32} y={-14 - i * 10} width={24} height={28 + i * 10} rx={6} fill={i < v * 6 ? (i > 3 ? CORAL : TEAL) : "#ffffff"} stroke={OUT} strokeWidth={3} />
    ))}
    <text x={0} y={70} textAnchor="middle" fontFamily={FB} fontSize={44} fill={OUT}>{label}</text>
  </g>
);

export const Growl: React.FC = () => {
  const t = useT();
  let sc = 0;
  STARTS.forEach((s, i) => { if (t >= s) sc = i; });
  const wipe = wipeProgress(t, STARTS);
  const punch = STARTS.reduce((m, s) => (t >= s ? Math.max(m, Math.exp(-(t - s) / 0.1)) : m), 0);
  const P = (t0: number, d = 0.35) => pop(t, t0, d);
  const shake = (a: number) => a * Math.sin(t * 50);

  return (
    <CleanShell t={t} label={LABELS[sc]} sceneStart={STARTS[sc]} starts={STARTS} total={TOTAL} wipeK={wipe} audio="keroncongan/audio_keroncongan.wav" words={WORDS} keys={KEYS} zoom={1 + 0.028 * punch}>
      {/* A HOOK */}
      {sc === 0 && (
        <g>
          <g transform={`translate(${shake(t < 1.0 ? 6 : 2)} 0)`}>
            <Stomach x={540} y={820} s={1.9} squeeze={0.5 + 0.5 * Math.sin(t * 14)} t={t} id="a" />
          </g>
          <Waves x={790} y={840} t={t} amp={1} />
          <Waves x={290} y={840} t={t} amp={1} dir={-1} />
          <g transform={`translate(540 470) rotate(-5) scale(${pop(t, 0, 0.25)})`}>
            <text textAnchor="middle" fontFamily={FB} fontSize={116} fill={SUN} stroke={OUT} strokeWidth={7} style={{ paintOrder: "stroke" }}>KRUUUK!</text>
          </g>
        </g>
      )}

      {/* B SOURCE: muscles squeeze, push liquid & gas */}
      {sc === 1 && (
        <g>
          <Torso x={540} y={900} s={0.88} />
          <Stomach x={500} y={800} s={0.75} squeeze={seg(t, 5.46, 5.7) * (0.5 + 0.5 * Math.sin(t * 10))} t={t} id="b" />
          <Gut t={t} wave={seg(t, 5.46, 5.8)} bubbles={seg(t, 6.3, 6.7)} />
          <Tag x={560} y={760} tx={1000} ty={600} text="lambung" o={seg(t, 4.18, 4.45)} anchor="end" />
          <Tag x={400} y={1015} tx={80} ty={1150} text="usus" o={seg(t, 4.86, 5.1)} />
          <InfoCard x={540} y={470} w={760} h={120} t={t} t0={6.5} lines={["cairan + gas terdorong"]} size={46} />
        </g>
      )}

      {/* C WHY LOUDER WHEN EMPTY */}
      {sc === 2 && (() => {
        const loud = seg(t, 13.3, 13.8);
        return (
          <g>
            <line x1={540} y1={420} x2={540} y2={1180} stroke={OUT} strokeOpacity={0.15} strokeWidth={4} />
            <Stomach x={290} y={720} s={0.95} full={1} squeeze={0.3 * (0.5 + 0.5 * Math.sin(t * 10))} t={t} id="c1" />
            <Waves x={410} y={730} t={t} amp={0.3} />
            <Stomach x={790} y={720} s={0.95} full={0} squeeze={0.5 + 0.5 * Math.sin(t * 10)} t={t} id="c2" />
            <Waves x={910} y={730} t={t} amp={P(10.38, 0.3) > 0 ? 0.6 + 0.4 * loud : 0} />
            <Meter x={290} y={1040} v={0.33} label="kenyang" />
            {t > 10.3 && <Meter x={790} y={1040} v={0.5 + 0.5 * loud} label="kosong" />}
            <g transform={`translate(290 450) scale(${P(12.14, 0.3)})`}>
              <rect x={-150} y={-38} width={300} height={70} rx={35} fill={TEAL} />
              <text textAnchor="middle" y={12} fontFamily={FB} fontSize={34} fill="#fff">makanan meredam</text>
            </g>
          </g>
        );
      })()}

      {/* D CLEANING WAVES EVERY 1-2 HOURS */}
      {sc === 3 && (
        <g>
          <Torso x={540} y={900} s={0.88} o={0.55} />
          <Gut t={t} wave={P(16.49, 0.3) > 0 ? 1 : 0} crumbs={1} />
          <g transform={`translate(${540} 560) scale(${P(18.02, 0.35)})`}>
            <ClockFace x={0} y={0} r={120} h={(t - 18) * 60} m={(t - 18) * 360} />
            <path d="M 150,-40 A 160 160 0 0 1 150,40" fill="none" stroke={TEAL} strokeWidth={10} strokeLinecap="round" />
            <path d="M 142,48 l 18,0 l -6,-18" fill="none" stroke={TEAL} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g transform={`translate(540 760) scale(${P(19.39, 0.3)})`}>
            <rect x={-170} y={-44} width={340} height={80} rx={40} fill={SUN} stroke={OUT} strokeWidth={5} />
            <text textAnchor="middle" y={14} fontFamily={FB} fontSize={44} fill={OUT}>± 1–2 jam</text>
          </g>
          <Tag x={420} y={1015} tx={80} ty={1160} text="gelombang bersih-bersih" o={seg(t, 16.49, 16.8)} />
        </g>
      )}

      {/* E HORMONES -> HUNGER SIGNAL */}
      {sc === 4 && (() => {
        const mol = (t0: number, x0: number, label: string, col: string) => {
          const k = eio(seg(t, t0, t0 + 1.4));
          const x = lerp(x0, 540, k), y = lerp(960, 560, k);
          return t >= t0 - 0.2 ? (
            <g transform={`translate(${x} ${y}) scale(${pop(t, t0 - 0.2, 0.3) * (1 - 0.4 * k)})`} opacity={1 - seg(k, 0.92, 1)}>
              <circle r={62} fill={col} {...sh} />
              <text textAnchor="middle" y={13} fontFamily={FB} fontSize={label.length > 7 ? 28 : 32} fill="#fff">{label}</text>
            </g>
          ) : null;
        };
        const arrived = seg(t, 23.5, 23.9);
        return (
          <g>
            <BrainOrgan x={540} y={540} s={0.85} glow={arrived} />
            <Stomach x={540} y={1050} s={0.6} squeeze={0.5 + 0.5 * Math.sin(t * 10)} t={t} id="e" />
            {mol(21.6, 330, "ghrelin", CORAL)}
            {mol(22.45, 750, "motilin", SKY)}
            {arrived > 0 && (
              <g transform={`translate(800 380) scale(${arrived})`}>
                <path d="M -110,-50 L 110,-50 Q 130,-50 130,-30 L 130,30 Q 130,50 110,50 L -40,50 L -70,86 L -66,50 L -110,50 Q -130,50 -130,30 L -130,-30 Q -130,-50 -110,-50 Z" fill="#fff" {...sh} />
                <text textAnchor="middle" y={14} fontFamily={FB} fontSize={46} fill={CORAL}>LAPAR!</text>
              </g>
            )}
          </g>
        );
      })()}

      {/* F NORMAL */}
      {sc === 5 && (
        <g>
          <Stomach x={540} y={860} s={1.2} squeeze={0.3 * (0.5 + 0.5 * Math.sin(t * 8))} t={t} id="f" />
          <g transform={`translate(540 520) scale(${P(26.28, 0.35)})`}>
            <rect x={-230} y={-70} width={460} height={130} rx={65} fill="#2e9e55" stroke={OUT} strokeWidth={6} />
            <path d="M -160,-6 L -132,22 L -88,-26" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
            <text x={40} y={22} textAnchor="middle" fontFamily={FB} fontSize={66} fill="#fff">NORMAL</text>
          </g>
        </g>
      )}

      {/* G WARNING SIGNS */}
      {sc === 6 && (() => {
        const rows = [
          { y: 500, t0: 27.94, label: "disertai nyeri" },
          { y: 700, t0: 28.41, label: "kembung parah" },
          { y: 900, t0: 29.49, label: "diare berkepanjangan" },
        ];
        return (
          <g>
            {rows.map((r, i) => {
              const k = pop(t, r.t0, 0.3);
              if (k <= 0) return null;
              return (
                <g key={i} transform={`translate(540 ${r.y}) scale(${k})`}>
                  <rect x={-440} y={-80} width={880} height={160} rx={28} fill="#fff" stroke={CORAL} strokeWidth={6} />
                  <text x={-230} y={15} fontFamily={FB} fontSize={44} fill={OUT}>{r.label}</text>
                  <g transform="translate(-330 0)">
                    {i === 0 && (<g><Stomach x={0} y={6} s={0.32} t={t} id="g0" /><path d="M 10,-60 L -14,-14 L 8,-14 L -12,34" fill="none" stroke={SUN} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g>)}
                    {i === 1 && (<g><circle r={52} fill="#ffd9c8" {...sh} /><path d="M -64,0 L -78,0 M 64,0 L 78,0 M 0,-64 L 0,-78" stroke={OUT} strokeWidth={6} strokeLinecap="round" transform={`scale(${1 + 0.08 * Math.sin(t * 8)})`} /></g>)}
                    {i === 2 && (<g><rect x={-46} y={-40} width={92} height={84} rx={12} fill="#fff" {...sh} /><rect x={-46} y={-40} width={92} height={24} rx={12} fill={CORAL} /><path d="M -16,24 q 16,-34 32,0 q -16,16 -32,0 Z" fill={SKY} stroke={OUT} strokeWidth={3} /></g>)}
                  </g>
                  <circle cx={370} cy={0} r={36} fill={CORAL} stroke={OUT} strokeWidth={4} />
                  <text x={370} y={16} textAnchor="middle" fontFamily={FB} fontSize={50} fill="#fff">!</text>
                </g>
              );
            })}
            <CrossIcon x={540} y={1090} s={pop(t, 30.95, 0.35) * 1.1} />
          </g>
        );
      })()}

      {/* H CTA */}
      {sc === 7 && (() => {
        const k = eio(seg(t, 32.6, 34.0));
        return (
          <g>
            <Stamp x={540} y={500} t={t} t0={32.04} text="KIRIM KE TEMANMU" w={860} size={58} />
            <PhoneIcon x={800} y={890} s={1.0} on={1} />
            <g transform={`translate(${lerp(220, 760, k)} ${lerp(980, 850, k) - 280 * Math.sin(Math.PI * k)}) rotate(${lerp(-25, 15, k)})`}>
              <path d="M -50,0 L 60,-24 L 14,34 L 4,8 Z" fill="#fff" {...sh} />
              <path d="M 4,8 L 60,-24" stroke={OUT} strokeWidth={4} />
            </g>
            <Stomach x={260} y={1040} s={0.45} squeeze={0.5 + 0.5 * Math.sin(t * 12)} t={t} id="h" />
            <Waves x={330} y={1040} t={t} amp={0.6} />
          </g>
        );
      })()}

      {/* I NOTES */}
      {sc === 8 && <EndNote t={t} t0={35.6} source={["Dasar: Scientific American;", "tinjauan MMC & motilin (Frontiers, 2010)"]} />}
    </CleanShell>
  );
};
void sm; void eout;
