import React from 'react';
import {Img,staticFile,useCurrentFrame} from 'remotion';
import type {CharacterActorProps,CharacterExpression,CharacterPose,Viseme} from './types';
export type SdqPose=CharacterPose;
export type SdqExpression=CharacterExpression;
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
export interface SdqActorProps extends CharacterActorProps {outfit?:SdqOutfit;headVariant?:SdqHeadVariant}
/** gaze/intensity are accepted for contract compatibility; saved sprites are not redrawn. */
export const SdqActor:React.FC<SdqActorProps>=({pose='idle',expression='smile',viseme='rest',outfit='sage-tee-cargo',headVariant='backward-cap',height=720,style,blink:blinkProp})=>{
 const f=useCurrentFrame();
 const blink=blinkProp ?? (f%96)>91;
 const width=height*144/240;
 const layer:React.CSSProperties={position:'absolute',left:0,top:0,width,height,imageRendering:'pixelated'};
 return <div style={{position:'absolute',width,height,...style}}>
  <Img src={staticFile(`sdq/variants/body-${outfit}-${headVariant}-${pose}.png`)} style={layer}/>
  <Img src={staticFile(`sdq/face-${expression}-${blink?'blink':viseme}.png`)} style={layer}/>
 </div>;
};
