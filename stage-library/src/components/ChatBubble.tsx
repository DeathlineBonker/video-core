import React from 'react';
import {VideoComponentProps, THEMES, STATE_COLOR} from './types';

/**
 * ChatBubble — compact minimalist subtitle bubble.
 * ONE integrated SVG path: rounded body + tail are a single shape
 * (no separate triangle + rectangle, no cover line).
 * placement: 'below' | 'above' an illustration anchor rect, or 'free' x/y.
 * In below/above mode the bubble stretches edge-to-edge under/over the
 * illustration (max space use, compact height). Tail points toward the
 * character mouth and stops `tailGap` px short — pointing, not touching.
 */
export type CaptionMode = 'bubble' | 'top';
export type BubblePlacement = 'below' | 'above' | 'free';
export interface ChatBubbleProps extends VideoComponentProps {
  words: string[];
  activeIndex: number;
  mode?: CaptionMode;
  placement?: BubblePlacement;
  /** illustration rect the bubble sits below/above */
  anchor?: {x: number; y: number; width: number; height: number};
  /** scene width for edge-to-edge stretch in below/above mode */
  sceneWidth?: number;
  edgeMargin?: number;
  gap?: number;
  x?: number;
  y?: number;
  mouth?: [number, number];
  /** character anchor: bubble binds to char, follows move/scale, auto mouth */
  character?: {x: number; y: number; height: number};
  /** vertical alignment to character */
  align?: 'mouth' | 'head' | 'center' | 'feet';
  flip?: boolean;
  scale?: number;
  fontSize?: number;
  maxWords?: number;
  tailGap?: number;
  tailLength?: number;
  format?: 'landscape' | 'portrait';
}

export interface BubbleSceneRect {x: number; y: number; width: number; height: number}
/**
 * bubbleSceneLayout — JVC-reference composition (studied frame-by-frame
 * 2026-12-27, layout proportions only, no assets/text copied):
 * dark stage fills the whole frame; the ILLUSTRATION is the dominant
 * panel occupying the upper ~72% (landscape) edge-to-edge; character is
 * SMALL (~28% frame height) anchored bottom-left, overlapping the
 * illustration's lower corner; the bubble is a LOW WIDE STRIP below the
 * illustration, bound to the character (starts beside the char with a
 * natural gap, stretches to the far edge, feet aligned with the strip,
 * tail pointing up toward the mouth without touching). The bubble never
 * overlays/covers the illustration and no blank area is reserved for it —
 * the only set-aside space is the bottom safe zone (filled by BottomBar).
 * variant 'overlay-top' mirrors it: strip+char on top, illustration below.
 */
export function bubbleSceneLayout(opts: {
  sceneWidth: number; sceneHeight: number; format: 'landscape' | 'portrait';
  variant?: 'overlay-bottom' | 'overlay-top'; side?: 'left' | 'right';
  charHeight?: number; bubbleHeight?: number; margin?: number; bubbleGap?: number;
}) {
  const {sceneWidth: W, sceneHeight: H, format} = opts;
  const P = format === 'portrait';
  const variant = opts.variant ?? 'overlay-bottom';
  const side = opts.side ?? 'left';
  const margin = opts.margin ?? (P ? 28 : 36);
  const safeZoneH = P ? 92 : 72;
  const charH = opts.charHeight ?? (P ? 400 : 300);
  const bubbleH = opts.bubbleHeight ?? (P ? 216 : 120);
  const floorGap = P ? 40 : 34;           // strip bottom -> safe zone top
  const illGap = P ? 26 : 24;             // illustration -> strip
  const bubbleGap = opts.bubbleGap ?? (P ? 44 : 52); // char edge -> bubble edge
  const charW = charH * 0.6;
  const charX = side === 'left' ? margin + 8 : W - margin - 8 - charW;
  const bubbleY = variant === 'overlay-bottom'
    ? H - safeZoneH - floorGap - bubbleH
    : margin + Math.max(0, charH - bubbleH); // strip bottom aligns char feet
  const charY = bubbleY + bubbleH - charH;  // feet aligned with strip bottom
  const illustration: BubbleSceneRect = variant === 'overlay-bottom'
    ? {x: margin, y: margin, width: W - margin * 2,
       height: bubbleY - illGap - margin}
    : {x: margin, y: bubbleY + bubbleH + illGap, width: W - margin * 2,
       height: H - safeZoneH - floorGap - (bubbleY + bubbleH + illGap)};
  const character = {x: charX, y: charY, height: charH};
  const mouth: [number, number] = [charX + charH * 0.3, charY + charH * 0.175];
  const bubbleX = side === 'left' ? charX + charW + bubbleGap : margin;
  const bubble: BubbleSceneRect = {
    x: bubbleX, y: bubbleY,
    width: side === 'left' ? W - margin - bubbleX : charX - bubbleGap - margin,
    height: bubbleH,
  };
  const safeZone: BubbleSceneRect = {x: 0, y: H - safeZoneH, width: W, height: safeZoneH};
  return {illustration, character, mouth, bubble, safeZone, margin, safeZoneH};
}

const visibleWords = (words: string[], activeIndex: number, maxWords: number) => {
  const start = Math.max(0, Math.min(activeIndex - 2, Math.max(0, words.length - maxWords)));
  return {start, visible: words.slice(start, start + maxWords)};
};

/** Single path: rounded rect with tail notch integrated into one edge. */
function bubblePath(w: number, h: number, r: number,
  edge: 'left'|'right'|'top'|'bottom', base: number, tip: [number, number], spread: number) {
  const b1 = base - spread, b2 = base + spread;
  // perimeter segments in order, tail inserted on its edge
  const seg: Record<string, string> = {
    top: edge === 'top' ? `L ${b1} 0 L ${tip[0]} ${tip[1]} L ${b2} 0 ` : '',
    right: edge === 'right' ? `L ${w} ${b1} L ${tip[0]} ${tip[1]} L ${w} ${b2} ` : '',
    bottom: edge === 'bottom' ? `L ${b2} ${h} L ${tip[0]} ${tip[1]} L ${b1} ${h} ` : '',
    left: edge === 'left' ? `L 0 ${b2} L ${tip[0]} ${tip[1]} L 0 ${b1} ` : '',
  };
  return [
    `M ${r} 0`, seg.top, `L ${w - r} 0 Q ${w} 0 ${w} ${r}`,
    seg.right, `L ${w} ${h - r} Q ${w} ${h} ${w - r} ${h}`,
    seg.bottom, `L ${r} ${h} Q 0 ${h} 0 ${h - r}`,
    seg.left, `L 0 ${r} Q 0 0 ${r} 0 Z`,
  ].join(' ');
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  theme = 'paper', state = 'active', width, height, label, style, children,
  words, activeIndex, mode = 'bubble', placement = 'free', anchor,
  sceneWidth, edgeMargin = 24, gap = 18,
  x = 0, y = 0, mouth, character, align = 'mouth', flip,
  scale = 1, fontSize = 56, maxWords = 5, tailGap = 54, tailLength = 150,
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
        padding: '0 8px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone',
      }}>{w} </span>
    );
  });

  if (mode === 'top') {
    return (
      <div style={{
        position: 'absolute', left: format === 'portrait' ? 48 : 72, right: format === 'portrait' ? 48 : 72,
        top: format === 'portrait' ? 64 : 36, textAlign: 'center',
        fontFamily: 'Arial,Helvetica,sans-serif', fontSize: format === 'portrait' ? 104 : 92,
        lineHeight: 1.1, fontWeight: 900, letterSpacing: -1, ...style,
      }}>{wordSpans}</div>
    );
  }

  // compact height: ~2 lines max, tight padding
  const bubbleH = height ?? Math.round(fontSize * 2.9);
  let bx = x, by = y, bw = width ?? 640;
  const charW = character ? character.height * 0.6 : 0;
  const charMouth: [number, number] | undefined = character
    ? [character.x + character.height * 0.3, character.y + character.height * 0.175] : undefined;
  if (placement !== 'free' && anchor) {
    const sw = sceneWidth ?? (anchor.x + anchor.width + edgeMargin);
    by = placement === 'below' ? anchor.y + anchor.height + gap : anchor.y - gap - bubbleH;
    if (character && charMouth) {
      // bound to character: stretch from beside char to far scene edge
      const charRightSide = character.x + charW / 2 > sw / 2;
      if (charRightSide) { bx = edgeMargin; bw = width ?? (character.x + charW * 0.25 - edgeMargin); }
      else { bx = character.x + charW * 0.78; bw = width ?? (sw - edgeMargin - bx); }
      // sejajar char: align bubble to mouth/head/center/feet, clamped
      // so it stays below/above illustration without detaching from char
      const alignY = align === 'mouth' ? charMouth[1]
        : align === 'head' ? character.y + character.height * 0.12
        : align === 'feet' ? character.y + character.height - bubbleH / 2
        : character.y + character.height / 2;
      const alignedTop = alignY - bubbleH / 2;
      by = placement === 'below' ? Math.max(by, alignedTop) : Math.min(by, alignedTop);
    } else {
      bx = edgeMargin;
      bw = width ?? (sw - edgeMargin * 2);
    }
  } else if (character && charMouth && width === undefined) {
    // free but character-bound: beside char, aligned to mouth
    // (explicit width+x/y from bubbleSceneLayout is respected as-is)
    const sw = sceneWidth ?? 1920;
    const charRightSide = character.x + charW / 2 > sw / 2;
    bx = charRightSide ? Math.max(edgeMargin, character.x - bw + charW * 0.22) : character.x + charW * 0.78;
    by = charMouth[1] - bubbleH / 2;
  }
  const cx = bx + bw / 2, cy = by + bubbleH / 2;
  const mouthPt: [number, number] = mouth ?? charMouth ?? [flip ? bx + bw + tailLength + tailGap : bx - tailLength - tailGap, cy];
  // tail edge = dominant direction toward mouth
  const dxm = mouthPt[0] - cx, dym = mouthPt[1] - cy;
  const edge: 'left'|'right'|'top'|'bottom' =
    Math.abs(dxm) / bw > Math.abs(dym) / bubbleH ? (dxm < 0 ? 'left' : 'right') : (dym < 0 ? 'top' : 'bottom');
  const base = edge === 'left' || edge === 'right'
    ? Math.max(44, Math.min(bubbleH - 44, mouthPt[1] - by))
    : Math.max(56, Math.min(bw - 56, mouthPt[0] - bx));
  const basePt: [number, number] = edge === 'left' ? [0, base] : edge === 'right' ? [bw, base]
    : edge === 'top' ? [base, 0] : [base, bubbleH];
  const dx = mouthPt[0] - (bx + basePt[0]), dy = mouthPt[1] - (by + basePt[1]);
  const dist = Math.hypot(dx, dy) || 1;
  const tipLen = Math.max(24, Math.min(tailLength, dist - tailGap));
  const tip: [number, number] = [basePt[0] + (dx / dist) * tipLen, basePt[1] + (dy / dist) * tipLen];
  const border = state === 'idle' ? t.line : STATE_COLOR[state];
  const d = bubblePath(bw, bubbleH, 18, edge, base, tip, 20);

  return (
    <div style={{
      position: 'absolute', left: bx, top: by, width: bw, height: bubbleH,
      transform: `scale(${scale})`, transformOrigin: '50% 50%',
      fontFamily: 'Arial,Helvetica,sans-serif', ...style,
    }}>
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none',
        filter: 'drop-shadow(6px 8px 0 rgba(0,0,0,.35))'}}
        width={bw} height={bubbleH} viewBox={`0 0 ${bw} ${bubbleH}`}>
        <path d={d} fill={t.bg} stroke={border} strokeWidth={3} strokeLinejoin="round" />
      </svg>
      <div style={{
        position: 'relative', color: t.ink, height: '100%', boxSizing: 'border-box',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '10px 34px', fontSize, lineHeight: 1.12, fontWeight: 800, letterSpacing: -0.5,
      }}>
        {label && <div style={{fontSize: 18, letterSpacing: 3, color: t.muted, marginBottom: 4, fontWeight: 800}}>{label}</div>}
        <div>{wordSpans}</div>
        {children}
      </div>
    </div>
  );
};
