import React from 'react';
import {AbsoluteFill} from 'remotion';
import {IsActor, CHARACTER_POSES, CHARACTER_EXPRESSIONS, CHARACTER_VISEMES} from '../characters';

/** IS canonical sheet: 20 poses, 13 expressions, 13 visemes. */
export const IsSheet: React.FC = () => (
  <AbsoluteFill style={{background: '#FBF9F5', fontFamily: 'Arial', color: '#1C1A18', padding: 32}}>
    <div style={{fontSize: 30, fontWeight: 900}}>IS · CANONICAL CHARACTER STANDARD</div>
    <div style={{display: 'flex', gap: 4, marginTop: 12}}>
      {CHARACTER_POSES.map((p) => (
        <div key={p} style={{textAlign: 'center', width: 88}}>
          <IsActor pose={p} height={190} blink={false} />
          <div style={{fontSize: 12}}>{p}</div>
        </div>
      ))}
    </div>
    <div style={{display: 'flex', gap: 6, marginTop: 18}}>
      {CHARACTER_EXPRESSIONS.map((e) => (
        <div key={e} style={{textAlign: 'center', width: 132}}>
          <IsActor expression={e} height={220} blink={false} />
          <div style={{fontSize: 14}}>{e}</div>
        </div>
      ))}
    </div>
    <div style={{display: 'flex', gap: 6, marginTop: 18}}>
      {CHARACTER_VISEMES.map((v) => (
        <div key={v} style={{textAlign: 'center', width: 132}}>
          <IsActor viseme={v} height={220} blink={false} />
          <div style={{fontSize: 14}}>{v}</div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);
