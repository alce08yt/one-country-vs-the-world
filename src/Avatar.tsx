import React from 'react';
import {AbsoluteFill} from 'remotion';
import {SilbonFace} from './busts';
import {K,rnd} from './util';
/* profile picture: everything important sits inside the circle TikTok cuts out */
export const Avatar:React.FC=()=><AbsoluteFill><svg viewBox="0 0 1080 1080"><defs>
 <radialGradient id="bg" cy=".42"><stop offset="0" stopColor="#c21f38"/><stop offset=".6" stopColor="#6d0d1f"/><stop offset="1" stopColor="#22040b"/></radialGradient>
 <radialGradient id="mo" cx=".4" cy=".35"><stop offset="0" stopColor="#fff8e2"/><stop offset=".75" stopColor="#f3dda8"/><stop offset="1" stopColor="#d3ae72"/></radialGradient>
 <radialGradient id="gl"><stop offset=".55" stopColor="#ffc66b" stopOpacity=".75"/><stop offset="1" stopColor="#ffc66b" stopOpacity="0"/></radialGradient></defs>
 <rect width={1080} height={1080} fill="url(#bg)"/>{Array.from({length:24},(_,i)=><path key={i} transform={`translate(540,500) rotate(${i*15})`} d="M0,0 L-46,-900 H46Z" fill="#ff5a4a" opacity={i%2?.16:0}/>)}
 <circle cx={540} cy={475} r={470} fill="url(#gl)"/><circle cx={540} cy={475} r={345} fill="url(#mo)" stroke={K} strokeWidth={16}/>
 {[[-190,-170,46],[215,-110,34],[-245,40,30],[230,120,50],[-150,205,26]].map(([x,y,r],i)=><circle key={i} cx={540+x} cy={475+y} r={r} fill="#d2b27c" opacity={.6}/>)}
 <g transform="translate(262,640) rotate(-14) scale(2.1)">{[[-34,-60,-16],[6,-84,6]].map(([x,y,r],i)=><g key={i} transform={`translate(${x},${y}) rotate(${r})`}><path d="M0,90 V0" stroke={K} strokeWidth={31} strokeLinecap="round"/>{[-11,11].map(k=><circle key={k} cx={k} cy={-4} r={14} fill="#f5ecd4" stroke={K} strokeWidth={7}/>)}<path d="M0,90 V0" stroke="#f5ecd4" strokeWidth={17}/></g>)}<path d="M-74,10 Q0,-14 74,12 L110,240 H-120Z" fill="#94703f" stroke={K} strokeWidth={9}/><path d="M-74,10 L-120,240 H-50 L-24,2Z" fill="#4c3726" opacity={.75}/><path d="M-74,14 Q0,-8 74,16" stroke="#e0c78f" strokeWidth={10} strokeDasharray="15 10" fill="none"/></g>
 <g strokeLinejoin="round" stroke={K} strokeWidth={18}><path d="M236,1120 L300,900 L440,820 L560,860 L700,830 L830,910 L880,1120Z" fill="#d8c394"/><path d="M440,820 L560,880 L650,1120 H410Z" fill="#8f7d60" strokeWidth={13}/></g><path d="M236,1120 L300,900 L440,820 L400,1120Z" fill={K} opacity={.3}/><path d="M452,930 L590,955 M444,990 L610,1010 M440,1050 L630,1066" stroke="#4d4234" strokeWidth={16} strokeLinecap="round"/>
 <g transform="translate(518,590) scale(2.28)"><SilbonFace whistle={.9} sway={4}/></g>
 {[[862,742,1.2,10]].map(([x,y,s,r],i)=><g key={i} transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M0,0 V-120 L70,-140 V-22" fill="none" stroke={K} strokeWidth={36} strokeLinejoin="round" strokeLinecap="round"/><path d="M0,0 V-120 L70,-140 V-22" fill="none" stroke="#ff9326" strokeWidth={17}/><ellipse cx={-18} cy={4} rx={29} ry={21} fill="#ff9326" stroke={K} strokeWidth={9}/><ellipse cx={52} cy={-18} rx={29} ry={21} fill="#ff9326" stroke={K} strokeWidth={9}/></g>)}
</svg></AbsoluteFill>;
