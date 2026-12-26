import React from 'react'; import {Stage} from '../paper/Stage'; import {Thing,Shape} from '../paper/Thing'; import {Thread,Continuous,BottomBar} from '../motion'; import {IlhamActor} from '../characters/IlhamActor';
const shapes:Shape[]=['envelope','cloud','document','screen','house','tree','key','lock','chart','loop','path','compare'];
export const PrimitivesSheet:React.FC=()=><Stage format="landscape" surface="graphpaper" timeOfDay="sore" location="plain">
 <div style={{position:'absolute',left:80,top:36,fontFamily:'Arial',fontWeight:900,fontSize:54}}>Primitif paper-cut · studio sore</div>
 {shapes.map((s,i)=><Continuous key={s} progress={1} enter="pop" style={{left:90+(i%6)*300,top:150+Math.floor(i/6)*360,transform:'scale(.72)',transformOrigin:'top left'}}><Thing shape={s} label={s.toUpperCase()} state={1}/></Continuous>)}
 <Thread from={[1620,760]} to={[980,760]} progress={1} packet={.55}/>
 <IlhamActor pose="pointRight" expression="confident" viseme="A" height={360} style={{left:1560,bottom:90}}/>
 <BottomBar format="landscape" progress={1}/>
</Stage>;
