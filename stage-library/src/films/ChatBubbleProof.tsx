import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BottomBar} from '../motion';
import {IlhamActor} from '../characters/IlhamActor';
import {BrowserWindow, Chart, ChatBubble, PhoneFrame, LabelCard, bubbleSceneLayout} from '../components';

const WORDS = 'Component bisa jadi container juga'.split(' ');

/** Dark textured stage fills the whole frame (JVC-reference hierarchy:
 *  stage is designed ground, never blank paper). Brand dark plate +
 *  subtle pixel grid, no floor band, no decorative chips. */
const DarkStage: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{
    background: '#181816', overflow: 'hidden', fontFamily: 'Arial,Helvetica,sans-serif',
    backgroundImage:
      'radial-gradient(rgba(251,249,245,.07) 2px, transparent 2px), ' +
      'linear-gradient(180deg, rgba(63,82,68,.25), transparent 42%)',
    backgroundSize: '36px 36px, 100% 100%',
  }}>{children}</AbsoluteFill>
);

export const ChatBubbleProof: React.FC<{format: 'landscape' | 'portrait'}> = ({format}) => {
  const P = format === 'portrait';
  const W = P ? 1080 : 1920, H = P ? 1920 : 1080;
  // JVC composition: illustration dominant on top, small char bottom-left,
  // low wide bubble strip below the illustration, bound to the char.
  const L = bubbleSceneLayout({sceneWidth: W, sceneHeight: H, format});
  const ill = L.illustration;
  const contentW = ill.width - 56, contentH = ill.height - 172;
  return (
    <DarkStage>
      <div style={{position: 'absolute', left: ill.x, top: ill.y}}>
        <BrowserWindow width={ill.width} height={ill.height} url="sdq.example" title="Container" state="active">
          <div style={{position: 'relative', width: contentW, height: contentH}}>
            {P ? (
              <>
                <Chart width={contentW} height={contentH - 358} label="Progress" unit="%" highlight={1}
                  data={[{label: 'Ide', value: 40}, {label: 'Build', value: 85}, {label: 'Publish', value: 60}]} />
                <div style={{display: 'flex', gap: 28, marginTop: 28}}>
                  <LabelCard width={(contentW - 28) / 2} height={330} title="Container" body="Component di dalam component" state="success" />
                  <LabelCard width={(contentW - 28) / 2} height={330} title="Reusable" body="Satu kontrak, semua component" badge="STANDAR" state="active" />
                </div>
              </>
            ) : (
              <div style={{display: 'flex', gap: 32}}>
                <Chart width={1180} height={contentH} label="Progress" unit="%" highlight={1}
                  data={[{label: 'Ide', value: 40}, {label: 'Build', value: 85}, {label: 'Publish', value: 60}]} />
                <LabelCard width={contentW - 1212} height={contentH} title="Container"
                  body="Component di dalam component. Satu kontrak parameter untuk semua component, tinggal dipanggil cue."
                  badge="NESTED · REUSABLE" state="success" />
              </div>
            )}
          </div>
        </BrowserWindow>
      </div>
      <IlhamActor pose="talk" expression="confident" viseme="A" height={L.character.height}
        style={{left: L.character.x, top: L.character.y}} />
      <ChatBubble words={WORDS} activeIndex={2} mode="bubble" placement="free"
        x={L.bubble.x} y={L.bubble.y} width={L.bubble.width} height={L.bubble.height}
        mouth={L.mouth} character={L.character} fontSize={P ? 52 : 50} />
      <BottomBar format={format} progress={0.72} />
    </DarkStage>
  );
};

/** Mini scene for the sheet, same JVC composition at sheet scale. */
const MiniScene: React.FC<{variant: 'overlay-bottom' | 'overlay-top'; label: string}> = ({variant, label}) => {
  const W = 1848, H = 760;
  const L = bubbleSceneLayout({
    sceneWidth: W, sceneHeight: H, format: 'landscape', variant,
    charHeight: 196, bubbleHeight: 96, margin: 24,
  });
  const ill = L.illustration;
  return (
    <div style={{
      position: 'relative', width: W, height: H, overflow: 'hidden', background: '#181816',
      backgroundImage: 'radial-gradient(rgba(251,249,245,.07) 2px, transparent 2px)',
      backgroundSize: '36px 36px',
    }}>
      <div style={{position: 'absolute', left: ill.x, top: ill.y}}>
        <BrowserWindow width={ill.width} height={ill.height} url="sdq.example" title="Ilustrasi dominan" state="active">
          <div style={{display: 'flex', gap: 32, width: ill.width - 56}}>
            <Chart width={1080} height={ill.height - 172} label="Progress" unit="%" highlight={1}
              data={[{label: 'Ide', value: 40}, {label: 'Build', value: 85}, {label: 'Publish', value: 60}]} />
            <LabelCard width={ill.width - 56 - 1112} height={ill.height - 172}
              title={label} body="Bubble strip di bawah ilustrasi, terikat char" badge="JVC LAYOUT" state="success" />
          </div>
        </BrowserWindow>
      </div>
      <IlhamActor pose="talk" expression="smile" viseme="E" height={L.character.height}
        style={{left: L.character.x, top: L.character.y}} />
      <ChatBubble words={WORDS} activeIndex={2} placement="free"
        x={L.bubble.x} y={L.bubble.y} width={L.bubble.width} height={L.bubble.height}
        mouth={L.mouth} character={L.character} fontSize={38} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 48, background: '#3F5244', color: '#FBF9F5', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 36px', fontFamily: 'monospace', letterSpacing: 4, fontSize: 20}}>
        <span>SDQ · SELF DEV QUEST</span><span>SAFE ZONE TERISI</span>
      </div>
    </div>
  );
};

export const ChatBubbleSheet: React.FC = () => (
  <AbsoluteFill style={{background: '#FBF9F5', fontFamily: 'Arial', color: '#1C1A18', padding: 36}}>
    <div style={{fontSize: 34, fontWeight: 900, letterSpacing: 2}}>CHAT BUBBLE · LAYOUT JVC · ILUSTRASI DOMINAN, CHAR KECIL, STRIP RENDAH</div>
    <div style={{marginTop: 22}}><MiniScene variant="overlay-bottom" label="STRIP DI BAWAH ILUSTRASI" /></div>
    <div style={{display: 'flex', gap: 36, marginTop: 26, alignItems: 'stretch'}}>
      <PhoneFrame width={320} height={400} label="NESTED">
        <ChatBubble words={'Di dalam phone juga bisa'.split(' ')} activeIndex={3} placement="below"
          anchor={{x: 0, y: 30, width: 280, height: 50}} sceneWidth={300} edgeMargin={8}
          fontSize={32} height={170} character={{x: 0, y: 150, height: 200}} align="mouth" />
      </PhoneFrame>
      <div style={{position: 'relative', flex: 1, height: 400, background: '#181816', overflow: 'hidden'}}>
        <div style={{padding: 24, fontWeight: 900, letterSpacing: 2, color: '#FBF9F5'}}>MODE TOP (CADANGAN)</div>
        <ChatBubble words={'Narasi panjang pakai caption atas'.split(' ')} activeIndex={2} mode="top" theme="dark" format="landscape" style={{top: 100, left: 24, right: 24, fontSize: 66, color: '#FBF9F5'}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 56, background: '#3F5244', color: '#FBF9F5', display: 'flex', alignItems: 'center', padding: '0 40px', fontFamily: 'monospace', letterSpacing: 4, fontSize: 22}}>SDQ · SELF DEV QUEST</div>
      </div>
    </div>
  </AbsoluteFill>
);
