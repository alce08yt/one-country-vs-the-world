import React from 'react';
import {K,ik,lerp,P} from './util';
import {Limb,Hand} from './rigs';
import type {Face} from './busts';
/* cast drawn for episode 2: Wendigo, Skinwalker, Anansi. Heads are 3/4 looking RIGHT, bodies face RIGHT with the ground at 0,0 */
const O={stroke:K,strokeWidth:8,strokeLinejoin:'round' as const,strokeLinecap:'round' as const};
const D={fill:K,opacity:.3};
const deg=(a:P,b:P)=>Math.atan2(b[1]-a[1],b[0]-a[0])*57.3;
const Two:React.FC<{d:string;w:number;c:string;o?:number}>=({d,w,c,o=14})=><g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={K} strokeWidth={w+o}/><path d={d} stroke={c} strokeWidth={w}/></g>;

/* ------------------------------------------------ Wendigo: ice, antlers, a mouth that never closes for long */
export type WF={sway?:number;blink?:number;jaw?:number;sleep?:number;cut?:number;look?:number;wide?:number};
const JP:P=[-22,46];
export const WenFace:React.FC<WF>=({sway=0,blink=0,jaw=0,sleep=0,cut=0,look=0,wide=0})=>{const j=jaw*46,lid=Math.max(blink,sleep),r=j/57.3,rot=(x:number,y:number):P=>[JP[0]+(x-JP[0])*Math.cos(r)-(y-JP[1])*Math.sin(r),JP[1]+(x-JP[0])*Math.sin(r)+(y-JP[1])*Math.cos(r)],a=rot(92,52),b=rot(8,62);
 return <g>
  <path d={`M-40,-74 C-96,-40 -104,30 ${-122+sway},96 L${-94+sway*.6},84 L${-104+sway},140 L${-72+sway*.6},112 L${-62+sway*.7},158 L-36,112 L-10,120 L-20,20Z`} fill="#2a3346" {...O}/><path d={`M${-116+sway},86 l22,-6 M${-98+sway},128 l20,-18 M${-60+sway*.7},146 l14,-26`} stroke="#dfeaf2" strokeWidth={6} strokeLinecap="round"/>
  {/* far antler, ear */}
  <Two d="M38,-74 C54,-112 92,-110 98,-188 M74,-118 L122,-140 M93,-150 L64,-190" w={11} c="#a89a80"/><path d="M44,-66 L92,-84 L70,-44Z" fill="#5a6f86" {...O} strokeWidth={6}/>
  {/* mouth */}
  <path d={`M-28,40 L96,40 L${a[0]},${a[1]} L${b[0]},${b[1]}Z`} fill="#4a0f1c" {...O}/>{jaw>.35&&<path d={`M-6,${54+jaw*8} Q${34},${50+jaw*30} ${50+Math.sin(sway)*4},${58+jaw*40} Q${20},${66+jaw*44} -4,${58+jaw*18}Z`} fill="#c94a62" stroke={K} strokeWidth={5}/>}
  <g transform={`rotate(${j} ${JP[0]} ${JP[1]})`}><path d="M-40,34 L2,58 L92,50 Q102,70 80,82 L16,96 Q-34,88 -40,34Z" fill="#8398a9" {...O}/><path d="M-40,34 L2,58 L10,92 Q-34,88 -40,34Z" {...D}/><path d="M10,60 l7,-22 l11,20Z M36,57 l6,-17 l10,15Z M60,55 l6,-20 l12,18Z" fill="#fff3d6" stroke={K} strokeWidth={4} strokeLinejoin="round"/></g>
  {/* skull */}
  <path d="M-54,-58 C-68,0 -56,36 -36,58 L-4,54 L98,50 Q116,34 104,10 L76,-10 L70,-54 Q10,-94 -54,-58Z" fill="#a5b8c5" {...O}/><path d="M-54,-58 C-68,0 -56,36 -36,58 L-4,54 L-18,14 L-20,-72Z" fill="#56697f"/>
  <path d="M-14,34 Q30,22 96,36" fill="none" stroke="#56697f" strokeWidth={6} strokeLinecap="round"/><path d="M-4,54 l8,20 l11,-21Z M26,52 l6,16 l10,-17Z M50,51 l7,24 l13,-25Z M78,50 l4,15 l11,-17Z" fill="#fff3d6" stroke={K} strokeWidth={4} strokeLinejoin="round"/>
  <path d="M92,8 q10,2 8,12 l-12,-2Z" fill={K}/><path d="M34,14 Q58,6 82,14" stroke="#dfeaf2" strokeWidth={5} fill="none" strokeLinecap="round"/>
  <path d="M-24,-16 Q2,-42 34,-18 Q38,14 10,20 Q-18,18 -24,-16Z M50,-18 Q64,-32 76,-12 Q74,12 56,10Z" fill="#17202f"/>
  {lid<.7?<g transform={`translate(${look*5},0)`}><ellipse cx={9} cy={-3} rx={26} ry={(20+wide*5)*(1-lid)} fill="#7fe9ff" opacity={.28}/><ellipse cx={9} cy={-3} rx={13+wide*4} ry={(12+wide*5)*(1-lid)+1} fill="#9ff2ff"/><circle cx={12} cy={-3} r={4.5} fill={K}/><ellipse cx={63} cy={-7} rx={8+wide*2} ry={(11+wide*4)*(1-lid)+1} fill="#9ff2ff"/><circle cx={65} cy={-7} r={3.6} fill={K}/></g>
   :<path d="M-10,-2 Q8,10 26,-3 M56,-6 Q63,2 72,-7" fill="none" stroke="#9ff2ff" strokeWidth={6} strokeLinecap="round"/>}
  <path d={sleep>.5?'M-22,-26 Q6,-36 30,-26 M50,-28 L74,-24':`M-24,${-30-wide*8} L32,${-18-wide*14} M50,${-20-wide*12} L78,${-28-wide*4}`} {...O} fill="none" strokeWidth={9}/>
  <path d="M-34,-44 l-10,16 M-26,-60 l-8,14" stroke="#dfeaf2" strokeWidth={5} strokeLinecap="round"/>
  {/* near ear, fringe, near antler with ice */}
  <path d="M-36,-62 L-98,-88 L-60,-32Z" fill="#a5b8c5" {...O} strokeWidth={6}/><path d="M-46,-62 L-82,-78 L-58,-46Z" fill="#56697f"/>
  <path d="M-60,-40 L-62,-84 L-36,-74 L-24,-104 L0,-80 L22,-106 L36,-78 L66,-92 L74,-46 L52,-60 L40,-42 L22,-62 L6,-40 L-12,-62 L-30,-36Z" fill="#2a3346" {...O}/><path d="M-50,-72 l4,18 M-20,-88 l4,18 M22,-92 l2,18 M60,-78 l2,14" stroke="#dfeaf2" strokeWidth={5} strokeLinecap="round"/>
  <Two d={cut>.5?'M-24,-80 C-38,-116 -76,-116 -88,-150 M-64,-118 L-118,-126':'M-24,-80 C-38,-116 -84,-116 -100,-200 M-64,-118 L-122,-130 M-90,-154 L-56,-194'} w={13} c="#d3c5a8"/>{[[-108,-122,1],[-82,-116,.8],[-52,-104,.7]].map(([x,y,s],i)=><path key={i} transform={`translate(${x},${y}) scale(${s})`} d="M-8,0 L8,0 L0,34Z" fill="#c9f4ff" stroke={K} strokeWidth={5} strokeLinejoin="round"/>)}
 </g>};

export type WP={t:number;lean:number;hip?:number;fN?:P;fF?:P;hN:P;hF:P;head:number;belly:number;kick?:number;headS?:number;aN?:number;aF?:number;open?:number;face:WF};
const wT=(q:{lean:number;hip?:number})=>(x:number,y:number):P=>[x*Math.cos(q.lean)-y*Math.sin(q.lean),-(q.hip??330)+x*Math.sin(q.lean)+y*Math.cos(q.lean)];
/* where the mouth is, in the rig's own coordinates */
export const wenMouth=(q:WP):P=>{const [hx,hy]=wT(q)(66,-292),a=q.head/57.3,s=1.08*(q.headS??1),x=52*s,y=62*s;return [hx+x*Math.cos(a)-y*Math.sin(a),hy+x*Math.sin(a)+y*Math.cos(a)]};
export const Wendigo:React.FC<WP>=q=>{const T=wT(q),br=Math.sin(q.t*2.5),B=q.belly,k=q.kick??0,H:P=[0,-(q.hip??330)],sN=T(-58,-232-br*3),sF=T(64,-234-br*3),hd=T(66,-292-br*4);
 const [eN,hn]=ik(sN,q.hN,196,190,1),[eF,hf]=ik(sF,q.hF,196,190,1),fN=q.fN??[-52,0],fF=q.fF??[56,0],[kN,an]=ik([H[0]-30,H[1]],[fN[0]-10,fN[1]-34],186,170,-1),[kF,af]=ik([H[0]+30,H[1]],[fF[0]-10,fF[1]-34],186,170,-1);
 const Foot=({p,c}:{p:P;c:string})=><path transform={`translate(${p[0]},${p[1]})`} d="M-22,-16 L20,-18 Q50,-8 60,16 L74,40 L58,34 L52,46 L38,34 L28,46 L12,36 H-20 Q-34,14 -22,-16Z" fill={c} {...O}/>;
 const claws=(p:P,a:number)=><g transform={`translate(${p[0]},${p[1]}) rotate(${a})`}>{[-22,-7,8,23].map((r,i)=>{const w=r*(q.open??.8)/57.3,l=82;return <path key={i} transform={`translate(${Math.cos(w)*l*.9},${Math.sin(w)*l*.9+(i-1.5)*8}) rotate(${r*(q.open??.8)})`} d="M-6,-7 L26,0 L-6,7Z" fill="#e6eef3" stroke={K} strokeWidth={4} strokeLinejoin="round"/>})}</g>;
 const rx=58+B*33+k*8,ry=82+B*17-k*6,bx=8+B*20,by=-74+B*4;
 return <g>
  <Limb a={sF} j={eF} b={hf} w1={42} w2={30} c1="#6f8498" c2="#6f8498" s1="#43546a" s2="#43546a"/>{claws(hf,q.aF??deg(eF,hf))}<Hand p={hf} ang={q.aF??deg(eF,hf)} open={q.open??.8} c="#6f8498" s={1.05} len={54}/>
  <Limb a={[30,H[1]]} j={kF} b={af} w1={52} w2={32} c1="#3a465c" c2="#6f8498" s1="#242d40" s2="#43546a"/><Foot p={af} c="#6f8498"/>
  <Limb a={[-30,H[1]]} j={kN} b={an} w1={56} w2={34} c1="#4a5870" c2="#94a8b7" s1="#2d384e" s2="#56697f"/><Foot p={an} c="#94a8b7"/>
  <path transform={`translate(${kN[0]},${kN[1]})`} d="M-34,-20 L30,-24 L36,14 L20,4 L12,26 L-4,8 L-18,28 L-36,10Z" fill="#4a5870" {...O} strokeWidth={6}/><path transform={`translate(${kF[0]},${kF[1]})`} d="M-30,-20 L30,-22 L34,14 L18,4 L10,24 L-6,8 L-20,24 L-34,8Z" fill="#3a465c" {...O} strokeWidth={6}/>
  <g transform={`translate(0,${H[1]}) rotate(${q.lean*57.3})`}>
   {/* chest */}
   <path d={`M-84,-238 Q-10,-282 90,-240 L${80+br*3},-150 L62,-40 L58,20 H-56 L-60,-60 L${-78-br*3},-150Z`} fill="#94a8b7" {...O}/><path d={`M-84,-238 L-40,-256 L-44,-140 L-28,20 H-56 L-60,-60 L${-78-br*3},-150Z`} fill="#56697f"/>
   {[0,1,2,3].map(i=><path key={i} d={`M8,${-206+i*28} Q42,${-222+i*29} ${74-i*4},${-194+i*28} M0,${-204+i*28} Q-26,${-216+i*28} -44,${-190+i*26}`} fill="none" stroke="#43546a" strokeWidth={8} strokeLinecap="round"/>)}
   {/* hide around the hips, belly over it */}
   <path d={`M${-66-B*10},-22 Q0,6 ${70+B*24},-26 L${84+B*26},60 L${62+B*22},46 L${50+B*16},92 L${26+B*10},58 L6,98 L-14,60 L-38,90 L-50,50 L${-80-B*10},62Z`} fill="#5b4331" {...O}/><path d={`M${-66-B*10},-22 L-24,-8 L-30,70 L-38,90 L-50,50 L${-80-B*10},62Z`} {...D}/>
   {B>.05&&<g><ellipse cx={bx} cy={by} rx={rx} ry={ry} fill="#a5b8c5" {...O} strokeWidth={9}/><path d={`M${bx-rx},${by} A${rx},${ry} 0 0 0 ${bx},${by+ry} Q${bx-rx*.5},${by+ry*.6} ${bx-rx*.45},${by-ry*.8} A${rx},${ry} 0 0 0 ${bx-rx},${by}Z`} fill="#56697f" opacity={.75}/><path d={`M${bx+rx*.2},${by-ry*.62} Q${bx+rx*.72},${by-ry*.5} ${bx+rx*.8},${by}`} stroke="#dfeaf2" strokeWidth={8} fill="none" strokeLinecap="round"/><path d={`M${bx+rx*.42},${by+ry*.42} q8,10 16,-2`} {...O} fill="none" strokeWidth={6}/>
     {B>.6&&<path d={`M${bx+rx*.1+k*20},${by-ry*.1} q${18+k*22},${-30} ${36},0`} fill="none" stroke="#56697f" strokeWidth={8} strokeLinecap="round"/>}</g>}
   {/* frozen mane on the shoulders */}
   <path d="M-112,-206 L-104,-262 L-70,-282 L-30,-300 L40,-304 L88,-282 L116,-250 L118,-204 L92,-222 L84,-186 L58,-216 L40,-172 L16,-212 L-8,-170 L-30,-210 L-56,-172 L-72,-212 L-96,-176Z" fill="#2a3346" {...O}/><path d="M-96,-190 l6,-30 M-54,-184 l4,-30 M-8,-182 l2,-30 M40,-184 l0,-30 M84,-198 l-2,-26" stroke="#dfeaf2" strokeWidth={7} strokeLinecap="round"/></g>
  <g transform={`translate(${hd[0]},${hd[1]}) rotate(${q.head}) scale(${1.08*(q.headS??1)})`}><WenFace {...q.face}/></g>
  <Limb a={sN} j={eN} b={hn} w1={48} w2={34} c1="#94a8b7" c2="#94a8b7" s1="#56697f" s2="#56697f"/><path transform={`translate(${sN[0]},${sN[1]})`} d="M-40,-24 L-6,-40 L34,-22 L36,20 L18,8 L6,36 L-10,10 L-28,34Z" fill="#2a3346" {...O} strokeWidth={6}/>{claws(hn,q.aN??deg(eN,hn))}<Hand p={hn} ang={q.aN??deg(eN,hn)} open={q.open??.8} c="#94a8b7" s={1.12} len={54}/>
 </g>};
export const WendigoB:React.FC<Face>=({sway=0,blink=0,bare=false})=><g transform="translate(0,26)">{!bare&&<><path d="M-150,214 L-140,150 L-96,110 L-30,92 L60,92 L116,116 L146,160 L152,214Z" fill="#94a8b7" {...O}/><path d="M-150,214 L-140,150 L-96,110 L-60,102 L-70,214Z" fill="#56697f"/><path d="M-134,168 L-120,104 L-60,72 L70,72 L122,110 L136,166 L104,150 L92,190 L62,154 L40,200 L10,156 L-20,200 L-46,156 L-78,192 L-94,152Z" fill="#2a3346" {...O}/><path d="M-86,176 l6,-30 M-22,184 l2,-30 M40,184 l-2,-28 M92,176 l-2,-26" stroke="#dfeaf2" strokeWidth={6} strokeLinecap="round"/></>}<WenFace sway={sway} blink={blink} jaw={bare?0:.3+.12*Math.sin(sway*.4)}/></g>;

/* ------------------------------------------------ Skinwalker: a coyote drifter behind somebody else's smile */
const Mask:React.FC<{x?:number;y?:number;r?:number;s?:number;glow?:number;c?:string;sad?:boolean}>=({x=0,y=0,r=0,s=1,glow=0,c='#efdfcd',sad=false})=><g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-46,-54 Q4,-78 56,-52 Q70,2 46,46 Q12,72 -24,48 Q-56,4 -46,-54Z" fill={c} {...O} strokeWidth={8/s**.5}/><path d="M-46,-54 Q-30,-64 -14,-66 Q-32,0 -8,58 L-24,48 Q-56,4 -46,-54Z" fill="#a98a86" opacity={.8}/>
 <path d="M-26,-14 Q-6,-34 14,-14 Q-4,2 -26,-14Z M28,-15 Q42,-30 54,-14 Q42,0 28,-15Z" fill="#120d14" {...O} strokeWidth={5}/>{glow>0&&<><circle cx={-3} cy={-14} r={7} fill="#c6ff6a"/><circle cx={43} cy={-15} r={5.5} fill="#c6ff6a"/></>}
 <path d={sad?'M-14,34 Q14,16 42,32':'M-20,18 Q14,54 50,14 Q40,46 14,46 Q-10,44 -20,18Z'} fill={sad?'none':'#8e2430'} {...O} strokeWidth={5}/>{!sad&&<path d="M-10,25 Q14,40 42,22" stroke="#fff" strokeWidth={5} fill="none"/>}<circle cx={-22} cy={12} r={9} fill="#e0787a" opacity={.55}/><path d="M22,-62 L14,-44 L26,-34 L18,-20" stroke={K} strokeWidth={4} fill="none"/><path d="M-30,-36 Q-10,-46 10,-36 M30,-36 Q42,-42 54,-34" stroke="#5e3a2c" strokeWidth={6} fill="none" strokeLinecap="round"/></g>;
/* mask: another stolen face instead of the usual smile; null = none */
export type SF={sway?:number;blink?:number;off?:number;scared?:number;jaw?:number;mask?:any};
export const SkinFace:React.FC<SF>=({sway=0,blink=0,off=0,scared=0,jaw=0,mask})=>{const e=scared;return <g>
  <path d={`M22,-70 L${62+sway*.4},${-168+e*46} L74,-58Z`} fill="#5d5660" {...O}/><path d={`M36,-74 L${60+sway*.4},${-138+e*36} L64,-62Z`} fill="#3a2a34"/>
  <path d={`M-60,-54 C-84,-8 -88,34 ${-98+sway*.5},86 L-68,74 L${-72+sway*.6},126 L-40,102 L-20,140 L4,108 L30,130 L48,96 L74,92 L80,40 L78,-52 Q8,-104 -60,-54Z`} fill="#8b8390" {...O}/><path d={`M-60,-54 C-84,-8 -88,34 ${-98+sway*.5},86 L-68,74 L${-72+sway*.6},126 L-40,102 L-24,116 L-30,20 L-14,-78Z`} fill="#4c4653"/>
  <path d="M-46,20 l-14,18 M-40,52 l-12,20 M-52,-12 l-14,12" stroke="#c3bcc8" strokeWidth={6} strokeLinecap="round"/>
  {/* muzzle */}
  <path d={`M4,66 L88,${62+jaw*10} L${84-jaw*8},${82+jaw*34} Q40,${104+jaw*30} 0,86Z`} fill="#4c1420" {...O}/><path d={`M6,${84+jaw*14} L${82-jaw*8},${76+jaw*36} L${76-jaw*8},${94+jaw*34} Q36,${112+jaw*28} 2,98Z`} fill="#8b8390" {...O} strokeWidth={6}/>
  <path d="M-14,20 L62,6 L122,34 Q130,54 112,64 L40,74 Q0,78 -14,20Z" fill="#a69eac" {...O}/><path d="M104,28 Q128,30 128,46 Q116,56 102,44Z" fill={K}/><path d="M34,72 l7,20 l10,-22Z M62,70 l6,16 l9,-18Z M88,67 l6,18 l10,-21Z" fill="#fff3d6" stroke={K} strokeWidth={4}/>
  <path d="M-22,-22 L26,-14 L20,12 Q-8,14 -22,-22Z M44,-14 L78,-24 L70,6 L50,8Z" fill="#c6ff6a" {...O} strokeWidth={5}/>{blink<.6&&<path d="M8,-12 L9,8 M60,-12 L60,4" stroke={K} strokeWidth={e>.5?3:7}/>}<path d={e>.5?'M-26,-30 L22,-42 M44,-42 L78,-34':'M-30,-36 L28,-22 M42,-22 L82,-38'} {...O} strokeWidth={9}/>
  <path d={`M-52,-46 L${-86+sway*.5},${-150+e*60} L-2,-84Z`} fill="#8b8390" {...O}/><path d={`M-46,-60 L${-72+sway*.5},${-126+e*46} L-18,-80Z`} fill="#3a2a34"/>
  <path d="M-52,-54 L-30,-100 L-14,-78 L6,-106 L22,-78 L50,-96 L58,-60 Q4,-88 -52,-54Z" fill="#6d6573" {...O} strokeWidth={6}/>
  {mask===undefined?<Mask x={10-off*34} y={-4-off*96+sway*.1} r={-2-off*34} s={1.12-off*.2} glow={1-off}/>:mask===null?null:<g transform={`translate(${10-off*34},${-4-off*96+sway*.1}) rotate(${-2-off*34}) scale(${1.16-off*.2})`}>{mask}</g>}{off<.3&&mask!==null&&<path d="M-38,-34 L-70,-26 M62,-36 L78,-34" stroke="#3a2418" strokeWidth={6}/>}</g>};
export const Skinwalker:React.FC<{t:number;walk:number;lean:number;hN:P;hF:P;head:number;off?:number;scared?:number;blink?:number;jaw?:number;mask?:any;belt?:any}>=({t,walk,lean,hN,hF,head,off=0,scared=0,blink=0,jaw=0,mask,belt})=>{const br=Math.sin(t*2.8),ph=t*8.4,hip=286+br*3-walk*Math.abs(Math.sin(ph))*12,c=Math.cos(lean),s=Math.sin(lean),T=(x:number,y:number):P=>[x*c-y*s,-hip+x*s+y*c],w=(i:number)=>Math.sin(t*3+i)*(6+walk*10);
 const sN=T(-52,-222),sF=T(58,-224),[jN,bN]=ik(sN,hN,160,150,1),[jF,bF]=ik(sF,hF,160,150,1),hd=T(44,-290);
 const Leg=({x,p,c1,c2}:{x:number;p:number;c1:string;c2:string})=>{const f:P=[x+Math.sin(p)*84*walk,-Math.max(0,Math.cos(p))*48*walk],[k,a]=ik([x*.6,-hip],[f[0]-16,f[1]-60],150,134,-1);return <g><Limb a={[x*.6,-hip]} j={k} b={a} w1={50} w2={26} c1={c1} c2={c1} s1={c2} s2={c2}/><path d={`M${a[0]-14},${a[1]-4} L${f[0]-22},${f[1]+6} Q${f[0]+10},${f[1]+14} ${f[0]+52},${f[1]+8} Q${f[0]+56},${f[1]-18} ${f[0]+24},${f[1]-20} L${a[0]+16},${a[1]-2}Z`} fill={c1} {...O}/><path d={`M${f[0]+24},${f[1]+8} v-14 M${f[0]+38},${f[1]+8} v-12`} stroke={K} strokeWidth={5}/></g>};
 return <g><path d={`M${T(-30,0)[0]},${T(-30,0)[1]} C-120,${-hip+30} ${-170+w(1)},${-hip+90} ${-150+w(2)*2},${-hip+176} C${-120+w(2)},${-hip+190} -90,${-hip+120} -20,${-hip+40}Z`} fill="#6d6573" {...O}/><path d={`M${-150+w(2)*2},${-hip+176} l-6,-44 l34,30Z`} fill="#d8d2dc"/>
  <Limb a={sF} j={jF} b={bF} w1={44} w2={34} c1="#4a3524" c2="#4a3524" s1="#2e2016" s2="#2e2016"/><Hand p={bF} ang={deg(jF,bF)} open={.8} c="#5d5660" s={.95} len={54}/>
  <Leg x={48} p={ph+Math.PI} c1="#5d5660" c2="#3d3743"/><Leg x={-42} p={ph} c1="#8b8390" c2="#4c4653"/>
  <g transform={`translate(0,${-hip}) rotate(${lean*57.3})`}>
   {/* duster coat */}
   <path d={`M-76,-232 Q0,-268 88,-232 L78,-110 L70,0 L${98+w(0)},150 L${66+w(1)},138 L${50+w(1.5)},168 L40,20 L-10,20 L${-34+w(2)},176 L${-62+w(2.4)},146 L${-94+w(3)},170 L${-122+w(3.4)},138 L-66,-10 L-74,-120Z`} fill="#6b4c32" {...O}/><path d={`M-76,-232 L-34,-246 L-38,-110 L-26,60 L${-34+w(2)},176 L${-62+w(2.4)},146 L${-94+w(3)},170 L${-122+w(3.4)},138 L-66,-10 L-74,-120Z`} fill="#33231a" opacity={.8}/>
   <path d="M10,-244 L58,-238 L56,-90 L30,10 L-4,-80Z" fill="#8b8390" {...O} strokeWidth={6}/><path d="M22,-204 l8,18 M36,-170 l6,18 M20,-134 l8,18 M32,-96 l4,16" stroke="#d8d2dc" strokeWidth={6} strokeLinecap="round"/><path d="M-6,-250 L16,-180 L-14,-150 L-40,-236Z M60,-246 L56,-184 L82,-160 L92,-230Z" fill="#8a6542" {...O} strokeWidth={6}/>
   <path d="M-70,-18 Q0,4 76,-20 L76,2 Q0,26 -68,6Z" fill="#241a18" {...O} strokeWidth={6}/><Mask x={-34} y={42+Math.abs(w(1))*.6} r={w(2)} s={.44} c="#d9a986" sad/><Mask x={14} y={52+Math.abs(w(2))*.6} r={-w(1)} s={.42} c="#a9c0a4"/><Mask x={56} y={40} r={w(3)} s={.38} c="#c9b6d8" sad/>
   <path d="M66,-60 l-30,10 M-50,-60 l24,8" stroke="#8a6542" strokeWidth={6} strokeLinecap="round"/>{belt}</g>
  <g transform={`translate(${hd[0]},${hd[1]}) rotate(${head}) scale(.98)`}><SkinFace sway={Math.sin(t*3.4)*8} blink={blink} off={off} scared={scared} jaw={jaw} mask={mask}/></g>
  <Limb a={sN} j={jN} b={bN} w1={50} w2={38} c1="#6b4c32" c2="#6b4c32" s1="#33231a" s2="#33231a"/><Hand p={bN} ang={deg(jN,bN)} open={.8} c="#8b8390" s={1} len={54}/></g>};
export const SkinwalkerB:React.FC<Face>=({sway=0,blink=0,bare=false})=><g transform="translate(-4,16)">{!bare&&<><path d="M-140,224 L-116,148 L-48,104 L60,104 L112,146 L138,224Z" fill="#6b4c32" {...O}/><path d="M-140,224 L-116,148 L-48,104 L-50,224Z" {...D}/><path d="M-30,110 L6,224 H54 L64,110Z" fill="#8b8390" {...O} strokeWidth={6}/><path d="M-52,96 L-70,150 L-14,190 L4,136Z M66,96 L88,146 L54,190 L36,138Z" fill="#8a6542" {...O} strokeWidth={6}/></>}<SkinFace sway={sway} blink={blink}/></g>;

/* ------------------------------------------------ Anansi: eight limbs, one grin, a cloth of gold, green and red */
const Cloth:React.FC<{d:string;id:string}>=({d,id})=><g><clipPath id={id}><path d={d}/></clipPath><path d={d} fill="#e8a92e" {...O}/><g clipPath={`url(#${id})`}>{Array.from({length:14},(_,i)=><g key={i} transform={`translate(${-150+i*24},0)`}><path d="M0,-300 V300" stroke={['#1f7a48','#b3122b','#17131f'][i%3]} strokeWidth={7}/></g>)}{[-140,-96,-52,-8,36,80,124,168].map(y=><path key={y} d={`M-200,${y} H200`} stroke="#17131f" strokeWidth={5} opacity={.75}/>)}</g><path d={d} fill="none" {...O}/></g>;
export type AF={blink?:number;look?:number;mood?:'sly'|'awe';talk?:number;id?:string};
export const AnFace:React.FC<AF>=({blink=0,look=0,mood='sly',talk=0,id='ac'})=>{const awe=mood==='awe',b=1-blink;return <g>
  <path d="M-66,-16 C-66,-74 -22,-96 16,-94 C68,-92 90,-46 84,0 C78,48 42,76 6,74 C-38,72 -66,34 -66,-16Z" fill="#5a489e" {...O}/><path d="M-66,-16 C-66,-74 -22,-96 0,-94 C-40,-50 -36,40 6,74 C-38,72 -66,34 -66,-16Z" fill="#2c2257"/>
  <path d="M-44,30 l-14,10 M-34,46 l-10,14 M-50,8 l-16,4" stroke="#8f7cd6" strokeWidth={5} strokeLinecap="round"/>
  <ellipse cx={4} cy={-10} rx={25} ry={(awe?30:24)*b+1} fill="#ffe79a" {...O} strokeWidth={6}/><ellipse cx={56} cy={-13} rx={18} ry={(awe?25:20)*b+1} fill="#ffe79a" {...O} strokeWidth={6}/>{blink<.6&&<><circle cx={12+look*7} cy={-8} r={awe?6:10} fill={K}/><circle cx={61+look*5} cy={-11} r={awe?5:8} fill={K}/><circle cx={8+look*7} cy={-13} r={3.5} fill="#fff"/><circle cx={58+look*5} cy={-15} r={3} fill="#fff"/></>}
  {!awe&&<path d="M-26,-34 L30,-26 M38,-28 L78,-36" {...O} strokeWidth={9}/>}
  {[[-36,-34,9],[-46,-12,6]].map(([x,y,r],i)=><g key={i}><circle cx={x} cy={y} r={r*b+1} fill="#ffe79a" stroke={K} strokeWidth={5}/><circle cx={x+2} cy={y} r={r*.4} fill={K}/></g>)}
  {awe?<ellipse cx={34} cy={42} rx={13} ry={15} fill="#2b0d18" {...O} strokeWidth={6}/>:<g><path d={`M-16,26 Q28,${46} 74,20 Q70,${56+talk*14} 30,${60+talk*14} Q-8,${54+talk*8} -16,26Z`} fill="#2b0d18" {...O} strokeWidth={6}/><path d="M-8,30 Q28,46 68,25 L62,36 Q28,54 0,42Z" fill="#fff"/></g>}
  <path d="M6,62 q-4,18 8,24 q8,-10 4,-24Z M44,60 q0,16 12,20 q6,-12 0,-24Z" fill="#fff3d6" {...O} strokeWidth={5}/>
  <Cloth id={id} d="M-54,-58 L-44,-116 Q10,-142 66,-114 L76,-58 Q12,-92 -54,-58Z"/></g>};
export const Anansi:React.FC<{t:number;x?:number;walk:number;y?:number;hN:P;hF:P;head:number;lean?:number;face:AF;air?:number}>=({t,walk,y=-214,hN,hF,head,lean=0,face,air=0})=>{const by=y+Math.sin(t*3)*6,ph=t*13,L=(x0:number,x1:number,i:number,near:boolean)=>{const st=Math.sin(ph+i*2.1)*34*walk,lf=Math.max(0,Math.cos(ph+i*2.1))*30*walk,fx=x1+st,fy=air?by+150+Math.sin(t*9+i)*26:-lf,kx=(x0+x1)/2+(x1-x0)*.28,ky=by-(i%3===2?-6:i%3===1?64:104)+Math.sin(t*3+i)*7;return <g key={i+(near?'n':'f')}><Two d={`M${x0},${by+16} L${kx},${ky} L${fx},${fy-6}`} w={near?20:17} c={near?'#5a489e':'#2f2560'} o={14}/><path d={`M${kx-7},${ky+3} L${x0+(kx-x0)*.35},${by+16+(ky-by-16)*.35}`} stroke={near?'#8f7cd6':'#4a3d86'} strokeWidth={5} strokeLinecap="round"/><circle cx={kx} cy={ky} r={14} fill="#e8a92e" stroke={K} strokeWidth={6}/><path d={`M${fx-13},${fy-10} L${fx+20},${fy+4} L${fx-10},${fy+6}Z`} fill={near?'#8f7cd6':'#4a3d86'} stroke={K} strokeWidth={5} strokeLinejoin="round"/></g>};
 const sN:P=[26,by-26],sF:P=[62,by-30],[jN,bN]=ik(sN,hN,92,88,1),[jF,bF]=ik(sF,hF,92,88,1);
 return <g>{L(-14,-196,0,false)}{L(10,-88,1,false)}{L(34,150,2,false)}<Limb a={sF} j={jF} b={bF} w1={24} w2={20} c1="#3a2e74" c2="#3a2e74" s1="#221a48" s2="#221a48"/><Hand p={bF} ang={deg(jF,bF)} open={.9} c="#4a3d86" s={.62}/>
  <g transform={`rotate(${lean*57.3} 0 ${by})`}><g transform={`translate(-104,${by-34}) rotate(${-14+Math.sin(t*2.4)*4})`}><ellipse rx={104} ry={84} fill="#5a489e" {...O} strokeWidth={9}/><path d="M-104,0 A104,84 0 0 0 0,84 Q-58,40 -52,-72 A104,84 0 0 0 -104,0Z" fill="#2c2257"/><path d="M-34,-60 L-10,-20 L-34,20 L-10,56 M8,-66 L34,-22 L8,20 L34,58 M50,-50 L70,-14 L50,18" fill="none" stroke="#e8a92e" strokeWidth={10} strokeLinejoin="round" strokeLinecap="round"/><path d="M-20,-72 Q40,-84 78,-40" stroke="#8f7cd6" strokeWidth={7} fill="none" strokeLinecap="round"/></g>
   <path d={`M-30,${by-50} Q30,${by-84} 78,${by-40} L74,${by+38} Q24,${by+66} -26,${by+38}Z`} fill="#4a3d86" {...O}/><g transform={`translate(20,${by})`}><Cloth id="ansash" d="M-54,-42 L-14,-62 L62,22 L38,58 L10,56Z"/></g>
   {L(2,-34,4,true)}{L(30,132,5,true)}<g transform={`translate(88,${by-122}) rotate(${head}) scale(1.02)`}><AnFace {...face} id="ancap"/></g></g>
  {L(-20,-168,3,true)}<Limb a={sN} j={jN} b={bN} w1={28} w2={22} c1="#6d5ab6" c2="#6d5ab6" s1="#3a2e74" s2="#3a2e74"/><Hand p={bN} ang={deg(jN,bN)} open={.9} c="#8f7cd6" s={.68}/></g>};
export const AnansiB:React.FC<Face>=({sway=0,blink=0,bare=false})=>{const n=bare?'b1':'b2';return <g transform="translate(-6,10)">{!bare&&<><Two d={`M-60,150 L${-128+sway*.4},20 L-150,130 M-50,170 L-120,90 L-140,230 M70,150 L${130+sway*.4},40 L144,150 M70,180 L120,110 L138,236`} w={16} c="#4a3d86"/><path d="M-84,236 Q-90,110 0,94 Q96,104 98,236Z" fill="#5a489e" {...O}/><path d="M-84,236 Q-90,110 0,94 Q-50,140 -36,236Z" {...D}/><Cloth id={'as'+n} d="M-64,128 L-20,98 L98,196 L98,236 H60Z"/></>}<AnFace blink={blink} id={'ac'+n} look={sway*.05}/></g>};
export {Mask};
