import React from 'react';
import {Img,staticFile,useCurrentFrame} from 'remotion';
import type {CharacterActorProps,CharacterExpression,CharacterPose,Viseme} from './types';
export type IlhamPose=CharacterPose;
export type IlhamExpression=CharacterExpression;
export type IlhamOutfit='sage-tee-cargo'|'hoodie-jeans'|'cream-overshirt'|'rust-bomber'|'navy-work-shirt'|'batik'|'denim-jacket'|'blazer-formal';
export type IlhamHeadVariant='sage-baseball-sdq'|'black-snapback'|'cream-dad-cap'|'backward-cap'|'trucker-cap'|'five-panel'|'bucket-hat'|'rust-corduroy'|'hair8-shaggy';
export const ILHAM_POSES:IlhamPose[]=['idle','talk','wave','pointRight','pointLeft','pointUp','pointDown','explain','think','celebrate','pull','hold','count','reject','approve','walk','sit','surprised','open','close'];
export const ILHAM_EXPRESSIONS:IlhamExpression[]=['neutral','smile','focus','confused','surprised','sad','angry','proud','tired','curious','confident','doubtful','laugh'];
export const ILHAM_OUTFITS:IlhamOutfit[]=['sage-tee-cargo','hoodie-jeans','cream-overshirt','rust-bomber','navy-work-shirt','batik','denim-jacket','blazer-formal'];
export const ILHAM_HEAD_VARIANTS:IlhamHeadVariant[]=['sage-baseball-sdq','black-snapback','cream-dad-cap','backward-cap','trucker-cap','five-panel','bucket-hat','rust-corduroy','hair8-shaggy'];
/**
 * Ilham — the person; SDQ is his brand (shirt text stays SDQ). Saved pixel-art character (144x240 grid).
 * Body layer = outfit x headVariant x pose (8x9x20=1440 sprites,
 * scripts/generate_sdq_variants.py); sleeves follow pose arm joints.
 * Face layer = expression x viseme (182 sprites) shared on top,
 * so every outfit/cap follows every pose/expression/viseme.
 */
export interface IlhamActorProps extends CharacterActorProps {outfit?:IlhamOutfit;headVariant?:IlhamHeadVariant}
/** gaze/intensity are accepted for contract compatibility; saved sprites are not redrawn. */
export const IlhamActor:React.FC<IlhamActorProps>=({pose='idle',expression='smile',viseme='rest',outfit='sage-tee-cargo',headVariant='backward-cap',height=720,style,blink:blinkProp})=>{
 const f=useCurrentFrame();
 const blink=blinkProp ?? (f%96)>91;
 const width=height*144/240;
 const layer:React.CSSProperties={position:'absolute',left:0,top:0,width,height,imageRendering:'pixelated'};
 return <div style={{position:'absolute',width,height,...style}}>
  <Img src={staticFile(`sdq/variants/body-${outfit}-${headVariant}-${pose}.png`)} style={layer}/>
  <Img src={staticFile(`sdq/face-${expression}-${blink?'blink':viseme}.png`)} style={layer}/>
 </div>;
};

/** Deprecated aliases: SDQ is the brand, Ilham is the person. */
export type SdqPose=IlhamPose; export type SdqExpression=IlhamExpression;
export type SdqOutfit=IlhamOutfit; export type SdqHeadVariant=IlhamHeadVariant;
export type SdqActorProps=IlhamActorProps;
export const SDQ_POSES=ILHAM_POSES; export const SDQ_EXPRESSIONS=ILHAM_EXPRESSIONS;
export const SDQ_OUTFITS=ILHAM_OUTFITS; export const SDQ_HEAD_VARIANTS=ILHAM_HEAD_VARIANTS;
export const SdqActor=IlhamActor;
