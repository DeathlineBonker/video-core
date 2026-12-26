import React from 'react'; import {AbsoluteFill,Audio,Img,Sequence,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';
import {Stage} from '../paper/Stage'; import {Thing} from '../paper/Thing'; import {IlhamActor} from '../characters/IlhamActor';
import {Caption,BottomBar,HighlightPulse,CountUp,Camera,PaperWipe,ZoomThrough,Thread} from '../motion'; import {Format} from '../tokens';
export const ParetoProof:React.FC<{format:Format}>=({format})=>{
 const f=useCurrentFrame(); const {durationInFrames}=useVideoConfig(); const P=format==='portrait';
 const words='Tiga langkah jelas lalu cerita berjalan di kebun'.split(' '); const active=Math.min(words.length-1,Math.floor(f/durationInFrames*words.length));
 const story=f>=180; const lp=Math.min(1,Math.max(0,(f-30)/90)); const wipe=Math.min(1,Math.max(0,(f-165)/30));
 const cx=P?430:900, cy=P?820:430;
 return <AbsoluteFill>
  <Sequence from={0} durationInFrames={195}><Stage format={format} surface="plain-warm-paper">
   <Caption format={format} words={words} activeIndex={active}/>
   <Thing shape="number-badge" value={3} style={{left:P?120:620,top:cy-260}}/>
   <HighlightPulse progress={f/90} style={{left:cx,top:cy-80}}><Thing shape="document" label="LANGKAH" style={{left:0,top:0}}/></HighlightPulse>
   <Thing shape="check" style={{left:P?760:1320,top:cy-180}}/>
   <Thing shape="label-card" label="JELAS" style={{left:P?560:1180,top:cy+260}}/>
   <Thing shape="progress-bar" value={(1-Math.pow(1-lp,3))*100} style={{left:P?300:760,top:cy+430}}/>
   <CountUp progress={lp} to={100} suffix="%" style={{left:P?700:1450,top:cy+360,fontSize:84}}/>
   <IlhamActor pose="pointRight" expression="confident" viseme="A" height={P?490:406} style={{left:P?24:48,bottom:P?340:170}}/>
   <BottomBar format={format} progress={f/durationInFrames}/>
  </Stage></Sequence>
  {story&&<PaperWipe progress={wipe}><Stage format={format} surface="sky-plain">
   <Camera progress={Math.min(1,(f-180)/180)} fromScale={1.02} toScale={1.14} panX={-36} parallax={18}>
    <Img src={staticFile('backgrounds/kebun.png')} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover'}}/>
   </Camera>
   <Caption format={format} words={words} activeIndex={active}/>
   <Thread format={format} from={P?[250,1390]:[330,820]} to={P?[700,900]:[1250,520]} progress={Math.min(1,(f-190)/60)} packet={Math.min(1,Math.max(0,(f-220)/90))}/>
   <Thing shape="map-pin" label="KEBUN" style={{left:P?620:1180,top:P?760:400}}/>
   <IlhamActor pose="walk" expression="smile" viseme="rest" height={P?490:406} style={{left:P?24:48,bottom:P?340:170}}/>
   <BottomBar format={format} progress={f/durationInFrames}/>
  </Stage></PaperWipe>}
  <Sequence from={165} durationInFrames={30}><Audio src={staticFile('sfx/whoosh.wav')}/></Sequence>
  <Sequence from={300} durationInFrames={30}><Audio src={staticFile('sfx/done.wav')}/></Sequence>
 </AbsoluteFill>;};
