import React from 'react';
import { useCurrentFrame } from 'remotion';
import type { Viseme } from './viseme';

export type IsPose = 'idle' | 'orchestrate' | 'explain' | 'think' | 'point' | 'celebrate';
export type IsExpression = 'calm' | 'smile' | 'focus' | 'explain';

export interface IsActorProps {
  pose?: IsPose;
  expression?: IsExpression;
  viseme?: Viseme;
  height?: number;
  style?: React.CSSProperties;
  gaze?: [number, number];
}

// Brand color constants
const C = {
  ink: '#1C1A18',
  graphite: '#5E5953',
  sage: '#3F5244',
  sageLight: '#526958',
  sageDark: '#2E3D32',
  rust: '#A84838',
  skin: '#E2C9B0',
  skinShadow: '#CDB299',
  pants: '#263238',
  pantsLight: '#37474F',
  shoeWhite: '#F4F0E8',
  white: '#FFFFFF',
};

/**
 * Mascot "IS" (Ilham Safari / Autonomous Architect)
 * Refined 48x80 Integer Pixel Art Rig.
 * Self-contained SVG pixel matrix with Remotion blink & viseme lip-sync support.
 */
export const IsActor: React.FC<IsActorProps> = ({
  pose = 'idle',
  expression = 'calm',
  viseme = 'rest',
  height = 720,
  style,
  gaze = [0, 0],
}) => {
  const frame = useCurrentFrame();
  const isBlinking = frame % 96 > 91;
  const width = Math.round((height * 48) / 80);

  const [gx, gy] = gaze;
  const gazeX = Math.max(-1, Math.min(1, Math.round(gx)));
  const gazeY = Math.max(-1, Math.min(1, Math.round(gy)));

  const isWideStance = pose === 'orchestrate' || pose === 'point' || pose === 'celebrate';

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 48 80"
      shapeRendering="crispEdges"
      style={{
        imageRendering: 'pixelated',
        display: 'block',
        ...style,
      }}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* 1. LOWER BODY: SHOES & LEGS */}
      {!isWideStance ? (
        <g id="legs-straight">
          {/* Pants */}
          <rect x={18} y={48} width={4} height={20} fill={C.pants} />
          <rect x={19} y={50} width={2} height={17} fill={C.pantsLight} />
          <rect x={26} y={48} width={4} height={20} fill={C.pants} />
          <rect x={27} y={50} width={2} height={17} fill={C.pantsLight} />
          <rect x={22} y={48} width={4} height={3} fill={C.pants} />

          {/* Left Shoe */}
          <rect x={17} y={69} width={6} height={3} fill={C.shoeWhite} />
          <rect x={16} y={72} width={7} height={1} fill={C.ink} />
          <rect x={20} y={70} width={2} height={1} fill={C.sage} />

          {/* Right Shoe */}
          <rect x={25} y={69} width={6} height={3} fill={C.shoeWhite} />
          <rect x={25} y={72} width={7} height={1} fill={C.ink} />
          <rect x={26} y={70} width={2} height={1} fill={C.sage} />
        </g>
      ) : (
        <g id="legs-wide">
          {/* Pants */}
          <rect x={16} y={48} width={5} height={20} fill={C.pants} />
          <rect x={17} y={50} width={2} height={17} fill={C.pantsLight} />
          <rect x={27} y={48} width={5} height={20} fill={C.pants} />
          <rect x={28} y={50} width={2} height={17} fill={C.pantsLight} />
          <rect x={21} y={48} width={6} height={3} fill={C.pants} />

          {/* Left Shoe */}
          <rect x={15} y={69} width={6} height={3} fill={C.shoeWhite} />
          <rect x={14} y={72} width={7} height={1} fill={C.ink} />
          <rect x={18} y={70} width={2} height={1} fill={C.sage} />

          {/* Right Shoe */}
          <rect x={27} y={69} width={6} height={3} fill={C.shoeWhite} />
          <rect x={27} y={72} width={7} height={1} fill={C.ink} />
          <rect x={28} y={70} width={2} height={1} fill={C.sage} />
        </g>
      )}

      {/* 2. TORSO: SAGE TECH HOODIE */}
      <g id="torso">
        <rect x={16} y={31} width={16} height={17} fill={C.sage} />
        <rect x={17} y={32} width={14} height={15} fill={C.sageLight} />
        {/* Kangaroo Pocket */}
        <rect x={19} y={41} width={10} height={5} fill={C.sageDark} />
        <rect x={20} y={42} width={8} height={3} fill={C.sage} />
        {/* Drawstrings with Rust Tips */}
        <rect x={21} y={31} width={1} height={5} fill={C.white} />
        <rect x={21} y={36} width={1} height={1} fill={C.rust} />
        <rect x={26} y={31} width={1} height={5} fill={C.white} />
        <rect x={26} y={36} width={1} height={1} fill={C.rust} />
      </g>

      {/* 3. ARMS & POSE GESTURES */}
      {pose === 'idle' && (
        <g id="arms-idle">
          {/* Left Arm */}
          <rect x={13} y={32} width={3} height={12} fill={C.sage} />
          <rect x={13} y={44} width={3} height={3} fill={C.skin} />
          {/* Right Arm */}
          <rect x={32} y={32} width={3} height={12} fill={C.sage} />
          <rect x={32} y={43} width={3} height={1} fill={C.rust} /> {/* Watch */}
          <rect x={32} y={44} width={3} height={3} fill={C.skin} />
        </g>
      )}

      {pose === 'orchestrate' && (
        <g id="arms-orchestrate">
          {/* Left Arm Raised */}
          <rect x={13} y={33} width={3} height={3} fill={C.sage} />
          <rect x={11} y={30} width={3} height={4} fill={C.sage} />
          <rect x={9} y={26} width={3} height={5} fill={C.sage} />
          <rect x={8} y={24} width={3} height={3} fill={C.skin} />
          {/* Right Arm Raised */}
          <rect x={32} y={33} width={3} height={3} fill={C.sage} />
          <rect x={34} y={30} width={3} height={4} fill={C.sage} />
          <rect x={36} y={26} width={3} height={5} fill={C.sage} />
          <rect x={37} y={28} width={2} height={1} fill={C.rust} /> {/* Watch */}
          <rect x={37} y={24} width={3} height={3} fill={C.skin} />

          {/* Floating data sparks from fingertips */}
          <rect x={6} y={21} width={1} height={1} fill={C.sageLight} />
          <rect x={8} y={20} width={1} height={1} fill={C.rust} />
          <rect x={41} y={21} width={1} height={1} fill={C.sageLight} />
          <rect x={39} y={20} width={1} height={1} fill={C.rust} />
        </g>
      )}

      {pose === 'explain' && (
        <g id="arms-explain">
          {/* Left Hand in Pocket */}
          <rect x={13} y={32} width={3} height={8} fill={C.sage} />
          <rect x={14} y={40} width={2} height={2} fill={C.sageDark} />
          {/* Right Arm Gesturing Open Palm */}
          <rect x={32} y={32} width={3} height={5} fill={C.sage} />
          <rect x={34} y={36} width={4} height={3} fill={C.sage} />
          <rect x={38} y={34} width={3} height={3} fill={C.sage} />
          <rect x={38} y={37} width={2} height={1} fill={C.rust} /> {/* Watch */}
          <rect x={41} y={33} width={3} height={3} fill={C.skin} />
        </g>
      )}

      {pose === 'think' && (
        <g id="arms-think">
          {/* Left Arm Folded Across Chest */}
          <rect x={13} y={33} width={3} height={5} fill={C.sage} />
          <rect x={16} y={36} width={10} height={3} fill={C.sage} />
          <rect x={26} y={36} width={2} height={2} fill={C.skin} />
          {/* Right Arm Resting on Left Arm, Hand Touching Chin */}
          <rect x={32} y={33} width={3} height={5} fill={C.sage} />
          <rect x={28} y={35} width={4} height={3} fill={C.sage} />
          <rect x={25} y={28} width={3} height={8} fill={C.sage} />
          <rect x={28} y={31} width={1} height={2} fill={C.rust} /> {/* Watch */}
          <rect x={24} y={26} width={3} height={3} fill={C.skin} />
        </g>
      )}

      {pose === 'point' && (
        <g id="arms-point">
          {/* Left Hand at Waist */}
          <rect x={13} y={32} width={3} height={9} fill={C.sage} />
          <rect x={13} y={41} width={3} height={3} fill={C.skin} />
          {/* Right Arm Pointing Straight Up */}
          <rect x={32} y={32} width={3} height={4} fill={C.sage} />
          <rect x={34} y={26} width={3} height={7} fill={C.sage} />
          <rect x={34} y={18} width={3} height={9} fill={C.sage} />
          <rect x={34} y={21} width={3} height={1} fill={C.rust} /> {/* Watch */}
          <rect x={34} y={15} width={3} height={3} fill={C.skin} />
          <rect x={35} y={13} width={1} height={2} fill={C.skin} /> {/* Index Finger */}
          <rect x={35} y={11} width={1} height={1} fill={C.rust} /> {/* Sparkle */}
        </g>
      )}

      {pose === 'celebrate' && (
        <g id="arms-celebrate">
          {/* Left Fist Pump */}
          <rect x={13} y={32} width={3} height={3} fill={C.sage} />
          <rect x={11} y={32} width={3} height={4} fill={C.sage} />
          <rect x={11} y={26} width={3} height={6} fill={C.sage} />
          <rect x={11} y={23} width={3} height={3} fill={C.skin} />
          {/* Right Fist Pump */}
          <rect x={32} y={32} width={3} height={3} fill={C.sage} />
          <rect x={34} y={32} width={3} height={4} fill={C.sage} />
          <rect x={34} y={26} width={3} height={6} fill={C.sage} />
          <rect x={34} y={28} width={3} height={1} fill={C.rust} /> {/* Watch */}
          <rect x={34} y={23} width={3} height={3} fill={C.skin} />
        </g>
      )}

      {/* 4. NECK */}
      <rect x={22} y={27} width={4} height={4} fill={C.skinShadow} />

      {/* 5. HEAD: FACE & SPECTACLES */}
      <g id="head">
        {/* Face Oval */}
        <rect x={18} y={14} width={12} height={14} fill={C.skin} />
        <rect x={17} y={16} width={14} height={10} fill={C.skin} />
        {/* Ears */}
        <rect x={16} y={20} width={1} height={4} fill={C.skinShadow} />
        <rect x={31} y={20} width={1} height={4} fill={C.skinShadow} />

        {/* NATURAL TEXTURED HAIR (ANTI-PECI) */}
        {/* Base Scalp */}
        <rect x={17} y={9} width={14} height={5} fill={C.ink} />
        <rect x={16} y={12} width={16} height={4} fill={C.ink} />
        {/* Uneven crown tufts */}
        <rect x={19} y={8} width={1} height={1} fill={C.ink} />
        <rect x={22} y={8} width={1} height={1} fill={C.ink} />
        <rect x={26} y={8} width={1} height={1} fill={C.ink} />
        <rect x={28} y={8} width={1} height={1} fill={C.ink} />
        {/* Graphite hair highlights */}
        <rect x={20} y={10} width={4} height={1} fill={C.graphite} />
        <rect x={26} y={11} width={3} height={1} fill={C.graphite} />
        {/* Textured wavy fringe with gaps showing forehead */}
        <rect x={18} y={15} width={2} height={2} fill={C.ink} />
        <rect x={21} y={15} width={2} height={3} fill={C.ink} />
        <rect x={26} y={15} width={2} height={2} fill={C.ink} />
        {/* Sideburns */}
        <rect x={17} y={17} width={1} height={4} fill={C.ink} />
        <rect x={30} y={17} width={1} height={4} fill={C.ink} />

        {/* EYEBROWS */}
        {expression === 'focus' ? (
          <>
            <line x1={19} y1={18} x2={22} y2={19} stroke={C.ink} strokeWidth={1} />
            <line x1={26} y1={19} x2={29} y2={18} stroke={C.ink} strokeWidth={1} />
          </>
        ) : (
          <>
            <rect x={19} y={18} width={3} height={1} fill={C.ink} />
            <rect x={26} y={18} width={3} height={1} fill={C.ink} />
          </>
        )}

        {/* WIREFRAME SPECTACLES & EYES */}
        {isBlinking ? (
          <>
            {/* Blinking eyes behind frames */}
            <rect x={19} y={20} width={4} height={4} fill="none" stroke={C.ink} strokeWidth={1} />
            <rect x={20} y={22} width={2} height={1} fill={C.ink} />
            <rect x={25} y={20} width={4} height={4} fill="none" stroke={C.ink} strokeWidth={1} />
            <rect x={26} y={22} width={2} height={1} fill={C.ink} />
            <rect x={23} y={21} width={2} height={1} fill={C.ink} /> {/* Bridge */}
          </>
        ) : (
          <>
            {/* Open Eyes & Spectacles */}
            {/* Left Frame */}
            <rect x={19} y={20} width={4} height={4} fill={C.white} />
            <rect x={19} y={20} width={4} height={4} fill="none" stroke={C.ink} strokeWidth={1} />
            <rect x={21 + gazeX} y={21 + gazeY} width={1} height={2} fill={C.ink} /> {/* Pupil */}
            {/* Right Frame */}
            <rect x={25} y={20} width={4} height={4} fill={C.white} />
            <rect x={25} y={20} width={4} height={4} fill="none" stroke={C.ink} strokeWidth={1} />
            <rect x={27 + gazeX} y={21 + gazeY} width={1} height={2} fill={C.ink} /> {/* Pupil */}
            {/* Glasses Bridge */}
            <rect x={23} y={21} width={2} height={1} fill={C.ink} />
          </>
        )}

        {/* MOUTH & VISEME LIP-SYNC */}
        {viseme === 'A' || viseme === 'O' || expression === 'explain' ? (
          <rect x={23} y={25} width={2} height={2} fill={C.ink} />
        ) : viseme === 'E' || viseme === 'I' || expression === 'smile' ? (
          <>
            <rect x={22} y={25} width={4} height={1} fill={C.ink} />
            <rect x={22} y={24} width={1} height={1} fill={C.ink} />
            <rect x={25} y={24} width={1} height={1} fill={C.ink} />
          </>
        ) : viseme === 'U' ? (
          <rect x={23} y={25} width={2} height={1} fill={C.ink} />
        ) : (
          /* Neutral / Calm / Rest */
          <rect x={22} y={25} width={4} height={1} fill={C.ink} />
        )}
      </g>
    </svg>
  );
};
