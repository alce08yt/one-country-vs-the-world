import React from 'react';
import {AbsoluteFill,Easing} from 'remotion';
import {K,lerp,rnd} from './util';
/* surprise FAKE_ENDING: the end card plays, freezes, long fingers push through the middle and tear it in two.
   Put it on top of the boss scene. card(u) draws the fake end card; times are seconds since the fight started. */
const EDGE=Array.from({length:23},(_,i)=>500+(i%2?1:-1)*(16+rnd(i+5)*42)+Math.sin(i*.7)*30);
export const FakeEnd:React.FC<{u:number;freeze:number;poke:number;tear:number;skin:string;card:(u:number)=>any}>=({u,freeze,poke,tear,skin,card})=>{const k=lerp(u,tear,tear+.62,0,1,Easing.in(Easing.quad));if(k>=1)return null;
 const fr=u>=freeze,c=card(Math.min(u,freeze)),gap=lerp(u,poke,poke+.18,0,46)+lerp(u,tear-.3,tear,0,60)+Math.max(0,lerp(u,poke,tear))*Math.sin(u*46)*5,j=fr?Math.floor(u*24):0,H=1920/22;
 const side=(d:number)=>{const pts=EDGE.map((x,i)=>`${(x/10.8).toFixed(2)}% ${(i*H/19.2).toFixed(2)}%`);return <AbsoluteFill key={d} style={{transform:`translate(${d*(gap*.5+k*760)+(fr?(rnd(j)-.5)*7:0)}px,${k*k*320}px) rotate(${d*k*20}deg)`,transformOrigin:d<0?'0% 100%':'100% 100%'}}>
  <AbsoluteFill style={{clipPath:`polygon(${d<0?'0% 0%':'100% 0%'},${pts.join(',')},${d<0?'0% 100%':'100% 100%'})`}}><AbsoluteFill style={{filter:fr?'saturate(.35) contrast(1.15) brightness(.86)':undefined}}>{c}</AbsoluteFill>
   {fr&&[0,1,2,3].map(i=><div key={i} style={{position:'absolute',left:0,right:0,top:`${rnd(j+i*7)*96}%`,height:8+rnd(j+i)*44,background:i%2?'#fff':'#ff2b3d',opacity:.16}}/>)}</AbsoluteFill>
  {gap>1&&<svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0}}><path d={`M${EDGE.map((x,i)=>`${x},${i*H}`).join(' L')}`} fill="none" stroke={K} strokeWidth={15}/><path d={`M${EDGE.map((x,i)=>`${x+d*7},${i*H}`).join(' L')}`} fill="none" stroke="#fff" strokeWidth={8}/>
   {[0,1,2,3].map(i=>{const y=(d<0?760:900)+i*62,q=lerp(u,poke+i*.05,poke+.2+i*.05),x=500,l=(150-Math.abs(i-1.4)*24)*q;return q<=0?null:<g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${x-d*46},${y+10} L${x+d*l*.5},${y-20} L${x+d*l},${y+16}`} stroke={K} strokeWidth={48}/><path d={`M${x-d*46},${y+10} L${x+d*l*.5},${y-20} L${x+d*l},${y+16}`} stroke={skin} strokeWidth={32}/><path d={`M${x+d*l*.42},${y-26} l${d*20},6`} stroke={K} strokeWidth={5}/><path d={`M${x+d*(l-6)},${y+2} L${x+d*(l+44)},${y+34} L${x+d*(l-2)},${y+32}Z`} fill="#efe4c4" stroke={K} strokeWidth={6}/></g>})}</svg>}</AbsoluteFill>};
 return <AbsoluteFill>{side(-1)}{side(1)}</AbsoluteFill>};
