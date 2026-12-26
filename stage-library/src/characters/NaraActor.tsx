import React from 'react';
import { useCurrentFrame } from 'remotion';
import type { Viseme } from './viseme';

export type NaraPose = 'idle' | 'wave' | 'pointRight' | 'explain' | 'think' | 'celebrate';
export type NaraExpression = 'neutral' | 'smile' | 'focus' | 'confident';

export interface NaraActorProps {
  pose?: NaraPose;
  expression?: NaraExpression;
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
  skinTD: '#CD966C',
  sage: '#3F5244',
  sageD: '#2B3B30',
  sageL: '#68806C',
  cream: '#F6F1E6',
  creamD: '#DAD0BC',
  creamDD: '#BCAE96',
  charcoalL: '#403C38',
  rust: '#A84838',
  rustD: '#803428',
  amber: '#C48434',
  amberD: '#966224',
  white: '#FFFFFF',
  mouth: '#7A3328',
};

export const NaraActor: React.FC<NaraActorProps> = ({
  pose = 'idle',
  expression = 'neutral',
  viseme = 'rest',
  height = 480,
  style,
}) => {
  const frame = useCurrentFrame();
  const isBlinking = frame % 96 > 91;

  const armCoords: Record<NaraPose, [number, number, number, number, number, number, number, number]> = {
    idle: [38, 92, 36, 122, 114, 84, 102, 102], // bent right holding folio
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
        <rect x="50" y="214" width="22" height="12" fill={C.soot} />
        <rect x="50" y="224" width="22" height="4" fill={C.charcoalL} />
        <rect x="58" y="216" width="6" height="3" fill={C.amber} />

        <rect x="80" y="214" width="22" height="12" fill={C.soot} />
        <rect x="80" y="224" width="22" height="4" fill={C.charcoalL} />
        <rect x="88" y="216" width="6" height="3" fill={C.amber} />
      </g>

      <g id="left-arm">
        <line x1="46" y1="66" x2={leX} y2={leY} stroke={C.soot} strokeWidth="18" strokeLinecap="square" />
        <line x1="46" y1="66" x2={leX} y2={leY} stroke={C.cream} strokeWidth="14" strokeLinecap="square" />
        <line x1={leX} y1={leY} x2={lwX} y2={lwY} stroke={C.soot} strokeWidth="14" strokeLinecap="square" />
        <line x1={leX} y1={leY} x2={lwX} y2={lwY} stroke={C.skin} strokeWidth="10" strokeLinecap="square" />
        <rect x={lwX - 6} y={lwY - 6} width="12" height="12" fill={C.skin} stroke={C.soot} strokeWidth="2" />
        <line x1={lwX - 4} y1={lwY + 5} x2={lwX - 4} y2={lwY + 10} stroke={C.soot} strokeWidth="1" />
        <line x1={lwX - 1} y1={lwY + 5} x2={lwX - 1} y2={lwY + 10} stroke={C.soot} strokeWidth="1" />
        <line x1={lwX + 2} y1={lwY + 5} x2={lwX + 2} y2={lwY + 10} stroke={C.soot} strokeWidth="1" />
      </g>

      <g id="right-arm-and-binder">
        <line x1="98" y1="66" x2={reX} y2={reY} stroke={C.soot} strokeWidth="18" strokeLinecap="square" />
        <line x1="98" y1="66" x2={reX} y2={reY} stroke={C.cream} strokeWidth="14" strokeLinecap="square" />
        <line x1={reX} y1={reY} x2={rwX} y2={rwY} stroke={C.soot} strokeWidth="14" strokeLinecap="square" />
        <line x1={reX} y1={reY} x2={rwX} y2={rwY} stroke={C.skin} strokeWidth="10" strokeLinecap="square" />
        {pose === 'idle' && (
          <g id="archival-binder">
            <rect x="94" y="96" width="22" height="38" fill={C.rustD} stroke={C.soot} strokeWidth="2" />
            <rect x="96" y="98" width="18" height="34" fill={C.rust} />
            <rect x="98" y="110" width="4" height="8" fill={C.amber} />
          </g>
        )}
        <rect x={rwX - 6} y={rwY - 6} width="12" height="12" fill={C.skin} stroke={C.soot} strokeWidth="2" />
        <line x1={rwX - 4} y1={rwY + 5} x2={rwX - 4} y2={rwY + 10} stroke={C.soot} strokeWidth="1" />
        <line x1={rwX - 1} y1={rwY + 5} x2={rwX - 1} y2={rwY + 10} stroke={C.soot} strokeWidth="1" />
        <line x1={rwX + 2} y1={rwY + 5} x2={rwX + 2} y2={rwY + 10} stroke={C.soot} strokeWidth="1" />
      </g>

      <g id="pants">
        <polygon
          points="46,108 98,108 96,214 76,214 72,148 68,214 48,214"
          fill={C.sage}
          stroke={C.soot}
          strokeWidth="2"
        />
        <rect x="46" y="108" width="52" height="8" fill={C.sageD} stroke={C.soot} strokeWidth="2" />
        <rect x="70" y="110" width="4" height="4" fill={C.amber} />
        <line x1="58" y1="116" x2="58" y2="206" stroke={C.sageL} strokeWidth="2" />
        <line x1="86" y1="116" x2="86" y2="206" stroke={C.sageL} strokeWidth="2" />
        <rect x="48" y="206" width="20" height="7" fill={C.sageD} stroke={C.soot} strokeWidth="2" />
        <rect x="76" y="206" width="20" height="7" fill={C.sageD} stroke={C.soot} strokeWidth="2" />
      </g>

      <g id="torso">
        <polygon
          points="44,56 100,56 100,110 44,110"
          fill={C.cream}
          stroke={C.soot}
          strokeWidth="2"
        />
        <polygon points="44,56 56,56 52,110 44,110" fill={C.creamD} />
        <polygon points="88,56 100,56 100,110 92,110" fill={C.creamDD} />
        {/* Cable knit ribs */}
        <line x1="58" y1="64" x2="58" y2="104" stroke={C.creamDD} strokeWidth="2" strokeDasharray="3 3" />
        <line x1="66" y1="64" x2="66" y2="104" stroke={C.creamDD} strokeWidth="2" strokeDasharray="3 3" />
        <line x1="74" y1="64" x2="74" y2="104" stroke={C.creamDD} strokeWidth="2" strokeDasharray="3 3" />
        <line x1="82" y1="64" x2="82" y2="104" stroke={C.creamDD} strokeWidth="2" strokeDasharray="3 3" />
        {/* Mockneck */}
        <rect x="62" y="50" width="20" height="8" fill={C.creamD} stroke={C.soot} strokeWidth="2" />
      </g>

      <g id="neck-and-ears">
        <rect x="64" y="46" width="16" height="8" fill={C.skinD} stroke={C.soot} strokeWidth="2" />
        <rect x="46" y="26" width="6" height="14" fill={C.skin} stroke={C.soot} strokeWidth="2" />
        <rect x="92" y="26" width="6" height="14" fill={C.skin} stroke={C.soot} strokeWidth="2" />
        <polygon
          points="52,10 92,10 94,34 88,50 56,50 50,34"
          fill={C.skin}
          stroke={C.soot}
          strokeWidth="2"
        />
      </g>

      <g id="hair">
        <rect x="46" y="16" width="8" height="28" fill={C.hair} stroke={C.soot} strokeWidth="2" />
        <rect x="90" y="16" width="8" height="28" fill={C.hair} stroke={C.soot} strokeWidth="2" />
        <polygon
          points="48,16 52,4 92,4 96,16 96,26 48,26"
          fill={C.hair}
          stroke={C.soot}
          strokeWidth="2"
        />
        <rect x="54" y="20" width="36" height="6" fill={C.hair} stroke={C.soot} strokeWidth="2" />
        {/* Bangs fringe */}
        <polygon points="56,26 61,26 58,30" fill={C.hair} />
        <polygon points="62,26 67,26 64,30" fill={C.hair} />
        <polygon points="68,26 73,26 70,30" fill={C.hair} />
        <polygon points="74,26 79,26 76,30" fill={C.hair} />
        <polygon points="80,26 85,26 82,30" fill={C.hair} />
      </g>

      <g id="face">
        {/* Round Tortoiseshell Glasses */}
        <ellipse cx="62" cy="34" rx="6" ry="6" fill="none" stroke={C.amberD} strokeWidth="2" />
        <ellipse cx="82" cy="34" rx="6" ry="6" fill="none" stroke={C.amberD} strokeWidth="2" />
        <line x1="68" y1="33" x2="76" y2="33" stroke={C.amberD} strokeWidth="2" />

        {/* Eyes */}
        {isBlinking ? (
          <>
            <line x1="59" y1="34" x2="65" y2="34" stroke={C.soot} strokeWidth="3" />
            <line x1="79" y1="34" x2="85" y2="34" stroke={C.soot} strokeWidth="3" />
          </>
        ) : (
          <>
            <rect x="60" y="32" width="4" height="5" fill={C.soot} />
            <rect x="60" y="32" width="1" height="2" fill={C.white} />
            <rect x="80" y="32" width="4" height="5" fill={C.soot} />
            <rect x="80" y="32" width="1" height="2" fill={C.white} />
          </>
        )}

        {/* Nose */}
        <polyline points="72,34 70,40 74,40" stroke={C.skinDD} strokeWidth="2" fill="none" />

        {/* Smile */}
       {viseme === 'A' || viseme === 'O' ? (
          <rect x="67" y="41" width="10" height="7" fill={D®mouth} stroke={C.soot} strokeWidth="2" />
        ) : (
          <path d="M 66 41 Q 72 47 78 41" stroke={C.soot} strokeWidth="2" fill="none" />
        )}
      </g>
    </svg>
  );
};

export default NaraActor;
