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
/**
 * ChatBubble STANDARD v1 — James-approved examples 2026-12-29.
 * The bubble body is DETACHED from the character. A short integrated tail
 * points toward the mouth and stops `tailGap` px before it; it never
 * touches or connects to the mouth. The body also keeps at least
 * `minCharacterGap` px from the character bounding box and is aligned to
 * the mouth. These are minimums/maximums, not suggestions: smaller gaps or
 * longer tails passed as props are clamped back to the standard.
 */
export const CHAT_BUBBLE_STANDARD = {
  version: 1,
  name: 'detached-mouth-gap',
  detachedFromMouth: true,
  align: 'mouth',
  maxWords: 5,
  landscape: {minCharacterGap: 64, tailGap: 96, tailLength: 72, tailSpread: 26,
    radius: 18, borderWidth: 3, paddingX: 34, paddingY: 18, fontSize: 56, minHeight: 150},
  portrait: {minCharacterGap: 56, tailGap: 80, tailLength: 64, tailSpread: 24,
    radius: 18, borderWidth: 3, paddingX: 30, paddingY: 18, fontSize: 56, minHeight: 190},
} as const;
export const chatBubbleStandard = (format: 'landscape' | 'portrait') =>
  CHAT_BUBBLE_STANDARD[format];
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
  tailSpread?: number;
  minCharacterGap?: number;
  detachedFromMouth?: boolean;
  format?: 'landscape' | 'portrait';
}

export interface BubbleSceneRect {x: number; y: number; width: number; height: number}
/**
 * Flexible JVC-like layout presets (Jack Vancliff reference studied
 * frame-by-frame 2026-12-27; proportions/hierarchy only, no assets/text
 * copied). The rule is TIDY SPACE USE, not a fixed corner character:
 *  - 'illustration-corner': illustration dominant, small character at an
 *    edge/corner, low bubble strip below the illustration.
 *  - 'center-minimal': character is the focus near center, objects are
 *    minimal (1-2 slots), bubble bound beside/above the character.
 *  - 'side': character owns one side at medium scale, illustration owns
 *    the other side, bubble strip bound under/beside the character.
 *  - 'split': illustration and character+bubble split the frame in two
 *    tidy zones (columns landscape, rows portrait).
 * Every preset: dark stage fills the frame, no blank area is reserved
 * for the bubble, the only set-aside space is the bottom safe zone
 * (filled by BottomBar), bubble is one integrated shape bound to and
 * aligned with the character with a natural gap, tail pointing toward
 * the mouth without touching.
 */
export type LayoutPreset = 'illustration-corner' | 'center-minimal' | 'side' | 'split';
export const LAYOUT_PRESETS: LayoutPreset[] = ['illustration-corner', 'center-minimal', 'side', 'split'];
export interface BubbleSceneLayoutOptions {
  sceneWidth: number; sceneHeight: number; format: 'landscape' | 'portrait';
  preset?: LayoutPreset;
  /** legacy: overlay-top mirrors illustration-corner */
  variant?: 'overlay-bottom' | 'overlay-top'; side?: 'left' | 'right';
  charHeight?: number; bubbleHeight?: number; margin?: number; bubbleGap?: number;
}
export interface BubbleSceneLayout {
  preset: LayoutPreset; side: 'left' | 'right';
  illustration: BubbleSceneRect;
  /** minimal-object slots (center-minimal); empty for other presets */
  objectSlots: BubbleSceneRect[];
  character: {x: number; y: number; height: number};
  mouth: [number, number];
  bubble: BubbleSceneRect;
  /** tail length so tip points at mouth with natural gap, never touching head */
  tailLength: number;
  safeZone: BubbleSceneRect; margin: number; safeZoneH: number;
}
export function bubbleSceneLayout(opts: BubbleSceneLayoutOptions): BubbleSceneLayout {
  const {sceneWidth: W, sceneHeight: H, format} = opts;
  const P = format === 'portrait';
  const preset = opts.preset ?? 'illustration-corner';
  const side = opts.side ?? 'left';
  const margin = opts.margin ?? (P ? 28 : 36);
  const safeZoneH = P ? 92 : 72;
  const floorGap = P ? 40 : 34;
  const illGap = P ? 26 : 24;
  const std = chatBubbleStandard(format);
  const bubbleGap = Math.max(opts.bubbleGap ?? std.minCharacterGap, std.minCharacterGap);
  const usableH = H - safeZoneH;
  const safeZone: BubbleSceneRect = {x: 0, y: H - safeZoneH, width: W, height: safeZoneH};
  const finish = (illustration: BubbleSceneRect, objectSlots: BubbleSceneRect[],
    character: {x: number; y: number; height: number}, bubble: BubbleSceneRect): BubbleSceneLayout => ({
    preset, side, illustration, objectSlots, character,
    mouth: [character.x + character.height * 0.3, character.y + character.height * 0.175],
    bubble,
    tailLength: (() => {
      const mx = character.x + character.height * 0.3, my = character.y + character.height * 0.175;
      const cx = Math.max(bubble.x, Math.min(bubble.x + bubble.width, mx));
      const cy = Math.max(bubble.y, Math.min(bubble.y + bubble.height, my));
      // STANDARD v1: short tail, stops tailGap before the mouth
      return Math.max(0, Math.min(std.tailLength, Math.hypot(mx - cx, my - cy) - std.tailGap));
    })(),
    safeZone, margin, safeZoneH,
  });

  if (preset === 'center-minimal') {
    // Character is the focus; backdrop panel fills the usable frame so
    // there is no empty stage, objects stay minimal in side slots.
    const illustration: BubbleSceneRect = {x: margin, y: margin, width: W - margin * 2,
      height: usableH - floorGap - margin};
    if (P) {
      const charH = opts.charHeight ?? 900;
      const charW = charH * 0.6;
      const bubbleH = opts.bubbleHeight ?? 240;
      // bubble above the character, tail points DOWN toward the mouth
      const bubble: BubbleSceneRect = {x: margin + 36, y: margin + 36,
        width: W - (margin + 36) * 2, height: bubbleH};
      const character = {x: (W - charW) / 2, y: bubble.y + bubbleH + 140, height: charH};
      const slotY = character.y + charH + 44;
      const slotH = illustration.y + illustration.height - slotY - 36;
      const slotW = (illustration.width - 72 - 32) / 2;
      const objectSlots: BubbleSceneRect[] = slotH > 120 ? [
        {x: margin + 36, y: slotY, width: slotW, height: slotH},
        {x: margin + 36 + slotW + 32, y: slotY, width: slotW, height: slotH},
      ] : [];
      return finish(illustration, objectSlots, character, bubble);
    }
    const charH = opts.charHeight ?? 640;
    const charW = charH * 0.6;
    // group (object + character + bubble) centered as one tidy unit
    const character = {x: W / 2 - charW * 0.72, y: usableH - floorGap - charH - 56, height: charH};
    const bubbleH = opts.bubbleHeight ?? 190;
    const bubbleX = character.x + charW + bubbleGap;
    const bubble: BubbleSceneRect = {x: bubbleX, y: character.y + charH * 0.175 - bubbleH / 2 + 24,
      width: W - margin - 36 - bubbleX, height: bubbleH};
    const slotW = character.x - margin - 36 - 44;
    const illBottom = illustration.y + illustration.height;
    const underY = bubble.y + bubbleH + 32;
    const objectSlots: BubbleSceneRect[] = slotW > 220 ? [
      {x: margin + 36, y: character.y + 40, width: slotW, height: illBottom - character.y - 76},
      {x: bubbleX, y: underY, width: bubble.width, height: illBottom - underY - 36},
    ] : [];
    return finish(illustration, objectSlots, character, bubble);
  }

  if (preset === 'side') {
    const charH = opts.charHeight ?? (P ? 640 : 560);
    const charW = charH * 0.6;
    const bubbleH = opts.bubbleHeight ?? (P ? 300 : 150);
    if (P) {
      const illustration: BubbleSceneRect = {x: margin, y: margin, width: W - margin * 2,
        height: usableH - floorGap - bubbleH - illGap - margin - 180};
      const bubbleY = usableH - floorGap - bubbleH;
      const charX = side === 'left' ? margin + 8 : W - margin - 8 - charW;
      const character = {x: charX, y: bubbleY + bubbleH - charH, height: charH};
      const bubbleX = side === 'left' ? charX + charW + bubbleGap : margin;
      const bubble: BubbleSceneRect = {x: bubbleX, y: bubbleY,
        width: side === 'left' ? W - margin - bubbleX : charX - bubbleGap - margin, height: bubbleH};
      return finish(illustration, [], character, bubble);
    }
    const illX = side === 'left' ? margin + charW + 64 : margin;
    const illW = W - margin * 2 - charW - 64;
    const illustration: BubbleSceneRect = {x: illX, y: margin, width: illW,
      height: usableH - floorGap - bubbleH - illGap - margin};
    const bubbleY = usableH - floorGap - bubbleH;
    const charX = side === 'left' ? margin + 8 : W - margin - 8 - charW;
    const character = {x: charX, y: bubbleY + bubbleH - charH, height: charH};
    const bubbleX = side === 'left' ? charX + charW + bubbleGap : margin;
    const bubble: BubbleSceneRect = {x: bubbleX, y: bubbleY,
      width: side === 'left' ? W - margin - bubbleX : charX - bubbleGap - margin, height: bubbleH};
    return finish(illustration, [], character, bubble);
  }

  if (preset === 'split') {
    const bubbleH = opts.bubbleHeight ?? (P ? 260 : 180);
    if (P) {
      const illH = Math.round(usableH * 0.5);
      const illustration: BubbleSceneRect = {x: margin, y: margin, width: W - margin * 2, height: illH - margin};
      const charH = opts.charHeight ?? 620;
      const charW = charH * 0.6;
      const bubbleY = usableH - floorGap - bubbleH;
      const charX = side === 'left' ? margin + 8 : W - margin - 8 - charW;
      const character = {x: charX, y: bubbleY + bubbleH - charH, height: charH};
      const bubbleX = side === 'left' ? charX + charW + bubbleGap : margin;
      const bubble: BubbleSceneRect = {x: bubbleX, y: bubbleY,
        width: side === 'left' ? W - margin - bubbleX : charX - bubbleGap - margin, height: bubbleH};
      return finish(illustration, [], character, bubble);
    }
    const illW = Math.round((W - margin * 2 - 40) * 0.56);
    const illustration: BubbleSceneRect = side === 'left'
      ? {x: margin + (W - margin * 2 - 40 - illW), y: margin, width: illW, height: usableH - floorGap - margin}
      : {x: margin, y: margin, width: illW, height: usableH - floorGap - margin};
    const zoneX = side === 'left' ? margin : margin + illW + 40;
    const zoneW = W - margin * 2 - 40 - illW;
    const charH = opts.charHeight ?? 520;
    const charW = charH * 0.6;
    const character = {x: zoneX + 16, y: margin + 40, height: charH};
    const bubbleX = zoneX + Math.round(charW * 0.35);
    const bubble: BubbleSceneRect = {x: bubbleX, y: character.y + charH + bubbleGap,
      width: zoneX + zoneW - bubbleX, height: bubbleH};
    return finish(illustration, [], character, bubble);
  }

  // illustration-corner (default, legacy overlay-bottom/overlay-top)
  const variant = opts.variant ?? 'overlay-bottom';
  const charH = opts.charHeight ?? (P ? 400 : 300);
  const bubbleH = opts.bubbleHeight ?? (P ? 216 : 120);
  const charW = charH * 0.6;
  const charX = side === 'left' ? margin + 8 : W - margin - 8 - charW;
  const bubbleY = variant === 'overlay-bottom'
    ? H - safeZoneH - floorGap - bubbleH
    : margin + Math.max(0, charH - bubbleH);
  const charY = bubbleY + bubbleH - charH;
  const illustration: BubbleSceneRect = variant === 'overlay-bottom'
    ? {x: margin, y: margin, width: W - margin * 2, height: bubbleY - illGap - margin}
    : {x: margin, y: bubbleY + bubbleH + illGap, width: W - margin * 2,
       height: H - safeZoneH - floorGap - (bubbleY + bubbleH + illGap)};
  const character = {x: charX, y: charY, height: charH};
  const bubbleX = side === 'left' ? charX + charW + bubbleGap : margin;
  const bubble: BubbleSceneRect = {
    x: bubbleX, y: bubbleY,
    width: side === 'left' ? W - margin - bubbleX : charX - bubbleGap - margin,
    height: bubbleH,
  };
  return finish(illustration, [], character, bubble);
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
  scale = 1, fontSize, maxWords = 5, tailGap, tailLength, tailSpread,
  minCharacterGap, format = 'landscape',
}) => {
  const std = chatBubbleStandard(format);
  const effFontSize = fontSize ?? std.fontSize;
  const effTailGap = Math.max(tailGap ?? std.tailGap, std.tailGap);
  const effTailLength = Math.min(tailLength ?? std.tailLength, std.tailLength);
  const effTailSpread = Math.min(tailSpread ?? std.tailSpread, std.tailSpread);
  const effMinCharacterGap = Math.max(minCharacterGap ?? std.minCharacterGap, std.minCharacterGap);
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
  const bubbleH = height ?? Math.max(std.minHeight, Math.round(effFontSize * 2.9));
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
      if (charRightSide) { bx = edgeMargin; bw = width ?? (character.x - effMinCharacterGap - edgeMargin); }
      else { bx = Math.max(character.x + charW + effMinCharacterGap,
        charMouth[0] + effTailLength + effTailGap); bw = width ?? (sw - edgeMargin - bx); }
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
    bx = charRightSide
      ? Math.max(edgeMargin, Math.min(character.x - effMinCharacterGap - bw,
          charMouth[0] - effTailLength - effTailGap - bw))
      : Math.max(character.x + charW + effMinCharacterGap,
          charMouth[0] + effTailLength + effTailGap);
    by = charMouth[1] - bubbleH / 2;
  }
  const cx = bx + bw / 2, cy = by + bubbleH / 2;
  const mouthPt: [number, number] = mouth ?? charMouth ??
    [flip ? bx + bw + effTailLength + effTailGap : bx - effTailLength - effTailGap, cy];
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
  // STANDARD v1 hard clamp: short tail, tip stops effTailGap before mouth.
  const tipLen = Math.max(0, Math.min(effTailLength, dist - effTailGap));
  const tip: [number, number] = [basePt[0] + (dx / dist) * tipLen, basePt[1] + (dy / dist) * tipLen];
  const border = state === 'idle' ? t.line : STATE_COLOR[state];
  const d = bubblePath(bw, bubbleH, std.radius, edge, base, tip, effTailSpread);

  return (
    <div style={{
      position: 'absolute', left: bx, top: by, width: bw, height: bubbleH,
      transform: `scale(${scale})`, transformOrigin: '50% 50%',
      fontFamily: 'Arial,Helvetica,sans-serif', ...style,
    }}>
      <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none',
        filter: 'drop-shadow(6px 8px 0 rgba(0,0,0,.35))'}}
        width={bw} height={bubbleH} viewBox={`0 0 ${bw} ${bubbleH}`}>
        <path d={d} fill={t.bg} stroke={border} strokeWidth={std.borderWidth} strokeLinejoin="round" />
      </svg>
      <div style={{
        position: 'relative', color: t.ink, height: '100%', boxSizing: 'border-box',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: `${std.paddingY}px ${std.paddingX}px`, fontSize: effFontSize,
        lineHeight: 1.12, fontWeight: 800, letterSpacing: -0.5,
      }}>
        {label && <div style={{fontSize: 18, letterSpacing: 3, color: t.muted, marginBottom: 4, fontWeight: 800}}>{label}</div>}
        <div>{wordSpans}</div>
        {children}
      </div>
    </div>
  );
};
