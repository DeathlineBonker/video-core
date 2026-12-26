export type Viseme='rest'|'A'|'E'|'I'|'O'|'U'|'MBP'|'FV'|'SZ'|'L'|'R'|'teeth'|'tongue';
const map:Record<string,Viseme>={a:'A',e:'E',i:'I',o:'O',u:'U',m:'MBP',b:'MBP',p:'MBP',f:'FV',v:'FV',s:'SZ',z:'SZ',l:'L',r:'R',t:'teeth',d:'teeth',n:'teeth',k:'A',g:'A',h:'A',c:'SZ',j:'SZ',y:'I',w:'U',q:'O',x:'SZ'};
export function visemesForWord(word:string):Viseme[]{
 const clean=word.toLowerCase().replace(/[^a-z]/g,''); const out:Viseme[]=[];
 for(let i=0;i<clean.length;i++){
   if(clean.slice(i,i+2)==='ng'){out.push('A');i++;continue;}
   if(clean.slice(i,i+2)==='ny'){out.push('I');i++;continue;}
   out.push(map[clean[i]]||'E');
 }
 return out.length?out:['rest'];
}
export function visemeAt(word:string,progress:number):Viseme{
 const v=visemesForWord(word); return v[Math.min(v.length-1,Math.floor(progress*v.length))];
}
