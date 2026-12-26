import React from 'react';import {VideoComponentProps,THEMES,frameStyle} from './types';
export interface PhoneFrameProps extends VideoComponentProps{statusBar?:boolean;notch?:boolean}
export const PhoneFrame:React.FC<PhoneFrameProps>=({theme='paper',state='idle',width=380,height=760,label,style,children,statusBar=true,notch=true})=>{const t=THEMES[theme];return <div style={{...frameStyle(theme,state,width,height,style),border:`12px solid #1C1A18`,borderRadius:48}}>
{statusBar&&<div style={{height:52,display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 28px',fontSize:21,fontWeight:700}}><span>09:41</span>{notch&&<span style={{width:110,height:28,background:'#1C1A18',borderRadius:16}}/>}<span>5G ▰▰▰</span></div>}
<div style={{padding:26,fontSize:30,lineHeight:1.35}}>{label&&<div style={{fontSize:19,letterSpacing:3,color:t.muted}}>{label}</div>}{children??<><div style={{fontFamily:'Georgia,serif',fontSize:46,fontWeight:700}}>Aplikasi</div><p style={{color:t.muted}}>Isi layar ponsel.</p></>}</div>
<div style={{position:'absolute',left:'35%',right:'35%',bottom:14,height:7,borderRadius:7,background:t.ink}}/></div>};
