import React from "react";

/**
 * Parametric paper-cut mascot — character only, transparent background.
 * One rig, variables instead of redraws:
 *   pose       -> arm joint angles + leg spread (interpolate for animation)
 *   expression -> eyes / brows / mouth shapes
 *   colors     -> brand palette overrides
 * In Remotion, drive pose angles with spring()/interpolate() per frame;
 * the silhouette, outfit and accessories stay identical in every frame.
 */
export type MascotPose = "idle" | "wave" | "point" | "explain" | "think" | "celebrate";
export type MascotExpression = "smile" | "focus" | "think" | "laugh" | "wow";

const C = {
  skin: "#C68863", skinD: "#A96F4E", hair: "#211D1A", sage: "#3F5244",
  sageD: "#32453A", cream: "#EFE6D2", creamD: "#DCCBA9", soot: "#1C1A18",
  paper: "#FBF9F5", blush: "#D98E6A", shadow: "rgba(28,26,24,0.16)",
};

// [upperArmDeg, forearmDeg] per arm; 0 = right, 90 = down
const POSES: Record<MascotPose, { l: [number, number]; r: [number, number]; legs: [number, number]; expr: MascotExpression }> = {
  idle:      { l: [115, 100],  r: [65, 80],    legs: [-6, 6],   expr: "smile" },
  wave:      { l: [115, 100],  r: [-35, -82],  legs: [-6, 6],   expr: "smile" },
  point:     { l: [115, 100],  r: [-8, -8],    legs: [-8, 8],   expr: "focus" },
  explain:   { l: [150, 120],  r: [30, 60],    legs: [-8, 8],   expr: "smile" },
  think:     { l: [100, 55],   r: [-70, 172],  legs: [-4, 10],  expr: "think" },
  celebrate: { l: [-145, -100], r: [-35, -82], legs: [-14, 14], expr: "laugh" },
};

const UPPER = 62, FORE = 58;
const pt = (p: [number, number], deg: number, len: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  return [p[0] + len * Math.cos(a), p[1] + len * Math.sin(a)];
};

function Arm({ side, angles, shadow = false }: { side: "l" | "r"; angles: [number, number]; shadow?: boolean }) {
  const sh: [number, number] = side === "l" ? [132, 262] : [268, 262];
  const el = pt(sh, angles[0], UPPER), ha = pt(el, angles[1], FORE);
  const o = shadow ? 7 : 0, oy = shadow ? 9 : 0;
  const line = (a: [number, number], b: [number, number], w: number, c: string) => (
    <line x1={a[0] + o} y1={a[1] + oy} x2={b[0] + o} y2={b[1] + oy} stroke={c} strokeWidth={w} strokeLinecap="round" />
  );
  if (shadow) return <g>{line(sh, el, 40, C.shadow)}{line(el, ha, 34, C.shadow)}
    <circle cx={ha[0] + o} cy={ha[1] + oy} r={19} fill={C.shadow} /></g>;
  const mid = pt(sh, angles[0], UPPER * 0.58);
  const wr = pt(el, angles[1], FORE - 14);
  const thumb = pt(ha, angles[1] - 70, 14);
  return (
    <g>
      {line(sh, el, 38, C.skin)}{line(el, ha, 32, C.skin)}
      {line(sh, mid, 46, C.sage)}
      {line(pt(sh, angles[0], UPPER * 0.46), pt(sh, angles[0], UPPER * 0.6), 47, C.sageD)}
      <circle cx={ha[0]} cy={ha[1]} r={18} fill={C.skin} />
      <circle cx={thumb[0]} cy={thumb[1]} r={8} fill={C.skin} />
      {side === "l" ? ( // watch
        <g><circle cx={wr[0]} cy={wr[1]} r={13} fill={C.soot} />
          <circle cx={wr[0]} cy={wr[1]} r={9.5} fill={C.paper} />
          <line x1={wr[0]} y1={wr[1]} x2={wr[0]} y2={wr[1] - 6} stroke={C.soot} strokeWidth={2.4} strokeLinecap="round" />
          <line x1={wr[0]} y1={wr[1]} x2={wr[0] + 5} y2={wr[1] + 2} stroke={C.sage} strokeWidth={2.4} strokeLinecap="round" /></g>
      ) : ( // string bracelet with beads
        <g>{[0, 7].map((d) => { const w = pt(el, angles[1], FORE - 14 - d);
          return <circle key={d} cx={w[0]} cy={w[1]} r={15 - d / 7} fill="none" stroke="#8A5A3B" strokeWidth={3} />; })}
          {[0, 1, 2, 3, 4].map((i) => { const a = ((angles[1] + 34 + i * 28) * Math.PI) / 180;
            return <circle key={i} cx={wr[0] + 15 * Math.cos(a)} cy={wr[1] + 15 * Math.sin(a)} r={3.4} fill={i % 2 ? C.sage : C.creamD} />; })}</g>
      )}
    </g>
  );
}

function Face({ expr }: { expr: MascotExpression }) {
  const mouth: Record<MascotExpression, React.ReactNode> = {
    smile: <path d="M176 178 Q200 196 224 178" fill="none" stroke={C.soot} strokeWidth={6} strokeLinecap="round" />,
    focus: <path d="M182 184 Q200 192 218 184" fill="none" stroke={C.soot} strokeWidth={6} strokeLinecap="round" />,
    think: <path d="M186 188 Q202 182 216 188" fill="none" stroke={C.soot} strokeWidth={6} strokeLinecap="round" />,
    laugh: <g><path d="M172 174 Q200 214 228 174 Q200 188 172 174Z" fill="#7A3B2E" />
      <path d="M180 190 Q200 204 220 190 Q200 198 180 190Z" fill="#C96F5A" /></g>,
    wow: <ellipse cx={200} cy={188} rx={13} ry={17} fill="#7A3B2E" />,
  };
  const dx = expr === "think" ? 5 : 0, dy = expr === "think" ? -4 : 0;
  return (
    <g>
      <ellipse cx={138} cy={168} rx={15} ry={9} fill={C.blush} opacity={0.55} />
      <ellipse cx={262} cy={168} rx={15} ry={9} fill={C.blush} opacity={0.55} />
      <path d="M144 120 Q160 112 176 118" fill="none" stroke={C.hair} strokeWidth={6} strokeLinecap="round" />
      <path d="M224 118 Q240 112 256 120" fill="none" stroke={C.hair} strokeWidth={6} strokeLinecap="round" />
      {expr === "laugh" ? (
        <g fill="none" stroke={C.soot} strokeWidth={6} strokeLinecap="round">
          <path d="M146 140 Q160 128 174 140" /><path d="M226 140 Q240 128 254 140" /></g>
      ) : [160, 240].map((x) => (
        <g key={x}><ellipse cx={x + dx} cy={140 + dy} rx={8.5} ry={11} fill={C.soot} />
          <circle cx={x + dx + 3} cy={136 + dy} r={3} fill={C.paper} /></g>
      ))}
      <path d="M200 150 Q206 164 198 170" fill="none" stroke={C.skinD} strokeWidth={4.5} strokeLinecap="round" />
      {mouth[expr]}
    </g>
  );
}

export const Mascot: React.FC<{
  pose?: MascotPose; expression?: MascotExpression; width?: number;
  armAngles?: { l: [number, number]; r: [number, number] }; // override for animation
}> = ({ pose = "idle", expression, width = 400, armAngles }) => {
  const p = POSES[pose];
  const l = armAngles?.l ?? p.l, r = armAngles?.r ?? p.r;
  return (
    <svg viewBox="0 0 400 520" width={width} height={(width * 520) / 400}>
      <Arm side="l" angles={l} shadow /><Arm side="r" angles={r} shadow />
      {(["l", "r"] as const).map((s, i) => {
        const hip: [number, number] = s === "l" ? [168, 392] : [232, 392];
        const ank = pt(hip, 90 + p.legs[i], 78);
        return (<g key={s}>
          <line x1={hip[0]} y1={hip[1]} x2={ank[0]} y2={ank[1]} stroke={C.skin} strokeWidth={34} strokeLinecap="round" />
          <path d={`M${ank[0] - 24} ${ank[1] + 16} q0-20 22-20 l26 0 q16 2 16 14 q0 8-10 8 l-44 0 q-10 0-10-8Z`} fill={C.soot} />
          <rect x={ank[0] - 24} y={ank[1] + 14} width={64} height={7} rx={3.5} fill={C.paper} /></g>);
      })}
      <path d="M132 248 Q200 228 268 248 L282 356 Q200 374 118 356Z" fill={C.shadow} transform="translate(7 9)" />
      <path d="M132 248 Q200 228 268 248 L282 356 Q200 374 118 356Z" fill={C.sage} />
      <path d="M168 240 Q200 262 232 240 L224 228 Q200 244 176 228Z" fill={C.sageD} />
      <rect x={182} y={292} width={36} height={36} rx={4} fill="none" stroke={C.paper} strokeWidth={3.5} />
      <path d="M190 302 L190 320 M185 302 L195 302 M185 320 L195 320" stroke={C.paper} strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M214 306 Q206 298 202 306 Q200 312 208 314 Q216 316 214 322 Q210 328 202 322" stroke={C.paper} strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M120 348 L280 348 L288 424 Q246 436 214 424 L200 386 L186 424 Q154 436 112 424Z" fill={C.cream} />
      <rect x={120} y={348} width={160} height={16} fill={C.creamD} />
      <circle cx={200} cy={356} r={4.5} fill={C.sageD} />
      <g fill="none" stroke={C.creamD} strokeWidth={3.5} strokeDasharray="6 5">
        <rect x={128} y={386} width={42} height={34} rx={5} /><rect x={230} y={386} width={42} height={34} rx={5} /></g>
      <path d="M128 386 L170 386 L164 400 L134 400Z" fill={C.creamD} />
      <path d="M230 386 L272 386 L266 400 L236 400Z" fill={C.creamD} />
      <Arm side="l" angles={l} /><Arm side="r" angles={r} />
      <circle cx={104} cy={142} r={17} fill={C.skin} /><circle cx={296} cy={142} r={17} fill={C.skin} />
      <rect x={182} y={196} width={36} height={44} rx={14} fill={C.skinD} />
      <ellipse cx={207} cy={141} rx={96} ry={90} fill={C.shadow} />
      <ellipse cx={200} cy={132} rx={96} ry={90} fill={C.skin} />
      <path d="M104 138 Q96 44 200 40 Q304 44 296 138 Q292 96 262 84 Q214 104 158 88 Q116 96 104 138Z" fill={C.hair} />
      <path d="M118 96 Q170 62 238 70 Q180 78 132 108Z" fill="#3A342F" opacity={0.8} />
      <Face expr={expression ?? p.expr} />
    </svg>
  );
};
