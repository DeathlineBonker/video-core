import React from 'react';
import {Img,staticFile,useCurrentFrame} from 'remotion';
import type {Viseme} from './viseme';
export type SdqPose='idle'|'talk'|'wave'|'pointRight'|'pointLeft'|'pointUp'|'pointDown'|'explain'|'think'|'celebrate'|'pull'|'hold'|'count'|'reject'|'approve'|'walk'|'sit'|'surprised'|'open'|'close';
export type SdqExpression='neutral'|'smile'|'focus'|'confused'|'surprised'|'sad'|'angry'|'proud'|'tired'|'curious'|'confident'|'doubtful'|'laugh';
export type SdqOutfit='sage-tee-cargo'|'hoodie-jeans'|'cream-overshirt'|'rust-bomber'|'navy-work-shirt'|'batik'|'denim-jacket'|'blazer-formal';
export type SdqHeadVariant='sage-baseball-sdq'|'black-snapback'|'cream-dad-cap'|'backward-cap'|'trucker-cap'|'five-panel'|'bucket-hat'|'rust-corduroy'|'hair8-shaggy';
export const SDQ_POSES:SdqPose[]=['idle','talk','wave','pointRight','pointLeft','pointUp','pointDown','explain','think','celebrate','pull','hold','count','reject','approve','walk','sit','surprised','open','close'];
export const SDQ_EXPRESSIONS:SdqExpression[]=['neutral','smile','focus','confused','surprised','sad','angry','proud','tired','curious','confident','doubtful','laugh'];
export const SDQ_OUTFITS:SdqOutfit[]=['sage-tee-cargo','hoodie-jeans','cream-overshirt','rust-bomber','navy-work-shirt','batik','denim-jacket','blazer-formal'];
export const SDQ_HEAD_VARIANTS:SdqHeadVariant[]=['sage-baseball-sdq','black-snapback','cream-dad-cap','backward-cap','trucker-cap','five-panel','bucket-hat','rust-corduroy','hair8-shaggy'];
/**
 * Saved pixel-art SDQ character (144x240 grid).
 * Body layer = outfit x headVariant x pose (8x9x20=1440 sprites,
 * scripts/generate_sdq_variants.py); sleeves follow pose arm joints.
 * Face layer = expression x viseme (182 sprites) shared on top,
 * so every outfit/cap follows every pose/expression/viseme.
 */
export const SdqActor:React.FC<{pose?:SdqPose;expression?:SdqExpression;viseme?:Viseme;outfit?:SdqOutfit;headVariant?:SdqHeadVariant;height?:number;style?:React.CSSProperties;gaze?:[number,number];intensity?:number}>=({pose='idle',expression='smile',viseme='rest',outfit='sage-tee-cargo',headVariant='backward-cap',height=720,style})=>{
 const f=useCurrentFrame();
 const blink=(f%96)>91;
 const width=height*144/240;
 const layer:React.CSSProperties={position:'absolute',left:0,top:0,width,height,imageRendering:'pixelated'};
 return <div style={{position:'absolute',width,height,...style}}>
  <Img src={staticFile(`sdq/variants/body-${outfit}-${headVariant}-${pose}.png`)} style={layer}/>
  <Img src={staticFile(`sdq/face-${expression}-${blink?'blink':viseme}.png`)} style={layer}/>
 </div>;
};
