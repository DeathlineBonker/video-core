
import React from 'react'; import {AbsoluteFill} from 'remotion'; import {T,TIMES,Format,Surface,TimeOfDay} from '../tokens';
export const Stage:React.FC<{format:Format;surface?:Surface;timeOfDay?:TimeOfDay;location?:'studio'|'home'|'outdoor'|'plain';children?:React.ReactNode}>=({format,surface='graphpaper',timeOfDay='siang',location='plain',children})=>{
 const tm=TIMES[timeOfDay]; const bg=surface==='board'||surface==='dark-plate'?T.dark:surface==='sky'||surface==='sky-plain'?tm.sky:T.paper;
 const grid=surface==='board'?'rgba(251,249,245,.08)':'rgba(63,82,68,.14)';
 return <AbsoluteFill style={{background:bg,overflow:'hidden',fontFamily:'Georgia,serif',color:surface==='board'||surface==='dark-plate'||timeOfDay==='malam'?T.paper:T.soot}}>
  {(surface==='graphpaper'||surface==='board')&&<AbsoluteFill style={{backgroundImage:`linear-gradient(${grid} 1px,transparent 1px),linear-gradient(90deg,${grid} 1px,transparent 1px)`,backgroundSize:'48px 48px'}}/>}
  {(surface==='sky'||surface==='sky-plain')&&<><div style={{position:'absolute',right:'12%',top:'10%',width:150,height:150,borderRadius:'50%',background:tm.sun,boxShadow:'10px 12px 0 rgba(28,26,24,.18)'}}/>
  {[18,42,68].map((l,i)=><div key={i} style={{position:'absolute',left:`${l}%`,top:`${14+i*9}%`,width:260,height:64,borderRadius:64,background:T.paper,boxShadow:'8px 10px 0 rgba(28,26,24,.15)'}}/>)}</>}
  {/* paper-cut studio: layered floor, window, shelf, plant */}
  <div style={{position:'absolute',left:0,right:0,bottom:0,height:format==='portrait'?'18%':'16%',background:T.linen,boxShadow:'0 -10px 0 rgba(28,26,24,.12)',borderTop:`4px solid ${T.hairline}`}}/>

  {location==='studio'&&<><div style={{position:'absolute',right:'8%',top:'16%',width:300,height:360,background:tm.sky,border:`8px solid ${T.soot}`,boxShadow:'14px 16px 0 rgba(28,26,24,.18)'}}><div style={{position:'absolute',left:'50%',top:0,bottom:0,width:6,background:T.soot}}/><div style={{position:'absolute',top:'48%',left:0,right:0,height:6,background:T.soot}}/></div><div style={{position:'absolute',left:'6%',bottom:'18%',width:420,height:22,background:T.soot}}/><div style={{position:'absolute',left:'8%',bottom:'calc(18% + 22px)',width:54,height:120,background:T.sage}}/><div style={{position:'absolute',left:'13%',bottom:'calc(18% + 22px)',width:44,height:92,background:T.red}}/></>}
  {location==='home'&&<><div style={{position:'absolute',left:'7%',bottom:'18%',width:360,height:250,background:T.cream,border:`6px solid ${T.soot}`,boxShadow:'12px 14px 0 rgba(28,26,24,.18)'}}/><div style={{position:'absolute',left:'5%',bottom:'calc(18% + 250px)',width:430,height:130,background:T.sage,clipPath:'polygon(50% 0,100% 100%,0 100%)'}}/></>}
  {location==='outdoor'&&<><div style={{position:'absolute',left:-120,bottom:'12%',width:720,height:260,borderRadius:'50%',background:'#DCE5D8'}}/><div style={{position:'absolute',right:-160,bottom:'10%',width:820,height:300,borderRadius:'50%',background:'#CBD8C8'}}/></>}
  {children}</AbsoluteFill>;};
