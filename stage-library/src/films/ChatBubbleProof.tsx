import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Stage} from '../paper/Stage';
import {BottomBar} from '../motion';
import {IlhamActor} from '../characters/IlhamActor';
import {BrowserWindow, Chart, ChatBubble, PhoneFrame, LabelCard} from '../components';

const WORDS = 'Component bisa jadi container juga'.split(' ');
const mouthOf = (left: number, top: number, height: number): [number, number] =>
  [left + height * 0.3, top + height * 0.175];

export const ChatBubbleProof: React.FC<{format: 'landscape' | 'portrait'}> = ({format}) => {
  const P = format === 'portrait';
  const W = P ? 1080 : 1920, H = P ? 1920 : 1080;
  const charH = P ? 560 : 430;
  const charLeft = P ? 16 : 36;
  const charBottom = P ? 300 : 150;
  const charTop = H - charBottom - charH;
  // illustration upper area; bubble compact edge-to-edge BELOW it, lower in frame
  const ill = P ? {x: 90, y: 120, width: 900, height: 880} : {x: 560, y: 40, width: 1300, height: 420};
  return (
    <Stage format={format} surface="plain-warm-paper">
      <div style={{position: 'absolute', left: ill.x, top: ill.y}}>
        <BrowserWindow width={ill.width} height={ill.height} url="sdq.example" title="Container" state="active">
          <Chart width={ill.width - 100} height={ill.height - 170} label="Progress" unit="%" highlight={1}
            data={[{label: 'Ide', value: 40}, {label: 'Build', value: 85}, {label: 'Publish', value: 60}]} />
        </BrowserWindow>
      </div>
      <IlhamActor pose="talk" expression="confident" viseme="A" height={charH}
        style={{left: charLeft, bottom: charBottom}} />
      <ChatBubble words={WORDS} activeIndex={2} mode="bubble" placement="below"
        anchor={ill} sceneWidth={W} edgeMargin={P ? 28 : 40} gap={22}
        fontSize={P ? 64 : 60} character={{x: charLeft, y: charTop, height: charH}} align="mouth" />
      <BottomBar format={format} progress={0.72} />
    </Stage>
  );
};

export const ChatBubbleSheet: React.FC = () => (
  <AbsoluteFill style={{background: '#FBF9F5', fontFamily: 'Arial', color: '#1C1A18', padding: 36}}>
    <div style={{fontSize: 36, fontWeight: 900, letterSpacing: 2}}>CHAT BUBBLE · SATU SHAPE · COMPACT</div>
    {/* BELOW illustration, edge-to-edge */}
    <div style={{position: 'relative', height: 640, marginTop: 24, border: '3px dashed #D8D0C2'}}>
      <div style={{position: 'absolute', left: 420, top: 24}}>
        <BrowserWindow width={980} height={260} url="sdq.example" title="Ilustrasi" state="active">
          <LabelCard width={760} height={150} title="isi ilustrasi" badge="CONTAINER" state="success" />
        </BrowserWindow>
      </div>
      <IlhamActor pose="talk" expression="smile" viseme="E" height={360} style={{left: 16, top: 250}} />
      <ChatBubble words={WORDS} activeIndex={2} placement="below"
        anchor={{x: 420, y: 24, width: 980, height: 260}} sceneWidth={1808} edgeMargin={24}
        fontSize={58} character={{x: 16, y: 250, height: 360}} align="mouth" label="SEJAJAR CHAR · DI BAWAH ILUSTRASI" />
    </div>
    {/* ABOVE illustration */}
    <div style={{position: 'relative', height: 560, marginTop: 28, border: '3px dashed #D8D0C2'}}>
      <ChatBubble words={'Bubble juga bisa di atas ilustrasi'.split(' ')} activeIndex={3} placement="above"
        anchor={{x: 420, y: 230, width: 980, height: 240}} sceneWidth={1808} edgeMargin={24}
        fontSize={58} character={{x: 16, y: 120, height: 340}} align="mouth" label="SEJAJAR CHAR · DI ATAS ILUSTRASI" />
      <div style={{position: 'absolute', left: 420, top: 230}}>
        <BrowserWindow width={980} height={240} url="sdq.example" title="Ilustrasi" state="active">
          <LabelCard width={700} height={150} title="isi ilustrasi" badge="CONTAINER" state="success" />
        </BrowserWindow>
      </div>
      <IlhamActor pose="explain" expression="curious" viseme="O" height={340} style={{left: 16, top: 120}} />
    </div>
    <div style={{display: 'flex', gap: 36, marginTop: 28, alignItems: 'flex-start'}}>
      <PhoneFrame width={320} height={430} label="NESTED">
        <ChatBubble words={'Di dalam phone juga bisa'.split(' ')} activeIndex={3} placement="below"
          anchor={{x: 0, y: 40, width: 280, height: 60}} sceneWidth={300} edgeMargin={8}
          fontSize={34} height={190} character={{x: 0, y: 170, height: 220}} align="mouth" />
      </PhoneFrame>
      <div style={{position: 'relative', width: 900, height: 300, border: '3px dashed #D8D0C2'}}>
        <div style={{padding: 16, fontWeight: 900, letterSpacing: 2}}>MODE TOP (CADANGAN)</div>
        <ChatBubble words={'Narasi panjang pakai caption atas'.split(' ')} activeIndex={2} mode="top" format="landscape" style={{top: 90, left: 24, right: 24, fontSize: 68}} />
      </div>
    </div>
  </AbsoluteFill>
);
