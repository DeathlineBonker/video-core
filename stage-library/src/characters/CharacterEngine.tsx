import React from 'react';
import {useCurrentFrame} from 'remotion';
import type {
  CharacterActorProps,
  CharacterExpression,
  CharacterPose,
  Viseme,
} from './types';

export interface CharacterSkin {
  skin: string;
  skinShade: string;
  hair: string;
  hairLight: string;
  shirt: string;
  shirtShade: string;
  shirtLight: string;
  pants: string;
  pantsShade: string;
  shoes: string;
  accent: string;
  hairStyle: 'short' | 'long' | 'spiky';
  glasses?: boolean;
  headphones?: boolean;
  binder?: boolean;
  label?: string;
}

type Joint = [number, number];
type Arm = {elbow: Joint; wrist: Joint};
type PoseRig = {left: Arm; right: Arm; lean?: number; bob?: number};

/**
 * Canonical SDQ articulation on the 144x240 grid.
 * Coordinates are [left elbow, left wrist, right elbow, right wrist]
 * relative to shoulders at (46,70) and (98,70).
 */
export const CANONICAL_POSE_JOINTS: Record<CharacterPose, PoseRig> = {
  idle:      {left: {elbow: [38, 94], wrist: [36, 124]}, right: {elbow: [106, 94], wrist: [108, 124]}},
  talk:      {left: {elbow: [38, 94], wrist: [34, 120]}, right: {elbow: [108, 90], wrist: [118, 106]}},
  explain:   {left: {elbow: [32, 88], wrist: [20, 106]}, right: {elbow: [112, 88], wrist: [124, 106]}},
  think:     {left: {elbow: [38, 94], wrist: [36, 124]}, right: {elbow: [108, 98], wrist: [92, 66]}},
  walk:      {left: {elbow: [40, 92], wrist: [50, 118]}, right: {elbow: [104, 92], wrist: [94, 118]}, bob: -2},
  sit:       {left: {elbow: [38, 96], wrist: [42, 126]}, right: {elbow: [106, 96], wrist: [102, 126]}, bob: 8},
  pointRight:{left: {elbow: [38, 94], wrist: [36, 124]}, right: {elbow: [116, 78], wrist: [136, 74]}},
  pointLeft: {left: {elbow: [28, 78], wrist: [8, 74]}, right: {elbow: [106, 94], wrist: [108, 124]}},
  pointUp:   {left: {elbow: [38, 94], wrist: [36, 124]}, right: {elbow: [112, 58], wrist: [118, 30]}},
  pointDown: {left: {elbow: [38, 94], wrist: [36, 124]}, right: {elbow: [110, 96], wrist: [116, 132]}},
  wave:      {left: {elbow: [38, 94], wrist: [36, 124]}, right: {elbow: [114, 66], wrist: [122, 38]}},
  celebrate: {left: {elbow: [30, 66], wrist: [20, 38]}, right: {elbow: [114, 66], wrist: [124, 38]}, bob: -4},
  surprised: {left: {elbow: [30, 82], wrist: [18, 96]}, right: {elbow: [114, 82], wrist: [126, 96]}, lean: -2},
  approve:   {left: {elbow: [38, 94], wrist: [36, 124]}, right: {elbow: [110, 92], wrist: [112, 70]}},
  reject:    {left: {elbow: [54, 96], wrist: [88, 112]}, right: {elbow: [90, 96], wrist: [56, 112]}},
  hold:      {left: {elbow: [42, 96], wrist: [62, 112]}, right: {elbow: [102, 96], wrist: [82, 112]}},
  pull:      {left: {elbow: [34, 88], wrist: [24, 104]}, right: {elbow: [104, 88], wrist: [88, 104]}, lean: -4},
  count:     {left: {elbow: [38, 94], wrist: [36, 124]}, right: {elbow: [106, 96], wrist: [96, 78]}},
  open:      {left: {elbow: [34, 90], wrist: [28, 76]}, right: {elbow: [110, 90], wrist: [116, 76]}},
  close:     {left: {elbow: [48, 98], wrist: [72, 116]}, right: {elbow: [96, 98], wrist: [72, 116]}},
};

type FaceParams = {brow: number; tilt: number; eyeH: number; gx: number; gy: number; cheek: number};
export const CANONICAL_EXPRESSIONS: Record<CharacterExpression, FaceParams> = {
  neutral:   {brow: 0, tilt: 0, eyeH: 6, gx: 0, gy: 0, cheek: 0},
  smile:     {brow: -1, tilt: 0, eyeH: 5, gx: 0, gy: 0, cheek: 0.35},
  focus:     {brow: 2, tilt: 1, eyeH: 4, gx: 0, gy: 1, cheek: 0},
  confused:  {brow: -2, tilt: 2, eyeH: 5, gx: 1, gy: -1, cheek: 0},
  surprised: {brow: -4, tilt: 0, eyeH: 8, gx: 0, gy: -1, cheek: 0.15},
  sad:       {brow: -1, tilt: -2, eyeH: 4, gx: 0, gy: 1, cheek: 0},
  angry:     {brow: 3, tilt: 3, eyeH: 4, gx: 0, gy: 0, cheek: 0},
  proud:     {brow: -2, tilt: 0, eyeH: 5, gx: 0, gy: -1, cheek: 0.25},
  tired:     {brow: 1, tilt: 0, eyeH: 2, gx: 0, gy: 1, cheek: 0},
  curious:   {brow: -3, tilt: 1, eyeH: 7, gx: 1, gy: -1, cheek: 0.1},
  confident: {brow: -1, tilt: 1, eyeH: 5, gx: 0, gy: 0, cheek: 0.2},
  doubtful:  {brow: 1, tilt: 2, eyeH: 4, gx: -1, gy: 0, cheek: 0},
  laugh:     {brow: -2, tilt: 0, eyeH: 3, gx: 0, gy: -1, cheek: 0.55},
};

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const SOOT = '#1C1A18';
const MOUTH = '#7A3328';

const Mouth: React.FC<{viseme: Viseme; expression: CharacterExpression}> = ({viseme, expression}) => {
  const smile = expression === 'smile' || expression === 'laugh' || expression === 'proud';
  switch (viseme) {
    case 'A': return <g><rect x="65" y="42" width="14" height="11" fill={MOUTH} stroke={SOOT} strokeWidth="2"/><rect x="67" y="49" width="10" height="3" fill="#C46250"/></g>;
    case 'E': return <g><rect x="63" y="44" width="18" height="6" fill={MOUTH} stroke={SOOT} strokeWidth="2"/><rect x="65" y="45" width="14" height="3" fill="#fff"/></g>;
    case 'I': return <rect x="64" y="45" width="16" height="4" fill="#fff" stroke={SOOT} strokeWidth="2"/>;
    case 'O': return <rect x="67" y="42" width="10" height="11" fill={MOUTH} stroke={SOOT} strokeWidth="2"/>;
    case 'U': return <rect x="68" y="44" width="8" height="7" fill={MOUTH} stroke={SOOT} strokeWidth="2"/>;
    case 'MBP': return <rect x="65" y="46" width="14" height="3" fill={SOOT}/>;
    case 'FV': return <g><rect x="64" y="44" width="16" height="5" fill="#fff" stroke={SOOT} strokeWidth="2"/><rect x="64" y="49" width="16" height="3" fill="#C46250"/></g>;
    case 'SZ': return <g><rect x="64" y="44" width="16" height="6" fill="#fff" stroke={SOOT} strokeWidth="2"/><line x1="64" y1="47" x2="80" y2="47" stroke={SOOT} strokeWidth="1"/></g>;
    case 'L': return <g><rect x="65" y="43" width="14" height="9" fill={MOUTH} stroke={SOOT} strokeWidth="2"/><rect x="69" y="43" width="6" height="6" fill="#C46250"/></g>;
    case 'R': return <rect x="66" y="44" width="12" height="7" fill={MOUTH} stroke={SOOT} strokeWidth="2"/>;
    case 'teeth': return <g><rect x="64" y="44" width="16" height="7" fill="#fff" stroke={SOOT} strokeWidth="2"/><line x1="72" y1="44" x2="72" y2="51" stroke={SOOT} strokeWidth="1"/></g>;
    case 'tongue': return <g><rect x="65" y="43" width="14" height="9" fill={MOUTH} stroke={SOOT} strokeWidth="2"/><rect x="68" y="48" width="8" height="5" fill="#C46250" stroke={SOOT} strokeWidth="1"/></g>;
    default:
      return smile
        ? <path d="M64 45 L80 45 L76 51 L68 51 Z" fill={MOUTH} stroke={SOOT} strokeWidth="2"/>
        : <rect x="66" y="46" width="12" height="3" fill={SOOT}/>;
  }
};

const Limb: React.FC<{points: Joint[]; color: string; width?: number}> = ({points, color, width = 13}) => (
  <polyline
    points={points.map((p) => p.join(',')).join(' ')}
    fill="none" stroke={color} strokeWidth={width}
    strokeLinecap="square" strokeLinejoin="miter"
  />
);

/**
 * Parametric SVG character engine. A skin supplies palette and identity
 * features only; every skin automatically inherits all 20 poses,
 * 13 expressions, and 13 visemes from the canonical SDQ contract.
 */
export const CharacterEngine: React.FC<CharacterActorProps & {skin: CharacterSkin}> = ({
  skin: C,
  pose = 'idle',
  expression = 'smile',
  viseme = 'rest',
  gaze = [0, 0],
  blink,
  intensity = 1,
  height = 720,
  style,
}) => {
  const frame = useCurrentFrame();
  const isBlinking = blink ?? frame % 96 > 91;
  const k = clamp(intensity, 0, 1);
  const rig = CANONICAL_POSE_JOINTS[pose];
  const face = CANONICAL_EXPRESSIONS[expression];
  const gx = clamp(gaze[0] + face.gx, -2, 2);
  const gy = clamp(gaze[1] + face.gy, -2, 2);
  const bob = rig.bob ?? 0;
  const lean = (rig.lean ?? 0) * k;

  const arm = (shoulder: Joint, a: Arm): Joint[] => {
    const scale = (p: Joint): Joint => [
      shoulder[0] + (p[0] - shoulder[0]) * (0.72 + 0.28 * k),
      shoulder[1] + (p[1] - shoulder[1]) * (0.72 + 0.28 * k) + bob,
    ];
    return [[shoulder[0], shoulder[1] + bob], scale(a.elbow), scale(a.wrist)];
  };
  const leftArm = arm([46, 70], rig.left);
  const rightArm = arm([98, 70], rig.right);
  const eyeH = isBlinking ? 1 : Math.max(1, face.eyeH);
  const browY = 25 + face.brow * (0.5 + 0.5 * k);

  return (
    <svg
      viewBox="0 0 144 240" height={height} width={height * (144 / 240)}
      style={{imageRendering: 'pixelated', shapeRendering: 'crispEdges', overflow: 'visible', ...style}}
    >
      <g transform={`translate(${lean} 0)`}>
        {/* binder behind body */}
        {C.binder && (
          <g id="archival-binder">
            <rect x="102" y="94" width="24" height="42" fill={C.accent} stroke={SOOT} strokeWidth="2"/>
            <rect x="106" y="100" width="5" height="12" fill="#C48434"/>
            <rect x="114" y="100" width="7" height="30" fill="#F6F1E6"/>
          </g>
        )}

        {/* legs */}
        {pose === 'sit' ? (
          <g id="legs-sit">
            <Limb points={[[58, 122], [42, 142], [42, 214]]} color={C.pants} width={17}/>
            <Limb points={[[86, 122], [102, 142], [102, 214]]} color={C.pantsShade} width={17}/>
            <rect x="30" y="214" width="24" height="12" fill={C.shoes} stroke={SOOT} strokeWidth="2"/>
            <rect x="90" y="214" width="24" height="12" fill={C.shoes} stroke={SOOT} strokeWidth="2"/>
          </g>
        ) : pose === 'walk' ? (
          <g id="legs-walk">
            <Limb points={[[58, 118], [46, 168], [34, 216]]} color={C.pants} width={17}/>
            <Limb points={[[86, 118], [98, 162], [112, 210]]} color={C.pantsShade} width={17}/>
            <rect x="20" y="214" width="26" height="12" fill={C.shoes} stroke={SOOT} strokeWidth="2"/>
            <rect x="100" y="208" width="26" height="12" fill={C.shoes} stroke={SOOT} strokeWidth="2"/>
          </g>
        ) : (
          <g id="legs">
            <rect x="47" y="114" width="21" height="102" fill={C.pants} stroke={SOOT} strokeWidth="2"/>
            <rect x="76" y="114" width="21" height="102" fill={C.pantsShade} stroke={SOOT} strokeWidth="2"/>
            <rect x="47" y="150" width="21" height="10" fill={C.pantsShade}/>
            <rect x="76" y="150" width="21" height="10" fill={C.pants}/>
            <rect x="44" y="214" width="26" height="13" fill={C.shoes} stroke={SOOT} strokeWidth="2"/>
            <rect x="74" y="214" width="26" height="13" fill={C.shoes} stroke={SOOT} strokeWidth="2"/>
            <rect x="44" y="224" width="26" height="4" fill={C.accent}/>
            <rect x="74" y="224" width="26" height="4" fill={C.accent}/>
          </g>
        )}

        {/* torso */}
        <g id="torso" transform={`translate(0 ${bob})`}>
          <rect x="43" y="58" width="58" height="62" fill={C.shirt} stroke={SOOT} strokeWidth="2"/>
          <rect x="43" y="58" width="58" height="10" fill={C.shirtLight}/>
          <rect x="88" y="58" width="13" height="62" fill={C.shirtShade}/>
          <rect x="62" y="58" width="20" height="8" fill={C.shirtShade}/>
          {C.label && (
            <text x="72" y="94" textAnchor="middle" fontFamily="Arial" fontWeight="900"
              fontSize="13" fill="#F6F1E6" letterSpacing="1">{C.label}</text>
          )}
          <rect x="43" y="112" width="58" height="8" fill={C.pantsShade} stroke={SOOT} strokeWidth="2"/>
          <rect x="68" y="113" width="8" height="6" fill="#C48434"/>
        </g>

        {/* arms over torso: soot underlay outline so forearm+hand read
            connected to the sleeve (skin alone vanished on warm paper) */}
        <g id="arms">
          <Limb points={leftArm} color={SOOT} width={17}/>
          <Limb points={rightArm} color={SOOT} width={17}/>
          <Limb points={[leftArm[0], leftArm[1]]} color={C.shirtShade} width={13}/>
          <Limb points={[leftArm[1], leftArm[2]]} color={C.skin} width={9}/>
          <Limb points={[rightArm[0], rightArm[1]]} color={C.shirtShade} width={13}/>
          <Limb points={[rightArm[1], rightArm[2]]} color={C.skin} width={9}/>
          <rect x={leftArm[2][0] - 6} y={leftArm[2][1] - 6} width="12" height="12" fill={C.skin} stroke={SOOT} strokeWidth="2"/>
          <rect x={rightArm[2][0] - 6} y={rightArm[2][1] - 6} width="12" height="12" fill={C.skin} stroke={SOOT} strokeWidth="2"/>
          {pose === 'count' && <rect x={rightArm[2][0] - 2} y={rightArm[2][1] - 18} width="5" height="13" fill={C.skin} stroke={SOOT} strokeWidth="1"/>}
          {pose === 'approve' && <rect x={rightArm[2][0] - 2} y={rightArm[2][1] - 17} width="6" height="12" fill={C.skin} stroke={SOOT} strokeWidth="1"/>}
        </g>

        {/* head */}
        <g id="head" transform={`translate(0 ${bob})`}>
          <rect x="63" y="50" width="18" height="14" fill={C.skinShade} stroke={SOOT} strokeWidth="2"/>
          <rect x="45" y="27" width="7" height="15" fill={C.skin} stroke={SOOT} strokeWidth="2"/>
          <rect x="92" y="27" width="7" height="15" fill={C.skin} stroke={SOOT} strokeWidth="2"/>
          <rect x="50" y="12" width="44" height="46" fill={C.skin} stroke={SOOT} strokeWidth="2"/>
          <rect x="84" y="12" width="10" height="46" fill={C.skinShade}/>

          {C.hairStyle === 'long' && (
            <g id="hair-long">
              <rect x="44" y="8" width="56" height="18" fill={C.hair} stroke={SOOT} strokeWidth="2"/>
              <rect x="44" y="8" width="10" height="58" fill={C.hair} stroke={SOOT} strokeWidth="2"/>
              <rect x="90" y="8" width="10" height="58" fill={C.hair} stroke={SOOT} strokeWidth="2"/>
              <rect x="52" y="10" width="18" height="5" fill={C.hairLight}/>
            </g>
          )}
          {C.hairStyle === 'short' && (
            <g id="hair-short">
              <rect x="47" y="6" width="50" height="17" fill={C.hair} stroke={SOOT} strokeWidth="2"/>
              <rect x="47" y="20" width="9" height="12" fill={C.hair}/>
              <rect x="88" y="20" width="9" height="12" fill={C.hair}/>
              <rect x="54" y="8" width="20" height="5" fill={C.hairLight}/>
              <rect x="66" y="21" width="8" height="5" fill={C.hair}/>
              <rect x="80" y="21" width="7" height="4" fill={C.hair}/>
            </g>
          )}
          {C.hairStyle === 'spiky' && (
            <g id="hair-spiky">
              <path d="M47 24 L47 10 L56 16 L60 4 L68 14 L76 3 L82 14 L90 7 L97 16 L97 24 Z"
                fill={C.hair} stroke={SOOT} strokeWidth="2"/>
              <rect x="58" y="10" width="14" height="4" fill={C.hairLight}/>
            </g>
          )}

          {C.headphones && (
            <g id="headphones">
              <rect x="46" y="2" width="52" height="7" fill={SOOT}/>
              <rect x="41" y="24" width="12" height="22" fill={SOOT}/>
              <rect x="91" y="24" width="12" height="22" fill={SOOT}/>
              <rect x="44" y="29" width="6" height="12" fill={C.accent}/>
              <rect x="94" y="29" width="6" height="12" fill={C.accent}/>
            </g>
          )}

          {/* face */}
          <g id="face">
            <line x1="56" y1={browY + face.tilt} x2="66" y2={browY - face.tilt} stroke={SOOT} strokeWidth="3"/>
            <line x1="78" y1={browY - face.tilt} x2="88" y2={browY + face.tilt} stroke={SOOT} strokeWidth="3"/>
            <rect x={59 + gx} y={31 + gy} width="5" height={eyeH} fill={SOOT}/>
            <rect x={80 + gx} y={31 + gy} width="5" height={eyeH} fill={SOOT}/>
            {!isBlinking && <rect x={59 + gx} y={31 + gy} width="2" height="2" fill="#fff"/>}
            {!isBlinking && <rect x={80 + gx} y={31 + gy} width="2" height="2" fill="#fff"/>}
            {face.cheek > 0 && (
              <g opacity={face.cheek}>
                <rect x="53" y="40" width="8" height="4" fill="#E89A7A"/>
                <rect x="83" y="40" width="8" height="4" fill="#E89A7A"/>
              </g>
            )}
            <Mouth viseme={viseme} expression={expression}/>
          </g>

          {C.glasses && (
            <g id="glasses" fill="none" stroke="#966224" strokeWidth="2">
              <rect x="54" y="28" width="15" height="12"/>
              <rect x="75" y="28" width="15" height="12"/>
              <line x1="69" y1="32" x2="75" y2="32"/>
            </g>
          )}
        </g>
      </g>
    </svg>
  );
};

/** Deprecated alias. */
export const SdqEngine=CharacterEngine;
