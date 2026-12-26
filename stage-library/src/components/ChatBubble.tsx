import React from 'react';
import {VideoComponentProps, THEMES, STATE_COLOR} from './types';

/**
 * ChatBubble — subtitle as a speech bubble beside the character.
 * Caption modes: 'bubble' (dialog, tail points toward the mouth, not touching)
 * and 'top' (classic top caption fallback for long narration / raw video).
 * Max 5 words visible, spoken word highlighted — same rule as top Caption.
 * Position/scale are flexible: x/y place the bubble, `mouth` is the absolute
 * mouth point in the parent scene, tail auto-flips toward it and stops
 * `tailGap` px short so it points without connecting.
 */
export type CaptionMode = 'bubble' | 'top';
export interface ChatBubbleProps extends VideoComponentProps {
  words: string[];
  activeIndex: number;
  mode?: CaptionMode;
  /** bubble top-left in parent scene coords */
  x?: number;
  y?: number;
  /** absolute mouth point [x,y] in parent scene coords */
  mouth?: [number, number];
  /** force tail side; default auto from mouth vs bubble center */
  flip?: boolean;
  scale?: number;
  fontSize?: number;
  maxWords?: number;
  /** px the tail tip stops short of the mouth */
  tailGap?: number;
  tailLength?: number;
  format?: 'landscape' | 'portrait';
}

const visibleWords = (words: string[], activeIndex: number, maxWords: number) => {
  const start = Math.max(0, Math.min(activeIndex - 2, Math.max(0, words.length - maxWords)));
  return {start, visible: words.slice(start, start + maxWords)};
};

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  theme = 'paper', state = 'active', width = 640, height, label, style, children,
  words, activeIndex, mode = 'bubble', x = 0, y = 0, mouth, flip,
  scale = 1, fontSize = 64, maxWords = 5, tailGap = 36, tailLength = 150,
  format = 'landscape',
}) => {
  const t = THEMES[theme];
  const {start, visible} = visibleWords(words, activeIndex, Math.min(5, maxWords));
  const wordSpans = visible.map((w, j) => {
    const i = start + j;
    const active = i === activeIndex;
    return (
      <span key={i} style={{
        background: active ? t.accent : 'transparent',
        color: active ? '#FBF9F5' : t.ink,
        padding: '0 10px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone',
      }}>{w} </span>
    );
  });

  if (mode === 'top') {
    return (
      <div style={{
        position: 'absolute', left: format === 'portrait' ? 64 : 96, right: format === 'portrait' ? 64 : 96,
        top: format === 'portrait' ? 80 : 44, textAlign: 'center',
        fontFamily: 'Arial,Helvetica,sans-serif', fontSize: format === 'portrait' ? 118 : 104,
        lineHeight: 1.12, fontWeight: 900, letterSpacing: -1, ...style,
      }}>{wordSpans}</div>
    );
  }

  const bubbleH = height ?? Math.round(fontSize * 4.6);
  const cx = x + width / 2, cy = y + bubbleH / 2;
  const mouthPt: [number, number] = mouth ?? [flip ? x + width + tailLength + tailGap : x - tailLength - tailGap, cy];
  const toLeft = flip !== undefined ? !flip : mouthPt[0] < cx;
  // Tail base on the side facing the mouth; tip aims at mouth, stops tailGap short.
  const baseX = toLeft ? 0 : width;
  const baseY = Math.max(40, Math.min(bubbleH - 40, mouthPt[1] - y));
  const dx = mouthPt[0] - (x + baseX), dy = mouthPt[1] - (y + baseY);
  const dist = Math.hypot(dx, dy) || 1;
  const tipLen = Math.max(30, Math.min(tailLength, dist - tailGap));
  const tipX = baseX + (dx / dist) * tipLen;
  const tipY = baseY + (dy / dist) * tipLen;
  const spread = 34;
  const border = state === 'idle' ? t.line : STATE_COLOR[state];

  return (
    <div style={{
      position: 'absolute', left: x, top: y, width, minHeight: bubbleH,
      transform: `scale(${scale})`, transformOrigin: toLeft ? '100% 50%' : '0% 50%',
      fontFamily: 'Arial,Helvetica,sans-serif', ...style,
    }}>
      <svg style={{position: 'absolute', left: 0, top: 0, width, height: bubbleH, overflow: 'visible', pointerEvents: 'none'}}
        viewBox={`0 0 ${width} ${bubbleH}`} preserveAspectRatio="none">
        <polygon points={`${baseX},${baseY - spread} ${tipX},${tipY} ${baseX},${baseY + spread}`}
          fill={t.bg} stroke={border} strokeWidth={5} strokeLinejoin="round" />
        {/* cover the bubble border segment behind the tail base */}
        <line x1={baseX} y1={baseY - spread + 4} x2={baseX} y2={baseY + spread - 4} stroke={t.bg} strokeWidth={7} />
      </svg>
      <div style={{
        position: 'relative', background: t.bg, color: t.ink,
        border: `5px solid ${border}`, borderRadius: 36,
        boxShadow: '12px 14px 0 rgba(28,26,24,.18)',
        padding: '30px 38px', fontSize, lineHeight: 1.18, fontWeight: 900, letterSpacing: -0.5,
      }}>
        {label && <div style={{fontSize: 20, letterSpacing: 3, color: t.muted, marginBottom: 10, fontWeight: 800}}>{label}</div>}
        <div>{wordSpans}</div>
        {children}
      </div>
    </div>
  );
};
