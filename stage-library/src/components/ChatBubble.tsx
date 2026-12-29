import React from 'react';
import {VideoComponentProps, THEMES, STATE_COLOR, type SafeZoneRole} from './types';
export type {SafeZoneRole};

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
  version: 2,
  name: 'consistent-detached-spacing',
  detachedFromMouth: true,
  align: 'mouth',
  maxWords: 5,
  variants: ['side-mouth', 'low-strip'],
  landscape: {characterGap: 48, minCharacterGap: 48, tailGap: 72, tailLength: 56, tailSpread: 24,
    radius: 18, borderWidth: 3, paddingX: 30, paddingY: 16, fontSize: 54, minHeight: 132, maxWidth: 760},
  portrait: {characterGap: 40, minCharacterGap: 40, tailGap: 64, tailLength: 48, tailSpread: 22,
    radius: 18, borderWidth: 3, paddingX: 28, paddingY: 16, fontSize: 54, minHeight: 150, maxWidth: 640},
} as const;
export const chatBubbleStandard = (format: 'landscape' | 'portrait') =>
  CHAT_BUBBLE_STANDARD[format];
/**
 * SAFE ZONE v3 — James's manual Reels template, supplied 2026-12-29
 * (fullstackcreative template image; labels read exactly, no alternate
 * margins): L-shaped portrait zone at 1080x1920 — left 70, top 250,
 * upper right 55 for the first 860px of safe height (y250..1110,
 * x70..1025), lower right 193 (y1110..1500, x70..887), bottom 420.
 * Landscape unchanged: 5% title-safe. Backgrounds may bleed.
 *
 * ROLE SEMANTICS (geometry unchanged): focus elements — caption/
 * chat-bubble, main illustration, key text, data, logo, face — must
 * stay inside and are clamped. Supporting elements — decorative,
 * background/stage, props/things, transitions, bottom bar, actor
 * body — may extend into the red zone and are NOT rigidly clamped.
 * Defaults: chat-bubble/caption focus (locked), label-card focus
 * unless role supporting, things supporting unless role focus, actor
 * supporting unless role focus (face always focus). Cue field:
 * safeZoneRole (alias: role).
 *
 * NO DOUBLE PADDING: the safe zone already includes the gap/red zone,
 * so focus elements may sit exactly at the safe-zone edge; adapters
 * must not add an extra inset/padding inside the safe zone. */
export const SAFE_ZONE_STANDARD = {
  version: 3,
  roles: {
    field: 'safeZoneRole', aliasField: 'role',
    values: ['focus', 'supporting'],
    focusMustInside: ['caption', 'chat-bubble', 'main illustration',
      'key text', 'data', 'logo', 'face'],
    supportingMayExtendIntoRed: ['decorative', 'background', 'stage',
      'props', 'things', 'transition', 'bottom-bar', 'actor body'],
    defaults: {caption: 'focus', 'chat-bubble': 'focus',
      'label-card': 'focus', component: 'focus', arrow: 'supporting',
      thing: 'supporting', actor: 'supporting', background: 'supporting',
      stage: 'supporting', transition: 'supporting',
      'bottom-bar': 'supporting', layoutIllustration: 'supporting',
      layoutObjectSlots: 'supporting', rawLayer: 'focus'},
    lockedFocus: ['caption', 'chat-bubble'],
    noDoublePadding: true,
  },
  portrait: {canvas: [1080, 1920], profile: 'reels-manual-template-james',
    margins: {left: 70, top: 250, rightUpper: 55, upperHeight: 860, rightLower: 193, bottom: 420},
    safeRect: {x: 70, y: 250, width: 955, height: 1250},
    safeRects: [
      {name: 'upper', x: 70, y: 250, width: 955, height: 860},
      {name: 'lower', x: 70, y: 1110, width: 817, height: 390},
    ]},
  landscape: {canvas: [1920, 1080], margins: {top: 54, bottom: 54, left: 96, right: 96},
    safeRect: {x: 96, y: 54, width: 1728, height: 972}},
} as const;
export interface SafeRect {x: number; y: number; width: number; height: number}
export const safeZoneRect = (format: 'landscape'|'portrait', W: number, H: number): SafeRect => {
  const z = SAFE_ZONE_STANDARD[format]; const sx = W / z.canvas[0], sy = H / z.canvas[1];
  const r = z.safeRect;
  return {x: r.x * sx, y: r.y * sy, width: r.width * sx, height: r.height * sy};
};
/** Both rects of the portrait L-shape (upper wider, lower narrower). */
export const safeZoneRects = (format: 'landscape'|'portrait', W: number, H: number): SafeRect[] => {
  const z = SAFE_ZONE_STANDARD[format]; const sx = W / z.canvas[0], sy = H / z.canvas[1];
  const rects = format === 'portrait' ? SAFE_ZONE_STANDARD.portrait.safeRects : [z.safeRect];
  return rects.map((r) => ({x: r.x * sx, y: r.y * sy, width: r.width * sx, height: r.height * sy}));
};
/** Right safe edge at a given y (portrait L-shape step at y1110/1920). */
export const safeRightEdge = (format: 'landscape'|'portrait', W: number, H: number, y: number) => {
  const rects = safeZoneRects(format, W, H);
  const r = rects.find((q) => y >= q.y && y < q.y + q.height) ?? rects[rects.length - 1];
  return r.x + r.width;
};
export const clampRectToSafeZone = (rect: SafeRect, format: 'landscape'|'portrait', W: number, H: number): SafeRect => {
  const z = safeZoneRect(format, W, H);
  let width = Math.min(rect.width, z.width);
  const height = Math.min(rect.height, z.height);
  const y = Math.max(z.y, Math.min(rect.y, z.y + z.height - height));
  // Any part below the L-step must respect the narrower lower right edge.
  const right = safeRightEdge(format, W, H, y + height - 0.001);
  width = Math.min(width, right - z.x);
  return {width, height,
    x: Math.max(z.x, Math.min(rect.x, right - width)), y};
};
/** Default safe-zone role per element kind (see SAFE_ZONE_STANDARD.roles). */
export const SAFE_ZONE_ROLE_DEFAULTS: Record<string, SafeZoneRole> = {
  caption: 'focus', 'chat-bubble': 'focus', 'label-card': 'focus',
  component: 'focus', arrow: 'supporting', thing: 'supporting',
  actor: 'supporting', background: 'supporting', stage: 'supporting',
  transition: 'supporting', 'bottom-bar': 'supporting',
  layoutIllustration: 'supporting', layoutObjectSlots: 'supporting',
  rawLayer: 'focus',
};
/** Resolve explicit safeZoneRole/role against the kind default.
 * Caption/chat-bubble are locked focus. */
export const resolveSafeZoneRole = (
  kind: string,
  explicit?: SafeZoneRole | string | null,
): SafeZoneRole => {
  if (kind === 'caption' || kind === 'chat-bubble') return 'focus';
  if (explicit === 'focus' || explicit === 'supporting') return explicit;
  return SAFE_ZONE_ROLE_DEFAULTS[kind] ?? 'supporting';
};
/** True when rect lies fully inside the safe zone. Edge-touching passes:
 * no double padding — sitting exactly at the safe-zone edge is inside. */
export const rectInsideSafeZone = (
  rect: SafeRect, format: 'landscape'|'portrait', W: number, H: number,
): boolean => {
  const rects = safeZoneRects(format, W, H);
  const xs = [...new Set([rect.x, rect.x + rect.width,
    ...rects.flatMap((r) => [r.x, r.x + r.width])
      .filter((e) => e > rect.x && e < rect.x + rect.width)])].sort((a, b) => a - b);
  const ys = [...new Set([rect.y, rect.y + rect.height,
    ...rects.flatMap((r) => [r.y, r.y + r.height])
      .filter((e) => e > rect.y && e < rect.y + rect.height)])].sort((a, b) => a - b);
  for (let i = 0; i + 1 < xs.length; i++) {
    for (let j = 0; j + 1 < ys.length; j++) {
      if (!rects.some((r) => r.x <= xs[i] && r.y <= ys[j] &&
          xs[i + 1] <= r.x + r.width && ys[j + 1] <= r.y + r.height)) return false;
    }
  }
  return true;
};
/** Clamp only focus rects; supporting rects pass through untouched and
 * may extend into the red zone. Focus clamping lands exactly on the
 * safe-zone edge when needed — no extra inset (no double padding). */
export const clampRectForSafeZoneRole = (
  rect: SafeRect, role: SafeZoneRole,
  format: 'landscape'|'portrait', W: number, H: number,
): SafeRect => role === 'focus' ? clampRectToSafeZone(rect, format, W, H) : rect;
/** Approx face rect of an actor (width 0.6*height, mouth at 0.175*height).
 * The face is always focus, even when the actor body is supporting. */
export const actorFaceRect = (x: number, y: number, height: number): SafeRect =>
  ({x: x + height * 0.12, y, width: height * 0.36, height: height * 0.30});
/** Place an actor by role: focus clamps the whole body inside; supporting
 * keeps the authored position (body/feet may enter the red zone) and only
 * shifts minimally so the face stays inside. */
export const placeActorForSafeZoneRole = (
  x: number, y: number, height: number, role: SafeZoneRole,
  format: 'landscape'|'portrait', W: number, H: number,
): {x: number; y: number} => {
  if (role === 'focus') {
    const r = clampRectToSafeZone(
      {x, y, width: height * 0.6, height}, format, W, H);
    return {x: r.x, y: r.y};
  }
  const face = actorFaceRect(x, y, height);
  const clamped = clampRectToSafeZone(face, format, W, H);
  return {x: x + (clamped.x - face.x), y: y + (clamped.y - face.y)};
};
/** Compact bubble size: width follows text, max 2 lines, left aligned. */
export const estimateBubbleSize = (words: string[], format: 'landscape'|'portrait', maxWidth?: number) => {
  const std = chatBubbleStandard(format);
  const cap = Math.min(maxWidth ?? std.maxWidth, std.maxWidth);
  const charW = std.fontSize * 0.54, spaceW = std.fontSize * 0.32;
  const lines: number[] = [0];
  for (const w of words.slice(0, 5)) {
    const ww = w.length * charW + 16;
    const cur = lines[lines.length - 1];
    if (cur > 0 && cur + spaceW + ww > cap - std.paddingX * 2 && lines.length < 2) lines.push(ww);
    else lines[lines.length - 1] = cur + (cur ? spaceW : 0) + ww;
  }
  const width = Math.ceil(Math.max(...lines) + std.paddingX * 2);
  const height = Math.max(std.minHeight, Math.ceil(lines.length * std.fontSize * 1.12 + std.paddingY * 2));
  return {width, height, lines: lines.length};
};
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
  /** locked focus: bubble/caption always stay inside the safe zone */
  safeZoneRole?: 'focus';
  role?: 'focus';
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
  /** bubble focus (clamped, may touch safe edge); illustration,
   * objectSlots and character body supporting (may extend into red) */
  roles: {bubble: SafeZoneRole; illustration: SafeZoneRole;
    objectSlots: SafeZoneRole; character: SafeZoneRole};
}
export function bubbleSceneLayout(opts: BubbleSceneLayoutOptions): BubbleSceneLayout {
  const {sceneWidth: W, sceneHeight: H, format} = opts;
  const P = format === 'portrait';
  const preset = opts.preset ?? 'illustration-corner';
  const side = opts.side ?? 'left';
  const safe = safeZoneRect(format, W, H);
  const margin = opts.margin ?? safe.x;
  const safeZoneH = H - (safe.y + safe.height);
  const floorGap = P ? 40 : 34;
  const illGap = P ? 26 : 24;
  const std = chatBubbleStandard(format);
  const bubbleGap = std.minCharacterGap; // exact consistent spacing
  const usableH = H - safeZoneH;
  const safeZone: BubbleSceneRect = safe;
  const finish = (illustration: BubbleSceneRect, objectSlotsIn: BubbleSceneRect[],
    character: {x: number; y: number; height: number}, bubbleIn: BubbleSceneRect): BubbleSceneLayout => {
    // Focus bubble clamps to the safe zone (exactly at the edge is fine,
    // no double padding); supporting objectSlots are not rigidly clamped
    // and may extend into the red zone.
    const bubble = clampRectForSafeZoneRole(bubbleIn, 'focus', format, W, H);
    const objectSlots = objectSlotsIn;
    return {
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
    roles: {bubble: 'focus', illustration: 'supporting',
      objectSlots: 'supporting', character: 'supporting'},
    };
  };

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
      // no double padding: focus bubble exactly at the safe-zone edge
      const bubble: BubbleSceneRect = {x: safe.x, y: safe.y,
        width: safe.width, height: bubbleH};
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
    // no double padding: focus bubble right edge exactly at safe-zone edge
    const bubble: BubbleSceneRect = {x: bubbleX, y: character.y + charH * 0.175 - bubbleH / 2 + 24,
      width: safe.x + safe.width - bubbleX, height: bubbleH};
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
  const effTailGap = std.tailGap; // exact, consistent in every position
  const effTailLength = std.tailLength;
  const effTailSpread = Math.min(tailSpread ?? std.tailSpread, std.tailSpread);
  const effMinCharacterGap = std.minCharacterGap;
  const t = THEMES[theme];
  const {start, visible} = visibleWords(words, activeIndex, Math.min(5, maxWords));
  const wordSpans = visible.map((w, j) => {
    const i = start + j;
    const active = i === activeIndex;
    return (
      <span key={i} style={{
        background: active ? t.accent : 'transparent',
        color: active ? '#FBF9F5' : t.ink,
        padding: '0 6px', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone',
      }}>{w} </span>
    );
  });

  if (mode === 'top') {
    return (
      <div style={{
        // focus caption exactly at the safe-zone edge, no double padding:
        // portrait x70..1025 y250, landscape title-safe x96..1824 y54
        position: 'absolute', left: format === 'portrait' ? 70 : 96, right: format === 'portrait' ? 55 : 96,
        top: format === 'portrait' ? 250 : 54, textAlign: 'center',
        fontFamily: 'Arial,Helvetica,sans-serif', fontSize: format === 'portrait' ? 104 : 92,
        lineHeight: 1.1, fontWeight: 900, letterSpacing: -1, ...style,
      }}>{wordSpans}</div>
    );
  }

  // compact height: ~2 lines max, tight padding
  const bubbleH = height ?? Math.max(std.minHeight, Math.round(effFontSize * 2.9));
  let bx = x, by = y, bw = width ?? estimateBubbleSize(visible, format).width;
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
        padding: `${std.paddingY}px ${std.paddingX}px`, fontSize: effFontSize, textAlign: 'left',
        lineHeight: 1.12, fontWeight: 800, letterSpacing: -0.5,
      }}>
        {label && <div style={{fontSize: 18, letterSpacing: 3, color: t.muted, marginBottom: 4, fontWeight: 800}}>{label}</div>}
        <div>{wordSpans}</div>
        {children}
      </div>
    </div>
  );
};
