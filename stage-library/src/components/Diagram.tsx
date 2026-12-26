import React from 'react';import {VideoComponentProps,THEMES,STATE_COLOR,STATE_MARK,frameStyle,clamp01} from './types';
export interface DiagramNodeProps extends VideoComponentProps{icon?:string;title:string;subtitle?:string}
export const DiagramNode:React.FC<DiagramNodeProps>=({theme='paper',state='idle',width=300,height=190,highlight,label,style,icon='◆',title,subtitle})=>{const t=THEMES[theme];return <div style={{...frameStyle(theme,state,width,height,style),padding:24,textAlign:'center',outline:highlight?'6px solid #C48434':'none'}}>
<div style={{fontSize:52,lineHeight:1}}>{icon}</div><div style={{fontSize:32,fontWeight:900,marginTop:10}}>{title}</div>{subtitle&&<div style={{fontSize:23,color:t.muted,marginTop:6}}>{subtitle}</div>}
<div style={{position:'absolute',top:12,right:16,color:STATE_COLOR[state],fontSize:28,fontWeight:900}}>{STATE_MARK[state]}</div>{label&&<div style={{fontSize:18,letterSpacing:2,color:t.muted}}>{label}</div>}</div>};
export interface ArrowProps extends Omit<VideoComponentProps,'children'>{from:[number,number];to:[number,number];packet?:boolean}
export const Arrow:React.FC<ArrowProps>=({theme='paper',state='active',width=500,height=220,progress=1,label,style,from,to,packet=false})=>{const t=THEMES[theme];const p=clamp01(progress);const x=from[0]+(to[0]-from[0])*p;const y=from[1]+(to[1]-from[1])*p;const ang=Math.atan2(to[1]-from[1],to[0]-from[0])*180/Math.PI;return <svg width={width} height={height} style={{overflow:'visible',...style}}>
<line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke={t.line} strokeWidth="10"/><line x1={from[0]} y1={from[1]} x2={x} y2={y} stroke={STATE_COLOR[state]} strokeWidth="10"/>
<g transform={`translate(${x} ${y}) rotate(${ang})`}><polygon points="0,0 -28,-16 -28,16" fill={STATE_COLOR[state]}/></g>
{packet&&<rect x={x-14} y={y-14} width="28" height="28" fill="#C48434" stroke="#1C1A18" strokeWidth="4"/>}
{label&&<text x={(from[0]+to[0])/2} y={(from[1]+to[1])/2-22} textAnchor="middle" fontSize="26" fontWeight="bold" fill={t.ink}>{label}</text>}</svg>};
