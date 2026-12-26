import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Stage} from '../paper/Stage';
import {BottomBar} from '../motion';
import {IlhamActor} from '../characters/IlhamActor';
import {BrowserWindow, Chart, ChatBubble, PhoneFrame, LabelCard, bubbleSceneLayout} from '../components';

const WORDS = 'Component bisa jadi container juga'.split(' ');

/** Floor band inside the illustration: the overlay strip is designed
 *  ground, never blank paper reserved for the caption. */
const FloorChips: React.FC<{bottom: number; left: number}> = ({bottom, left}) => (
  <div style={{position: 'absolute', left, bottom, display: 'flex', gap: 20}}>
    {['20 POSE', '13 EKSPRESI', '13 VISEME'].map((c) => (
      <div key={c} style={{background: '#3F5244', color: '#FBF9F5', padding: '14px 22px', fontSize: 26, fontWeight: 900, letterSpacing: 2, boxShadow: '6px 7px 0 rgba(28,26,24,.2)'}}>{c}</div>
    ))}
  </div>
);

const FloorBand: React.FC<{height: number}> = ({height}) => (
  <div style={{
    position: 'absolute', left: -28, right: -28, bottom: -28, height,
    background: '#E7E0D2', borderTop: '5px solid #3F5244',
    backgroundImage: 'radial-gradient(#3F5244 3px, transparent 3px)',
    backgroundSize: '44px 44px', backgroundPosition: '12px 18px',
  }} />
);

export const ChatBubbleProof: React.FC<{format: 'landscape' | 'portrait'}> = ({format}) => {
  const P = format === 'portrait';
  const W = P ? 1080 : 1920, H = P ? 1920 : 1080;
  // Illustration fills everything above the safe zone; char+bubble overlay it.
  const L = bubbleSceneLayout({sceneWidth: W, sceneHeight: H, format});
  const ill = L.illustration;
  const contentW = ill.width - 56, contentH = ill.height - 116 - 56;
  return (
    <Stage format={format} surface="graphpaper">
      <div style={{position: 'absolute', left: ill.x, top: ill.y}}>
        <BrowserWindow width={ill.width} height={ill.height} url="sdq.example" title="Container" state="active">
          <div style={{position: 'relative', width: contentW, height: contentH}}>
            <FloorBand height={P ? 420 : 210} />
            <FloorChips bottom={P ? 56 : 44} left={P ? 430 : 760} />
            {P ? (
              <>
                <Chart width={contentW} height={720} label="Progress" unit="%" highlight={1}
                  data={[{label: 'Ide', value: 40}, {label: 'Build', value: 85}, {label: 'Publish', value: 60}]} />
                <div style={{display: 'flex', gap: 28, marginTop: 32}}>
                  <LabelCard width={(contentW - 28) / 2} height={330} title="Container" body="Component di dalam component" badge="NESTED" state="success" />
                  <LabelCard width={(contentW - 28) / 2} height={330} title="Reusable" body="Satu kontrak, semua component" badge="STANDAR" state="active" />
                </div>
              </>
            ) : (
              <div style={{display: 'flex', gap: 32}}>
                <Chart width={1120} height={500} label="Progress" unit="%" highlight={1}
                  data={[{label: 'Ide', value: 40}, {label: 'Build', value: 85}, {label: 'Publish', value: 60}]} />
                <LabelCard width={contentW - 1152} height={500} title="Container" body="Component di dalam component. Satu kontrak parameter untuk semua component, tinggal dipanggil cue." badge="NESTED · REUSABLE" state="success" />
              </div>
            )}
          </div>
        </BrowserWindow>
      </div>
      <IlhamActor pose="talk" expression="confident" viseme="A" height={L.character.height}
        style={{left: L.character.x, top: L.character.y}} />
      <ChatBubble words={WORDS} activeIndex={2} mode="bubble" placement="free"
        x={L.bubble.x} y={L.bubble.y} width={L.bubble.width} height={L.bubble.height}
        mouth={L.mouth} character={L.character} fontSize={P ? 66 : 62} />
      <BottomBar format={format} progress={0.72} />
    </Stage>
  );
};

/** Mini full-bleed scene for the sheet: illustration fills the panel,
 *  char+bubble overlay bottom or top. No dashed blank boxes. */
const MiniScene: React.FC<{variant: 'overlay-bottom' | 'overlay-top'; label: string}> = ({variant, label}) => {
  const W = 1848, H = variant === 'overlay-bottom' ? 660 : 640;
  const L = bubbleSceneLayout({
    sceneWidth: W, sceneHeight: H, format: 'landscape', variant,
    charHeight: 300, bubbleHeight: 150, margin: 0,
  });
  const ill = L.illustration;
  return (
    <div style={{position: 'relative', width: W, height: H, overflow: 'hidden', background: '#F4F0E8'}}>
      <BrowserWindow width={ill.width} height={ill.height} url="sdq.example" title="Ilustrasi full-bleed" state="active">
        <div style={{position: 'relative', width: ill.width - 56, height: ill.height - 172}}>
          <FloorBand height={variant === 'overlay-bottom' ? 190 : 110} />
          <div style={{display: 'flex', gap: 32, marginTop: variant === 'overlay-top' ? 36 : 0}}>
            <Chart width={1050} height={350} label="Progress" unit="%" highlight={1}
              data={[{label: 'Ide', value: 40}, {label: 'Build', value: 85}, {label: 'Publish', value: 60}]} />
            <LabelCard width={ill.width - 56 - 1082} height={350}
              title={label} body="Bubble overlay, bukan ruang kosong" badge="FULL-BLEED" state="success" />
          </div>
        </div>
      </BrowserWindow>
      <IlhamActor pose="talk" expression="smile" viseme="E" height={L.character.height}
        style={{left: L.character.x, top: L.character.y}} />
      <ChatBubble words={WORDS} activeIndex={2} placement="free"
        x={L.bubble.x} y={L.bubble.y} width={L.bubble.width} height={L.bubble.height}
        mouth={L.mouth} character={L.character} fontSize={56} label={label} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 72, background: '#3F5244', color: '#FBF9F5', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 48px', fontFamily: 'monospace', letterSpacing: 4, fontSize: 24}}>
        <span>SDQ · SELF DEV QUEST</span><span>SAFE ZONE TERISI</span>
      </div>
    </div>
  );
};

export const ChatBubbleSheet: React.FC = () => (
  <AbsoluteFill style={{background: '#FBF9F5', fontFamily: 'Arial', color: '#1C1A18', padding: 36}}>
    <div style={{fontSize: 36, fontWeight: 900, letterSpacing: 2}}>CHAT BUBBLE · SATU SHAPE · FULL-BLEED, TANPA SPACE KOSONG</div>
    <div style={{marginTop: 24}}><MiniScene variant="overlay-bottom" label="SEJAJAR CHAR · OVERLAY BAWAH" /></div>
    <div style={{marginTop: 28}}><MiniScene variant="overlay-top" label="SEJAJAR CHAR · OVERLAY ATAS" /></div>
    <div style={{display: 'flex', gap: 36, marginTop: 28, alignItems: 'stretch'}}>
      <PhoneFrame width={320} height={430} label="NESTED">
        <ChatBubble words={'Di dalam phone juga bisa'.split(' ')} activeIndex={3} placement="below"
          anchor={{x: 0, y: 40, width: 280, height: 60}} sceneWidth={300} edgeMargin={8}
          fontSize={34} height={190} character={{x: 0, y: 170, height: 220}} align="mouth" />
      </PhoneFrame>
      <div style={{position: 'relative', flex: 1, height: 430, background: '#20241F', overflow: 'hidden'}}>
        <div style={{padding: 24, fontWeight: 900, letterSpacing: 2, color: '#FBF9F5'}}>MODE TOP (CADANGAN)</div>
        <ChatBubble words={'Narasi panjang pakai caption atas'.split(' ')} activeIndex={2} mode="top" theme="dark" format="landscape" style={{top: 110, left: 24, right: 24, fontSize: 72, color: '#FBF9F5'}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 72, background: '#3F5244', color: '#FBF9F5', display: 'flex', alignItems: 'center', padding: '0 48px', fontFamily: 'monospace', letterSpacing: 4, fontSize: 24}}>SDQ · SELF DEV QUEST</div>
      </div>
    </div>
  </AbsoluteFill>
);
