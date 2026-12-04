import React from "react";
import { useT, seg, eio } from "../shorts-science/common";
import { CleanShell, Torso, Lung, Diaphragm, Heart, BrainOrgan, GermCell, ShieldIcon, MoonIcon, PhoneIcon, Thermo, Tag, Stamp, InfoCard, EndNote, AirArrow, wipeProgress, pop } from "./Clean";

const WORDS = [
  { w: "Semuanya", s: 0.3, e: 0.8 }, { w: "berawal", s: 0.8, e: 1.2 }, { w: "dari", s: 1.2, e: 1.4 }, { w: "diafragma,", s: 1.4, e: 2.2 },
  { w: "otot", s: 2.4, e: 2.7 }, { w: "besar", s: 2.7, e: 3.0 }, { w: "di", s: 3.0, e: 3.1 }, { w: "bawah", s: 3.1, e: 3.4 }, { w: "paru-parumu.", s: 3.4, e: 4.1 },
  { w: "Begadang", s: 4.4, e: 4.9 }, { w: "melemahkan", s: 4.9, e: 5.6 }, { w: "kuman.", s: 5.6, e: 6.2 },
];
const STARTS = [0, 2.2, 4.3, 7, 9];
const LABELS = ["dari mana?", "kenapa?", "dampaknya", "catatan"];

export const Demo: React.FC = () => {
  const t = useT();
  const sc = t < 2.2 ? 0 : t < 4.3 ? 1 : t < 7 ? 2 : 3;
  const wipe = wipeProgress(t, [0, 2.2, 4.3, 7]);
  const inh = Math.sin(t * 3) * 0.5 + 0.5;
  return (
    <CleanShell t={t} label={LABELS[sc]} sceneStart={[0, 2.2, 4.3, 7][sc]} starts={[0, 2.2, 4.3, 7]} total={9} wipeK={wipe} audio="cegukan/audio_cegukan.wav" words={WORDS} keys={["diafragma", "paru-parumu", "kuman"]}>
      {sc === 0 && (
        <g>
          <Torso x={540} y={780} s={1.0} />
          <Lung x={450} y={690} s={1.05} inh={inh * 0.5} />
          <Lung x={630} y={690} s={1.05} flip inh={inh * 0.5} />
          <Diaphragm x={540} y={930} s={1.0} contract={inh} glow={0.6 + 0.4 * Math.sin(t * 6)} />
          <Tag x={740} y={950} tx={820} ty={620} text="diafragma" o={seg(t, 1.4, 1.7)} anchor="end" />
        </g>
      )}
      {sc === 1 && (
        <g>
          <Heart x={540} y={800} s={1.7} beat={Math.max(0, Math.sin(t * 8))} />
          <InfoCard x={540} y={470} w={760} h={130} t={t} t0={2.4} lines={["otot besar bekerja"]} />
          {[0, 1, 2].map((i) => <AirArrow key={i} x={380 + i * 160} y={1050} s={1.2} o={0.5 + 0.5 * Math.sin(t * 5 + i)} />)}
        </g>
      )}
      {sc === 2 && (
        <g>
          <BrainOrgan x={540} y={820} s={1.6} glow={0.7} />
          <MoonIcon x={860} y={520} s={1.1} />
          <PhoneIcon x={230} y={600} s={0.7} on={0.9} />
          <GermCell x={eio(seg(t, 4.5, 5.8)) * 140 + 120} y={1020} s={1.1} rot={t * 50} />
          <ShieldIcon x={820} y={1010} s={1.2} />
          <Thermo x={880} y={820} k={seg(t, 4.5, 6.5)} s={0.9} />
          <Stamp x={540} y={1130} t={t} t0={5.6} text="KUMAN LOLOS" w={700} size={56} />
        </g>
      )}
      {sc === 3 && <EndNote t={t} t0={7.1} source={["Dasar: Mayo Clinic;", "MSD Manual"]} />}
    </CleanShell>
  );
};
void pop;
