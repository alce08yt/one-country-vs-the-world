import React from 'react';
import {Easing,Img,staticFile} from 'remotion';
import {K,kf,lerp,back,rnd,P} from './util';
import {blinkAt,txt,At,Stamp} from './ui';
import {Bone,Hand} from './rigs';
import {Krampus} from './rigs2';
import {Sav,sit,Swallow,Pull,Suck,Rings,Note,Burst,Num,win,Sh,G,Chain} from './scenes';
import {Chupacabra,Goat,Kid5} from './cast5';
import {Bubble} from './ep02';
import {Backdrop,Front,Shrine,Defs,Layer,Cam} from './arena';
const lin=(x:number)=>x,inQ=Easing.in(Easing.quad),outQ=Easing.out(Easing.quad);
const O={stroke:K,strokeWidth:8,strokeLinejoin:'round' as const,strokeLinecap:'round' as const};
/* ------------------------------------------------ Christmas on the Venezuelan plains */
const Lights:React.FC<{t:number}>=({t})=>{const L=[[634,985],[692,915],[750,842],[812,834],[876,826],[940,814],[992,872],[1046,934],[1104,994]],C=['#ff4350','#ffd24a','#3fd07a','#4fb8ff'];return <g><path d={'M'+L.map((p,i)=>i?`Q${(p[0]+L[i-1][0])/2},${(p[1]+L[i-1][1])/2+24} ${p[0]},${p[1]}`:`${p[0]},${p[1]}`).join(' ')} fill="none" stroke={K} strokeWidth={5}/>{L.slice(1).map((p,i)=>[.3,.75].map((k,j)=>{const x=L[i][0]+(p[0]-L[i][0])*k,y=L[i][1]+(p[1]-L[i][1])*k+16,n=i*2+j,on=.45+.55*Math.max(0,Math.sin(t*5+n*1.7));return <g key={n}><circle cx={x} cy={y} r={24} fill={C[n%4]} opacity={.35*on}/><ellipse cx={x} cy={y+3} rx={7} ry={10} fill={C[n%4]} stroke={K} strokeWidth={3} opacity={.55+.45*on}/></g>}))}</g>};
const Snow:React.FC<{t:number;k:number;wind?:number}>=({t,k,wind=40})=><g>{Array.from({length:54},(_,i)=>{const s=.5+rnd(i)*1.1,p=(rnd(i+9)+t*(.09+s*.07))%1,x=((rnd(i+30)*1300+t*wind*s+Math.sin(t*1.3+i)*26)%1200+1200)%1200-60;return <circle key={i} cx={x} cy={p*2000-40} r={3.2+s*4.4} fill="#eef4ff" opacity={(.35+s*.35)*k}/>})}</g>;
const Drifts:React.FC<{k:number}>=({k})=>k<=0?null:<g opacity={Math.min(1,k*1.3)}>{[[90,1262,1.2],[330,1216,.8],[610,1236,.7],[1010,1372,1.2],[60,1500,1.6],[560,1500,1.5],[930,1560,1.7],[290,1404,1]].map(([x,y,s],i)=><path key={i} transform={`translate(${x},${y}) scale(${s*(.5+.5*k)},${s*k})`} d="M-120,10 Q-90,-16 -40,-14 Q0,-34 52,-18 Q100,-16 124,8 Q40,22 -120,10Z" fill="#c9d6ea" opacity={.75}/>)}</g>;
const Scene:React.FC<{t:number;cam:Cam;children:any;mid?:any;over?:any;tint?:string;snow?:number;drift?:number;front?:boolean;moon?:[number,number]}>=({t,cam,children,mid,over,tint='#1d2b52',snow=1,drift=.7,front=true,moon})=><svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0}}><Defs/><Backdrop t={t} cam={cam} moon={moon}/><Layer cam={cam} d={.74}><Lights t={t}/>{mid}</Layer><Layer cam={cam} d={1}><Drifts k={drift}/>{children}</Layer>{front&&<Front t={t} cam={cam}/>}{snow>0&&<Snow t={t} k={snow}/>}<rect width={1080} height={1920} fill={tint} opacity={.14}/><rect width={1080} height={1920} fill="url(#vig)"/>{over}</svg>;

/* ------------------------------------------------ props: bow, present, birch rods, calendar page, a sack that wants to be a goat */
const GR='#2fc06a',GD='#176b3e',RE='#d3263a',RD='#7e1322';
const BowTie:React.FC<{s?:number;r?:number}>=({s=1,r=0})=><g transform={`rotate(${r}) scale(${s})`}><path d="M-6,6 L-40,66 L-22,60 L-14,76 L8,10Z M6,6 L36,68 L20,60 L10,76 L-8,10Z" fill={GD} {...O} strokeWidth={6}/><path d="M0,0 C-28,-46 -76,-46 -74,-6 C-74,34 -30,30 0,0Z M0,0 C28,-46 76,-46 74,-6 C74,34 30,30 0,0Z" fill={GR} {...O}/><path d="M-14,-2 C-34,-20 -54,-20 -56,-4 M14,-2 C34,-20 54,-20 56,-4" stroke={GD} strokeWidth={6} fill="none" strokeLinecap="round"/><path d="M-46,-26 q10,-6 20,-2 M34,-28 q10,-2 18,4" stroke="#b8ffd2" strokeWidth={5} fill="none" strokeLinecap="round"/><rect x={-15} y={-16} width={30} height={32} rx={9} fill={GR} {...O} strokeWidth={6}/></g>;
/* bottom centre at 0,0 ; lid 0..1 flies off */
const Box:React.FC<{s?:number;lid?:number;bow?:boolean;hollow?:boolean}>=({s=1,lid=0,bow=true,hollow=false})=><g transform={`scale(${s})`}><path d="M-74,-104 H74 L68,0 H-68Z" fill={RE} {...O}/><path d="M-74,-104 H-34 L-32,0 H-68Z" fill={RD} opacity={.7}/><path d="M-14,-104 H14 L13,0 H-13Z" fill={GR} stroke={K} strokeWidth={5}/>{[[-50,-74],[46,-66],[-44,-28],[44,-24]].map(([x,y],i)=><path key={i} transform={`translate(${x},${y})`} d="M0,-9 L3,-3 L9,0 L3,3 L0,9 L-3,3 L-9,0 L-3,-3Z" fill="#ffe3a0"/>)}{hollow&&<ellipse cx={0} cy={-104} rx={72} ry={13} fill="#1c060a" {...O} strokeWidth={6}/>}
 {lid<1&&<g transform={`translate(${lid*170},${-lid*420+lid*lid*180}) rotate(${lid*250} 0 -118)`} opacity={lid>.8?(1-lid)*5:1}><path d="M-84,-134 H84 V-100 H-84Z" fill={RE} {...O}/><path d="M-84,-134 H-40 V-100 H-84Z" fill={RD} opacity={.7}/><path d="M-15,-134 H15 V-100 H-15Z" fill={GR} stroke={K} strokeWidth={5}/>{bow&&<g transform="translate(0,-142)"><BowTie s={.86}/></g>}</g>}</g>;
export const Birch:React.FC<{p:P;r:number}>=({p,r})=><g transform={`translate(${p[0]},${p[1]}) rotate(${r})`}>{[K,'#7b5a3a'].map((c,j)=><path key={c} d="M0,50 V-60 M-6,40 L-22,-190 M0,40 L-4,-226 M6,40 L18,-206 M8,40 L44,-172 M-8,40 L-48,-160 M-18,-150 l-20,-30 M16,-160 l22,-26 M-4,-180 l14,-30 M36,-130 l24,-16 M-38,-120 l-22,-18" stroke={c} strokeWidth={j?6:16} strokeLinecap="round" fill="none"/>)}<path d="M-18,-20 L20,-24 L20,-2 L-17,2Z" fill={RE} {...O} strokeWidth={5}/></g>;
const Page:React.FC<{s?:number}>=({s=1})=><g transform={`scale(${s})`}><path d="M-74,-90 H74 V82 L52,92 L30,84 L4,94 L-26,84 L-50,92 L-74,82Z" fill="#fff6e2" {...O}/><path d="M-74,-90 H74 V-40 H-74Z" fill={RE} {...O}/>{[-44,44].map(x=><path key={x} d={`M${x},-104 v26`} stroke={K} strokeWidth={12} strokeLinecap="round"/>)}<text y={-50} fontFamily="Anton" fontSize={40} fill="#fff" textAnchor="middle">DEC</text><text y={68} fontFamily="Anton" fontSize={106} fill={K} textAnchor="middle">25</text></g>;
/* drawn in the open sack's own coordinates: mouth at 0,0 looking right, body behind it. k(i) = how much of piece i is there */
const GoatDress:React.FC<{t:number;o:number;k:(i:number)=>number}>=({t,o,k})=>{const top=-150*o-20,bot=150*o+20;const S=(i:number,x:number,y:number,ch:any,r=0)=>k(i)<=0?null:<g transform={`translate(${x},${y}) rotate(${r}) scale(${k(i)})`}>{ch}</g>;return <g>
 {S(0,-34,top-20,<Bone x={0} y={-46} r={0} l={60}/>,-34)}{S(1,-104,Math.min(-120,top+16),<Bone x={0} y={-46} r={0} l={60}/>,-52)}
 {S(2,-140,-108,<g><path d="M0,0 C-40,-34 -96,-26 -112,18 C-70,34 -28,30 0,0Z" fill="#c9ad74" {...O}/><path d="M-14,2 C-44,-14 -78,-8 -92,14 C-62,22 -34,18 -14,2Z" fill="#8a673c"/></g>,Math.sin(t*5)*8)}
 {S(3,-92,-58,<g><circle r={33} fill="#fff6e2" {...O}/><rect x={-15+Math.sin(t*3)*4} y={-8} width={32} height={15} rx={6} fill={K}/><path d="M-40,-36 Q-6,-54 34,-34" {...O} fill="none"/></g>)}
 {S(4,-58,bot-6,<path d="M-26,-10 Q-20,44 -34,82 L-12,62 L-2,92 L10,60 L30,76 Q18,34 24,-10Z" fill="#e6d7a8" {...O} strokeWidth={6}/>,-6+Math.sin(t*6)*4)}
 {S(5,-150,146,<g transform={`rotate(${Math.sin(t*9)*16})`}><path d="M-17,2 Q0,-12 17,2 L25,42 H-25Z" fill="#e8b13a" {...O} strokeWidth={6}/><circle cy={47} r={8} fill="#8f561a" {...O} strokeWidth={4}/><path d="M-9,9 L-12,32" stroke="#fff0b0" strokeWidth={5} strokeLinecap="round"/></g>)}
 {S(2,-292,0,<path d="M0,0 q-44,-30 -58,4 q26,-2 30,18 q16,4 28,-6Z" fill="#e6d7a8" {...O} strokeWidth={6}/>,Math.sin(t*12)*12)}</g>};
/* anything that has to sit on El Silbon's head or hat: same numbers as Sav and Silbon */
const OnHead:React.FC<{q:React.ComponentProps<typeof Sav>;children:any}>=({q,children})=>{const g=q.g??.99,br=Math.sin(q.t*2.7),a=q.lean+br*.014,hip=(q.hip??505)+br*3-(q.stride?Math.abs(Math.sin(q.t*10.1))*26:0),y=-316-br*5,c=Math.cos(a),s=Math.sin(a),d=q.dir;return <g transform={`translate(${q.x},${G}) scale(${g*(Math.abs(d)<.12?.12:d)},${g})`}><g transform={`translate(${16*c-y*s+18},${-hip+16*s+y*c-84}) rotate(${(q.head??0)+Math.sin(q.t*1.9)*1.8}) scale(1.06)`}>{children}</g></g>};
const SavB:React.FC<React.ComponentProps<typeof Sav>&{bow?:boolean}>=({bow=true,...q})=><><Sav {...q}/>{bow&&<OnHead q={q}><g transform="translate(6,-98)"><BowTie s={.82} r={-6+Math.sin(q.t*2.3)*4}/></g></OnHead>}</>;
/* same hat, too dark to see: only the eyes */
const Shade:React.FC<React.ComponentProps<typeof Sav>&{k:number}>=({k,...p})=>{const g=p.g??.99,e=(x:number)=>p.x+x*g*p.dir,y=G-903*g;return <><Sav {...p} bright={.1+.9*k}/>{k<.9&&!p.stride&&<g opacity={1-k}><circle cx={e(70)} cy={y} r={90*g} fill="#ff9d2e" opacity={.16}/><ellipse cx={e(44)} cy={y} rx={14*g} ry={11*g} fill="#ffb52e"/><ellipse cx={e(101)} cy={y} rx={9*g} ry={10*g} fill="#ffb52e"/></g>}</>};
type KQ=Omit<React.ComponentProps<typeof Kid5>,'t'>;
const Spot:React.FC<{t:number;kid?:KQ;goat?:number|null;chew?:number;box?:boolean;zz?:boolean}>=({t,kid,goat=1,chew=0,box=true,zz=false})=><g transform={`translate(888,${G+6})`}>{goat!==null&&<g transform="translate(122,-14) scale(-.8,.8)"><Goat t={t} fear={goat} chew={chew}/></g>}<ellipse cx={-88} cy={0} rx={62} ry={11} fill="#04050a" opacity={.5}/><g transform="translate(-92,-152)"><Kid5 t={t} blink={blinkAt(t,.8)} {...kid}/></g><Shrine t={t}/>{box&&<><ellipse cx={-212} cy={14} rx={86} ry={12} fill="#04050a" opacity={.5}/><g transform="translate(-212,14)"><Box s={.92}/></g></>}{zz&&[0,1,2].map(i=>{const p=(t*.5+i/3)%1;return <text key={i} x={-70+p*70} y={-260-p*120} fontFamily="Anton" fontSize={30+p*34} fill="#bfe0ff" stroke={K} strokeWidth={7} paintOrder="stroke" opacity={p>.8?(1-p)*5:1}>Z</text>})}</g>;
const Dust:React.FC<{u:number;at:number;x:number;y?:number;s?:number}>=({u,at,x,y=G,s=1})=>{const p=(u-at)/.5;return p<0||p>1?null:<>{[-1,1].map(q=>[0,1,2].map(i=><ellipse key={q+'-'+i} cx={x+q*(60+i*24+p*(90+i*40))*s} cy={y+4-p*30-i*4} rx={(20+p*40)*s} ry={(12+p*20)*s} fill="#8b8290" opacity={.55*(1-p)}/>))}</>};
const Heart:React.FC<{x:number;y:number;s:number}>=({x,y,s})=><path transform={`translate(${x},${y}) scale(${s})`} d="M0,22 C-46,-8 -24,-42 0,-20 C24,-42 46,-8 0,22Z" fill="#ff5a78" stroke={K} strokeWidth={7}/>;
const wind=(u:number)=>.65+.35*Math.sin(u*28);
const steps=(kx:number,k:number,u:number)=>k>0&&[0,1,2].map(i=>{const a=(u*2.6+i*.33)%1;return <ellipse key={i} cx={kx-60-a*70} cy={G-a*30} rx={20+a*44} ry={12+a*20} fill="#c9d6ea" opacity={.4*(1-a)}/>});

/* ------------------------------------------------ setup: a kid with a present, one Krampus, one more Krampus, and somebody on the roof */
export const Setup:React.FC<{u:number}>=({u})=>{const t=u+7,cam:Cam={x:kf(u,[[0,800],[1.2,790],[1.95,330],[3.9,350],[4.5,760],[6,775]]),y:kf(u,[[0,1190],[1.2,1175],[1.95,890],[3.9,880],[4.5,745],[6,730]]),z:kf(u,[[0,1.75],[1.2,1.62],[1.95,1.04],[3.9,1.14],[4.5,1.75],[6,1.95]])};
 const a=kf(u,[[1.1,-240],[2.0,140]],lin),b=kf(u,[[2.45,130],[3.0,395]]),wk=u<2?1:0,wb=u>2.45&&u<3?.8:0,look=lerp(u,3.75,3.95),up=lerp(u,4.65,4.95),wh=u>5.0&&u<6?wind(u):0;
 const roof:React.ComponentProps<typeof Sav>={t,x:0,dir:-1,lean:.2-up*.12,hip:255,feet:sit(1),full:.3,sh:false,head:20*(1-up)-4,closed:up<.6?1-up:undefined,wh,bright:.45+.55*up,hF:[-150,G-300]};
 return <Scene t={t} cam={cam} snow={lerp(u,.8,2)} drift={lerp(u,1.2,3.4,.1,.7)} front={u>1.3&&u<4.3} mid={u>1.5?<g transform={`translate(858,${985-G*.62}) scale(.62)`}><Sav {...roof}/></g>:null}>
  <g style={{filter:'brightness(.6)'}} transform={`translate(${b},${G-34}) scale(.92)`}><g opacity={lerp(u,2.4,2.5)}><Krampus t={t+.4} walk={wb} lean={.1-look*.16} hN={[210,-430]} hF={[270,-500+Math.sin(u*7)*14]} head={4-look*18} gN={.8}/></g></g>
  <g style={{filter:'brightness(.78)'}} transform={`translate(${a},${G-8}) scale(.98)`}><Krampus t={t} walk={wk} lean={.12-look*.16} hN={[170,-400+Math.sin(u*6)*12]} hF={[240,-450]} head={4-look*18} blink={blinkAt(t,.3)} gN={.8}/></g>
  <g transform={`translate(${kf(u,[[1.2,60],[2.3,500]],lin)},${G+22}) scale(.92)`}><ellipse cy={4} rx={150} ry={18} fill="#04050a" opacity={.5}/><Chupacabra t={t} walk={u>1.2&&u<2.3?1.2:0} lean={.12-look*.2} hN={[150,-120]} hF={[190,-150+Math.sin(u*9)*10]} head={look*-14} up={look} face={{jaw:.35+.2*Math.sin(u*7),wide:look,blink:blinkAt(t,.1)}}/></g>
  {steps(a,u>1.1&&u<2?1:0,u)}
  <Spot t={t} kid={{up:1,look:u<3.8?-1:0,hN:[-76,44],hF:[44,40]}}/>
  {u>3.8&&u<4.4&&[[185,400],[440,420],[575,900]].map(([x,y],i)=><Num key={i} x={x} y={y} s={lerp(u,3.8,3.95,0,1.2,back)} c="#ff4350">!</Num>)}
  {wh>0&&<g>{[0,1,2].map(i=>{const p=(u-5.0-i*.22)/1.1;return p<0||p>1?null:<Note key={i} i={i} x={770-p*150} y={690+Math.sin(p*7+i)*24-p*40} s={.4} o={p>.8?(1-p)*5:1}/>})}</g>}</Scene>};

/* ------------------------------------------------ fight 1: a sack, two bones and a bell make a very big goat */
export const F1:React.FC<{u:number}>=({u})=>{const t=u+13,d=8.6,W=win(u,d),done=u>=d;const cam:Cam={x:kf(u,[[0,330],[1.2,360],[2.1,225],[3.9,225],[4.5,590],[6.2,600],[6.9,470],[7.7,470],[8.5,540],[9.1,540],[10.4,530]]),y:kf(u,[[0,960],[1.2,920],[2.1,980],[3.9,960],[4.5,960],[6.2,960],[6.9,930],[7.7,940],[8.5,980],[9.1,890],[10.4,880]]),z:kf(u,[[0,1.08],[1.2,1.1],[2.1,1.34],[3.9,1.4],[4.5,1.12],[6.2,1.2],[6.9,1.02],[7.7,1.06],[8.5,1.22],[9.1,1.0],[10.4,1.08]])};
 const land=lerp(u,0,.4,0,1,inQ),spot=lerp(u,2.1,2.25)-lerp(u,3.95,4.1),bowing=spot*Math.max(0,Math.sin((u-2.3)*3.6)),want=lerp(u,6.3,6.6),jp=lerp(u,7.55,8.16,0,1,lin),yk=lerp(u,8.16,d-.02,0,1,inQ),crouch=lerp(u,7.2,7.5),sx=775;
 const st=lerp(u,3.3,3.8)-lerp(u,d,d+.45),sackOn=u<3.7||done,at:P=[590,1128],so=u<6.9?lerp(u,3.7,4.0,.05,.34,back):lerp(u,6.9,7.35,.34,1,back),pc=(i:number)=>lerp(u,4.35+i*.25,4.6+i*.25,0,1,back),talk=u>5.95&&u<6.9?Math.max(0,Math.sin((u-5.95)*6.6))*.3:0;
 const cx=205,mx=cx+(400-cx)*jp,my=G-70*jp-Math.sin(jp*Math.PI)*300;
 const C=<g transform={`translate(${mx},${u<.4?G-(1-land)*900:my}) scale(1.08) rotate(${jp>0?-30+jp*44:0} 0 -150)`}><Chupacabra t={t} air={u<.36||jp>0?1:0} lean={jp>0?.1:kf(u,[[.4,.3],[.7,0],[1.9,.1],[2.1,0]])+bowing*.42-want*.06-crouch*.1} hN={bowing>.05?[90+bowing*30,-70-bowing*20]:[150,-110+Math.sin(u*9)*12]} hF={spot>.5?[180,-300+bowing*220]:[190,-150-want*70+Math.sin(u*11)*12]} head={bowing*18+(u<1.9?Math.sin(u*9)*7-4:0)-want*8} up={want*.6+jp*.4} face={{jaw:jp>0?1:.3+.2*Math.sin(u*7)+want*.35,wide:Math.max(0,want),blink:want>.1?0:spot>.5?bowing*.9:blinkAt(t,.1)}}/></g>;
 return <Scene t={t} cam={cam} tint="#5a2a1a" snow={.5} drift={.35} over={spot>0?<g opacity={spot}><path d="M150,-20 L230,-20 L560,1560 L60,1560Z" fill="#fff1b8" opacity={.2}/>{Array.from({length:22},(_,i)=>{const p=((u-2.2)*.75+rnd(i))%1;return <path key={i} transform={`translate(${70+rnd(i+4)*640+Math.sin(u*4+i)*24},${360+p*1050}) rotate(${u*260+i*50})`} d="M-10,-6 H10 V6 H-10Z" fill={['#ff4350','#ffd24a','#3fd07a','#4fb8ff'][i%4]} opacity={p>.85?(1-p)*6:1}/>})}</g>:null}>
  <Spot t={t} box={!(!sackOn)} goat={u<8.9?1:0} chew={lerp(u,8.9,9.2)} kid={{up:kf(u,[[0,.7],[2.3,.4],[5,.9],[9,.9],[9.4,1.1]]),look:-1,happy:lerp(u,9,9.3),hF:u>9.2?[70,10+Math.sin(u*14)*8]:undefined}}/>
  <Dust u={u} at={.36} x={cx}/>{jp<=0&&<Sh x={cx} w={150*land}/>}
  {u<1.9&&u>.5&&[0,1,2].map(i=>{const p=(u*1.1+i/3)%1;return <path key={i} d={`M${760-p*400},${1130+Math.sin(p*9+i)*20} q-30,-22 -58,0 t-58,0`} stroke="#ffe3a0" strokeWidth={8} fill="none" strokeLinecap="round" opacity={.75*Math.sin(p*Math.PI)}/>})}
  <Sav t={t} x={sx+st*42} dir={-1} lean={.1+st*.24-(done?.1*W.up:0)} hip={505-st*250} feet={st>.02?sit(st):undefined} sack={sackOn} full={done?.45:.1} kick={done?W.kick:undefined} swing={done?W.sw:0} hN={sackOn?null:u<5.9?[690+Math.sin(u*13)*26,960+Math.cos(u*13)*26]:[700,1000]} hF={!sackOn?(u<5.9?[610+Math.sin(u*11+1)*30,930+Math.cos(u*15)*36]:[628,900+Math.sin(u*6)*8]):done&&W.tip>0?[sx-(120*W.tip+10),G-420-W.tip*510]:null} oF={done&&W.tip>.5?.1:.6} head={st*10+(u>6&&u<d?Math.sin(u*5)*3:0)}/>
  {!sackOn&&<><ellipse cx={at[0]+130} cy={G+6} rx={180} ry={20} fill="#04050a" opacity={.5}/>
   {[[60,0],[118,4],[190,0],[236,4]].map(([x,y],i)=>pc(i%2+1)<=0?null:<g key={i} transform={`translate(${at[0]+x},${G+4+y}) scale(1,${pc(i%2+1)}) rotate(180)`}><Bone x={0} y={4} r={0} l={64}/></g>)}
   <Swallow id="g1" at={at} mir o={so+talk} s={.96} rot={Math.sin(u*(jp>0?26:5))*2}>{yk>0&&<Pull from={[400,G-230]} to={[at[0]+110,at[1]]} k={yk} spin={20}>{C}</Pull>}</Swallow>
   <g transform={`translate(${at[0]},${at[1]}) scale(-.96,.96) rotate(${Math.sin(u*(jp>0?26:5))*2})`}><GoatDress t={t} o={so+talk} k={pc}/></g></>}
  {!done&&yk<=0&&C}
  <Bubble x={385} y={800} s={lerp(u,5.95,6.12,0,1.05,back)*(1-lerp(u,6.8,6.95))} w={170} tail={1} c="#fff3d6">Baaaa!</Bubble>
  {[0,1,2,3,4,5].map(i=><Burst key={i} u={u} at={4.45+i*.25} p={[at[0]+[30,100,140,90,60,150][i],at[1]+[-90,-140,-90,-60,90,130][i]]} d={.24}/>)}
  {want>.2&&u<7.7&&<><Num x={cx+90} y={G-470+Math.sin(u*10)*10} s={want*1.3} c="#ff4350">!</Num>{[0,1,2].map(i=>{const p=(u*1.6+i/3)%1;return <path key={i} d="M0,-14 q-9,15 0,21 q9,-6 0,-21Z" transform={`translate(${cx+232+i*12},${G-190+p*150}) scale(1.2)`} fill="#8fe2ff" stroke={K} strokeWidth={4} opacity={1-p}/>})}</>}
  {jp>0&&!done&&[0,1,2,3].map(i=><path key={i} d={`M${mx-90-i*30},${my-170+i*46} l-130,${50-jp*90}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={.6}/>)}
  {u>8.2&&!done&&<Suck t={t} at={at} a0={Math.PI}/>}</Scene>};

/* ------------------------------------------------ fight 2: he punishes, he never unwraps */
export const F2:React.FC<{u:number}>=({u})=>{const t=u+23.4,d=7.9,W=win(u,d),done=u>=d;const cam:Cam={x:kf(u,[[0,250],[1.0,330],[1.6,500],[2.1,520],[2.9,480],[3.7,500],[4.4,560],[5.0,450],[6.0,450],[7.0,460],[7.8,490],[8.4,530],[9.6,520]]),y:kf(u,[[0,820],[1.0,820],[1.6,820],[2.1,800],[2.9,780],[3.7,800],[4.4,900],[5.0,900],[6.0,860],[7.0,870],[7.8,890],[8.4,880],[9.6,870]]),z:kf(u,[[0,1.15],[1.0,1.06],[1.6,1.02],[2.1,1.1],[2.9,1.16],[3.7,1.1],[4.4,1.08],[5.0,1.06],[6.0,1.1],[7.0,1.08],[7.8,1.12],[8.4,1.0],[9.6,1.07]])};
 const X=795,BX=462,kx=kf(u,[[0,-210],[1.2,215]],lin),wk=u<1.2?1:0,hit=1.68,strike=lerp(u,1.25,1.5)-lerp(u,1.55,hit,0,1.55,inQ)+lerp(u,1.9,2.3,0,.55),rec=lerp(u,hit-.04,hit+.08)-lerp(u,1.9,2.2),pg=lerp(u,2.05,2.3,0,1,back)*(u<3.75?1:0),shy=lerp(u,2.5,2.8)-lerp(u,3.8,4.0),love=lerp(u,4.95,5.2),drop=lerp(u,4.75,5.15,0,1,inQ),bend=lerp(u,6.0,6.45),lid=lerp(u,6.85,7.5,0,1,lin),open=u>6.85&&u<d,so=lerp(u,6.88,7.2,.05,1,back),yk=lerp(u,7.36,d-.02,0,1,inQ);
 /* the present: from the kid's side, into his hand, over to Krampus */
 const g0:P=[676,G+20],g1:P=[640,1010],tk=lerp(u,3.95,4.3),fl=lerp(u,4.4,4.75,0,1,lin),land=u>=4.75,bp:P=u<4.4?[g0[0]+(g1[0]-g0[0])*tk,g0[1]+(g1[1]-g0[1])*tk]:[g1[0]+(BX-g1[0])*fl,g1[1]+(G+18-g1[1])*fl-Math.sin(fl*Math.PI)*130],bs=1.05+.35*Math.max(fl,0),sq=land?Math.exp(-(u-4.75)*7)*Math.sin((u-4.75)*30)*.2:0;
 const hN:P=u<1.2?[190,-560+Math.sin(u*9)*20]:u<2.5?[190+Math.max(0,-strike)*190-Math.max(0,strike)*130,-640-Math.max(0,strike)*160+Math.max(0,-strike)*60]:u<4.75?[180,-470]:bend>.05?[250,-330-lerp(u,6.5,6.85)*70]:[150+Math.sin(u*16)*22,-560];
 const br:P=[kx+hN[0],G+hN[1]],rr=u<1.2?20+Math.sin(u*9)*12:u<2.5?40-strike*70:30;
 const Kr=<g transform={`translate(${kx},${G})`}><Krampus t={t} walk={wk} lean={kf(u,[[0,.1],[1.2,-.08],[1.5,-.18],[1.7,.24],[2.2,.02],[2.8,.14],[3.9,0],[5.2,-.04],[6.0,.02],[6.5,.36]])} hN={hN} hF={bend>.05?[285,-330]:love>.3?[225+Math.sin(u*16)*-22,-560]:shy>.3?[70+Math.sin(u*14)*8,-790]:[250,-430+Math.sin(u*5)*14]} head={kf(u,[[1.2,-4],[1.7,8],[2.5,4],[3.0,10],[4.0,0],[5.2,-8],[6.4,12]])+Math.sin(t*3)*2} blink={love>.4&&bend<.5?1:blinkAt(t,.3)} gN={u<4.75?.1:.7}/></g>;
 return <Scene t={t} cam={cam} tint="#12405e">
  <Spot t={t} box={false} goat={u<8.4?1:0} kid={{up:kf(u,[[0,.7],[1.6,.3],[3.4,.95],[8.4,.95],[8.8,1.1]]),look:-1,brave:u>3.6&&u<5?1:0,happy:lerp(u,5,5.3),hN:u>3.7&&u<4.4?[-74,34]:undefined,hF:u>8.6?[70,10+Math.sin(u*14)*8]:undefined}}/>
  {steps(kx,wk,u)}<Sh x={kx} w={150*(1-yk)}/>
  <SavB t={t} bow={u>8.62} x={X+rec*26} dir={-1} lean={.1-rec*.24+(u>3.9&&u<4.4?.16:0)-(done?.12*W.up:0)} hip={505-(u>3.8&&u<4.5?Math.sin((u-3.8)/.7*Math.PI)*90:0)} rec={rec*.8} sack={!(u>4.35&&!done)} full={done?.85:.45} kick={done?W.kick:undefined} swing={done?W.sw:0} hF={u>3.9&&u<4.75?(u<4.4?[bp[0]+46,bp[1]-70]:[560,820]):pg>0?[590,790]:u>=4.75&&u<6.9?[X-215,G-560+Math.sin(u*4)*16]:done&&W.tip>0&&u<8.5?[X-150,G-600]:done&&W.tip>0?[X-(120*W.tip+10),G-420-W.tip*510]:null} oF={pg>0?.15:.8} head={pg>0?6:0}/>
  {pg>0&&<g transform={`translate(576,${735+Math.sin(u*5)*5}) rotate(${-6+Math.sin(u*4)*3}) scale(${pg*1.12})`}><Page/></g>}
  {u>=3.75&&u<4.6&&(()=>{const p=(u-3.75)/.85;return <g transform={`translate(${576+p*210},${735-p*330+p*p*160}) rotate(${p*330})`} opacity={1-p}><Page/></g>})()}
  {shy>.3&&<>{[0,1].map(i=>{const p=(u*1.3+i*.5)%1;return <path key={i} d="M0,-16 q-9,16 0,22 q9,-6 0,-22Z" transform={`translate(${kx+190+i*20},${400+p*110}) scale(1.6)`} fill="#8fe2ff" stroke={K} strokeWidth={4} opacity={1-p}/>})}</>}
  {!open&&<g transform={`translate(${bp[0]},${bp[1]}) scale(${1+sq},${1-sq}) rotate(${u<4.4?0:fl*-360})`}>{land&&<ellipse cx={0} cy={0} rx={120} ry={13} fill="#04050a" opacity={.5}/>}<Box s={bs} lid={done?1:0} hollow={done}/></g>}
  {!done&&yk<=0&&<>{Kr}{u<4.75&&<Birch p={br} r={rr}/>}</>}
  {u>=4.75&&!done&&<Birch p={[br[0]*(1-drop)+130*drop,(G-560)*(1-drop)+(G+40)*drop]} r={30+drop*62}/>}
  {!done&&yk<=0&&u>1.2&&u<4.75&&<Hand p={br} ang={-60+rr*.3} open={.05} c="#a0362a" s={1.2}/>}
  {open&&<g transform={`translate(${BX},${G+18})`}><ellipse rx={120} ry={13} fill="#04050a" opacity={.5}/></g>}
  {open&&<><clipPath id="bx"><rect x={-600} y={-1200} width={2400} height={G+18-104*1.4+1200}/></clipPath><g clipPath="url(#bx)"><Swallow id="k2" at={[BX,G-206]} rot={-90} o={so} s={.86}>{yk>0&&<Pull from={[kx+120,G-520]} to={[BX,G-60]} k={yk} spin={96}>{Kr}</Pull>}</Swallow></g><g transform={`translate(${BX},${G+18})`}><Box s={1.4} lid={lid} bow={false}/></g></>}
  {/* the bow finds a new home */}
  {u>=6.85&&u<=8.62&&(()=>{const p=lerp(u,6.85,8.62,0,1,lin),x=BX+(X-30-BX)*p,y=1120+(352-1120)*p-Math.sin(p*Math.PI)*330;return <g transform={`translate(${x},${y}) rotate(${p*714})`}><BowTie s={1.0}/></g>})()}<Burst u={u} at={8.62} p={[X-30,355]}/>
  <Burst u={u} at={hit} p={[650,700]}/>{u>1.55&&u<1.8&&[0,1,2].map(i=><path key={i} d={`M${430+i*14},${360+i*50} q170,60 180,${250-i*30}`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={.7}/>)}
  {love>.3&&u<7.1&&[0,1,2,3].map(i=>{const p=(u*.7+i/4)%1;return <Heart key={i} x={kx+20+i*66+Math.sin(u*4+i)*14} y={420-p*110} s={(1-p*.5)*1.1*love*(p>.8?(1-p)*5:1)}/>})}
  {u>5&&u<6.85&&[0,1,2,3].map(i=>{const q=Math.max(0,Math.sin(u*6+i*1.6));return <path key={i} transform={`translate(${BX+[-120,120,-96,108][i]},${G+[-190,-150,-40,-250][i]}) scale(${q*1.5})`} d="M0,-20 L5,-5 L20,0 L5,5 L0,20 L-5,5 L-20,0 L-5,-5Z" fill="#fff6c8" stroke={K} strokeWidth={3}/>})}
  <Burst u={u} at={6.88} p={[BX,G-210]} d={.45}/><Dust u={u} at={4.75} x={BX} s={.8}/>
  {u>7.2&&!done&&<Suck t={t} at={[BX,G-206]} a0={-Math.PI/2}/>}</Scene>};

/* ------------------------------------------------ fight 3: never carry him on your back */
export const F3:React.FC<{u:number}>=({u})=>{const t=u+33,d=7.9,W=win(u,d),done=u>=d,S=1.06;const cam:Cam={x:kf(u,[[0,280],[1.2,360],[1.9,540],[2.5,500],[3.2,420],[4.0,420],[5.0,430],[6.0,400],[6.6,400],[7.3,420],[7.9,430],[8.4,430],[9.6,450]]),y:kf(u,[[0,760],[1.2,780],[1.9,830],[2.5,820],[3.2,740],[4.0,730],[5.0,760],[6.0,760],[6.6,820],[7.3,700],[7.9,900],[8.4,890],[9.6,870]]),z:kf(u,[[0,1.2],[1.2,1.06],[1.9,1.04],[2.5,1.02],[3.2,1.0],[4.0,1.14],[5.0,1.04],[6.0,1.08],[6.6,1.02],[7.3,.98],[7.9,1.14],[8.4,1.0],[9.6,1.06]])};
 const kx=kf(u,[[0,-230],[1.2,250],[3.6,270],[4.3,390],[5.0,390],[5.6,440],[6.1,430]],lin),wk=u<1.2||(u>3.6&&u<4.3)?1:0,ks=kf(u,[[4.72,1],[4.9,-1],[5.55,-1],[5.73,1]]),X=790;
 const thr=lerp(u,2.05,2.25,0,1,lin),bound=u>2.25&&u<2.75,arc=lerp(u,2.75,3.4,0,1,lin),inB=u>=3.4&&!done,legs=lerp(u,6.2,6.42,0,1,inQ),bxOff=-196*S;
 const wh=u>4.35&&u<6.0?wind(u):0,rec=lerp(u,2.22,2.34)-lerp(u,2.7,2.8);
 const swing=lerp(u,6.75,7.2,0,1,back),drop=lerp(u,7.4,d-.02,0,1,inQ),sackAt:P=[kf(u,[[6.75,140],[7.2,kx+10]]),kf(u,[[6.75,560],[7.2,370],[7.4,350],[d-.02,1150]],lin)],over=u>6.75&&!done;
 const hN:P=u<1.95?[200,-560+Math.sin(u*8)*24]:u<2.75?[230-lerp(u,2.45,2.7)*190,-560-lerp(u,2.45,2.7)*120]:u<3.5?[-40-Math.sin(arc*3.14)*30,-800]:wh>0?[190,-440+Math.sin(u*5)*14]:u>6.4?[230,-500]:[190,-500];
 const Kr=<g transform={`translate(${kx},${G}) scale(${S*(Math.abs(ks)<.12?.12:ks)},${S*(1-drop*.12)})`}><Krampus t={t} rods={u<3.0} walk={wk} lean={kf(u,[[0,.12],[1.4,-.1],[1.7,.16],[2.1,.2],[2.7,-.16],[3.5,.02],[6.2,.03],[6.45,-.04]])} hN={hN} hF={u<1.95&&u>1.2?[250,-650+Math.sin(u*30)*8]:u>3.5&&u<4.3?[220+Math.sin(u*22)*26,-500]:wh>0?[240,-770+Math.sin(u*6)*16]:[250,-450]} head={kf(u,[[0,4],[1.3,-14],[1.9,4],[3.5,0],[4.5,-10],[6.1,-6],[6.7,-34]])+Math.sin(t*3)*2} blink={u>3.6&&u<4.2?1:blinkAt(t,.3)} gN={u>1.95&&u<2.8?.1:.7}/></g>;
 /* where El Silbon is */
 const sx=inB||done?(done?430+bxOff:kx+bxOff*ks):X,rim=G-(320+250+116)*S;
 const q:React.ComponentProps<typeof Sav>={t,x:sx+rec*22,dir:inB||done?(done?1:ks):-1,lean:inB?.05+(over?kf(u,[[6.75,-.08],[7.4,0],[7.9,.3]]):0):.1-rec*.18-(done?.1*W.up-.0:0),rec:rec*.8,wh,full:done?1.3:.85,sack:!inB,kick:u<2.2?Math.sin(u*31)*1.1:done?Math.max(W.kick,Math.sin(u*26)*.7):undefined,swing:u<2.2?Math.sin(u*27)*6:done?W.sw:0,wide:u>1.9&&u<4.0?.9:0,sh:!(inB&&legs<.5),
  hN:over?[sackAt[0]-86,sackAt[1]-60]:null,hF:over?[sackAt[0]+60,sackAt[1]-96]:inB?(wh>0?[sx+130*ks,rim-150]:[sx+150*ks,rim-10]):bound?[sx-60,G-430]:done&&W.tip>0?[sx+120*W.tip+10,G-420-W.tip*510]:null,oF:over?.1:.7,head:inB&&u<6.2?-2:over?-8:0};
 const ax=X+(kx+bxOff-X)*arc,ay=-Math.sin(arc*Math.PI)*430;
 return <Scene t={t} cam={cam} tint="#4a1a1a" snow={1}>
  <Spot t={t} box={false} kid={{up:kf(u,[[0,.7],[1.2,.3],[4.6,.8],[8.4,.8],[8.8,1.1]]),look:-1,happy:lerp(u,8.2,8.5),hF:u>8.6?[70,10+Math.sin(u*14)*8]:undefined}} goat={u<8.3?1:0}/>
  {steps(kx,wk,u)}<Sh x={kx} w={160*(1-drop)}/>
  {/* in the basket: only what is above the rim shows, until his feet find the ground */}
  {inB&&<><clipPath id="bk"><path d={`M-900,-900 H2400 V${rim+12} H-900Z`}/>{legs>0&&<rect x={-900} y={rim+200} width={3300} height={(G+60-rim-200)*legs}/>}</clipPath>{over?<SavB {...q}/>:<g clipPath="url(#bk)"><SavB {...q}/></g>}</>}
  {!done&&!over&&Kr}
  {over&&!done&&<>{u<7.2&&Kr}<Swallow id="k3" at={sackAt} rot={90} o={swing} s={1.24}>{u>=7.2&&Kr}</Swallow></>}
  {!inB&&arc<=0&&<SavB {...q}/>}{done&&<SavB {...q}/>}
  {arc>0&&arc<1&&<g transform={`translate(${ax},${G-500+ay}) rotate(${-360*arc}) scale(${1-.12*Math.sin(arc*3.14)}) translate(${-X},${-(G-500)})`}><SavB {...q} x={X} sh={false} rec={.7} wide={1} hF={[X-240,G-700]} feet={[[-110+Math.sin(u*30)*40,-60],[150+Math.cos(u*30)*40,-90]]}/></g>}
  {over&&!done&&<><Hand p={[sackAt[0]-86,sackAt[1]-60]} ang={40} open={.1} c="#a99775" s={1.1}/></>}
  {/* chain: thrown, wrapped, yanked */}
  {u>1.4&&u<2.05&&<Chain n={9} pts={[[kx+hN[0]*S,G+hN[1]*S],[kx+hN[0]*S+Math.cos(u*13)*120,G+hN[1]*S+Math.sin(u*13)*80],[kx+hN[0]*S+Math.cos(u*13+.7)*210,G+hN[1]*S+Math.sin(u*13+.7)*110]]}/>}
  {u>=2.05&&u<2.75&&<Chain n={Math.round(5+12*thr)} pts={[[kx+hN[0]*S,G+hN[1]*S],[560,800],[kx+hN[0]*S+(X-80-kx-hN[0]*S)*thr,G-560]]}/>}
  {bound&&[0,1,2].map(i=><Chain key={i} n={11} pts={[[X-96,G-(470+i*74)],[X,G-(400+i*74)+30],[X+92,G-(486+i*74)]]}/>)}
  <Burst u={u} at={2.25} p={[X-60,770]}/><Burst u={u} at={3.4} p={[kx+bxOff,rim-20]} d={.4}/>
  {u>1.15&&u<1.9&&<Rings u={u} from={1.15} to={1.8} at={[kx+130,470]} d={[260,30]} c="#ffb37a" every={.22}/>}
  {/* the whistle is heard far away */}
  {u>4.35&&u<6.4&&[0,1,2,3,4].map(i=>{const a=(u-4.35-i*.36)/1.5;if(a<0||a>1)return null;const s=i%2?1:-1;return <Note key={i} i={i} x={s>0?640+a*300:kx-300-a*170} y={(s>0?640:560)-Math.sin(a*3.1)*90-a*60} s={.62*(1-a)+.2} r={Math.sin(a*9+i)*18} o={a>.85?(1-a)*6:1}/>})}
  {u>4.55&&u<6.3&&[0,1,2].map(i=><Num key={i} x={kx+165*ks+Math.cos(u*3+i*2.1)*66} y={318+Math.sin(u*3+i*2.1)*16} s={.85}>?</Num>)}
  <Dust u={u} at={6.4} x={sx}/>{u>6.45&&u<7.35&&<Num x={kx+160} y={330} s={lerp(u,6.45,6.6,0,1.5,back)} c="#ff4350">!</Num>}
  </Scene>};

/* ------------------------------------------------ boss: watch the bow */
const Mirror:React.FC<{children:any}>=({children})=><g transform="translate(1000,0) scale(-1,1)">{children}</g>;
const PILE:[number,number,number][]=[[-150,-14,82],[-96,-12,100],[-40,-16,84],[20,-12,95],[78,-16,86],[134,-14,102],[-116,-46,60],[-60,-50,118],[-4,-48,72],[54,-50,110],[104,-44,66],[-70,-84,96],[-14,-88,60],[40,-86,120],[-34,-120,80],[14,-122,108]];
const Pile:React.FC<{n:number;j?:number}>=({n,j=0})=><g transform={`translate(500,${G-2})`}><ellipse cy={10} rx={230} ry={22} fill="#04050a" opacity={.5}/>{PILE.slice(0,n).map(([x,y,r],i)=><g key={i} transform={`translate(${x+Math.sin(j*30+i*2)*j*22},${y-Math.abs(Math.sin(j*24+i))*j*90}) rotate(${r+j*i*24})`}><Bone x={0} y={-36} r={0} l={72}/></g>)}</g>;
const Fluff:React.FC<{t:number;k:number}>=({t,k})=>k<=0?null:<g transform={`translate(500,${G-420}) scale(${k})`}>
 {[0,1,2,3,4].map(i=>{const a=t*7+i*1.257,x=Math.cos(a)*300,y=Math.sin(a)*250;return <g key={'l'+i} transform={`translate(${x},${y}) rotate(${a*57.3})`}>{i%2?<g><path d="M-150,0 H10" stroke={K} strokeWidth={42} strokeLinecap="round"/><path d="M-150,0 H10" stroke="#33405f" strokeWidth={28} strokeLinecap="round"/><path transform="translate(20,10) rotate(-90)" d="M-24,-22 L20,-24 Q74,-16 86,2 Q88,12 78,12 H-24 Q-34,-4 -24,-22Z" fill="#7b5a3a" {...O}/></g>:<g><path d="M-150,0 H0" stroke={K} strokeWidth={40} strokeLinecap="round"/><path d="M-150,0 H0" stroke="#a99775" strokeWidth={26} strokeLinecap="round"/><Hand p={[14,0]} ang={0} open={1} c="#a99775" s={1.25}/></g>}</g>})}
 {Array.from({length:15},(_,i)=>{const a=i*.4189+t*2.4,r=190+rnd(i)*66,q=94+rnd(i+4)*56+Math.sin(t*16+i*2)*12;return <circle key={i} cx={Math.cos(a)*r} cy={Math.sin(a)*r*.86} r={q} fill={i%2?'#a59eae':'#8b8290'} stroke={K} strokeWidth={9}/>})}<ellipse rx={236} ry={206} fill="#a59eae"/>
 {[0,1,2,3].map(i=>{const a=-t*5+i*1.57;return <path key={i} d={`M${Math.cos(a)*70},${Math.sin(a)*60} q${Math.cos(a+1)*70},${Math.sin(a+1)*70} ${Math.cos(a+.4)*110},${Math.sin(a+.4)*90}`} stroke="#6f6776" strokeWidth={13} fill="none" strokeLinecap="round"/>})}
 {[0,1,2,3,4].map(i=>{const p=(t*1.5+i*.2)%1,a=i*1.31+Math.floor(t*1.5+i*.2)*2.1,r=170+p*300;return <g key={'s'+i} transform={`translate(${Math.cos(a)*r},${Math.sin(a)*r*.9}) rotate(${p*400}) scale(${1.4*(1-p*.4)})`} opacity={p>.8?(1-p)*5:1}>{i%2?<Bone x={0} y={-30} r={0} l={56}/>:<path d="M0,-28 L8,-9 L28,-8 L12,5 L18,25 L0,13 L-18,25 L-12,5 L-28,-8 L-8,-9Z" fill="#ffd24a" stroke={K} strokeWidth={6}/>}</g>})}</g>;
export const F4:React.FC<{u:number}>=({u})=>{const t=u+42.6;const TL=9.25,lapse=u>TL,lt=Math.max(0,u-TL),cyc=lt*lt*.17+lt*.62,ph=cyc%1,gl=u>11.6;
 const cam:Cam={x:kf(u,[[0,300],[1.3,380],[1.9,640],[2.4,700],[3.3,690],[3.6,500],[9.2,500],[14,500]]),y:kf(u,[[0,760],[1.3,780],[1.9,600],[2.4,560],[3.3,560],[3.6,860],[5.2,900],[7,930],[9.2,880],[14,850]]),z:kf(u,[[0,1.15],[1.3,1.04],[1.9,1.3],[2.4,1.5],[3.3,1.62],[3.6,1.0],[5.2,1.0],[7,1.07],[9.2,1.0],[14,1.03]])};
 const run=lerp(u,3.42,3.72,0,1,inQ),ex=kf(u,[[.1,-200],[1.5,215]],lin)+run*130,str=u>.1&&u<1.5?.6:0,lit=lerp(u,1.0,1.6,.1,1),X=780-run*130,puff=lerp(u,3.4,3.6,0,1,back)*(1-lerp(u,5.08,5.32)),fight=u>3.58,out=lerp(u,4.85,5.15,0,1,outQ);
 /* both count the same pile: 1 2 3 ... then two different numbers, stare, start again */
 const beat=(a:number)=>Math.max(0,1-Math.abs(((u*2.2+a)%1)*2-1)),clash=u>7.15&&u<8.3,ju=lerp(u,8.3,8.45)*Math.exp(-Math.max(0,u-8.4)*4),stare=lerp(u,7.35,7.55)-lerp(u,8.35,8.5);
 const num=(s:number)=>{if(lapse){const k=Math.floor(lt*9+s*3)%7;return k+1}if(u>8.45)return 1+Math.floor((u-8.45)*2.4);if(u>7.15)return s?9:7;return Math.min(6,1+Math.floor((u-5.4)*3.6))};
 const night=[2,3,9,31,118,365,1000,9999][Math.min(7,Math.floor(cyc))];
 const One=(s:number)=>{const hb=beat(s*.5),q:React.ComponentProps<typeof Sav>={t:t+s*.9,x:500+345*out,dir:-1,lean:.3-stare*.16,hip:258,feet:sit(1),full:.35,sack:true,wide:stare*.8,head:18-stare*18+(lapse?Math.sin(u*9+s)*4:0),hN:[664-hb*26,1150+hb*70],hF:stare>.3?[600,1010+Math.sin(u*20)*8]:[600+hb*34,1236-hb*120],oF:.3};const sn=Math.min(1,cyc/3.2);
  return <>{<Sav {...q}/>}{lapse&&<OnHead q={q}><path transform={`translate(-4,-150) scale(1,${sn})`} d="M-62,14 Q-52,-30 -14,-28 Q24,-44 56,-18 Q72,0 66,16 Q20,2 -62,14Z" fill="#eef4ff" {...O} strokeWidth={6}/><path transform={`translate(0,-46) scale(1,${sn})`} d="M-168,18 Q-130,-20 -76,-16 L-70,6 Q-120,8 -168,18Z M84,-10 Q130,-26 160,-6 Q130,4 86,8Z" fill="#eef4ff" {...O} strokeWidth={5}/>{sn>.5&&<g stroke="#dfe8f6" strokeWidth={3.5} fill="none" opacity={(sn-.5)*1.7}><path d="M-150,-20 L-176,240 M-120,-14 L-176,130 M-176,240 Q-110,150 -84,40 M-160,90 Q-126,70 -108,24 M-168,160 Q-120,120 -96,34"/></g>}</OnHead>}
   {out>.8&&<g transform={`translate(${600+hb*34},${1236-hb*120}) rotate(${70+hb*50}) scale(.9)`}><Bone x={0} y={-36} r={0} l={64}/></g>}</>};
 const bp=lerp(u,4.15,5.35,0,1,lin),B0:React.ComponentProps<typeof Sav>={t,x:X,dir:-1,lean:.1+run*.3,full:.85,stride:run>0&&run<1?1:0,wide:run,head:u>1.9&&u<3.4?-4+Math.sin(u*3)*3:0,hF:u>2.2&&u<3.3?[640,G-930]:null,oF:.2};
 return <Scene t={t} cam={cam} tint="#3a1c52" moon={lapse?[(ph-.5)*1500,-60+Math.pow((ph-.5)*2,2)*420]:undefined} drift={.7+Math.min(.6,cyc*.12)} front={!(u>1.9&&u<3.5)} snow={lapse?1.2:1} over={<>
   {lapse&&<rect width={1080} height={1920} fill="#04061a" opacity={.34*Math.pow(Math.abs(ph-.5)*2,2)}/>}
   {gl&&Array.from({length:8},(_,i)=>{const j=Math.floor(u*22);return <rect key={i} y={rnd(j+i*9)*1920} width={1080} height={8+rnd(j+i)*40} fill={['#ff2b3d','#19e6ff','#fff'][i%3]} opacity={.14}/>})}</>}>
  <Spot t={t} box={false} zz={u>TL+.4} goat={u<5.5?1:0} chew={u>5.5?1:0} kid={u>TL+.2?{up:.8,happy:1,blink:1,hN:[-30,96],hF:[36,96]}:{up:kf(u,[[0,.7],[3.6,.3],[5.2,.9]]),look:u>5.4&&u<9?(Math.sin(u*6)>0?1:-1):-1}}/>
  {!fight&&<><Shade t={t} k={lit} x={ex} dir={1} stride={str||(run>0?1:0)} lean={.1+run*.3} full={.85} wide={run} wh={u>.3&&u<1.2?wind(u):0} head={u>2&&u<3.4?-6:0}/><SavB {...B0}/></>}
  {u<3.3&&u>2.0&&<OnHead q={B0}><g transform="translate(6,-98)">{[0,1,2,3,4,5].map(i=>{const a=i*1.047+u*1.5,q=.6+.4*Math.sin(u*12+i*2);return <path key={i} d={`M${Math.cos(a)*92},${Math.sin(a)*76} L${Math.cos(a)*(124+q*22)},${Math.sin(a)*(106+q*22)}`} stroke="#fff6c8" strokeWidth={9} strokeLinecap="round"/>})}</g></OnHead>}
  {u>4.85&&<><Mirror>{One(1)}</Mirror>{One(0)}<Pile n={16} j={ju}/></>}
  {puff>0&&<Fluff t={t} k={puff*1.02}/>}
  {/* the bow leaves the cloud and dives into the pile */}
  {bp>0&&bp<1&&<g transform={`translate(${500+Math.sin(bp*3.6)*170},${880+(1290-880)*bp-Math.sin(bp*Math.PI)*560}) rotate(${bp*900})`}><BowTie s={1.15}/></g>}<Dust u={u} at={5.33} x={500} s={.7}/><Burst u={u} at={3.72} p={[500,860]} d={.45}/>
  {/* numbers */}
  {u>5.4&&<>{[1,0].map(s=>{const a=clash?1.5+.08*Math.sin(u*40):1.15;return <Num key={s} x={s?175:825} y={500-stare*80+Math.sin(u*5+s)*8} s={a} c={clash?'#ff4350':s?'#ffcf6b':'#9ff2ff'}>{num(s)}{clash?'?':''}</Num>})}</>}
  {[7.2,8.4].map(a=><Burst key={a} u={u} at={a} p={[500,1080]} d={.35}/>)}
  {lapse&&u<11.5&&<Num x={500} y={490} s={1.0+.06*Math.sin(u*20)} c="#fff">{`Night ${night.toLocaleString('en-US')}`}</Num>}{u>12.1&&<Num x={500} y={500} s={1.1} c="#fff">Night ∞</Num>}</Scene>};

/* ------------------------------------------------ end card: the kid found the bow. Too late */
export const End:React.FC<{u:number;ep:any}>=({u,ep})=>{const t=u+56.4,cam:Cam={x:500,y:kf(u,[[0,972],[7,960]],lin),z:kf(u,[[0,.78],[7,.81]],lin)},lk=Math.sin(u*2.6)>0?1:-1,c=lerp(u,3.0,3.25,0,1,back),pt=(s:number)=>Math.max(0,Math.sin(u*2.6)*s);
 const one=(s:number)=><Sav t={t+(s>0?0:.5)} x={805} dir={-1} lean={.06-pt(s)*.04} full={1.2} head={-4-pt(s)*6} wide={pt(s)*.5} hF={[700+pt(s)*20,G-430-pt(s)*330]} oF={.3} wh={u>3.6&&u<4.5?.8:0}/>;
 return <><Scene t={t} cam={cam} tint="#3a1c52" drift={1}><rect x={-600} y={2080} width={2300} height={500} fill="#07080f"/><g transform={`translate(888,${G+6})`}><Shrine t={t}/></g>{one(1)}<Mirror>{one(-1)}</Mirror>
   <g transform={`translate(612,${G+26}) scale(-.86,.86)`}><ellipse cy={4} rx={86} ry={12} fill="#04050a" opacity={.5}/><Goat t={t} chew={1} look={lk*8}/></g><ellipse cx={440} cy={G+30} rx={80} ry={12} fill="#04050a" opacity={.5}/><g transform={`translate(440,${G-161}) scale(1.25)`}><Kid5 t={t} happy={.4} look={lk} blink={blinkAt(t,.8)} hN={[-34,64+Math.sin(u*5)*3]} hF={[42,64+Math.sin(u*5)*3]}/><g transform={`translate(4,${66+Math.sin(u*5)*3})`}><BowTie s={.66} r={Math.sin(u*4)*6}/></g></g>
   {[0,1,2].map(i=><Num key={i} x={440+Math.cos(u*2.4+i*2.1)*96} y={1010+Math.sin(u*2.4+i*2.1)*18} s={.72}>?</Num>)}</Scene>
  <At y={296} s={lerp(u,.2,.45,0,1,back)}><div style={{width:800,background:'#0b0b14e6',border:'7px solid #ffc53d',borderRadius:26,padding:'14px 26px'}}><div style={txt(46,'#ffc53d',0)}>Leaderboard</div><div style={{display:'grid',gridTemplateColumns:'1.25fr 1fr',gap:'8px 34px',marginTop:8}}>{ep.table.map(([f,n,v]:any)=><div key={f} style={{display:'flex',alignItems:'center',gap:12}}><Img src={staticFile(`flags/${f}.svg`)} style={{height:36,borderRadius:5}}/><span style={txt(42,'#fff',0)}>{n}</span><span style={{...txt(42,'#7dff9d',0),marginLeft:'auto'}}>{v} {v===1?'pt':'pts'}</span></div>)}</div></div></At>
  <Stamp t={u} at={.6} out={99} y={1306} size={58} c="#5b2a9a" a="Who had the bow?"/>
  <At y={1392} s={lerp(u,1.6,1.85,0,1,back)}><span style={txt(49,'#ffcf6b',10)}>Left or right? Comment to decide part 2</span></At>
  <At y={1466} s={c*(1+.025*Math.sin(u*8))}><div style={txt(80,'#fff',16)}>Comment <span style={{color:'#ff9326'}}>your country</span></div></At>
  <At y={1530} o={lerp(u,3.0,3.3)}><span style={txt(26,'#cdd3e2',5)}>Ep. 08 · random draw · seed {ep.seed}</span></At></>};
