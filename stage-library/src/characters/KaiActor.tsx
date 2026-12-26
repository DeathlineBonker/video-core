import React from 'react';
import { useCurrentFrame } from 'remotion';
import type { Viseme } from './viseme';

export type KaiPose = 'idle' | 'wave' | 'pointRight' | 'explain' | 'think' | 'celebrate';
export type KaiExpression = 'neutral' | 'smile' | 'focus' | 'confident';

export interface KaiActorProps {
  pose?: KaiPose;
  expression?: KaiExpression;
  viseme?: Viseme;
  height?: number;
  style?: React.CSSProperties;
}

const C = {
  soot: '#1C1A18',
  hair: '#1E1B19',
  hairLight: '#4A4038',
  skin: '#FCD6B0',
  skinD: '#E8B68C',
  skinDD: '#CD966C',
  sage: '#3F5244',
  rust: '#A84838',
  rustD: '#803428',
  rustL: '#C46250',
  navy: '#263240',
  navyD: '#1A222C',
  navyL: '#38485C',
  cream: '#F6F1E6',
  charcoal: '#2A2825',
  charcoalL: '#403C38',
  amber: '#C48434',
  white: '#FFFFFF',
  mouth: '#7A3328',
};

export const KaiActor: React.FC<KaiActorProps> = ({
  pose = 'idle',
  expression = 'neutral',
  viseme = 'rest',
  height = 480,
  style,
}) => {
  const frame = useCurrentFrame();
  const isBlinking = frame % 96 > 91;

  const armCoords: Record<KaiPose, [number, number, number, number, number, number, number, number]> = {
    idle: [38, 92, 36, 122, 106, 92, 108, 122],
    wave: [38, 92, 36, 122, 114, 68, 120, 40],
    pointRight: [38, 92, 36, 122, 116, 80, 134, 76],
    explain: [32, 88, 22, 108, 112, 88, 122, 108],
    think: [38, 92, 36, 122, 108, 96, 92, 68],
    celebrate: [30, 68, 22, 40, 114, 68, 122, 40],
  };

  const [leX, leY, lwX, lwY, reX, reY, rwX, rwY] = armCoords[pose] || armCoords.idle;

  return (
    <svg
      viewBox="0 0 144 240"
      height={height}
      width={height * (144 / 240)}
      style={{
        imageRendering: 'pixelated',
        shapeRendering: 'crispEdges',
        overflow: 'visible',
        ...style,
      }}
    >
      <g id="shoes">
        <rect x="50" y="214" width="22" height="12" fill={C.cream} stroke={C.soot} strokeWidth="1" />
        <rect x="50" y="224" width="22" height="4" fill={C.sage} />
        <line x1="55" y1="216" x2="58" y2="220" stroke={C.rust} strokeWidth="2" />
        <line x1="60" y1="216" x2="63" y2="220" stroke={C.rust} strokeWidth="2" />
        <line x1="65" y1="216" x2="68" y2="220" stroke={C.rust} strokeWidth="2" />

        <rect x="80" y="214" width="22" height="12" fill={C.cream} stroke={C.soot} strokeWidth="1" />
        <rect x="80" y="224" width="22" height="4" fill={C.sage} />
        <line x1="85" y1="216" x2="88" y2="220" stroke={C.rust} strokeWidth="2" />
        <line x1="90" y1="216" x2="93" y2="220" stroke={C.rust} strokeWidth="2" />
        <line x1="95" y1="216" x2="98" y2="220" stroke={C.rust} strokeWidth="2" />
      </g>

      <g id="left-arm">
        <line x1="46" y1="66" x2={leX} y2={leY} stroke={C.soot} strokeWidth="18" strokeLinecap="square" />
        <line x1="46" y1="66" x2={leX} y2={leY} stroke={C.rust} strokeWidth="14" strokeLinecap="square" />
        <line x1={leX} y1={leY} x2={lwX} y2={lwY} stroke={C.soot} strokeWidth="14" strokeLinecap="square" />
        <line x1={leX} y1={leY} x2={lwX} y2={lwY} stroke={C.skin} strokeWidth="10" strokeLinecap="square" />
        <rect x={lwX - 6} y={lwY - 6} width="12" height="12" fill={C.skin} stroke={C.soot} strokeWidth="2" />
        <line x1={lwX - 4} y1={lwY + 5} x2={lwX - 4} y2={lwY + 10} stroke={C.soot} strokeWidth="1" />
        <line x1={lwX - 1} y1={lwY + 5} x2={lwX - 1} y2={lwY + 10} stroke={C.soot} strokeWidth="1" />
        <line x1={lwX + 2} y1={lwY + 5} x2={lwX + 2} y2={lwY + 10} stroke={C.soot} strokeWidth="1" />
      </g>

      <g id="right-arm">
        <line x1="98" y1="66" x2={reX} y2={reY} stroke={C.soot} strokeWidth="18" strokeLinecap="square" />
        <line x1="98" y1="66" x2={reX} y2={reY} stroke={C.rust} strokeWidth="14" strokeLinecap="square" />
        <line x1={reX} y1={reY} x2={rwX} y2={rwY} stroke={C.soot} strokeWidth="14" strokeLinecap="square" />
        <line x1={reX} y1={reY} x2={rwX} y2={rwY} stroke={C.skin} strokeWidth="10" strokeLinecap="square" />
        <rect x={rwX - 6} y={rwY - 6} width="12" height="12" fill={C.skin} stroke={C.soot} strokeWidth="2" />
        <line x1={rwX - 4} y1={rwY + 5} x2={rwX - 4} y2={rwY + 10} stroke={C.soot} strokeWidth="1" />
        <line x1={rwX - 1} y1={rwY + 5} x2={rwX - 1} y2={rwY + 10} stroke={C.soot} strokeWidth="1" />
        <line x1={rwX + 2} y1={rwY + 5} x2={rwX + 2} y2={rwY + 10} stroke={C.soot} strokeWidth="1" />
      </g>

      <g id="pants">
        <polygon
          points="46,112 98,112 96,214 76,214 72,148 68,214 48,214"
          fill={C.navy}
          stroke={C.soot}
          strokeWidth="2"
        />
        <rect x="46" y="112" width="52" height="8" fill={C.navyD} stroke={C.soot} strokeWidth="2" />
        <rect x="70" y="114" width="4" height="4" fill={C.amber} />
        {/* Cargo Pockets */}
        <rect x="46" y="150" width="16" height="26" fill={C.navyD} stroke={C.soot} strokeWidth="2" />
        <rect x="46" y="150" width="16" height="8" fill={C.navy} stroke={C.soot} strokeWidth="2" />
        <rect x="82" y="150" width="16" height="26" fill={C.navyD} stroke={C.soot} strokeWidth="2" />
        <rect x="82" y="150" width="16" height="8" fill={C.navy} stroke={C.soot} strokeWidth="2" />
        {/* Cuffs */}
        <rect x="48" y="206" width="20" height="7" fill={C.navyL} stroke={C.soot} strokeWidth="2" />
        <rect x="76" y="206" width="20" height="7" fill={C.navyL} stroke={C.soot} strokeWidth="2" />
      </g>

      <g id="torso">
        <polygon
          points="44,56 100,56 100,114 44,114"
          fill={C.rust}
          stroke={C.soot}
          strokeWidth="2"
        />
        <polygon points="44,56 58,56 54,114 44,114" fill={C.rustD} />
        <polygon points="86,56 100,56 100,114 90,114" fill={C.rustL} />
        {/* Inner graphite tee */}
        <polygon points="64,56 80,56 72,82" fill={C.charcoal} stroke={C.soot} strokeWidth="2" />
        {/* Flap pockets */}
        <rect x="48" y="88" width="14" height="16" fill={C.rustD} stroke={C.soot} strokeWidth="2" />
        <rect x="82" y="88" width="14" height="16" fill={C.rustD} stroke={C.soot} strokeWidth="2" />
      </g>

      <g id="neck-and-ears">
        <rect x="64" y="46" width="16" height="14" fill={C.skinD} stroke={C.soot} strokeWidth="2" />
        <rect x="46" y="26" width="6" height="14" fill={C.skin} stroke={C.soot} strokeWidth="2" />
        <rect x="92" y="26" width="6" height="14" fill={C.skin} stroke={C.soot} strokeWidth="2" />
        <polygon
          points="52,10 92,10 94,34 88,50 56,50 50,34"
          fill={C.skin}
          stroke={C.soot}
          strokeWidth="2"
        />
      </g>

      {/* Studio Headphones resting on neck */}
      <g id="headphones">
        <rect x="44" y="42" width="10" height="16" fill={C.soot} stroke={C.soot} strokeWidth="2" />
        <rect x="46" y="44" width="6" height="12" fill={C.charcoalL} />
        <rect x="90" y="42" width="10" height="16" fill={C.soot} strokeWidth="2" />
        <rect x="92" y="44" width="6" height="12" fill={C.charcoalL} />
        <line x1="54" y1="56" x2="90" y2="56" stroke={C.soot} strokeWidth="4" />
      </g>

      <g id="hair">
        <polygon
          points="48,18 52,2 92,2 96,18 96,26 48,26"
          fill={C.hair}
          stroke={C.soot}
          strokeWidth="2"
        />
        <polygon points="58,2 64,-2 70,2" fill={C.hair} />
        <polygon points="74,2 80,-3 86,2" fill={C.hair} />
        <polygon points="54,24 59,24 57,29" fill={C.hair} />
        <polygon points="62,24 67,24 65,29" fill={C.hair} />
        <polygon points="70,24 75,24 73,29" fill={C.hair} />
        <polygon points="78,24 83,24 81,29" fill={C.hair} />
        <polygon points="86,24 91,24 89,29" fill={C.hair} />
      </g>

      <g id="face">
        {/* Eyebrows */}
        <line x1="58" y1="27" x2="66" y2="28" stroke={C.soot} strokeWidth="3" />
        <line x1="78" y1="28" x2="86" y2="27" stroke={C.soot} strokeWidth="3" />

        {/* Eyes */}
        {isBlinking ? (
          <>
            <line x1="59" y1="34" x2="67" y2="34" stroke={C.soot} strokeWidth="3" />
            <line x1="77" y1="34" x2="85" y2="34" stroke={C.soot} strokeWidth="3" />
          </>
        ) : (
          <>
            <rect x="60" y="31" width="4" height="6" fill={C.soot} />
            <rect x="60" y="31" width="1" height="2" fill={C.white} />
            <rect x="80" y="31" width="4" height="6" fill={C.soot} />
            <rect x="80" y="31" width="1" height="2" fill={C.white} />
          </>
        )}

        {/* Nose */}
        <polyline points="72,34 70,40 74,40" stroke={C.skinDD} strokeWidth="2" fill="none" />

        {/* Smirk */}
        {viseme === 'A' || viseme === 'O' ? (
          <rect x="67" y="42" width="10" height="8" fill={C.mouth} stroke={C.soot} strokeWidth="2" />
        ) : (
          <line x1="68" y1="44" x2="76" y2="43" stroke={C.soot} strokeWidth="3" />
        )}
      </g>
    </svg>
  );
};

export default KaiActor;
