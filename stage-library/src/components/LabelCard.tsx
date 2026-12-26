import React from 'react';import {VideoComponentProps,THEMES,STATE_COLOR,STATE_MARK,frameStyle} from './types';
export interface LabelCardProps extends VideoComponentProps{title:string;body?:string;icon?:string;badge?:string}
export const LabelCard:React.FC<LabelCardProps>=({theme='paper',state='idle',width=560,height=240,highlight,label,style,children,title,body,icon,badge})=>{const t=THEMES[theme];return <div style={{...frameStyle(theme,state,width,height,style),padding:'28px 28px 76px',outline:highlight?'6px solid #C48434':'none'}}>
<div style={{display:'flex',gap:18,alignItems:'flex-start'}}>{icon&&<div style={{fontSize:54,lineHeight:1}}>{icon}</div>}<div style={{flex:1}}><div style={{fontSize:36,fontWeight:900,lineHeight:1.15}}>{title}</div>{body&&<div style={{fontSize:27,color:t.muted,lineHeight:1.35,marginTop:10}}>{body}</div>}{children}</div>
<div style={{color:STATE_COLOR[state],fontSize:34,fontWeight:900}}>{STATE_MARK[state]}</div></div>
{(badge||label)&&<div style={{position:'absolute',left:28,bottom:22,background:t.accent,color:'#FBF9F5',padding:'7px 16px',fontSize:21,fontWeight:800,letterSpacing:2}}>{badge??label}</div>}</div>};
