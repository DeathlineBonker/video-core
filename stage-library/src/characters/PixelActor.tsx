
import React from 'react'; import {Img,staticFile,useCurrentFrame} from 'remotion';
export type Pose='idle'|'wave'|'point'|'explain'|'think'|'celebrate'|'pull'|'walk'|'sit';
export type Expression='smile'|'focus'|'think'|'laugh'|'wow'|'sad'|'angry'|'confused'|'proud'|'tired';
export const PixelActor:React.FC<{character?:string;pose?:Pose;expression?:Expression;height?:number;style?:React.CSSProperties;bob?:boolean}>=({character='sdq',pose='idle',expression='smile',height=720,style,bob=true})=>{
 const f=useCurrentFrame(); const y=bob?Math.round(Math.sin(f/6))*6:0;
 return <Img src={staticFile(`sprites/${character}-${pose}-${expression}.png`)} style={{position:'absolute',height,width:height*144/240,imageRendering:'pixelated',transform:`translateY(${y}px)`,filter:'drop-shadow(14px 16px 0 rgba(28,26,24,.18))',...style}}/>;};
