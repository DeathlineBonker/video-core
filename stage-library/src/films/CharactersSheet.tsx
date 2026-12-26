import React from 'react';
import {AbsoluteFill} from 'remotion';
import {IsActor, NaraActor, KaiActor, CHARACTER_POSES, CHARACTER_EXPRESSIONS, CHARACTER_VISEMES} from '../characters';

const chars = [['IS', IsActor], ['NARA', NaraActor], ['KAI', KaiActor]] as const;
const wrap: React.CSSProperties = {background: '#FBF9F5', fontFamily: 'Arial', color: '#1C1A18', padding: 28};

/** 3 characters x 20 canonical poses. */
export const CharactersSheet: React.FC = () => (
  <AbsoluteFill style={wrap}>
    <div style={{fontSize: 32, fontWeight: 900, letterSpacing: 2}}>VIDEOCORE CHARACTERS · 20 CANONICAL POSES</div>
    {chars.map(([name, Actor]) => (
      <div key={name} style={{marginTop: 10}}>
        <div style={{fontSize: 22, fontWeight: 900}}>{name}</div>
        <div style={{display: 'flex', gap: 4}}>
          {CHARACTER_POSES.map((p) => (
            <div key={p} style={{textAlign: 'center', width: 88}}>
              <Actor pose={p} height={150} blink={false} />
              <div style={{fontSize: 12}}>{p}</div>
            </div>
          ))}
        </div>
      </div>
    ))}
  </AbsoluteFill>
);

/** 3 characters x 13 expressions, plus IsActor x 13 visemes. */
export const CharactersExpressionsSheet: React.FC = () => (
  <AbsoluteFill style={wrap}>
    <div style={{fontSize: 32, fontWeight: 900, letterSpacing: 2}}>13 EXPRESSIONS · 13 VISEMES</div>
    {chars.map(([name, Actor]) => (
      <div key={name} style={{marginTop: 8}}>
        <div style={{fontSize: 22, fontWeight: 900}}>{name} expressions</div>
        <div style={{display: 'flex', gap: 6}}>
          {CHARACTER_EXPRESSIONS.map((e) => (
            <div key={e} style={{textAlign: 'center', width: 132}}>
              <Actor expression={e} height={170} blink={false} />
              <div style={{fontSize: 14}}>{e}</div>
            </div>
          ))}
        </div>
      </div>
    ))}
    <div style={{marginTop: 8}}>
      <div style={{fontSize: 22, fontWeight: 900}}>IS visemes</div>
      <div style={{display: 'flex', gap: 6}}>
        {CHARACTER_VISEMES.map((v) => (
          <div key={v} style={{textAlign: 'center', width: 132}}>
            <IsActor viseme={v} height={170} blink={false} />
            <div style={{fontSize: 14}}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  </AbsoluteFill>
);
