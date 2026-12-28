
import React from 'react'; import {Composition} from 'remotion'; import {Proof} from './films/Proof'; import {IlhamSheet} from './films/IlhamSheet'; import {PrimitivesSheet} from './films/PrimitivesSheet'; import {ParetoProof} from './films/ParetoProof'; import {IsSheet} from './films/IsSheet'; import {CharactersSheet,CharactersExpressionsSheet} from './films/CharactersSheet'; import {ComponentsSheet,ComponentsProof} from './films/ComponentsSheet'; import {ChatBubbleProof,ChatBubbleSheet,LayoutPresetsSheet} from './films/ChatBubbleProof'; import {BinaryBackgroundProof} from './films/BinaryBackgroundProof'; import {SharedScene,SHARED_PROOF_CUE,sharedCueDurationInFrames} from './shared/SharedScene';
export const Root:React.FC=()=><>
 <Composition id="ProofLandscape" component={()=> <Proof format="landscape"/>} durationInFrames={450} fps={30} width={1920} height={1080}/>
 <Composition id="ProofPortrait" component={()=> <Proof format="portrait"/>} durationInFrames={450} fps={30} width={1080} height={1920}/>
 {(['A','B','C'] as const).map(m=><React.Fragment key={m}>
  <Composition id={`Mode${m}Landscape`} component={()=> <Proof format="landscape" mode={m}/>} durationInFrames={90} fps={30} width={1920} height={1080}/>
  <Composition id={`Mode${m}Portrait`} component={()=> <Proof format="portrait" mode={m}/>} durationInFrames={90} fps={30} width={1080} height={1920}/>
 </React.Fragment>)}
 <Composition id="PrimitivesSheet" component={PrimitivesSheet} durationInFrames={30} fps={30} width={1920} height={1080}/>
 <Composition id="IlhamSheet" component={IlhamSheet} durationInFrames={30} fps={30} width={1920} height={1400}/>
 <Composition id="IsSheet" component={IsSheet} durationInFrames={120} fps={30} width={1920} height={1080}/>
 <Composition id="CharactersSheet" component={CharactersSheet} durationInFrames={30} fps={30} width={1920} height={760}/>
 <Composition id="CharactersExpressionsSheet" component={CharactersExpressionsSheet} durationInFrames={30} fps={30} width={1920} height={1080}/>
 <Composition id="ParetoLandscape" component={()=> <ParetoProof format="landscape"/>} durationInFrames={360} fps={30} width={1920} height={1080}/>
 <Composition id="ParetoPortrait" component={()=> <ParetoProof format="portrait"/>} durationInFrames={360} fps={30} width={1080} height={1920}/>
 <Composition id="ComponentsSheet" component={ComponentsSheet} durationInFrames={30} fps={30} width={1920} height={1420}/>
 <Composition id="ComponentsProofLandscape" component={()=> <ComponentsProof format="landscape"/>} durationInFrames={90} fps={30} width={1920} height={1080}/>
 <Composition id="ComponentsProofPortrait" component={()=> <ComponentsProof format="portrait"/>} durationInFrames={90} fps={30} width={1080} height={1920}/>
 <Composition id="ChatBubbleSheet" component={ChatBubbleSheet} durationInFrames={30} fps={30} width={1920} height={1500}/>
 <Composition id="ChatBubbleLandscape" component={()=> <ChatBubbleProof format="landscape"/>} durationInFrames={90} fps={30} width={1920} height={1080}/>
 <Composition id="ChatBubblePortrait" component={()=> <ChatBubbleProof format="portrait"/>} durationInFrames={90} fps={30} width={1080} height={1920}/>
 <Composition id="LayoutCenterLandscape" component={()=> <ChatBubbleProof format="landscape" preset="center-minimal"/>} durationInFrames={90} fps={30} width={1920} height={1080}/>
 <Composition id="LayoutCenterPortrait" component={()=> <ChatBubbleProof format="portrait" preset="center-minimal"/>} durationInFrames={90} fps={30} width={1080} height={1920}/>
 <Composition id="LayoutPresetsSheet" component={LayoutPresetsSheet} durationInFrames={30} fps={30} width={1920} height={1500}/>
 <Composition id="BinaryBgLandscape" component={()=> <BinaryBackgroundProof format="landscape"/>} durationInFrames={90} fps={30} width={1920} height={1080}/>
 <Composition id="BinaryBgWarungLandscape" component={()=> <BinaryBackgroundProof format="landscape" place="warung"/>} durationInFrames={90} fps={30} width={1920} height={1080}/>
 <Composition id="BinaryBgPortrait" component={()=> <BinaryBackgroundProof format="portrait"/>} durationInFrames={90} fps={30} width={1080} height={1920}/>
 <Composition id="BinaryBgV3Landscape" component={()=> <BinaryBackgroundProof format="landscape" place="ruang-kerja-v3"/>} durationInFrames={90} fps={30} width={1920} height={1080}/>
 <Composition id="BinaryBgV3Portrait" component={()=> <BinaryBackgroundProof format="portrait" place="ruang-kerja-v3"/>} durationInFrames={90} fps={30} width={1080} height={1920}/>
 <Composition id="SharedSceneProof" component={SharedScene} defaultProps={{cue:SHARED_PROOF_CUE}} durationInFrames={90} fps={30} width={1080} height={1920} calculateMetadata={({props})=>({durationInFrames:sharedCueDurationInFrames(props.cue??SHARED_PROOF_CUE),fps:props.cue?.fps??30,width:props.cue?.width??1080,height:props.cue?.height??1920})}/>
</>;
