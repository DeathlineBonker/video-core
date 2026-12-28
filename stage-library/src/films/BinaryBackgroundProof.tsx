import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {BottomBar} from '../motion';
import {IlhamActor} from '../characters/IlhamActor';
import {ChatBubble, bubbleSceneLayout} from '../components';

const WORDS = 'Pagi tenang di tepi danau'.split(' ');
const WARUNG_WORDS = 'Mampir dulu di warung'.split(' ');
const V3_WORDS = 'Ruang tenang untuk berpikir'.split(' ');

/** Proof: binary PNG background; ruang-kerja-v3 = minimalist flat gouache Henry style contract, not detailed scenery, not pixel art as reusable
 *  storytelling asset. Background fills the frame; Ilham small at edge;
 *  ChatBubble bound/aligned with natural gap; safe zone filled. */
export const BinaryBackgroundProof: React.FC<{format: 'landscape' | 'portrait'; place?: string}> = ({format, place = 'kebun-danau-v2'}) => {
  const P = format === 'portrait';
  const W = P ? 1080 : 1920, H = P ? 1920 : 1080;
  const L = bubbleSceneLayout({sceneWidth: W, sceneHeight: H, format, preset: 'illustration-corner', charHeight: P ? 430 : 370, bubbleHeight: P ? 200 : 124});
  return (
    <AbsoluteFill style={{background: '#FBF9F5', overflow: 'hidden', fontFamily: 'Arial,Helvetica,sans-serif'}}>
      <Img src={staticFile(`backgrounds/binary/${place}-${format}.png`)}
        style={{position: 'absolute', inset: 0, width: W, height: H, objectFit: 'cover'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: L.safeZoneH, height: P ? 560 : 380,
        background: 'linear-gradient(180deg, transparent, rgba(251,249,245,.18))'}} />
      <IlhamActor pose="talk" expression="smile" viseme="A" height={L.character.height}
        style={{left: L.character.x, top: L.character.y}} />
      <ChatBubble words={place === 'warung' ? WARUNG_WORDS : place === 'ruang-kerja-v3' ? V3_WORDS : WORDS} activeIndex={2} mode="bubble" placement="free"
        x={L.bubble.x} y={L.bubble.y} width={P ? L.bubble.width : Math.min(L.bubble.width, 1020)} height={L.bubble.height}
        mouth={L.mouth} character={L.character} tailLength={L.tailLength} fontSize={P ? 52 : 50} />
      <BottomBar format={format} progress={0.72} />
    </AbsoluteFill>
  );
};
