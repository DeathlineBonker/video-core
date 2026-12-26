import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BottomBar} from '../motion';
import {IlhamActor} from '../characters/IlhamActor';
import {BrowserWindow, Chart, ChatBubble, LabelCard, bubbleSceneLayout, type LayoutPreset} from '../components';

const WORDS = 'Karakter bisa di tengah juga'.split(' ');

/** Dark textured stage fills the whole frame (JVC-reference hierarchy:
 *  stage is designed ground, never blank paper). */
const DarkStage: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{
    background: '#181816', overflow: 'hidden', fontFamily: 'Arial,Helvetica,sans-serif',
    backgroundImage:
      'radial-gradient(rgba(251,249,245,.07) 2px, transparent 2px), ' +
      'linear-gradient(180deg, rgba(63,82,68,.25), transparent 42%)',
    backgroundSize: '36px 36px, 100% 100%',
  }}>{children}</AbsoluteFill>
);

const Illustration: React.FC<{rect: {x: number; y: number; width: number; height: number}; title: string}> = ({rect, title}) => {
  const contentW = rect.width - 56, contentH = Math.max(160, rect.height - 172);
  const wide = contentW > 1150;
  return (
    <div style={{position: 'absolute', left: rect.x, top: rect.y}}>
      <BrowserWindow width={rect.width} height={rect.height} url="sdq.example" title={title} state="active">
        <div style={{position: 'relative', width: contentW, height: contentH}}>
          {wide ? (
            <div style={{display: 'flex', gap: 32}}>
              <Chart width={Math.round(contentW * 0.66)} height={contentH} label="Progress" unit="%" highlight={1}
                data={[{label: 'Ide', value: 40}, {label: 'Build', value: 85}, {label: 'Publish', value: 60}]} />
              <LabelCard width={contentW - Math.round(contentW * 0.66) - 32} height={contentH} title="Container"
                body="Component di dalam component, satu kontrak untuk semua."
                badge="NESTED · REUSABLE" state="success" />
            </div>
          ) : (
            <>
              <Chart width={contentW} height={Math.max(180, contentH - 330)} label="Progress" unit="%" highlight={1}
                data={[{label: 'Ide', value: 40}, {label: 'Build', value: 85}, {label: 'Publish', value: 60}]} />
              <div style={{marginTop: 24}}>
                <LabelCard width={contentW} height={Math.min(300, contentH - 220)} title="Container"
                  body="Component di dalam component" badge="REUSABLE" state="success" />
              </div>
            </>
          )}
        </div>
      </BrowserWindow>
    </div>
  );
};

/** One scene per layout preset. Flexible JVC-like space use: character
 *  is NOT locked to a corner — illustration-dominant corner, center
 *  character with minimal objects, side, and split are all presets. */
export const ChatBubbleProof: React.FC<{format: 'landscape' | 'portrait'; preset?: LayoutPreset}> = ({format, preset = 'illustration-corner'}) => {
  const P = format === 'portrait';
  const W = P ? 1080 : 1920, H = P ? 1920 : 1080;
  const L = bubbleSceneLayout({sceneWidth: W, sceneHeight: H, format, preset});
  const center = preset === 'center-minimal';
  return (
    <DarkStage>
      {center ? (
        <>
          {/* backdrop panel fills usable frame; minimal objects only */}
          <div style={{
            position: 'absolute', left: L.illustration.x, top: L.illustration.y,
            width: L.illustration.width, height: L.illustration.height,
            background: 'linear-gradient(180deg,#22302A,#181816 72%)',
            border: '4px solid rgba(251,249,245,.22)', boxSizing: 'border-box',
            backgroundImage: 'radial-gradient(rgba(251,249,245,.10) 2px, transparent 2px)',
            backgroundSize: '36px 36px',
          }} />
          <div style={{
            position: 'absolute', left: '50%', top: P ? 90 : 56, transform: 'translateX(-50%)',
            width: P ? 760 : 900, height: P ? 760 : 760, borderRadius: '50%',
            background: 'rgba(63,82,68,.55)', border: '4px solid rgba(251,249,245,.18)',
          }} />
          {L.objectSlots.map((slot, i) => (
            <div key={i} style={{position: 'absolute', left: slot.x, top: slot.y}}>
              <LabelCard width={slot.width} height={slot.height}
                title={i === 0 ? 'Objek minimal' : 'Fokus karakter'}
                body={i === 0 ? 'Satu-dua objek saja' : 'Bubble terikat char'}
                badge="CENTER" state={i === 0 ? 'active' : 'success'} />
            </div>
          ))}
        </>
      ) : (
        <Illustration rect={L.illustration} title={preset === 'split' ? 'Split' : preset === 'side' ? 'Side' : 'Container'} />
      )}
      <IlhamActor pose="talk" expression="confident" viseme="A" height={L.character.height}
        style={{left: L.character.x, top: L.character.y}} />
      <ChatBubble words={WORDS} activeIndex={3} mode="bubble" placement="free"
        x={L.bubble.x} y={L.bubble.y} width={L.bubble.width} height={L.bubble.height}
        mouth={L.mouth} character={L.character} tailLength={L.tailLength} fontSize={P ? 52 : 50} />
      <BottomBar format={format} progress={0.72} />
    </DarkStage>
  );
};

const ScaledScene: React.FC<{format: 'landscape' | 'portrait'; preset: LayoutPreset; scale: number; label: string}> = ({format, preset, scale, label}) => {
  const W = format === 'portrait' ? 1080 : 1920, H = format === 'portrait' ? 1920 : 1080;
  return (
    <div>
      <div style={{fontSize: 24, fontWeight: 900, letterSpacing: 2, marginBottom: 10}}>{label}</div>
      <div style={{width: W * scale, height: H * scale, overflow: 'hidden', position: 'relative', background: '#181816'}}>
        <div style={{width: W, height: H, transform: `scale(${scale})`, transformOrigin: '0 0', position: 'relative'}}>
          <ChatBubbleProof format={format} preset={preset} />
        </div>
      </div>
    </div>
  );
};

export const LayoutPresetsSheet: React.FC = () => (
  <AbsoluteFill style={{background: '#FBF9F5', fontFamily: 'Arial', color: '#1C1A18', padding: 36}}>
    <div style={{fontSize: 34, fontWeight: 900, letterSpacing: 2}}>LAYOUT FLEKSIBEL ALA JVC · KARAKTER TIDAK TERKUNCI DI POJOK</div>
    <div style={{fontSize: 22, marginTop: 8}}>Ilustrasi dominan → char kecil di pojok · objek minimal → char di tengah · bubble selalu terikat char, jarak wajar, safe zone terisi</div>
    <div style={{display: 'flex', gap: 36, marginTop: 24}}>
      <ScaledScene format="landscape" preset="illustration-corner" scale={0.47} label="LANDSCAPE · ILLUSTRATION-CORNER" />
      <ScaledScene format="landscape" preset="center-minimal" scale={0.47} label="LANDSCAPE · CENTER-MINIMAL" />
    </div>
    <div style={{display: 'flex', gap: 36, marginTop: 28}}>
      <ScaledScene format="portrait" preset="illustration-corner" scale={0.27} label="PORTRAIT · CORNER" />
      <ScaledScene format="portrait" preset="center-minimal" scale={0.27} label="PORTRAIT · CENTER" />
      <ScaledScene format="landscape" preset="side" scale={0.30} label="LANDSCAPE · SIDE" />
      <ScaledScene format="landscape" preset="split" scale={0.30} label="LANDSCAPE · SPLIT" />
    </div>
  </AbsoluteFill>
);

export const ChatBubbleSheet: React.FC = LayoutPresetsSheet;
