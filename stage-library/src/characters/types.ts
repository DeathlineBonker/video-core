import type React from 'react';

export type CharacterPose =
  | 'idle' | 'talk' | 'explain' | 'think' | 'walk' | 'sit'
  | 'pointRight' | 'pointLeft' | 'pointUp' | 'pointDown'
  | 'wave' | 'celebrate' | 'surprised' | 'approve' | 'reject'
  | 'hold' | 'pull' | 'count' | 'open' | 'close';

export type CharacterExpression =
  | 'neutral' | 'smile' | 'focus' | 'confused' | 'surprised'
  | 'sad' | 'angry' | 'proud' | 'tired' | 'curious'
  | 'confident' | 'doubtful' | 'laugh';

export type Viseme =
  | 'rest' | 'A' | 'E' | 'I' | 'O' | 'U' | 'MBP' | 'FV'
  | 'SZ' | 'L' | 'R' | 'teeth' | 'tongue';

export const CHARACTER_POSES: CharacterPose[] = [
  'idle', 'talk', 'explain', 'think', 'walk', 'sit',
  'pointRight', 'pointLeft', 'pointUp', 'pointDown',
  'wave', 'celebrate', 'surprised', 'approve', 'reject',
  'hold', 'pull', 'count', 'open', 'close',
];

export const CHARACTER_EXPRESSIONS: CharacterExpression[] = [
  'neutral', 'smile', 'focus', 'confused', 'surprised', 'sad',
  'angry', 'proud', 'tired', 'curious', 'confident', 'doubtful', 'laugh',
];

export const CHARACTER_VISEMES: Viseme[] = [
  'rest', 'A', 'E', 'I', 'O', 'U', 'MBP', 'FV', 'SZ', 'L', 'R', 'teeth', 'tongue',
];

/** Canonical VideoCore character contract, based on the SDQ standard. */
export interface CharacterActorProps {
  pose?: CharacterPose;
  expression?: CharacterExpression;
  viseme?: Viseme;
  /** Eye offset, each axis clamped to [-2, 2]. */
  gaze?: [number, number];
  /** Manual blink override; automatic when undefined. */
  blink?: boolean;
  /** Gesture/expression intensity, clamped to [0, 1]. */
  intensity?: number;
  /** Canvas height; width follows the canonical 144:240 grid. */
  height?: number;
  style?: React.CSSProperties;
}
