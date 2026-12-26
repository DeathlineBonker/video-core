import React from 'react';
import {IlhamActor,ILHAM_POSES,ILHAM_EXPRESSIONS} from '../characters/IlhamActor';
import type {Viseme} from '../characters/viseme';
const VISEMES:Viseme[]=['rest','A','E','I','O','U','MBP','FV','SZ','L','R','teeth','tongue'];
const cell:React.CSSProperties={position:'relative',background:'#FBF9F5',border:'2px solid #E3DDD3',overflow:'hidden'};
const lab:React.CSSProperties={position:'absolute',left:8,bottom:6,fontFamily:'Arial',fontWeight:800,fontSize:22,color:'#1C1A18'};
export const IlhamSheet:React.FC=()=><div style={{width:1920,height:1080,background:'#F4F0E8',padding:36,boxSizing:'border-box',fontFamily:'Arial'}}>
 <div style={{fontSize:42,fontWeight:900}}>SDQ foundation — expressions · visemes · poses</div>
 <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:10,marginTop:18}}>
  {ILHAM_EXPRESSIONS.map(e=><div key={e} style={{...cell,height:255}}><IlhamActor expression={e} pose="talk" viseme="A" height={225} style={{left:55,top:4}}/><span style={lab}>{e}</span></div>)}
  {VISEMES.map(v=><div key={v} style={{...cell,height:255}}><IlhamActor expression="smile" pose="talk" viseme={v} height={225} style={{left:55,top:4}}/><span style={lab}>{v}</span></div>)}
 </div>
 <div style={{display:'flex',gap:8,marginTop:14}}>{ILHAM_POSES.map(p=><div key={p} style={{...cell,flex:1,height:215}}><IlhamActor pose={p} expression="smile" height={185} style={{left:18,top:2}}/><span style={{...lab,fontSize:16}}>{p}</span></div>)}</div>
</div>;

/** Deprecated alias. */
export const SdqSheet=IlhamSheet;
