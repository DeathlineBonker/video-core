import type React from 'react';
export type ComponentTheme='paper'|'dark'|'sage'|'board';
export type ComponentState='idle'|'active'|'success'|'warning'|'error'|'disabled';
/** Safe-zone role: focus must stay inside the safe zone (clamped, may sit
 * exactly at its edge — no double padding); supporting may extend into
 * the red zone and is not rigidly clamped. */
export type SafeZoneRole='focus'|'supporting';
export interface VideoComponentProps{theme?:ComponentTheme;state?:ComponentState;width?:number;height?:number;progress?:number;highlight?:string|number;label?:string;safeZoneRole?:SafeZoneRole;role?:SafeZoneRole;style?:React.CSSProperties;children?:React.ReactNode}
export const clamp01=(n=1)=>Math.max(0,Math.min(1,n));
export const THEMES:Record<ComponentTheme,{bg:string;panel:string;ink:string;muted:string;line:string;accent:string}>={paper:{bg:'#FBF9F5',panel:'#F4F0E8',ink:'#1C1A18',muted:'#5E5953',line:'#D8D0C2',accent:'#3F5244'},dark:{bg:'#181816',panel:'#24221F',ink:'#FBF9F5',muted:'#CFC7B8',line:'#45413A',accent:'#8FA895'},sage:{bg:'#3F5244',panel:'#FBF9F5',ink:'#1C1A18',muted:'#5E5953',line:'#2B3B30',accent:'#C97B4A'},board:{bg:'#20241F',panel:'#2A3029',ink:'#FBF9F5',muted:'#D8D0C2',line:'#4A554A',accent:'#E4C878'}};
export const STATE_COLOR:Record<ComponentState,string>={idle:'#8A8174',active:'#3F5244',success:'#4C7A57',warning:'#C48434',error:'#B04C3C',disabled:'#9A948A'};
export const STATE_MARK:Record<ComponentState,string>={idle:'○',active:'●',success:'✓',warning:'!',error:'×',disabled:'–'};
export const frameStyle=(theme:ComponentTheme,state:ComponentState,width:number,height:number,style?:React.CSSProperties):React.CSSProperties=>{const t=THEMES[theme];return{position:'relative',width,height,background:t.bg,color:t.ink,border:`4px solid ${state==='idle'?t.line:STATE_COLOR[state]}`,boxShadow:'12px 14px 0 rgba(28,26,24,.18)',overflow:'hidden',fontFamily:'Arial, sans-serif',opacity:state==='disabled'?.55:1,...style}};
export const PixelDots:React.FC<{color?:string}>=({color='#B04C3C'})=><span style={{display:'inline-flex',gap:6}}>{[color,'#C48434','#3F5244'].map(c=><span key={c} style={{width:14,height:14,background:c,display:'inline-block'}}/>)}</span>;
