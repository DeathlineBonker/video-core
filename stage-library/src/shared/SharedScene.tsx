import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Stage} from '../paper/Stage';
import {Thing, type Shape} from '../paper/Thing';
import {IlhamActor} from '../characters/IlhamActor';
import type {CharacterExpression, CharacterPose, Viseme} from '../characters/types';
import {ChatBubble, chatBubbleStandard, clampRectForSafeZoneRole, estimateBubbleSize, placeActorForSafeZoneRole, resolveSafeZoneRole, safeZoneRect, type SafeZoneRole} from '../components/ChatBubble';
import {LabelCard} from '../components/LabelCard';
import {BottomBar, Continuous} from '../motion';
import type {Format, Surface, TimeOfDay} from '../tokens';
// Single source of truth for the proof: the shared, renderer-agnostic cue JSON.
// Another renderer (e.g. Cinetic) reads the same file; this is the Remotion adapter.
import proofCueJson from '../../../content-engine/shared/examples/proof-cue.json';

/**
 * SharedScene — selectable-renderer adapter (Remotion side).
 *
 * Renders a shared cue JSON: {format,width,height,fps,durationInFrames,
 * stage:{surface,location,timeOfDay}, beats:[{id,startFrame|start,
 * durationInFrames|end, quote, sfx, motion, actor, components, things,
 * caption}]}. Pass another cue via Remotion inputProps ({cue}) or render
 * the bundled proof cue by default. Existing films/compositions untouched.
 *
 * Reused as-is: Stage (surface), Thing (label-card/check/cross/question/
 * exclaim/number-badge + all other shapes), LabelCard, ChatBubble,
 * IlhamActor, Continuous motion (pop/slide/rise), BottomBar, public/sfx/*.wav.
 * Stubbed: non-Ilham actors and unknown thing/component types render a
 * labelled placeholder div; unknown sfx names are skipped (no audio file).
 *
 * Safe-zone roles (cue field safeZoneRole, alias role): focus elements
 * (caption/chat-bubble locked focus, label-card and other components by
 * default) are clamped inside the safe zone and may sit exactly at its
 * edge — no double padding, no extra inset. Supporting elements (things/
 * props and actor body by default, background/stage, bottom bar, or any
 * element with safeZoneRole supporting) are NOT rigidly clamped and may
 * extend into the red zone; a supporting actor's face still stays inside.
 */
export interface SharedActor {id: string; pose?: string; expression?: string; viseme?: string; height?: number; x?: number; y?: number; safeZoneRole?: SafeZoneRole; role?: SafeZoneRole}
export interface SharedThing {shape: string; label?: string; value?: number; x?: number; y?: number; width?: number; height?: number; w?: number; h?: number; motion?: string; safeZoneRole?: SafeZoneRole; role?: SafeZoneRole}
export interface SharedComponent {type: string; title?: string; body?: string; badge?: string; label?: string;
  mode?: string; text?: string; words?: string[]; x?: number; y?: number; width?: number; height?: number; w?: number; h?: number; motion?: string;
  tailGap?: number; tailLength?: number; tailSpread?: number; minCharacterGap?: number;
  safeZoneRole?: SafeZoneRole; role?: SafeZoneRole}
export interface SharedBeat {id?: string; startFrame?: number; durationInFrames?: number; start?: number; end?: number;
  quote?: string; sfx?: string; motion?: string; actor?: SharedActor; things?: SharedThing[];
  components?: SharedComponent[]; caption?: {mode?: string; text?: string; words?: string[]; safeZoneRole?: SafeZoneRole; role?: SafeZoneRole}}
export interface SharedCue {version?: number; id?: string; renderer?: string; format?: Format;
  width?: number; height?: number; fps?: number; durationInFrames?: number;
  stage?: {surface?: string; location?: string; timeOfDay?: string}; beats: SharedBeat[]}

export const SHARED_PROOF_CUE = proofCueJson as unknown as SharedCue;

const SURFACES: Surface[] = ['graphpaper', 'board', 'sky', 'plain-warm-paper', 'dark-plate', 'sky-plain'];
const LOCATIONS = ['studio', 'home', 'outdoor', 'plain'] as const;
const TIMES: TimeOfDay[] = ['subuh', 'siang', 'sore', 'malam'];
const SHAPES: Shape[] = ['envelope', 'cloud', 'box', 'container', 'stack', 'queue', 'compare', 'clock', 'plug',
  'database', 'arrow', 'change', 'document', 'screen', 'house', 'tree', 'key', 'lock', 'chart', 'loop', 'path',
  'label-card', 'check', 'cross', 'question', 'exclaim', 'number-badge', 'phone', 'laptop', 'money', 'calendar',
  'map-pin', 'progress-bar', 'gauge'];
const KNOWN_SFX = ['pop', 'done', 'error', 'thread', 'whoosh'];
const TALK_VISEMES: Viseme[] = ['A', 'E', 'I', 'O', 'rest'];
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

export const sharedCueDurationInFrames = (cue: SharedCue): number => {
  if (cue.durationInFrames) return cue.durationInFrames;
  const fps = cue.fps ?? 30;
  return Math.max(1, ...cue.beats.map((b) =>
    (b.startFrame ?? Math.round((b.start ?? 0) * fps)) +
    (b.durationInFrames ?? Math.round(((b.end ?? (b.start ?? 0) + 3) - (b.start ?? 0)) * fps))));
};

const Stub: React.FC<{text: string; x?: number; y?: number}> = ({text, x = 64, y = 64}) => (
  <div style={{position: 'absolute', left: x, top: y, padding: '18px 24px', background: '#F6F1E6',
    border: '4px dashed #1C1A18', fontFamily: 'monospace', fontSize: 30, color: '#1C1A18'}}>{text}</div>
);

/** One beat; local frame comes from the wrapping <Sequence>. */
const Beat: React.FC<{beat: SharedBeat; format: Format; durationInFrames: number}> = ({beat, format, durationInFrames}) => {
  const f = useCurrentFrame();
  const {width: W, height: H} = useVideoConfig();
  const P = format === 'portrait';
  const progress = clamp01(f / Math.max(1, durationInFrames - 1));
  const enter = (motion?: string) => clamp01(f / 14); // ~0.47s entrance, then holds
  const motionOf = (m?: string) => (m === 'slide-left' || m === 'slide-right' || m === 'rise' || m === 'none' ? m : 'pop') as
    'pop' | 'slide-left' | 'slide-right' | 'rise' | 'none';

  const actor = beat.actor;
  const charH = actor?.height ?? (P ? 560 : 440);
  // Actor supporting by default: body/feet may enter the red zone, face
  // stays inside. safeZoneRole focus clamps the whole body inside.
  const actorRole = resolveSafeZoneRole('actor', actor?.safeZoneRole ?? actor?.role);
  const placed = placeActorForSafeZoneRole(
    actor?.x ?? (P ? 36 : 64), actor?.y ?? H - (P ? 180 : 150) - charH,
    charH, actorRole, format, W, H);
  const charX = placed.x, charY = placed.y;
  const talking = actor?.pose === 'talk';
  const viseme = (actor?.viseme as Viseme | undefined) ??
    (talking ? TALK_VISEMES[Math.floor(f / 4) % TALK_VISEMES.length] : 'rest');

  const captionText = beat.caption?.text ?? beat.quote ?? '';
  const captionWords = beat.caption?.words ?? captionText.split(/\s+/).filter(Boolean);
  const activeIndex = Math.min(captionWords.length - 1, Math.floor(progress * captionWords.length));
  const hasBubbleComponent = (beat.components ?? []).some((c) => c.type === 'chat-bubble');
  // ChatBubble STANDARD v1 placement: detached body beside the character,
  // vertically aligned to the mouth, short tail stopping before the mouth.
  const bStd = chatBubbleStandard(format);
  const mouthX = charX + charH * 0.3, mouthY = charY + charH * 0.175;
  // exact consistent spacing: body edge = mouth + tailGap + tailLength
  const stdBubbleX = mouthX + bStd.tailLength + bStd.tailGap;
  const stdBubbleH = bStd.minHeight;
  const safe = safeZoneRect(format, W, H);
  const stdBubbleY = Math.max(safe.y, Math.min(mouthY - stdBubbleH / 2, safe.y + safe.height - stdBubbleH));

  return (
    <AbsoluteFill>
      {(beat.components ?? []).map((c, i) => {
        const x = c.x ?? (P ? 64 : 480), y = c.y ?? (P ? 180 + i * 280 : 140 + i * 280);
        if (c.type === 'label-card') {
          // label-card focus by default (clamped, edge-touching allowed,
          // no double padding); role supporting may extend into the red.
          const role = resolveSafeZoneRole('label-card', c.safeZoneRole ?? c.role);
          const r = clampRectForSafeZoneRole({x, y, width: c.width ?? c.w ?? 720, height: c.height ?? c.h ?? 240}, role, format, W, H);
          return (
          <Continuous key={i} progress={enter(c.motion ?? beat.motion)} enter={motionOf(c.motion ?? beat.motion)}
            style={{left: r.x, top: r.y}}>
            <LabelCard title={c.title ?? c.label ?? 'Label'} body={c.body} badge={c.badge}
              width={r.width} height={r.height} state="active" />
          </Continuous>); }
        if (c.type === 'chat-bubble') {
          const words = c.words ?? (c.text ?? captionText).split(/\s+/).filter(Boolean);
          const est = estimateBubbleSize(words, format);
          // chat-bubble locked focus: always clamped inside, may touch edge
          const r = clampRectForSafeZoneRole({x: c.x ?? stdBubbleX, y: c.y ?? stdBubbleY,
            width: c.width ?? c.w ?? est.width, height: c.height ?? c.h ?? est.height},
            resolveSafeZoneRole('chat-bubble', c.safeZoneRole ?? c.role), format, W, H);
          return (
            <Continuous key={i} progress={enter(c.motion ?? beat.motion)} enter={motionOf(c.motion ?? beat.motion)}
              style={{left: 0, top: 0, width: W, height: H}}>
              <ChatBubble words={words} activeIndex={Math.min(words.length - 1, Math.floor(progress * words.length))}
                mode={c.mode === 'top' ? 'top' : 'bubble'} format={format}
                x={r.x} y={r.y} width={r.width} height={r.height}
                tailGap={c.tailGap} tailLength={c.tailLength} tailSpread={c.tailSpread}
                minCharacterGap={c.minCharacterGap} detachedFromMouth
                character={actor ? {x: charX, y: charY, height: charH} : undefined} />
            </Continuous>);
        }
        const stubRole = resolveSafeZoneRole(
          c.type === 'arrow' ? 'arrow' : 'component', c.safeZoneRole ?? c.role);
        const sr = clampRectForSafeZoneRole(
          {x, y, width: c.width ?? c.w ?? 360, height: c.height ?? c.h ?? 90},
          stubRole, format, W, H);
        return <Stub key={i} text={`component: ${c.type}`} x={sr.x} y={sr.y} />;
      })}

      {(beat.things ?? []).map((t, i) => {
        // things/props supporting by default: authored position kept,
        // may extend into the red zone; only role focus clamps inside.
        const thingRole = resolveSafeZoneRole('thing', t.safeZoneRole ?? t.role);
        const tr = clampRectForSafeZoneRole({x: t.x ?? (P ? 620 : 1350), y: t.y ?? (P ? 520 + i * 300 : 300 + i * 300), width: t.width ?? t.w ?? 160, height: t.height ?? t.h ?? 160}, thingRole, format, W, H); const x = tr.x, y = tr.y;
        if (!SHAPES.includes(t.shape as Shape)) return <Stub key={i} text={`thing: ${t.shape}`} x={x} y={y} />;
        return (
          <Continuous key={i} progress={enter(t.motion ?? beat.motion)} enter={motionOf(t.motion ?? beat.motion)}
            style={{left: x, top: y}}>
            <Thing shape={t.shape as Shape} label={t.label} value={t.value} style={{left: 0, top: 0}} />
          </Continuous>);
      })}

      {actor && (actor.id === 'ilham' || actor.id === 'sdq'
        ? <IlhamActor pose={(actor.pose ?? 'idle') as CharacterPose}
            expression={(actor.expression ?? 'smile') as CharacterExpression}
            viseme={viseme} height={charH} style={{left: charX, top: charY}} />
        : <Stub text={`actor: ${actor.id}`} x={charX} y={charY} />)}

      {/* caption bubble fallback when the beat declares caption but no chat-bubble component */}
      {!hasBubbleComponent && beat.caption && captionWords.length > 0 && (
        <ChatBubble words={captionWords} activeIndex={activeIndex}
          mode={beat.caption.mode === 'top' ? 'top' : 'bubble'} format={format}
          {...(() => { const r = clampRectForSafeZoneRole(
            {x: stdBubbleX, y: stdBubbleY,
             width: estimateBubbleSize(captionWords, format).width, height: stdBubbleH},
            resolveSafeZoneRole('caption', beat.caption.safeZoneRole ?? beat.caption.role),
            format, W, H);
            return {x: r.x, y: r.y, width: r.width, height: r.height}; })()}
          detachedFromMouth
          character={actor ? {x: charX, y: charY, height: charH} : undefined} />
      )}

      {beat.sfx && KNOWN_SFX.includes(beat.sfx) && (
        <Sequence from={0} durationInFrames={Math.min(30, durationInFrames)}>
          <Audio src={staticFile(`sfx/${beat.sfx}.wav`)} />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};

export const SharedScene: React.FC<{cue: SharedCue}> = ({cue = SHARED_PROOF_CUE}) => {
  const f = useCurrentFrame();
  const {width, height, durationInFrames: total} = useVideoConfig();
  const format: Format = cue.format ?? (height > width ? 'portrait' : 'landscape');
  const fps = cue.fps ?? 30;
  const surface = SURFACES.includes(cue.stage?.surface as Surface)
    ? (cue.stage!.surface as Surface) : 'plain-warm-paper';
  const location = LOCATIONS.includes(cue.stage?.location as typeof LOCATIONS[number])
    ? (cue.stage!.location as typeof LOCATIONS[number]) : 'plain';
  const timeOfDay = TIMES.includes(cue.stage?.timeOfDay as TimeOfDay)
    ? (cue.stage!.timeOfDay as TimeOfDay) : 'siang';
  const perBeat = Math.max(1, Math.floor(total / Math.max(1, cue.beats.length)));

  return (
    <Stage format={format} surface={surface} location={location} timeOfDay={timeOfDay}>
      {cue.beats.map((beat, i) => {
        const from = beat.startFrame ?? (beat.start !== undefined ? Math.round(beat.start * fps) : i * perBeat);
        const dur = beat.durationInFrames ??
          (beat.end !== undefined ? Math.max(1, Math.round((beat.end - (beat.start ?? 0)) * fps)) : perBeat);
        return (
          <Sequence key={beat.id ?? i} from={from} durationInFrames={dur}>
            <Beat beat={beat} format={format} durationInFrames={dur} />
          </Sequence>
        );
      })}
      {/* bottom bar: supporting/decorative, may extend into the red zone */}
      <BottomBar format={format} progress={f / Math.max(1, total - 1)} />
    </Stage>
  );
};
