
import React from 'react'; import {T,SAFE,Format} from '../tokens';
export const Thread:React.FC<{from:[number,number];to:[number,number];progress?:number;packet?:number;format?:Format}>=({from,to,progress=1,packet,format='landscape'})=>{
 const mx=(from[0]+to[0])/2,my=Math.min(from[1],to[1])-140;
 const px=packet===undefined?null:(1-packet)**2*from[0]+2*(1-packet)*packet*mx+packet**2*to[0];
 const py=packet===undefined?null:(1-packet)**2*from[1]+2*(1-packet)*packet*my+packet**2*to[1];
 return <svg style={{position:'absolute',inset:0,width:'100%',height:'100%',overflow:'visible'}} viewBox={format==='portrait'?'0 0 1080 1920':'0 0 1920 1080'} preserveAspectRatio="none">
  <path d={`M${from[0]} ${from[1]} Q${mx} ${my} ${to[0]} ${to[1]}`} fill="none" stroke={T.sage} strokeWidth={7} strokeLinecap="round" strokeDasharray={1400} strokeDashoffset={1400*(1-progress)}/>
  {px!==null&&<g><rect x={px-34} y={py!-24} width={68} height={48} fill={T.cream} stroke={T.soot} strokeWidth={5}/><path d={`M${px-34} ${py!-24} L${px} ${py!+8} L${px+34} ${py!-24}`} fill="none" stroke={T.sage} strokeWidth={5}/></g>}</svg>;};
export const Caption:React.FC<{words:string[];activeIndex:number;format:Format}>=({words,activeIndex,format})=>{
 const start=Math.max(0,Math.min(activeIndex-2,words.length-5)); const visible=words.slice(start,start+5);
 return <div style={{position:'absolute',left:SAFE[format].x,right:SAFE[format].x,top:SAFE[format].captionTop,textAlign:'center',fontFamily:'Arial,Helvetica,sans-serif',fontSize:format==='portrait'?118:104,lineHeight:1.12,fontWeight:900,letterSpacing:-1}}>
  {visible.map((w,j)=>{const i=start+j;return <span key={i} style={{background:i===activeIndex?T.sage:'rgba(251,249,245,.92)',color:i===activeIndex?T.paper:T.soot,padding:'0 14px',boxDecorationBreak:'clone',WebkitBoxDecorationBreak:'clone'}}>{w} </span>;})}</div>;};
export const BottomBar:React.FC<{format:Format;progress?:number}>=({format,progress=0})=>
 <div style={{position:'absolute',left:0,right:0,bottom:0,height:format==='portrait'?92:72,background:T.sage,color:T.paper,display:'flex',alignItems:'center',justifyContent:'space-between',padding:format==='portrait'?'0 64px':'0 96px',fontFamily:'monospace',letterSpacing:4,fontSize:26,boxShadow:'0 -8px 0 rgba(28,26,24,.18)'}}>
  <span>SDQ · SELF DEV QUEST</span><span>{Math.round(progress*100)}%</span>
  <div style={{position:'absolute',left:0,bottom:0,height:8,width:`${progress*100}%`,background:T.cream}}/></div>;
export const Title:React.FC<{text:string;kicker?:string;format:Format}>=({text,kicker,format})=>
 <div style={{position:'absolute',left:SAFE[format].x,top:SAFE[format].titleTop,maxWidth:format==='portrait'?952:1050}}>
  {kicker&&<div style={{fontFamily:'monospace',letterSpacing:6,fontSize:28,color:T.sage}}>{kicker}</div>}
  <div style={{fontFamily:'"Cormorant Garamond",Georgia,serif',fontSize:format==='portrait'?72:68,lineHeight:.95,fontWeight:600}}>{text}</div></div>;
export const RawLayer:React.FC<{src?:string;treatment?:'pip'|'full'|'screen';blurZones?:{x:number;y:number;w:number;h:number}[];format:Format;label?:string}>=({src,treatment='pip',blurZones=[],format,label='JAMES · RAW'})=>{
 const box:React.CSSProperties=treatment==='full'?{inset:0}:treatment==='screen'?{left:'8%',top:'16%',width:'62%',height:'58%'}:{right:format==='portrait'?56:64,bottom:format==='portrait'?340:170,width:format==='portrait'?300:320,height:format==='portrait'?400:240};
 return <div style={{position:'absolute',...box,background:T.dark,border:`6px solid ${T.paper}`,boxShadow:'14px 16px 0 rgba(28,26,24,.25)',overflow:'hidden'}}>
  {src?<video src={src} style={{width:'100%',height:'100%',objectFit:'cover'}}/>:<div style={{height:'100%',display:'grid',placeItems:'center',color:T.paper,fontFamily:'monospace',letterSpacing:3,fontSize:28,textAlign:'center'}}>{label}<br/><span style={{fontSize:64}}>●</span></div>}
  {blurZones.map((z,i)=><div key={i} style={{position:'absolute',left:`${z.x}%`,top:`${z.y}%`,width:`${z.w}%`,height:`${z.h}%`,backdropFilter:'blur(18px)',background:'rgba(251,249,245,.35)'}}/>)}</div>;};

export const Continuous:React.FC<{progress:number;enter?:'pop'|'slide-left'|'slide-right'|'rise'|'none'|'paper-wipe'|'zoom-through';children:React.ReactNode;style?:React.CSSProperties}>=({progress,enter='pop',children,style})=>{
 const p=Math.max(0,Math.min(1,progress)); const ease=1-Math.pow(1-p,3);
 const tr=enter==='slide-left'?`translateX(${(1-ease)*-420}px)`:enter==='slide-right'?`translateX(${(1-ease)*420}px)`:enter==='rise'?`translateY(${(1-ease)*260}px)`:enter==='pop'?`scale(${.72+.28*ease}) rotate(${(1-ease)*-3}deg)`:'none';
 return <div style={{position:'absolute',opacity:p,transform:tr,...style}}>{children}</div>;};
export const ChangeArrow:React.FC<{progress:number;label?:string}>=({progress,label})=>(
 <div style={{position:'relative',width:300,height:90}}><div style={{position:'absolute',top:32,width:210*progress,height:26,background:T.sage}}/><div style={{position:'absolute',left:210*progress,top:8,width:0,height:0,borderTop:'38px solid transparent',borderBottom:'38px solid transparent',borderLeft:`64px solid ${T.sage}`,opacity:progress}}/>
 {label&&<div style={{position:'absolute',top:-42,left:0,fontFamily:'monospace',letterSpacing:3,fontSize:26}}>{label}</div>}</div>);

export const HighlightPulse:React.FC<{progress:number;children:React.ReactNode;style?:React.CSSProperties}>=({progress,children,style})=>{
 const pulse=1+Math.sin(progress*Math.PI*4)*.045; const ring=.55+.45*Math.sin(progress*Math.PI*2);
 return <div style={{position:'absolute',transform:`scale(${pulse})`,filter:`drop-shadow(0 0 ${18+22*ring}px rgba(63,82,68,.75))`,...style}}>{children}</div>;};
export const CountUp:React.FC<{progress:number;from?:number;to:number;suffix?:string;prefix?:string;style?:React.CSSProperties}>=({progress,from=0,to,suffix='',prefix='',style})=>{
 const e=1-Math.pow(1-Math.max(0,Math.min(1,progress)),3); const v=Math.round(from+(to-from)*e);
 return <div style={{position:'absolute',fontFamily:'Arial,Helvetica,sans-serif',fontWeight:900,fontSize:120,color:T.sage,...style}}>{prefix}{v.toLocaleString('id-ID')}{suffix}</div>;};
export const Camera:React.FC<{progress:number;fromScale?:number;toScale?:number;panX?:number;panY?:number;parallax?:number;children:React.ReactNode}>=({progress,fromScale=1,toScale=1.12,panX=0,panY=0,parallax=0,children})=>{
 const e=progress*progress*(3-2*progress); const scale=fromScale+(toScale-fromScale)*e;
 return <div style={{position:'absolute',inset:0,transform:`scale(${scale}) translate(${panX*e}px,${panY*e}px)`,transformOrigin:'50% 55%'}}>{children}{parallax!==0&&<div style={{position:'absolute',inset:0,pointerEvents:'none',background:'linear-gradient(180deg,transparent 62%,rgba(28,26,24,.10))',transform:`translateY(${parallax*e}px)`}}/>}</div>;};
export const PaperWipe:React.FC<{progress:number;children:React.ReactNode}>=({progress,children})=>{
 const p=Math.max(0,Math.min(1,progress));
 return <div style={{position:'absolute',inset:0,clipPath:`polygon(0 0,${p*112}% 0,${p*112-12}% 100%,0 100%)`}}>{children}<div style={{position:'absolute',top:0,bottom:0,left:`${p*112-6}%`,width:26,background:T.cream,transform:'skewX(-7deg)',boxShadow:'12px 0 0 rgba(28,26,24,.18)'}}/></div>;};
export const ZoomThrough:React.FC<{progress:number;children:React.ReactNode}>=({progress,children})=>{
 const p=Math.max(0,Math.min(1,progress)); const scale=.72+1.15*p*p; const opacity=p<.75?1:1-(p-.75)*4;
 return <div style={{position:'absolute',inset:0,transform:`scale(${scale})`,opacity,transformOrigin:'50% 50%'}}>{children}</div>;};
