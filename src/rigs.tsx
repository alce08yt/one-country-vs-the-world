import React from 'react';
import {K,ik,P} from './util';
import {SilbonFace,KuchiFace,KuchiHair,Scissors,Face} from './busts';
const O={stroke:K,strokeWidth:8,strokeLinejoin:'round' as const,strokeLinecap:'round' as const};
const L=(p:P[])=>'M'+p.map(q=>q.map(v=>v.toFixed(1)).join(',')).join(' L');
export const Limb:React.FC<{a:P;j:P;b:P;w1:number;w2:number;c1:string;c2:string;s1:string;s2:string}>=({a,j,b,w1,w2,c1,c2,s1,s2})=>{const s={fill:'none',strokeLinecap:'round' as const};const off=(p:P,d:number):P=>[p[0]-d,p[1]+d*.4];
 return <g {...s}><path d={L([a,j])} stroke={K} strokeWidth={w1+15}/><path d={L([j,b])} stroke={K} strokeWidth={w2+15}/><path d={L([j,b])} stroke={c2} strokeWidth={w2}/><path d={L([off(j,w2*.24),off(b,w2*.24)])} stroke={s2} strokeWidth={w2*.45}/><path d={L([a,j])} stroke={c1} strokeWidth={w1}/><path d={L([off(a,w1*.24),off(j,w1*.24)])} stroke={s1} strokeWidth={w1*.45}/></g>};
export const Hand:React.FC<{p:P;ang:number;open:number;c:string;s?:number;len?:number}>=({p,ang,open,c,s=1,len=48})=><g transform={`translate(${p[0]},${p[1]}) rotate(${ang}) scale(${s})`} strokeLinecap="round" fill="none">
 {[0,1].map(k=><g key={k} stroke={k?c:K} strokeWidth={k?10:23}>{[-28,-9,10,29].map((r,i)=>{const a=(r*open)*Math.PI/180,l=len*(i%3?1.08:.92),bx=Math.cos(a)*l*.55,by=Math.sin(a)*l*.55+(i-1.5)*7;return <path key={i} d={`M8,${(i-1.5)*8} L${bx+8},${by} L${bx+8+Math.cos(a+(1-open)*1.9)*l*.55},${by+Math.sin(a+(1-open)*1.9)*l*.55}`}/>})}<path d={`M4,-12 L${22},${-22-open*14}`}/></g>)}<circle r={16} fill={c} stroke={K} strokeWidth={7}/><circle r={12} cx={2} fill={c}/></g>;
export const Bone:React.FC<{x:number;y:number;r:number;l?:number}>=({x,y,r,l=70})=><g transform={`translate(${x},${y}) rotate(${r})`}><path d={`M0,${l} V0`} stroke={K} strokeWidth={27} strokeLinecap="round"/>{[-9,9].map(k=><circle key={k} cx={k} cy={-3} r={12.5} fill="#ece1c6" {...O} strokeWidth={6}/>)}<path d={`M0,${l} V0`} stroke="#ece1c6" strokeWidth={14}/><path d={`M-4,${l} V6`} stroke="#a8977a" strokeWidth={4}/></g>;

/* sack over the shoulder, neck at 0,0 and body hanging down-left */
export const ShoulderSack:React.FC<{swing:number;full:number;kick:number}>=({swing,full,kick})=><g transform={`rotate(${swing})`}>
 <Bone x={-26} y={-56} r={-22}/><Bone x={6} y={-72} r={4}/><Bone x={32} y={-48} r={28} l={50}/>
 <path d={`M-34,-8 C-60,20 ${-130-full*46},70 ${-146-full*56-kick*20},170 C${-150-full*50},${270+full*36} ${-70},${306+full*42} ${8},${290+full*40} C${90+full*26},${276+full*30} ${96+full*34+kick*8},150 ${74+full*22},84 C62,40 44,18 36,-8Z`} fill="#94703f" {...O} strokeWidth={10}/>
 <path d={`M-34,-8 C-60,20 ${-130-full*46},70 ${-146-full*56-kick*20},170 C${-150-full*50},${270+full*36} ${-70},${306+full*42} ${-10},${291+full*40} C${-90},200 -70,60 -8,-4Z`} fill="#4c3726" opacity={.75}/>
 <path d="M-40,-10 Q0,12 42,-12" fill="none" stroke={K} strokeWidth={24} strokeLinecap="round"/><path d="M-40,-10 Q0,12 42,-12" fill="none" stroke="#c9ad74" strokeWidth={11} strokeLinecap="round"/>
 <g transform="translate(-14,150) rotate(-8)"><path d="M0,0 h66 v58 h-66Z" fill="#8e1f28" {...O} strokeWidth={6}/><path d="M-8,10 l16,2 M-8,44 l16,0 M58,8 l16,-2 M58,46 l16,2 M20,-7 v14 M46,51 v14" stroke="#e0c78f" strokeWidth={5}/></g>
 <path d="M34,40 Q62,90 66,150" stroke="#c9a567" strokeWidth={7} fill="none" strokeLinecap="round"/></g>;

/* open sack: mouth centre at 0,0 facing right, body trailing to the left */
export const OpenSackBack:React.FC<{o:number}>=({o})=><g><path d={`M0,${-150*o-20} C-90,${-160*o-30} -250,-130 -290,10 C-300,110 -220,170 -120,160 C-60,160 -20,${150*o+20} 0,${150*o+20}Z`} fill="#94703f" {...O} strokeWidth={11}/>
 <path d={`M0,${150*o+20} C-20,${150*o+20} -60,160 -120,160 C-220,170 -300,110 -290,10 C-250,90 -120,96 0,${90*o+10}Z`} fill="#4c3726" opacity={.75}/><path d={`M-40,${-140*o-16} C-120,-130 -210,-90 -240,-20`} stroke="#c9a567" strokeWidth={8} fill="none" strokeLinecap="round"/>
 <g transform="translate(-190,-20) rotate(8)"><path d="M0,0 h76 v66 h-76Z" fill="#8e1f28" {...O} strokeWidth={6}/><path d="M-8,12 l16,2 M-8,50 l16,0 M68,10 l16,-2 M68,52 l16,2" stroke="#e0c78f" strokeWidth={5}/></g>
 <ellipse rx={30+46*o} ry={150*o+20} fill="#12080c" {...O} strokeWidth={12}/><ellipse cx={-8} rx={20+34*o} ry={120*o+12} fill="#3a0f14" opacity={.7}/>
 {o>.4&&<g transform={`translate(-14,${92*o}) rotate(70) scale(.8)`}><Bone x={0} y={0} r={0}/><Bone x={-24} y={14} r={-26}/></g>}</g>;
export const OpenSackRim:React.FC<{o:number}>=({o})=><g fill="none" strokeLinecap="round"><path d={`M0,${-150*o-20} A${30+46*o},${150*o+20} 0 0 0 0,${150*o+20}`} stroke={K} strokeWidth={28}/><path d={`M0,${-150*o-20} A${30+46*o},${150*o+20} 0 0 0 0,${150*o+20}`} stroke="#c9ad74" strokeWidth={14}/></g>;

export type SP={lean:number;hip:number;fN:P;fF:P;hN:P;hF:P;head:number;gripN?:number;gripF?:number;aN?:number;aF?:number;sack:number;full:number;kick:number;swing:number;face:Face;breath:number};
export const Silbon:React.FC<SP>=q=>{const skin='#a99775',sd='#6f6050',H:P=[0,-q.hip],c=Math.cos(q.lean),s=Math.sin(q.lean);
 const T=(x:number,y:number):P=>[H[0]+x*c-y*s,H[1]+x*s+y*c];
 const shN=T(-34,-282-q.breath*4),shF=T(52,-284-q.breath*4),nk=T(16,-316-q.breath*5);
 const [eN,hn]=ik(shN,q.hN,226,232,1),[eF,hf]=ik(shF,q.hF,226,232,1),[kN,an]=ik([H[0]-22,H[1]],q.fN,270,262,-1),[kF,af]=ik([H[0]+22,H[1]],q.fF,270,262,-1);
 const deg=(a:P,b:P)=>Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
 const Foot=({p}:{p:P})=><path transform={`translate(${p[0]},${p[1]})`} d="M-24,-22 L20,-24 Q74,-16 86,2 Q88,12 78,12 H-24 Q-34,-4 -24,-22Z" fill="#7b5a3a" {...O}/>;
 const cuff=(k:P,a:P,f:string)=>{const m:P=[k[0]+(a[0]-k[0])*.62,k[1]+(a[1]-k[1])*.62];return <g transform={`translate(${m[0]},${m[1]}) rotate(${deg(k,a)-90})`}><path d="M-27,-26 H27 L30,14 L16,2 L8,26 L-4,4 L-14,20 L-30,8Z" fill={f} {...O} strokeWidth={6}/></g>};
 return <g>
  <Limb a={shF} j={eF} b={hf} w1={40} w2={24} c1="#a08e66" c2={sd} s1="#665640" s2="#4b4038"/><Hand p={hf} ang={q.aF??deg(eF,hf)} open={q.gripF??.7} c={sd} s={1.05}/>
  <Foot p={af}/><Limb a={[H[0]+22,H[1]]} j={kF} b={af} w1={44} w2={26} c1="#222c45" c2={sd} s1="#171d30" s2="#4b4038"/>{cuff(kF,af,'#222c45')}
  {q.sack>0&&<g transform={`translate(${T(-66,-292)[0]},${T(-66,-292)[1]})`}><ShoulderSack swing={q.swing} full={q.full} kick={q.kick}/></g>}
  <Foot p={an}/><Limb a={[H[0]-22,H[1]]} j={kN} b={an} w1={48} w2={28} c1="#33405f" c2={skin} s1="#1f2840" s2={sd}/>{cuff(kN,an,'#33405f')}<path transform={`translate(${kN[0]},${kN[1]}) rotate(12)`} d="M-16,-18 h30 v32 h-30Z" fill="#6f7ba0" {...O} strokeWidth={5}/>
  <g transform={`translate(${H[0]},${H[1]}) rotate(${q.lean*180/Math.PI})`}>
   <path d="M-10,-300 L-4,-346 L42,-346 L40,-296Z" fill={sd} {...O}/>
   <path d={`M-70,-292 Q-10,-326 84,-296 L${72+q.breath*4},-170 L52,-60 L62,24 L-56,24 L-50,-70 L${-66-q.breath*3},-180Z`} fill={skin} {...O}/>
   {[0,1,2,3,4].map(i=><path key={i} d={`M4,${-244+i*30} Q38,${-262+i*31} ${66-i*4},${-232+i*30} M-4,${-242+i*30} Q-34,${-256+i*30} -54,${-226+i*28}`} fill="none" stroke="#4d4234" strokeWidth={8} strokeLinecap="round"/>)}<path d="M2,-268 V-90" stroke="#4d4234" strokeWidth={6}/><path d="M-20,-60 Q6,-90 34,-60 Q30,-14 6,-8 Q-18,-20 -20,-60Z" fill="#4d4234" opacity={.55}/>
   <path d="M-74,-296 Q-40,-316 -10,-308 L-24,-210 L-14,-110 L-34,-30 L-22,58 L-40,40 L-52,74 L-66,36 L-80,60 L-74,-60 L-82,-180Z" fill="#cbb88d" {...O}/><path d="M-74,-296 L-54,-304 L-60,-180 L-50,-60 L-56,54 L-66,36 L-80,60 L-74,-60 L-82,-180Z" fill="#6b5c45" opacity={.7}/>
   <path d="M46,-308 Q76,-306 92,-292 L88,-180 L70,-60 L84,44 L66,30 L56,60 L44,34 L48,-60 L62,-190Z" fill="#bca97f" {...O}/>
   <path d="M-76,-8 Q0,14 76,-10 L78,24 Q0,46 -76,26Z" fill="#8e1f28" {...O}/><path d="M-60,22 L-72,96 L-52,84 L-42,108 L-32,30Z" fill="#701620" {...O} strokeWidth={6}/></g>
  <g transform={`translate(${nk[0]+18},${nk[1]-84}) rotate(${q.head}) scale(1.06)`}><SilbonFace {...q.face}/></g>
  <Limb a={shN} j={eN} b={hn} w1={46} w2={27} c1="#cbb88d" c2={skin} s1="#7d6d50" s2={sd}/><path transform={`translate(${eN[0]},${eN[1]}) rotate(${deg(shN,eN)-90})`} d="M-28,-22 H28 L32,12 L18,2 L8,24 L-6,4 L-18,18 L-32,6Z" fill="#cbb88d" {...O} strokeWidth={6}/><Hand p={hn} ang={q.aN??deg(eN,hn)} open={q.gripN??.15} c={skin} s={1.1}/>
 </g>};

export type KP={lean:number;hip:number;fN:P;fF:P;hN:P;hF:P;blade:number;open:number;sway:number;head:number;face:Face;scissors?:boolean;breath:number};
export const Kuchi:React.FC<KP>=q=>{const H:P=[0,-q.hip],c=Math.cos(q.lean),s=Math.sin(q.lean),T=(x:number,y:number):P=>[H[0]+x*c-y*s,H[1]+x*s+y*c];const deg=(a:P,b:P)=>Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
 const shN=T(-26,-176-q.breath*3),shF=T(40,-176-q.breath*3),nk=T(8,-200-q.breath*3),[eN,hn]=ik(shN,q.hN,112,108,Math.max(-1,Math.min(1,(-q.hN[1]-390)/70))),[eF,hf]=ik(shF,q.hF,112,108,Math.max(-1,Math.min(1,(-q.hF[1]-440)/60))),[kN,an]=ik([-18,H[1]],q.fN,152,148,-1),[kF,af]=ik([18,H[1]],q.fF,152,148,-1);
 const Boot=({p}:{p:P})=><path transform={`translate(${p[0]},${p[1]})`} d="M-22,-52 H18 L20,-22 Q58,-16 60,4 Q60,12 52,12 H-20 V-2 L-26,12 H-30Z" fill="#241a28" {...O}/>;
 return <g>
  <Limb a={shF} j={eF} b={hf} w1={36} w2={30} c1="#7c0a1e" c2="#7c0a1e" s1="#4e0514" s2="#4e0514"/><Hand p={hf} ang={deg(eF,hf)} open={.9} c="#d9c0c4" s={.72}/>
  <Limb a={[18,H[1]]} j={kF} b={af} w1={34} w2={28} c1="#c8adb4" c2="#c8adb4" s1="#8d6f85" s2="#8d6f85"/><Boot p={af}/><Limb a={[-18,H[1]]} j={kN} b={an} w1={36} w2={30} c1="#f2e2dd" c2="#f2e2dd" s1="#a987a0" s2="#a987a0"/><Boot p={an}/>
  <g transform={`translate(${nk[0]+4},${nk[1]-74}) rotate(${q.head})`}><KuchiHair {...q.face} sway={q.sway}/></g>
  <g transform={`translate(0,${H[1]}) rotate(${q.lean*180/Math.PI})`}>
   <path d={`M-52,-10 L${-104+q.sway*1.2},150 L${-76+q.sway},140 L${-58+q.sway*.8},168 L${-20+q.sway*.7},150 L${10+q.sway*.7},170 L${44+q.sway*.7},150 L${84+q.sway},160 L56,-10Z`} fill="#b5122c" {...O}/><path d={`M-52,-10 L${-104+q.sway*1.2},150 L${-76+q.sway},140 L${-58+q.sway*.8},168 L${-26+q.sway*.7},153 L-14,-10Z`} fill="#5e0718" opacity={.8}/><path d={`M12,10 L${20+q.sway*.7},156`} stroke={K} strokeWidth={6}/><path d={`M36,20 L${58+q.sway*.8},130`} stroke="#e8485f" strokeWidth={6} strokeLinecap="round"/>
   <path d="M-54,-184 Q8,-204 66,-184 L58,-80 L58,2 H-54 L-48,-80Z" fill="#b5122c" {...O}/><path d="M-54,-184 L-24,-194 L-16,-80 L-18,2 H-54 L-48,-80Z" fill="#5e0718" opacity={.8}/><path d="M16,-170 V-14" stroke={K} strokeWidth={6}/>{[-140,-100,-60].map(y=><circle key={y} cx={32} cy={y} r={7} fill="#e8b13a" stroke={K} strokeWidth={4}/>)}
   <path d="M-56,-18 H60 L62,12 H-58Z" fill="#2e0a14" {...O} strokeWidth={6}/><rect x={2} y={-23} width={34} height={38} fill="#e8b13a" {...O} strokeWidth={6}/><rect x={12} y={-12} width={14} height={16} fill="#2e0a14"/>
   <path d="M-8,-206 H28 V-176 H-8Z" fill="#c8adb4" {...O} strokeWidth={5}/><path d="M-34,-214 L-52,-166 L6,-134 L66,-164 L50,-216 L10,-172Z" fill="#7c0a1e" {...O}/></g>
  <g transform={`translate(${nk[0]+4},${nk[1]-74}) rotate(${q.head})`}><KuchiFace {...q.face} sway={q.sway}/></g>
  {q.scissors!==false&&<g transform={`translate(${hn[0]},${hn[1]}) rotate(${q.blade}) translate(0,-46)`}><Scissors open={q.open}/></g>}
  <Limb a={shN} j={eN} b={hn} w1={40} w2={34} c1="#cc1f3c" c2="#cc1f3c" s1="#7c0a1e" s2="#7c0a1e"/><Hand p={hn} ang={q.scissors===false?deg(eN,hn):q.blade-90} open={q.scissors===false?1:.1} c="#f2e2dd" s={.76}/>
 </g>};

export const Kid:React.FC<{t:number;up:number;happy:number;blink:number}>=({t,up,happy,blink})=><g transform={`translate(${Math.sin(t*34)*(1-happy)*2.2},${(1-up)*70})`}>
 <path d="M-46,110 L-40,40 Q0,20 40,40 L46,110Z" fill="#c9702c" {...O}/><path d="M-46,110 L-40,40 L-14,30 L-18,110Z" fill={K} opacity={.3}/><path d="M-40,66 H42 M-42,88 H44" stroke="#f0c25a" strokeWidth={8}/>
 <path d="M-50,-18 Q-54,34 0,42 Q52,34 50,-18 Q40,-62 0,-62 Q-42,-60 -50,-18Z" fill="#b87a52" {...O}/><path d="M-50,-18 Q-54,34 0,42 Q-24,10 -22,-54 Q-44,-46 -50,-18Z" fill={K} opacity={.25}/>
 <path d="M-54,-8 C-62,-70 -30,-88 4,-84 C44,-84 62,-50 52,-12 L38,-38 L22,-24 L6,-42 L-12,-26 L-30,-40Z" fill="#231820" {...O}/>
 {[-20,16].map(x=><g key={x}><ellipse cx={x} cy={-6} rx={13} ry={(17-happy*4)*(1-blink)+1} fill="#fff" {...O} strokeWidth={5}/>{blink<.6&&<circle cx={x-4} cy={-6} r={happy?6:4.5} fill={K}/>}</g>)}
 <path d={`M-34,${-28-(1-happy)*4} L-12,${-34} M8,${-34} L30,${-28-(1-happy)*4}`} {...O} strokeWidth={6}/><path d={happy>.5?'M-16,18 Q0,36 16,18Z':'M-14,26 Q-6,16 0,24 Q8,32 14,22'} fill={happy>.5?'#fff':'none'} {...O} strokeWidth={5}/>
 {happy<.5&&<path d="M40,-30 q-9,16 0,22 q9,-6 0,-22Z" fill="#8fe2ff" stroke={K} strokeWidth={4}/>}
 <path d="M-52,70 q-14,-18 4,-26 q18,0 16,20Z M52,72 q14,-18 -4,-26 q-18,0 -16,20Z" fill="#b87a52" {...O} strokeWidth={6}/></g>;
