import {YagaB} from './cast7';
import {BigfootB} from './cast9';
import {GumihoB,MothmanB} from './cast10';
import {PontianakB} from './cast11';
import {KitsuneB,BansheeB} from './cast13';
import React from 'react';
import {K} from './util';
import {WendigoB,SkinwalkerB,AnansiB} from './cast2';
import {AswangB} from './cast3';
import {TekeB} from './cast4';
import {ChupacabraB} from './cast5';
import {JiangshiB,CucoB} from './cast6';
const O={stroke:K,strokeWidth:7,strokeLinejoin:'round' as const,strokeLinecap:'round' as const};
const D={fill:K,opacity:.3};
/* every head is drawn 3/4, looking RIGHT, centred on the face */
export type Face={sway?:number;blink?:number;wide?:number;whistle?:number;look?:number;cut?:number;mood?:'mad'|'confused'|'scared';bare?:boolean};

export const SilbonFace:React.FC<Face>=({sway=0,blink=0,wide=0,whistle=0,cut=0,look=0})=><g>
  <path d={`M-46,-40 C-92,10 ${-86+sway},70 ${-104+sway*2},132 L${-80+sway},112 L${-84+sway*1.6},160 L${-58+sway},118 L${-52+sway},146 L-34,70Z`} fill="#1a1720" {...O}/>
  <path d="M-58,-52 C-66,4 -56,40 -38,70 L-20,120 Q4,152 36,134 L52,112 L50,96 L66,84 L60,64 L70,56 L96,40 L70,-4 L70,-52Z" fill="#a99775" {...O}/>
  <path d="M-58,-52 C-66,4 -56,40 -38,70 L-20,120 Q-6,142 12,142 L2,108 L-12,62 L-22,6 L-14,-52Z" {...D}/>
  <path d="M-14,58 Q14,60 24,84 L20,112 Q0,96 -14,58Z" fill="#5a4c3c"/>
  <path d="M-10,52 Q14,46 34,60" fill="none" stroke="#d8c8a0" strokeWidth={5} strokeLinecap="round"/>
  <path d="M-22,-10 Q2,-34 32,-12 Q38,20 12,30 Q-18,26 -22,-10Z" fill="#231c22"/><path d="M50,-12 Q64,-26 74,-4 L76,14 Q62,26 52,16Z" fill="#231c22"/>
  <g transform={`translate(${look*5},0)`}><ellipse cx={9} cy={2} rx={15+wide*3} ry={(12+wide*6)*(1-blink)+.8} fill="#ffb52e"/><ellipse cx={9} cy={2} rx={24+wide*4} ry={(20+wide*6)*(1-blink)} fill="#ffb52e" opacity={.22}/><circle cx={13} cy={2} r={blink>.6?0:5-wide*1.5} fill={K}/>
   <ellipse cx={63} cy={1} rx={8+wide*2} ry={(11+wide*5)*(1-blink)+.8} fill="#ffb52e"/><circle cx={65} cy={1} r={blink>.6?0:4-wide} fill={K}/></g>
  <path d={`M-22,${-20-wide*10} L30,${-12-wide*16} M52,${-14-wide*14} L76,${-20-wide*6}`} {...O} strokeWidth={8}/>
  <path d="M70,-2 L58,42 L72,54" fill="none" {...O} strokeWidth={5}/><path d="M74,6 L90,38" stroke="#d8c8a0" strokeWidth={4} strokeLinecap="round"/>
  {whistle>.05?<g><ellipse cx={62} cy={92} rx={13+whistle*4} ry={14} fill="#7d5a4a" {...O} strokeWidth={6}/><ellipse cx={66} cy={92} rx={4+whistle*3} ry={5+whistle*3} fill={K}/></g>
   :<g><path d={wide>.4?'M30,92 Q52,78 64,92 Q54,118 34,112Z':'M22,98 Q46,108 66,86'} fill={wide>.4?K:'none'} {...O} strokeWidth={6}/>{wide<=.4&&<path d="M32,97 v9 M42,98 v9 M52,94 v9" stroke={K} strokeWidth={4}/>}</g>}
  <path d="M-8,124 l6,10 M4,130 l4,10 M18,132 l2,9 M30,130 l0,8" stroke={K} strokeWidth={4} opacity={.6}/>
  {/* hat */}
  <path d="M-66,-34 Q0,-6 84,-36 L72,-14 Q10,6 -58,-14Z" fill={K} opacity={.45}/>
  <path d={`M-186,${-26-sway*.4} Q-110,-62 -58,-62 L78,-68 Q150,-66 ${cut>.5?'168,-62 L150,-46 L164,-38 L140,-30':'206,-44'} Q130,-14 40,-18 Q-90,-6 -186,${-26-sway*.4}Z`} fill="#c69a45" {...O}/>
  <path d="M-186,-26 Q-90,-6 40,-18 Q130,-14 190,-40 Q110,-34 30,-36 Q-90,-28 -186,-26Z" fill="#7d5a22"/>
  <path d="M-72,-46 L-58,-138 Q-46,-168 -10,-158 Q26,-172 52,-150 Q70,-140 86,-54 Q10,-30 -72,-46Z" fill="#dcb158" {...O}/>
  <path d="M-72,-46 L-58,-138 Q-46,-168 -22,-160 Q-34,-100 -24,-38Z" {...D}/><path d="M-10,-158 Q-4,-134 14,-128 Q24,-140 26,-162" fill="none" {...O} strokeWidth={5}/>
  <path d="M-70,-50 L-66,-80 Q10,-62 80,-86 L86,-54 Q10,-30 -70,-50Z" fill="#8e1f28" {...O} strokeWidth={5}/>
  <path d="M-150,-32 l34,-12 M-118,-24 l30,-14 M100,-50 l28,2 M34,-140 l6,26 M54,-130 l6,24 M112,-34 l22,-8" stroke="#8f6a2a" strokeWidth={4} strokeLinecap="round"/>
  <path d="M-184,-26 l-20,-4 M-176,-34 l-18,-12" stroke="#c69a45" strokeWidth={5} strokeLinecap="round"/>
</g>;

export const KuchiHair:React.FC<Face>=({sway=0})=><path d={`M-20,-120 C-110,-116 -118,-20 -104,60 C-100,130 ${-150+sway},180 ${-140+sway*2},262 L${-112+sway*1.6},226 L${-104+sway*2},284 L${-76+sway*1.5},232 L${-58+sway*1.8},276 L${-36+sway},210 L${-8+sway},236 L10,120 L40,-60Z`} fill="#17131f" {...O}/>;
export const KuchiFace:React.FC<Face>=({sway=0,blink=0,look=0,mood='mad'})=>{const m=mood;const w=m==='scared'?1:m==='confused'?.6:0;return <g>
  <path d="M-48,-62 C-58,0 -46,44 -14,76 Q8,98 30,92 Q56,72 62,34 L72,22 L62,-2 L64,-62Z" fill="#f2e2dd" {...O}/>
  <path d="M-48,-62 C-58,0 -46,44 -14,76 L4,88 L-8,40 L-18,-62Z" fill="#a987a0" opacity={.55}/>
  <g>{[[4,-4,17,11],[52,-6,10,10]].map(([x,y,rx,ry],i)=><g key={i}><ellipse cx={x} cy={y+3} rx={rx+4} ry={ry+6} fill="#a04058" opacity={.5}/><ellipse cx={x} cy={y} rx={rx} ry={(ry+w*7)*(1-blink)+1} fill="#fff" {...O} strokeWidth={5}/>
   {blink<.6&&<><circle cx={x+4+look*5} cy={y} r={m==='mad'?7:m==='confused'?6:3.6} fill="#c4112f"/><circle cx={x+4+look*5} cy={y} r={2.4} fill={K}/></>}</g>)}
   <path d={m==='mad'?'M-20,-30 L22,-18 M40,-20 L66,-30':m==='confused'?'M-18,-24 L22,-36 M42,-20 L64,-22':'M-20,-26 Q0,-42 22,-40 M42,-40 Q56,-40 66,-28'} {...O} strokeWidth={7}/>
   <path d="M-14,2 l-10,-6 M-12,8 l-12,2" {...O} strokeWidth={4}/></g>
  <path d="M-46,22 Q0,10 34,18 L70,20 L66,50 Q54,86 30,92 Q4,96 -16,74 Q-38,54 -46,22Z" fill="#e9eff4" {...O}/>
  <path d="M-46,22 Q-38,54 -16,74 Q-4,88 10,92 Q-8,60 -14,17Z" fill="#8898b4" opacity={.6}/><path d="M-20,34 Q10,28 60,32" stroke="#aebccd" strokeWidth={4} fill="none"/>
  <path d={m==='scared'?'M-8,60 Q24,40 56,56':'M-26,42 Q18,82 62,40'} fill="none" stroke="#b30d28" strokeWidth={8} strokeLinecap="round"/>
  {m!=='scared'&&<path d="M-16,42 l-3,14 M-2,51 l-2,14 M14,55 v14 M30,53 l2,14 M46,46 l4,13" stroke="#b30d28" strokeWidth={5} strokeLinecap="round"/>}
  <path d="M60,20 L74,6 M-46,24 L-60,8" stroke="#dfe6ee" strokeWidth={4}/>
  <path d={`M-62,30 C-84,-60 -60,-124 6,-126 C64,-124 84,-70 70,-14 L60,-44 L50,-20 L38,-52 L24,-24 L8,-56 L-6,-22 L-22,-50 C-34,-10 ${-40+sway*.3},60 ${-48+sway*.6},120 L${-66+sway*.8},150 Q-52,80 -62,30Z`} fill="#17131f" {...O}/>
  <path d="M-48,-70 Q-24,-110 20,-108 M-40,-50 Q-22,-88 6,-92" stroke="#4a4270" strokeWidth={6} fill="none" strokeLinecap="round"/>
</g>};
export const Scissors:React.FC<{open:number}>=({open})=><g>{[-1,1].map(d=><g key={d} transform={`rotate(${d*open*20})`}>
  <path d={`M${-7*d},26 L${-12*d},-150 L${4*d},-196 L${11*d},26Z`} fill={d>0?'#f0f5f8':'#9fb0c0'} {...O} strokeWidth={6}/><path d={`M${3*d},-160 L${6*d},10`} stroke={d>0?'#fff':'#d2dee7'} strokeWidth={3}/>
  <ellipse cx={d*23} cy={62} rx={22} ry={33} fill="none" stroke={K} strokeWidth={24}/><ellipse cx={d*23} cy={62} rx={22} ry={33} fill="none" stroke="#c8193a" strokeWidth={11}/><path d={`M${d*40},50 q${d*4},14 ${-d*4},30`} stroke="#ff7a8e" strokeWidth={4} fill="none"/></g>)}<circle r={9} fill="#e8b13a" {...O} strokeWidth={5}/></g>;

const Silbon:React.FC<Face>=p=><g>
  <g transform="translate(-112,-6) rotate(-14)">{[[-30,-52,-14],[4,-70,6],[38,-46,24]].map(([x,y,r],i)=><g key={i} transform={`translate(${x},${y}) rotate(${r})`}><path d="M0,60 V0" {...O} strokeWidth={26}/><path d="M0,60 V0" stroke="#ece1c6" strokeWidth={14}/><circle cx={-9} cy={-4} r={12} fill="#ece1c6" {...O} strokeWidth={5}/><circle cx={9} cy={-4} r={12} fill="#ece1c6" {...O} strokeWidth={5}/></g>)}<path d="M-70,10 Q0,-14 74,12 L100,190 H-100Z" fill="#8a673c" {...O}/><path d="M-70,10 L-100,190 H-40 L-24,2Z" {...D}/><path d="M-72,14 Q0,-8 74,16" stroke="#e0c78f" strokeWidth={8} strokeDasharray="13 9" fill="none"/></g>
  <path d="M-100,240 L-84,150 L-28,122 L26,140 L74,158 L104,240Z" fill="#cbb88d" {...O}/><path d="M-22,122 L18,136 L34,240 H-34Z" fill="#8b7a5f" {...O} strokeWidth={5}/><path d="M-20,164 l40,10 M-24,186 l50,10 M-26,208 l56,8" stroke="#4d4234" strokeWidth={6}/><path d="M-100,240 L-84,150 L-28,122 L-44,240Z" {...D}/>
  <g transform="translate(0,2)"><SilbonFace {...p}/></g></g>;
const Kuchi:React.FC<Face>=p=><g><KuchiHair {...p}/><path d="M-118,240 L-92,142 L-30,104 L44,104 L96,142 L118,240Z" fill="#b5122c" {...O}/><path d="M-118,240 L-92,142 L-30,104 L-40,240Z" {...D}/><path d="M-36,96 L-52,146 L6,176 L62,146 L50,92 L6,130Z" fill="#7c0a1e" {...O}/><KuchiFace {...p}/><g transform="translate(96,170) rotate(18) scale(.95)"><Scissors open={.75}/><path d="M-20,30 q18,-20 44,-6 q8,24 -12,34 q-30,4 -32,-28Z" fill="#f2e2dd" {...O} strokeWidth={5}/></g></g>;
const Llorona:React.FC<Face>=({sway=0,blink=0,bare=false})=><g>
  <path d={`M-150,240 C-130,120 -128,-40 -96,-90 C-60,-150 40,-156 78,-92 C104,-40 100,120 ${134+sway},240Z`} fill="#b9cbd9" {...O}/><path d="M-150,240 C-130,120 -128,-40 -96,-90 Q-80,-116 -56,-128 C-90,-40 -84,130 -92,240Z" fill="#5d7793" opacity={.75}/>
  <path d="M-62,240 L-74,40 C-80,-60 -40,-104 14,-104 C66,-100 84,-50 78,40 L70,240Z" fill="#141c2c" {...O}/>
  <path d="M-44,-62 C-54,0 -44,50 -10,86 Q12,106 34,96 Q58,70 62,30 L72,20 L60,-6 L62,-58 Q10,-92 -44,-62Z" fill="#9fbccb" {...O}/><path d="M-44,-62 C-54,0 -44,50 -10,86 L8,98 L-8,40 L-14,-74Z" fill="#456884" opacity={.6}/>
  <path d="M-22,-8 Q4,-36 30,-10 Q26,22 2,22 Q-20,16 -22,-8Z M42,-10 Q56,-26 68,-6 Q64,18 48,14Z" fill="#0c1220"/>
  <circle cx={8} cy={0} r={7*(1-blink)} fill="#8ff0ff"/><circle cx={57} cy={0} r={6*(1-blink)} fill="#8ff0ff"/>
  <path d="M-4,18 C-8,50 0,70 -6,100 M54,14 C58,40 50,60 52,92" stroke="#0c1220" strokeWidth={14} fill="none" strokeLinecap="round"/><path d="M4,20 C2,46 8,64 4,92 M58,16 C60,38 54,56 56,80" stroke="#6fd8f5" strokeWidth={8} fill="none" strokeLinecap="round"/><path d="M4,90 q-9,18 0,24 q9,-6 0,-24Z M56,80 q-8,16 0,22 q8,-6 0,-22Z" fill="#b6f3ff"/>
  <path d="M-24,-34 Q4,-54 26,-38 M42,-38 Q56,-48 68,-32" fill="none" {...O}/><path d="M18,52 Q36,38 46,56 Q44,88 28,86 Q14,76 18,52Z" fill={K}/><path d="M22,58 Q34,48 42,58" stroke="#c7dfe8" strokeWidth={5} fill="none"/>
  <path d={`M-52,-50 C-66,20 -52,80 ${-64+sway},150 M-36,-72 C-50,-10 -50,40 -58,96 M66,-40 C80,20 70,90 ${80+sway},150`} stroke="#141c2c" strokeWidth={13} fill="none" strokeLinecap="round"/>
  <path d="M-84,-70 Q-50,-128 20,-132 M-104,60 Q-112,130 -124,200 M100,60 Q106,140 118,210" stroke="#f3f9fc" strokeWidth={7} fill="none" strokeLinecap="round"/>
  {!bare&&<><path d="M20,240 L34,176 Q48,150 66,160 L96,146 L84,174 L104,172 L84,192 L98,198 L72,210 L70,240Z" fill="#9fbccb" {...O} strokeWidth={6}/></>}</g>;
const Krampus:React.FC<Face>=({sway=0,blink=0,bare=false})=><g>
  {!bare&&<><path d="M-150,240 L-160,190 L-134,192 L-142,146 L-108,152 L-104,108 L-60,120 L70,116 L104,146 L102,112 L134,156 L160,200 L150,240Z" fill="#33201c" {...O}/><path d="M-120,180 l14,30 M-80,150 l10,34 M100,170 l-8,30 M60,150 l4,30" stroke="#6a463a" strokeWidth={6} strokeLinecap="round"/></>}
  <path d="M-34,-84 C-70,-110 -110,-120 -124,-178 C-126,-206 -100,-214 -86,-196 C-70,-160 -30,-150 14,-104Z" fill="#a8937a" {...O}/><path d="M44,-94 C62,-130 96,-134 100,-176 C98,-204 124,-208 130,-186 C140,-136 110,-100 76,-76Z" fill="#a8937a" {...O}/><path d="M-112,-150 l24,-20 M-94,-132 l18,-26 M-70,-122 l12,-24 M-44,-112 l8,-20 M96,-140 l28,10 M84,-120 l22,14 M66,-108 l18,16" stroke="#5b4a3a" strokeWidth={6}/>
  <path d="M-70,-70 L-104,-40 L-82,-30 L-112,14 L-84,18 L-104,68 L-70,66 L-74,112 L-34,96 L-10,150 L18,118 L42,142 L58,92 L82,98 L76,40 L92,-20 L74,-70 Q0,-122 -70,-70Z" fill="#3f2823" {...O}/>
  <path d="M-40,-58 C-52,0 -40,50 -12,84 L40,92 Q60,70 66,40 L96,26 L74,-10 L68,-56 Q10,-84 -40,-58Z" fill="#a0362a" {...O}/><path d="M-40,-58 C-52,0 -40,50 -12,84 L6,86 L-8,30 L-12,-70Z" {...D}/>
  <path d="M-24,-6 L24,-18 L20,14 Q-6,20 -24,-6Z M46,-18 L74,-8 L66,12 L48,10Z" fill="#ffe04a" {...O} strokeWidth={5}/>{blink<.6&&<path d="M6,-12 L10,12 M60,-12 L60,9" stroke={K} strokeWidth={6}/>}<path d="M-34,-22 L28,-32 M44,-32 L80,-18" {...O} strokeWidth={10}/><path d="M66,-4 L60,28 L94,30" fill="none" {...O} strokeWidth={5}/><circle cx={80} cy={26} r={4} fill={K}/>
  <path d="M-20,48 Q30,36 78,42 Q72,86 34,90 Q-6,88 -20,48Z" fill="#1c0808" {...O}/><path d="M-12,49 l8,20 l10,-22Z M14,44 l6,14 l8,-16Z M42,41 l5,13 l8,-14Z M62,41 l3,19 l11,-18Z M2,82 l8,-15 l9,18Z M44,87 l5,-16 l9,10Z" fill="#fff3d6"/>
  <path d={`M16,72 C26,110 ${20+sway},140 ${44+sway*1.6},168 Q${70+sway*1.6},180 ${64+sway*1.6},152 C52,130 54,100 46,72Z`} fill="#d8324c" {...O} strokeWidth={6}/><path d={`M30,82 C38,110 ${40+sway},130 ${52+sway*1.4},156`} stroke="#8a1328" strokeWidth={4} fill="none"/>
  {!bare&&<>{[0,1,2,3,4,5].map(i=><g key={i} transform={`translate(${-128+i*30},${160+i*13}) rotate(${i%2?30:-20})`}><ellipse rx={20} ry={12} fill="none" stroke={K} strokeWidth={15}/><ellipse rx={20} ry={12} fill="none" stroke="#8d99aa" strokeWidth={7}/></g>)}</>}</g>;
const Befana:React.FC<Face>=({sway=0,blink=0,bare=false})=><g>
  {!bare&&<><g transform={`translate(-104,30) rotate(${-24+sway*.2})`}><path d="M0,240 V-60" {...O} strokeWidth={24}/><path d="M0,240 V-60" stroke="#8a5a2e" strokeWidth={13}/><path d="M-20,-60 L-50,-176 L-26,-160 L-14,-196 L4,-164 L22,-194 L30,-160 L52,-174 L22,-60Z" fill="#c9943c" {...O}/><path d="M-22,-160 L-8,-70 M4,-160 L2,-70 M28,-158 L12,-70" stroke="#7d5518" strokeWidth={5}/><path d="M-22,-76 H24" stroke="#8e1f28" strokeWidth={14}/></g></>}
  {!bare&&<><path d="M-130,240 L-104,150 L-40,112 L60,112 L112,150 L132,240Z" fill="#3e4f73" {...O}/><path d="M-130,240 L-104,150 L-40,112 L-46,240Z" {...D}/><path d="M60,190 h42 v38 h-42Z" fill="#b5722e" {...O} strokeWidth={5}/><path d="M54,196 l12,2 M54,220 l12,-2 M96,196 l12,-2" stroke="#efd9a4" strokeWidth={4}/></>}
  <path d="M-46,-54 C-58,0 -44,52 -10,88 Q14,118 46,100 Q62,84 60,62 L70,40 L68,-54 Q8,-84 -46,-54Z" fill="#d3a07c" {...O}/><path d="M-46,-54 C-58,0 -44,52 -10,88 L10,104 L-6,44 L-14,-66Z" fill="#7b4a4a" opacity={.5}/>
  <path d="M-46,-46 Q-30,-6 -44,34 L-24,-14 L-8,-50Z M30,-60 L50,-30 L72,-50Z" fill="#dfe2ea" {...O} strokeWidth={5}/>
  <ellipse cx={4} cy={-8} rx={17} ry={14*(1-blink)+1} fill="#fff" {...O} strokeWidth={5}/><ellipse cx={52} cy={-10} rx={11} ry={12*(1-blink)+1} fill="#fff" {...O} strokeWidth={5}/>{blink<.6&&<><circle cx={10} cy={-7} r={6} fill="#3f7a4c"/><circle cx={10} cy={-7} r={3} fill={K}/><circle cx={55} cy={-9} r={5} fill="#3f7a4c"/><circle cx={55} cy={-9} r={2.6} fill={K}/></>}
  <path d="M-20,-30 Q2,-44 24,-26 M42,-28 Q56,-40 68,-24" stroke="#dfe2ea" strokeWidth={11} fill="none" strokeLinecap="round"/><path d="M-14,14 Q4,20 18,12 M-20,40 Q-16,56 -4,66" stroke="#8a5a48" strokeWidth={4} fill="none"/>
  <path d="M34,-12 Q38,14 92,38 Q112,54 90,62 Q58,64 34,46Z" fill="#c4825f" {...O}/><path d="M50,8 Q66,24 90,36" stroke="#eec0a0" strokeWidth={6} fill="none" strokeLinecap="round"/><circle cx={74} cy={56} r={7} fill="#6e3d30"/><path d="M76,60 l6,10" stroke={K} strokeWidth={3}/>
  <path d="M-8,68 Q26,92 64,70 Q58,98 34,100 Q4,96 -8,68Z" fill="#331016" {...O} strokeWidth={6}/><path d="M8,76 l1,12 h11 v-8Z M40,80 l1,9 h10 l1,-13Z" fill="#fff3d0"/>
  <path d="M-58,56 C-92,-40 -72,-126 6,-130 C76,-128 98,-66 78,-24 Q70,-70 8,-74 Q-46,-66 -42,-10 Q-44,60 -8,100 L-34,138 L-78,120 L-52,98Z" fill="#6b3596" {...O}/><path d="M-58,56 C-92,-40 -72,-126 -20,-128 Q-66,-60 -50,60Z" {...D}/>{[[-54,-60],[-22,-100],[26,-104],[62,-74],[-60,-6],[-52,60]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={7} fill="#f3b53a"/>)}<path d="M-40,132 L-86,168 M-34,136 L-46,184" {...O} strokeWidth={18}/><path d="M-40,132 L-86,168 M-34,136 L-46,184" stroke="#6b3596" strokeWidth={8}/></g>;
export {Llorona as LloronaB,Krampus as KrampusB,Befana as BefanaB};
export const BUSTS:Record<string,React.FC<Face>>={'el-silbon':Silbon,'kuchisake-onna':Kuchi,'la-llorona':Llorona,krampus:Krampus,befana:Befana,wendigo:WendigoB,skinwalker:SkinwalkerB,anansi:AnansiB,aswang:AswangB,'teke-teke':TekeB,chupacabra:ChupacabraB,jiangshi:JiangshiB,'el-cuco':CucoB,'baba-yaga':YagaB,bigfoot:BigfootB,gumiho:GumihoB,mothman:MothmanB,pontianak:PontianakB,kitsune:KitsuneB,banshee:BansheeB};
export const TINT:Record<string,[string,string]>={'el-silbon':['#6d5a2a','#1a2140'],'kuchisake-onna':['#7a2540','#1d1430'],'la-llorona':['#2f7896','#101c38'],krampus:['#94502a','#22121c'],befana:['#7a5fb0','#1c1a3c'],wendigo:['#3f7f9a','#0f1c30'],skinwalker:['#8a5a3a','#1c1626'],anansi:['#b0702a','#1f1636'],aswang:['#a8385a','#0f2430'],'teke-teke':['#3f9a94','#15204a'],chupacabra:['#a8483a','#152a26'],jiangshi:['#c2663a','#14283f'],'el-cuco':['#a06ab8','#17133a'],'baba-yaga':['#5f8a4a','#14241f'],bigfoot:['#4f8f7a','#142a2c'],gumiho:['#c9607a','#221736'],mothman:['#8a2f3a','#14121f'],pontianak:['#3f9a7a','#12242e'],kitsune:['#3a6fb0','#171a3c'],banshee:['#4a9a5a','#10242a']};
