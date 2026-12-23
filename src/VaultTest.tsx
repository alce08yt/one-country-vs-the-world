import React from 'react';
import {AbsoluteFill,Easing,useCurrentFrame,useVideoConfig} from 'remotion';
import {K,kf,lerp,back,rnd} from './util';
import {txt,At,blinkAt} from './ui';
import {VaultWall,EmptyCell,TitleCard,House,Grandma,Mateo} from './vault';
const lin=(x:number)=>x,inQ=Easing.in(Easing.quad),O={stroke:K,strokeWidth:8,strokeLinejoin:'round' as const,strokeLinecap:'round' as const};
export const CUT=[2.45,4.3,7,9.55,13.02,14.02,16,17.25];
const Skirt:React.FC<{kneel:number}>=({kneel})=><g><path d={kneel?'M-104,20 C-170,70 -190,130 -176,176 L150,176 Q178,120 108,20Z':'M-104,20 L-150,420 H150 L108,20Z'} fill="#7a2434" {...O}/><path d={kneel?'M-104,20 C-170,70 -190,130 -176,176 L-60,176 Q-80,90 -44,20Z':'M-104,20 L-150,420 H-50 L-40,20Z'} fill="#3f1020" opacity={.75}/><path d={kneel?'M-160,140 H150':'M-140,340 H140'} stroke="#e8b13a" strokeWidth={8} strokeDasharray="16 10"/></g>;
const Table:React.FC<{t:number}>=({t})=><g transform="translate(90,1290)"><path d="M-260,0 H290 V34 H-260Z" fill="#9a663c" {...O}/><path d="M-250,34 H270 V70 H-250Z M210,70 V330 h44 V70Z M-190,70 V330 h44 V70Z" fill="#5a3723" {...O}/><path d="M-230,14 H120 M170,16 h70" stroke="#c98a4e" strokeWidth={6} strokeLinecap="round"/><g transform="translate(196,0)"><path d="M-34,-4 L-28,-62 H28 L34,-4Z" fill="#3f7a74" {...O} strokeWidth={7}/><path d="M30,-50 q30,6 6,36" fill="none" {...O}/><path d={`M-8,-74 q${10+Math.sin(t*3)*6},-20 0,-40 M12,-72 q${8+Math.sin(t*3+1)*6},-18 0,-36`} stroke="#fff" strokeWidth={6} fill="none" opacity={.4} strokeLinecap="round"/></g></g>;
const Ha:React.FC<{u:number;x:number;y:number}>=({u,x,y})=><>{[0,1,2].map(i=>{const p=(u*1.1+i/3)%1;return <text key={i} transform={`translate(${x+p*90},${y-p*120+i*6}) rotate(${-8+i*8}) scale(${.5+p*.5})`} fontFamily="Anton" fontSize={64} fill="#ffcf6b" stroke={K} strokeWidth={12} paintOrder="stroke" opacity={p>.75?(1-p)*4:1}>HA</text>})}</>;
const Scene:React.FC<{t:number}>=({t})=>{const [c1,c2,c3,c4,c5,c6,c7,c8]=CUT;
 if(t<c1)return <VaultWall t={t}/>;if(t<c2)return <EmptyCell t={t} u={t-c1}/>;if(t<c3)return <TitleCard t={t} u={t-c2}/>;
 if(t<c4){const u=t-c3,k=lerp(u,.35,1.7),wh=.2+.8*k;return <House t={t} x={kf(u,[[0,440],[2.7,520]],lin)} y={kf(u,[[0,940],[2.7,1010]],lin)} z={kf(u,[[0,1.02],[2.7,1.2]],lin)} whip={wh}>
  <g transform="translate(120,1240) scale(.86)"><Mateo t={t} mood={u>1.6?'laugh':'doubt'} hN={[60,-20]} hF={[120,-40]} head={u>1.6?-8:6} look={.8} blink={blinkAt(t,1)}/></g><Table t={t}/>
  <g transform="translate(400,1150) rotate(13)"><Skirt kneel={1}/><Grandma t={t} hN={[70+k*20,60]} hF={[130+k*70,40+k*10]} head={16} stern={.7} look={.6} blink={blinkAt(t,.3)}/></g></House>}
 if(t<c5){const u=t-c4;return <House t={t} x={kf(u,[[0,310],[3.5,270]],lin)} y={kf(u,[[0,1010],[3.5,985]],lin)} z={kf(u,[[0,1.42],[3.5,1.7]],lin)}>
  <g transform="translate(500,1290) scale(.92)"><Skirt kneel={0}/><Grandma t={t} hN={[-30,-60]} hF={[40,-66]} head={-3} stern={1.2} look={-1} blink={blinkAt(t,1.4)}/></g>
  <g transform={`translate(190,${1255}) rotate(${Math.sin(u*5)*2-4})`}><Mateo t={t} mood="laugh" hN={[60+Math.sin(u*22)*4,-60]} hF={[104,-96+Math.sin(u*11)*10]} head={-10+Math.sin(u*11)*5}/></g><Table t={t}/><Ha u={u} x={330} y={820}/></House>}
 if(t<c6){const u=t-c5;return <House t={t} x={kf(u,[[0,500],[1.2,490]],lin)} y={kf(u,[[0,1010],[1.2,985]],lin)} z={kf(u,[[0,1.75],[1.2,2.0]],lin)}>
  <g transform="translate(470,1290)"><Skirt kneel={0}/><Grandma t={t} hN={[-20,-50]} hF={[176+Math.sin(u*9)*5,-318]} head={-2+Math.sin(u*7)*3} stern={1.4} talk={Math.abs(Math.sin(u*9))} blink={0}/></g></House>}
 if(t<c7){const u=t-c6;return <House t={t} notes={c6-.9} dim={.45} x={kf(u,[[0,690],[2,735]],lin)} y={kf(u,[[0,900],[2,950]],lin)} z={kf(u,[[0,1.25],[2,2.05]])}/>}
 if(t<c8){const u=t-c7;return <House t={t} dim={.7} shade={lerp(u,-.05,.6)} x={kf(u,[[0,690],[1.35,660]],lin)} y={kf(u,[[0,1300],[1.35,1330]],lin)} z={kf(u,[[0,1.85],[1.35,2.05]],lin)}/>}
 const u=t-c8,fear=u>1.75;return <House t={t} dim={lerp(u,.4,1.4,.7,1)} watcher={lerp(u,.8,1.8)} x={kf(u,[[0,250],[3,215]],lin)} y={kf(u,[[0,960],[3,935]],lin)} z={kf(u,[[0,1.6],[3,1.86]])}>
  <g transform={`translate(${365+Math.sin(u*40)*(fear?2.5:0)},1290)`}><path d="M-100,40 L-112,420 H-12 L0,140 L14,420 H112 L100,40Z" fill="#33405f" {...O}/><path d="M-100,56 H100" stroke="#4a2a1a" strokeWidth={22}/><Mateo t={t} mood={fear?'fear':'doubt'} hN={[-20,-60]} hF={fear?[70,-170]:[60,-60]} head={kf(u,[[0,-8],[.5,4],[1.7,4],[1.9,-3]])} look={u<.9?1:u<1.75?-.4:-1} blink={fear?0:blinkAt(t,.6)}/></g></House>};
export const VaultTest:React.FC<{test:any}>=({test})=>{const fr=useCurrentFrame(),{fps}=useVideoConfig(),t=fr/fps,esc=test.marks.escaped,cap=test.caps.find((c:any,i:number)=>t>=c.s-.04&&t<Math.min(c.e+.22,(test.caps[i+1]?.s??99)-.04));
 const fl=CUT.reduce((v,c)=>t>=c&&t<c+.1?Math.max(v,1-(t-c)/.1):v,0),sh=[esc,CUT[1]].reduce((a,h)=>t>=h&&t<h+.3?Math.max(a,1-(t-h)/.3):a,0),wq=lerp(t,CUT[0],CUT[0]+.18,0,1,back);
 return <AbsoluteFill style={{background:'#05070c',overflow:'hidden'}}><AbsoluteFill style={{transform:`translate(${Math.sin(fr*2.7)*15*sh}px,${Math.cos(fr*3.3)*15*sh}px) scale(${1+.03*sh+fl*.03})`}}><Scene t={t}/></AbsoluteFill>
  {t<CUT[0]&&<><At y={210} s={lerp(t,0,.18,1.25,1)} z={5}><div style={txt(130,'#fff',22)}>One has</div></At>{t>=esc-.02&&<At y={372} z={6} r={-3} s={lerp(t,esc,esc+.14,2.1,1,inQ)*(1+.012*Math.sin(t*20))}><div style={{background:'#d3122b',border:`8px solid ${K}`,boxShadow:'0 0 0 6px #fff',padding:'0 34px'}}><span style={txt(172,'#fff',0)}>Escaped</span></div></At>}</>}
  {t>=CUT[0]&&t<CUT[1]&&<><At y={278} s={wq}><div style={txt(128,'#fff',22)}>Who takes</div></At><At y={1400} s={lerp(t,CUT[0]+.35,CUT[0]+.55,0,1,back)}><div style={txt(150,'#fff',24)}><span style={{color:'#ff2f45'}}>You</span> tonight?</div></At></>}
  {cap&&<At y={1410} z={9} s={lerp(t,cap.s-.04,cap.s+.1,.86,1,back)}><div style={{...txt(Math.min(108,1640/cap.text.length),'#fff',19)}}>{cap.text.split(' ').map((w:string,i:number)=><span key={i} style={{color:w===cap.key?'#ff2f45':'#fff'}}>{i?' ':''}{w}</span>)}</div></At>}
 </AbsoluteFill>};
