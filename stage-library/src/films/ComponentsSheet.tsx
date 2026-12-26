import React from 'react';import {AbsoluteFill} from 'remotion';
import {Stage} from '../paper/Stage';import {Caption,BottomBar} from '../motion';import {IlhamActor} from '../characters/IlhamActor';
import {BrowserWindow,Terminal,CodeEditor,PhoneFrame,VideoFrame,Chart,DiagramNode,Arrow,LabelCard} from '../components';
const browser=<BrowserWindow width={650} height={430} url="sdq.example/mulai" title="Mulai dari sini" highlight="cta" state="active"/>;
const terminal=<Terminal width={650} height={330} highlight={2} lines={[{text:'npm run build',kind:'cmd'},{text:'compiling components…',kind:'out'},{text:'build selesai',kind:'ok'}]}/>;
const code=<CodeEditor width={650} height={360} filename="scene.tsx" highlightLines={[1]} code={['<BrowserWindow','  state="active"','  highlight="cta"','/>']}/>;
const chart=<Chart width={620} height={420} label="Progress" unit="%" highlight={1} data={[{label:'Ide',value:40},{label:'Build',value:85},{label:'Publish',value:60}]}/>;
const diagram=<div style={{display:'flex',alignItems:'center',gap:8}}><DiagramNode width={230} height={180} icon="✉" title="Pesan" subtitle="masuk" state="success"/><Arrow width={150} height={80} from={[5,40]} to={[140,40]} packet label="kirim"/><DiagramNode width={230} height={180} icon="☁" title="Cloud" subtitle="proses" state="active" highlight="cloud"/></div>;
export const ComponentsSheet:React.FC=()=><AbsoluteFill style={{background:'#FBF9F5',fontFamily:'Arial',color:'#1C1A18',padding:34}}>
<div style={{fontSize:36,fontWeight:900,letterSpacing:2}}>VIDEOCORE COMPONENTS · BATCH 1</div>
<div style={{display:'flex',gap:26,marginTop:22}}>{browser}<div style={{display:'flex',flexDirection:'column',gap:22}}>{terminal}{code}</div><PhoneFrame width={300} height={760} label="REELS"><div style={{fontFamily:'Georgia,serif',fontSize:42,fontWeight:700}}>Halo, Ilham</div><p style={{color:'#5E5953'}}>SDQ adalah brand-nya.</p></PhoneFrame></div>
<div style={{display:'flex',gap:26,marginTop:26,alignItems:'flex-start'}}>{chart}<div style={{display:'flex',flexDirection:'column',gap:22}}>{diagram}<LabelCard width={620} height={190} icon="✓" title="Siap dipakai ulang" body="Satu kontrak parameter untuk semua component." badge="BATCH 1" state="success"/></div><VideoFrame width={430} height={300} treatment="screen" blurZones={[{x:55,y:58,w:36,h:24}]}/></div>
</AbsoluteFill>;
export const ComponentsProof:React.FC<{format:'landscape'|'portrait'}>=({format})=>{const P=format==='portrait';const words='Browser terminal dan chart jadi satu'.split(' ');
return <Stage format={format} surface="plain-warm-paper"><Caption format={format} words={words} activeIndex={2}/>
<div style={{position:'absolute',left:P?320:560,top:P?560:210,display:'flex',flexDirection:'column',gap:28}}>
<BrowserWindow width={P?700:900} height={P?480:420} url="sdq.example" title="Component reusable" highlight="cta" state="active"/>
{P?<Chart width={700} height={430} label="Progress" unit="%" highlight={1} data={[{label:'Ide',value:40},{label:'Build',value:85},{label:'Publish',value:60}]}/>:<Terminal width={900} height={270} highlight={2} lines={[{text:'npm run check',kind:'cmd'},{text:'components ready',kind:'ok'}]}/>}
</div><IlhamActor pose="pointRight" expression="confident" viseme="A" height={P?490:406} style={{left:P?24:48,bottom:P?340:170}}/><BottomBar format={format} progress={.72}/></Stage>};
