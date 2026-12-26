import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Stage} from '../paper/Stage';
import {BottomBar} from '../motion';
import {IlhamActor} from '../characters/IlhamActor';
import {BrowserWindow, Chart, ChatBubble, PhoneFrame, LabelCard} from '../components';

const WORDS = 'Component bisa jadi container juga'.split(' ');
// Ilham mouth ≈ center x, 21% of height (144x240 saved sprite)
const mouthOf = (left: number, top: number, height: number): [number, number] =>
  [left + height * 0.3, top + height * 0.175];

export const ChatBubbleProof: React.FC<{format: 'landscape' | 'portrait'}> = ({format}) => {
  const P = format === 'portrait';
  const charH = P ? 490 : 406;
  const charLeft = P ? 24 : 48;
  const charBottom = P ? 340 : 170;
  const charTop = (P ? 1920 : 1080) - charBottom - charH;
  return (
    <Stage format={format} surface="plain-warm-paper">
      {/* nested container example: Chart inside BrowserWindow */}
      <div style={{position: 'absolute', left: P ? 140 : 1080, top: P ? 300 : 170}}>
        <BrowserWindow width={P ? 800 : 760} height={P ? 600 : 560} url="sdq.example" title="Container" state="active">
          <Chart width={P ? 700 : 660} height={P ? 400 : 360} label="Progress" unit="%" highlight={1}
            data={[{label: 'Ide', value: 40}, {label: 'Build', value: 85}, {label: 'Publish', value: 60}]} />
        </BrowserWindow>
      </div>
      <IlhamActor pose="talk" expression="confident" viseme="A" height={charH}
        style={{left: charLeft, bottom: charBottom}} />
      <ChatBubble words={WORDS} activeIndex={2} mode="bubble"
        x={P ? 330 : 400} y={P ? 1040 : 430} width={P ? 680 : 620}
        fontSize={P ? 66 : 62} tailGap={P ? 72 : 36} mouth={mouthOf(charLeft, charTop, charH)} />
      <BottomBar format={format} progress={0.72} />
    </Stage>
  );
};

export const ChatBubbleSheet: React.FC = () => (
  <AbsoluteFill style={{background: '#FBF9F5', fontFamily: 'Arial', color: '#1C1A18', padding: 40}}>
    <div style={{fontSize: 38, fontWeight: 900, letterSpacing: 2}}>CHAT BUBBLE SUBTITLE · PROTOTYPE</div>
    <div style={{position: 'relative', height: 460, marginTop: 30}}>
      <IlhamActor pose="talk" expression="smile" viseme="E" height={406} style={{left: 10, top: 30}} />
      <ChatBubble words={WORDS} activeIndex={2} x={350} y={90} width={640} mouth={mouthOf(10, 30, 406)} label="ILHAM · BUBBLE KANAN" />
      {/* flipped: bubble left of a right-side character, tail points right */}
      <ChatBubble words={'Ekornya ikut posisi mulut'.split(' ')} activeIndex={1} x={1120} y={90} width={520} mouth={[1740, 120]} />
      <IlhamActor pose="explain" expression="curious" viseme="O" height={340} style={{left: 1660, top: 60}} />
    </div>
    <div style={{display: 'flex', gap: 40, marginTop: 10, alignItems: 'flex-start'}}>
      <PhoneFrame width={330} height={560} label="NESTED">
        <ChatBubble words={'Di dalam phone juga bisa'.split(' ')} activeIndex={3} x={-10} y={120} width={300} fontSize={40} mouth={[10, 420]} />
      </PhoneFrame>
      <div style={{position: 'relative', width: 760, height: 820}}>
        <ChatBubble words={'Skala bubble fleksibel sesuai kebutuhan'.split(' ')} activeIndex={0} x={160} y={20} width={560} scale={0.8} mouth={[60, 300]} />
        <ChatBubble words={WORDS} activeIndex={4} x={160} y={360} width={560} scale={1.0} mouth={[60, 520]}>
          <LabelCard width={460} height={150} title="children di bubble" badge="CONTAINER" state="success" style={{marginTop: 18}} />
        </ChatBubble>
      </div>
      <div style={{position: 'relative', width: 620, height: 560, border: '4px dashed #D8D0C2'}}>
        <div style={{padding: 18, fontWeight: 900, letterSpacing: 2}}>MODE TOP (CADANGAN)</div>
        <ChatBubble words={'Narasi panjang pakai caption atas'.split(' ')} activeIndex={2} mode="top" format="landscape" style={{top: 120, left: 30, right: 30, fontSize: 72}} />
      </div>
    </div>
  </AbsoluteFill>
);
