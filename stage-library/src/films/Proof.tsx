import React from 'react'; import {Audio,staticFile,spring,useCurrentFrame,useVideoConfig} from 'remotion';
import {Stage} from '../paper/Stage'; import {Thing} from '../paper/Thing';
import {IlhamActor,IlhamPose,IlhamExpression} from '../characters/IlhamActor'; import {visemeAt} from '../characters/viseme';
import {Thread,Caption,RawLayer,BottomBar} from '../motion'; import {Format} from '../tokens';
const WORDS='Lihat pesan ini berjalan lewat benang sage masuk wadah lalu terhubung ke awan Gratis!'.split(' ');
const BEATS:{pose:IlhamPose;expr:IlhamExpression}[]=[
 {pose:'pointRight',expr:'curious'},{pose:'hold',expr:'smile'},{pose:'explain',expr:'confident'},
 {pose:'walk',expr:'focus'},{pose:'pull',expr:'focus'},{pose:'pull',expr:'proud'},
 {pose:'pointUp',expr:'smile'},{pose:'open',expr:'surprised'},{pose:'hold',expr:'confident'},
 {pose:'pointRight',expr:'curious'},{pose:'explain',expr:'confident'},{pose:'pointUp',expr:'proud'},
 {pose:'pointUp',expr:'smile'},{pose:'celebrate',expr:'laugh'}];
export const Proof:React.FC<{format:Format;mode?:'A'|'B'|'C'}>=({format,mode='C'})=>{
 const f=useCurrentFrame(); const {fps,durationInFrames}=useVideoConfig(); const P=format==='portrait';
 const total=durationInFrames/fps; const t=f/fps;
 const wordDur=total/WORDS.length; const active=Math.min(WORDS.length-1,Math.floor(t/wordDur));
 const wordProgress=(t-active*wordDur)/wordDur;
 const viseme=wordProgress>0.92?'rest':visemeAt(WORDS[active],wordProgress);
 const beat=BEATS[active]; const pop=spring({frame:f%45,fps,config:{damping:14,stiffness:120}});
 const floorH=P?340:170; const actorH=P?490:406; const propY=P?760:430;
 return <Stage format={format} surface={active>=10?'sky':'graphpaper'} timeOfDay={active>=13?'sore':'siang'}>
  <Audio src={staticFile('sfx/pop.wav')} startFrom={0}/>
  <Caption format={format} words={WORDS} activeIndex={active}/>
  <div style={{position:'absolute',left:0,right:0,bottom:0,height:floorH,background:'repeating-linear-gradient(90deg,#EFE7D8 0 72px,#E6DAC6 72px 78px)',borderTop:'10px solid #3F5244',boxShadow:'0 -14px 0 rgba(28,26,24,.14)'}}/>
  {active>=1&&active<=2&&<Thing shape="envelope" label="PESAN" state={pop} style={{left:P?430:900,top:propY}}/>}
  {active>=3&&active<=6&&<><Thread format={format} from={P?[250,1390]:[330,820]} to={P?[620,880]:[1080,540]} progress={Math.min(1,(active-2)/2)} packet={Math.max(0,Math.min(1,(active-3+wordProgress)/3))}/>
   <Thing shape="envelope" label="PESAN" state={pop} style={{left:P?470:1020,top:propY}} /></>}
  {active>=7&&active<=9&&<Thing shape="container" label="WADAH" state={pop} style={{left:P?430:900,top:propY}}/>}
  {active>=10&&<><Thread format={format} from={P?[250,1390]:[330,820]} to={P?[620,880]:[1080,540]} progress={1} packet={Math.min(1,(active-9+wordProgress)/3)}/>
   <Thing shape="cloud" label="AWAN" state={pop} style={{left:P?430:900,top:propY}} /></>}
  {mode!=='A'&&<IlhamActor pose={beat.pose} expression={beat.expr} viseme={viseme} height={actorH} style={{left:P?24:48,bottom:floorH}}/>}
  {mode!=='B'&&<RawLayer format={format} treatment={mode==='A'?'full':'pip'} blurZones={[{x:8,y:72,w:42,h:16}]}/>}
  <BottomBar format={format} progress={f/durationInFrames}/>
 </Stage>;};
