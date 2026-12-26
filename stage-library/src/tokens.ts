
export const T={paper:'#FBF9F5',linen:'#F4F0E8',soot:'#1C1A18',graphite:'#5E5953',hairline:'#E3DDD3',sage:'#3F5244',sageL:'#6B8270',cream:'#F6F1E6',dark:'#181816',red:'#B04C3C'};
export const TIMES={subuh:{sky:'#E8D9C4',sun:'#D9A05B'},siang:{sky:'#FBF9F5',sun:'#E4C878'},sore:{sky:'#EFD3B8',sun:'#C97B4A'},malam:{sky:'#23211E',sun:'#F4F0E8'}} as const;
export type Format='landscape'|'portrait'; export type Surface='graphpaper'|'board'|'sky'|'plain-warm-paper'|'dark-plate'|'sky-plain'; export type TimeOfDay=keyof typeof TIMES;
export const SAFE={landscape:{x:96,y:44,captionTop:44,titleTop:190},portrait:{x:64,y:80,captionTop:80,titleTop:310}};
