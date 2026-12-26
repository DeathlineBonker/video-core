import React from 'react';
import { IsActor, IsPose, IsExpression } from '../characters/IsActor';
import type { Viseme } from '../characters/viseme';

const POSES: IsPose[] = ['idle', 'orchestrate', 'explain', 'think', 'point', 'celebrate'];
const EXPRS: IsExpression[] = ['calm', 'smile', 'focus', 'explain'];
const VISEMES: Viseme[] = ['rest', 'A', 'E', 'I', 'O', 'U', 'MBP'];

export const IsSheet: React.FC = () => {
  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        background: '#FBF9F5',
        padding: 40,
        boxSizing: 'border-box',
        fontFamily: "'Times New Roman', serif",
        color: '#1C1A18',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div>
        <div style={{ fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#3F5244', fontWeight: 600 }}>
          VideoCore Primitive · Character System
        </div>
        <div style={{ fontSize: 32, fontWeight: 700, fontFamily: "'Cormorant Garamond', Georgia, serif", marginTop: 4 }}>
          Mascot "IS" — Canonical Pixel Art Rig (6 Poses · Visemes · Expressions)
        </div>
      </div>

      {/* 6 Poses Showcase */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 14, marginTop: 16 }}>
        {POSES.map((p) => (
          <div
            key={p}
            style={{
              background: '#F4F0E8',
              border: '1px solid #E3DDD3',
              padding: 12,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              borderRadius: 2,
            }}
          >
            <div style={{ height: 460, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <IsActor pose={p} height={420} />
            </div>
            <div style={{ marginTop: 10, fontSize: 11, fontFamily: 'monospace', fontWeight: 600, color: '#A84838' }}>
              {p.toUpperCase()}
            </div>
          </div>
        ))}
      </div>

      {/* Expressions & Visemes Bar */}
      <div style={{ display: 'flex', gap: 12, background: '#F4F0E8', border: '1px solid #E3DDD3', padding: '10px 16px', borderRadius: 2, justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <span style={{ fontSize: 11, fontFamily: 'monospace', fontWeight: 600, color: '#3F5244' }}>EXPRESSIONS:</span>
          {EXPRS.map((e) => (
            <div key={e} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <IsActor pose="idle" expression={e} height={80} />
              <span style={{ fontSize: 11, fontFamily: 'monospace' }}>{e}</span>
            </div>
          ))}
        </g>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
          <span style={{ fontSize: 11, fontFamily: 'monospace', fontWeight: 600, color: '#3F5244' }}>VISEMES:</span>
          {VISEMES.map((v) => (
            <div key={v} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <IsActor pose="idle" viseme={v} height={80} />
              <span style={{ fontSize: 11, fontFamily: 'monospace', }>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
