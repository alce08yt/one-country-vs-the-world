import React from 'react';
import {Easing,Img,staticFile} from 'remotion';
import {K,kf,lerp,back,rnd,P} from './util';
import {blinkAt,txt,At,Stamp} from './ui';
import {Rings,Burst,Num,Chain,Sh,G} from './scenes';
import {Krampus} from './rigs2';
import {Skinwalker} from './cast2';
import {Kid5} from './cast5';
import {Bubble} from './ep02';
import {Dust} from './ep11';
import {Kitsune,KiFace,FoxFire,Banshee,BF,Stolen,FK,Trophies,Burn,NameFire,Ash,Flames} from './cast13';
import {Scene13,Hubcap,HUB} from './arena13';
import {FakeEnd} from './twists';
import type {Cam} from './arena';
const lin=(x:number)=>x,inQ=Easing.in(Easing.quad),outQ=Easing.out(Easing.quad);
/* scene start times, the same as in episodes/ep13/build.py */
const T0=5.9,T1=11,T2=21,T3=31,T4=41.2,TE=56.4;
/* the Skinwalker in world coordinates */
type SQ={t:number;x:number;y?:number;dir?:number;g?:number;walk?:number;lean?:number;hN?:P|null;hF?:P|null;head?:number;off?:number;scared?:number;jaw?:number;blink?:number;mask?:FK|null;belt?:FK[];sh?:number};
const Sk:React.FC<SQ>=({t,x,y=G,dir=-1,g=1.04,walk=0,lean=.08,hN,hF,head=0,off=0,scared=0,jaw=.12,blink,mask='smile',belt=[],sh=1})=>{const loc=(w:P):P=>[(w[0]-x)/g*dir,(w[1]-y)/g];return <g>{sh>0&&<Sh x={x} w={135} o={.55*sh}/>}<g transform={`translate(${x},${y}) scale(${(Math.abs(dir)<.12?.12:dir)*g},${g})`}><Skinwalker t={t} walk={walk} lean={lean+Math.sin(t*2.4)*.014} hN={hN?loc(hN):[104+Math.sin(t*2.2)*7,-262]} hF={hF?loc(hF):[150+Math.sin(t*2.2+1)*7,-318]} head={head+Math.sin(t*1.9)*2} off={off} scared={scared} jaw={jaw} blink={blink??(scared>.4?0:blinkAt(t,.6))} mask={mask==='smile'?undefined:mask===null?null:<Stolen k={mask}/>} belt={belt.length?<Trophies t={t} k={belt}/>:undefined}/></g></g>};
/* a point of his head in world coordinates: (10,-4) = the mask, (110,72) = the mouth */
const pt=(q:SQ,a=10,b=-4):P=>{const {x,y=G,dir=-1,g=1.04,lean=.08,head=0}=q,c=Math.cos(lean),s=Math.sin(lean),h=head/57.3,u=a*.98,v=b*.98;return [x+dir*g*(44*c+290*s+u*Math.cos(h)-v*Math.sin(h)),y+g*(-286+44*s-290*c+u*Math.sin(h)+v*Math.cos(h))]};
const Smoke:React.FC<{u:number;at:number;x:number;y?:number;s?:number;c?:[string,string]}>=({u,at,x,y=G-280,s=1,c=['#e9ecff','#8fb4ea']})=><>{Array.from({length:15},(_,i)=>{const p=(u-at+.1)/.62;if(p<0||p>1)return null;const a=i*.419;return <circle key={i} cx={x+Math.cos(a*2.4)*(20+rnd(i+5)*120+p*200)*s} cy={y+Math.sin(a*2.4)*(20+rnd(i+5)*180+p*200)*s} r={(92+rnd(i)*60)*(1-p*.75)*s} fill={c[i%2]} stroke={K} strokeWidth={6} opacity={1-p*p}/>})}</>;
/* the stolen face flies from the ash to his hand */
const Prize:React.FC<{u:number;at:number;from:P;to:P;k:FK;t:number;s?:number}>=({u,at,from,to,k,t,s=1.15})=>{const p=lerp(u,at,at+.5,0,1,lin);return u<at?null:<g transform={`translate(${from[0]+(to[0]-from[0])*p},${from[1]+(to[1]-from[1])*p-Math.sin(p*Math.PI)*150}) rotate(${p*360+Math.sin(t*6)*5*(p>=1?1:0)}) scale(${-s},${s})`}><circle r={104} fill="#ffb52e" opacity={.22+.06*Math.sin(t*9)}/><Stolen k={k} glow={p<1}/></g>};
const Q:React.FC<{u:number;x:number;y:number;n?:number;c?:string;ch?:string;s?:number}>=({u,x,y,n=3,c='#ffcf6b',ch='?',s=.9})=><>{Array.from({length:n},(_,i)=><Num key={i} x={x+Math.cos(u*3+i*6.283/n)*96} y={y+Math.sin(u*3+i*6.283/n)*20} s={s} c={c}>{ch}</Num>)}</>;
const GREEN=['#1f9a5a','#6fe08a','#e4ffd8'],BLUE=['#2f7fe0','#8fe8ff','#ffffff'];

/* ------------------------------------------------ setup: his road, his fire, and one rule: names burn */
export const Setup:React.FC<{u:number}>=({u})=>{const t=u+T0,cam:Cam={x:kf(u,[[0,800],[.7,780],[1.5,215],[2.3,240],[2.9,640],[3.6,600],[4.3,520],[5.1,520]]),y:kf(u,[[0,1060],[.7,1040],[1.5,900],[2.3,890],[2.9,850],[3.6,960],[4.3,900],[5.1,890]]),z:kf(u,[[0,1.5],[.7,1.42],[1.5,1.04],[2.3,1.1],[2.9,1.3],[3.6,1.26],[4.3,1.0],[5.1,1.04]])};
 const m=(1-lerp(u,0,1.9,0,1,outQ))*-330-lerp(u,3.75,4.1)*46,wk=u<1.8?1:0,turn=kf(u,[[2.05,1],[2.3,-1]]),x=720,tag=lerp(u,3.1,3.6,0,1,lin),flare=lerp(u,3.55,3.75)-lerp(u,4.6,5.1)*.6,dark=(b:number)=>({filter:`brightness(${b})`});
 const s:SQ={t,x,dir:turn,lean:u<2.1?.02:.12,head:u>3.6?-4:4,off:0,jaw:u>2.4&&u<3.1?.3+.2*Math.sin(u*16):u>3.6?.5:.1,hN:u>2.45&&u<3.2?[610,930+Math.sin(u*5)*8]:u>=3.2&&u<3.9?[590,1010]:null,blink:u<2.3?1:undefined},tp:P=[590+(500-590)*tag,900+(1210-900)*tag-Math.sin(tag*Math.PI)*110];
 return <Scene13 t={t} cam={cam} fire={1+flare*1.7} kid={{up:kf(u,[[0,.3],[.45,1],[1.6,.7],[2.4,1]]),look:u<2?-1:-.4}}>
  <g style={dark(.42)}><Sk t={t+.7} x={-285+m} dir={1} walk={wk*.7} g={1.06} lean={.2} hN={[-130+m,960]} hF={[-100+m,890]}/></g>
  <g style={dark(.6)} transform={`translate(${-75+m},${G}) scale(.9)`}><Krampus t={t} walk={wk*.6} lean={.14} hN={[190,-420]} hF={[250,-470]} head={4} gN={.8}/></g>
  <g style={dark(.7)} transform={`translate(${135+m},${G-20}) scale(.94)`}><Banshee t={t} lean={.08} hN={[140,-330]} hF={[190,-380]} face={{jaw:.25}}/></g>
  <g style={dark(.86)} transform={`translate(${250+m},${G}) scale(.8)`}><Kitsune t={t} lean={.1} hN={[140,-300]} hF={[190,-360]} glide={wk} face={{jaw:.2}}/></g><FoxFire t={t} x={424+m} y={800+Math.sin(u*4)*14} s={.6}/>
  <Sk {...s}/>
  {u>2.5&&tag<1&&<g transform={`translate(${tp[0]},${tp[1]}) rotate(${-8+tag*380}) scale(${lerp(u,2.5,2.7,0,1.12,back)})`}><path d="M-92,-52 H92 V54 H-92Z" fill="#fff6e4" stroke={K} strokeWidth={8} strokeLinejoin="round"/><path d="M-92,-52 H92 V-16 H-92Z" fill="#c4332e" stroke={K} strokeWidth={6}/><text y={-23} fontFamily="Anton" fontSize={27} fill="#fff" textAnchor="middle">MY NAME IS</text><path d="M-62,24 q14,-26 26,0 t26,0 t26,0 t26,0 t20,-6" stroke={K} strokeWidth={7} fill="none" strokeLinecap="round"/></g>}
  <Burst u={u} at={3.6} p={[500,1180]} d={.45}/>{u>3.8&&u<4.9&&<Num x={250} y={600} s={lerp(u,3.8,3.95,0,1.2,back)} c="#ff4350">!</Num>}</Scene13>};

/* ------------------------------------------------ fight 1: two kids, one mirror */
export const F1:React.FC<{u:number}>=({u})=>{const t=u+T1,d=8.2,done=u>=d,cam:Cam={x:kf(u,[[0,330],[.9,380],[1.8,540],[2.5,560],[3.4,560],[4.4,640],[5.0,540],[6.6,500],[7.6,470],[8.6,560],[10,560]]),y:kf(u,[[0,900],[.9,890],[1.8,900],[2.5,960],[3.4,960],[4.4,950],[5.0,900],[6.6,880],[7.6,880],[8.6,880],[10,870]]),z:kf(u,[[0,1.16],[.9,1.18],[1.8,1.04],[2.5,1.14],[3.4,1.18],[4.4,1.14],[5.0,1.04],[6.6,1.04],[7.6,1.12],[8.6,1.06],[10,1.12]])};
 const A=2.45,R=6.6,kx=kf(u,[[0,-190],[.9,235]],outQ),fake=u>=A&&u<R,cast=u>1&&u<2.2?Math.max(0,Math.sin((u-1.0)*Math.PI/.34)):0,hurt=lerp(u,1.55,1.7)-lerp(u,2.4,2.8),pop=lerp(u,4.3,4.5),hub=u<4.6,up=lerp(u,4.65,5.0,0,1,back),low=lerp(u,6.7,7.0),burn=lerp(u,7.25,d-.03,0,1,lin),shock=u>=R?1:0;
 const s:SQ={t,x:750+hurt*26,lean:.08-hurt*.22+(u>6.9&&u<8.2?.14:0),head:u>2.7&&u<4.2?Math.sin(u*5)*12:done?6:0,scared:hurt>.3?1:0,jaw:u>6.9&&u<8.1?.75+.2*Math.sin(u*24):hurt>.3?.7:.12,hN:u>1.1&&u<2.4?[650,900+Math.sin(u*28)*8]:pop>0&&hub?[750+(HUB[0]-750)*pop,1000+(HUB[1]-1000)*pop]:up>0&&!done?[640,930+low*170]:done?[572,985+Math.sin(u*4)*8]:null,hF:u>1.1&&u<2.4?[610,960]:u>2.7&&u<4.2?[590,930+Math.sin(u*9)*14]:u>6.9&&u<8.2?[520,900]:null},ms=pt(s);
 const Ki=<g transform={`translate(${kx},${G})`}><Kitsune t={t} lean={.08+cast*.1-shock*.18} tails={shock?.35:1} glide={u<.9?1:0} head={shock?-8+Math.sin(u*30)*2:Math.sin(u*4)*4} hN={shock?[-130,-680+Math.sin(u*28)*12]:[150+cast*70,-350-cast*70]} hF={shock?[214,-640+Math.sin(u*28+1)*12]:[190,-400+Math.sin(u*5)*10]} face={{shock,jaw:shock?.8:cast*.6+.1,look:.5,blink:shock?0:blinkAt(t,.3)}}/></g>;
 const e=lerp(u,5.1,5.32,0,1,back)*(1-lerp(u,6.4,6.55));
 return <Scene13 t={t} cam={cam} tint="#1a2a6a" fire={1+lerp(u,6.9,7.3)*1.1-lerp(u,8.6,9.4)*1.1} hub={hub} kid={{up:kf(u,[[0,.7],[1.2,.3],[2.6,1.1]]),look:-1,hN:u>2.7&&u<4.2?[-70,20+Math.sin(u*10)*6]:undefined,happy:lerp(u,8.4,8.8)}}
  over={e>0?<g><rect width={1080} height={1920} fill="#070718" opacity={.62*Math.min(1,e)}/><g transform={`translate(500,820) scale(${e}) rotate(${Math.sin(u*3)*2})`}><circle r={330} fill="#cfd9e8" stroke={K} strokeWidth={20}/><circle r={330} fill="none" stroke="#fff" strokeWidth={7}/>{Array.from({length:16},(_,i)=><circle key={i} cx={Math.cos(i*.3927)*300} cy={Math.sin(i*.3927)*300} r={13} fill="#5d6a8a" stroke={K} strokeWidth={6}/>)}<clipPath id="hubm"><circle r={266}/></clipPath><circle r={272} fill={K}/><g clipPath="url(#hubm)"><rect x={-280} y={-280} width={560} height={560} fill="#27336e"/><circle cx={-130} cy={-130} r={76} fill="#f2dcb8"/><path d="M-280,150 H280 V280 H-280Z" fill="#9c5640"/>
    {/* the kid's shirt, the fox's face */}<g transform="translate(-16,0) scale(-1,1)"><g transform="translate(0,-6) scale(2.5)"><path d="M-50,130 L-42,44 Q0,22 42,44 L50,130Z" fill="#c9702c" stroke={K} strokeWidth={6}/><path d="M-44,68 H45 M-47,92 H48" stroke="#f0c25a" strokeWidth={9}/><path d="M-50,130 L-42,44 L-14,32 L-18,130Z" fill={K} opacity={.3}/></g><g transform="translate(-14,-20) scale(1.62)"><KiFace sway={Math.sin(u*4)*9} shock={u>5.95?1:0} jaw={u>5.95?.6:0} blink={blinkAt(t,.2)}/></g></g>
    <path d="M-260,40 L-60,-280 L20,-280 L-230,170Z" fill="#fff" opacity={.2}/></g></g>{u>5.95&&<Num x={790} y={560} s={lerp(u,5.95,6.1,0,1.7,back)} c="#ff4350">!</Num>}</g>:null}>
  {u<1.15&&[0,1,2].map(i=><FoxFire key={i} t={t} i={i} x={kx+Math.cos(u*3+i*2.1)*215} y={700+Math.sin(u*3+i*2.1)*90} s={.7}/>)}
  {!fake&&!done&&<><Sh x={kx} w={130}/><Burn id="b1" t={t} k={burn} x={kx} w={150} y0={G-780} y1={G+30} c={BLUE}>{Ki}</Burn></>}
  {fake&&<g><Sh x={270} w={80}/><g transform={`translate(270,${G-198}) scale(1.3)`}>{u>3.3&&<path d={`M-30,120 q${-60+Math.sin(u*9)*16},-10 ${-70+Math.sin(u*9)*22},-80 q40,10 56,44`} fill="#f4efe9" stroke={K} strokeWidth={7} strokeLinejoin="round" opacity={lerp(u,3.3,3.5)}/>}<Kid5 t={t} brave={1} happy={.9} look={1} blink={blinkAt(t,.2)} hN={[-58,64]} hF={[76,-22+Math.sin(u*12)*14]}/></g></g>}
  {[0,1,2].map(i=>{const at=1.15+i*.34,p=(u-at)/.42;return <g key={i}>{p>=0&&p<=1&&<FoxFire t={t} i={i} x={430+p*250} y={900-Math.sin(p*3.14)*90+i*26} s={.95} r={60}/>}<Burst u={u} at={at+.42} p={[680,900+i*26]} d={.28}/></g>})}
  <Sk {...s}/>
  <Smoke u={u} at={A} x={240}/><Smoke u={u} at={R} x={240}/>
  {fake&&u>2.9&&u<4.6&&<Bubble x={330} y={880} s={lerp(u,2.9,3.1,0,.95,back)*(1-lerp(u,4.4,4.55))} w={250} tail={-1} c="#fff">It's me!</Bubble>}{u>2.7&&u<4.3&&<Q u={u} x={ms[0]} y={520}/>}
  {!hub&&!done&&<g transform={`translate(${634+Math.sin(u*3)*4},${1010-up*110+low*170}) scale(${1.25})`}><Hubcap r={u*20}/></g>}<Burst u={u} at={4.6} p={HUB} d={.3}/>
  {u>6.9&&!done&&<NameFire t={t} x={500} y={470} s={lerp(u,6.9,7.1,0,1,back)*(1-lerp(u,8.0,8.18))} name="KITSUNE" c={['#2f7fe0','#8fe8ff']}/>}
  {done&&<><Ash x={kx} y={G} t={t} s={lerp(u,d,d+.2,.4,1.15,back)}/><Burst u={u} at={d} p={[kx,1050]} d={.5}/><Prize u={u} at={d} from={[kx,760]} to={[515,965]} k="fox" t={t}/></>}</Scene13>};

/* ------------------------------------------------ fight 2: the scream only warns, until somebody steals it */
export const F2:React.FC<{u:number}>=({u})=>{const t=u+T2,d=8.2,done=u>=d,cam:Cam={x:kf(u,[[0,300],[1.0,330],[1.7,520],[3.6,540],[4.4,600],[5.2,520],[6.1,540],[6.8,480],[7.8,460],[8.7,560],[10,560]]),y:kf(u,[[0,850],[1.0,820],[1.7,880],[3.6,880],[4.4,850],[5.2,870],[6.1,860],[6.8,880],[7.8,880],[8.7,880],[10,870]]),z:kf(u,[[0,1.2],[1.0,1.24],[1.7,1.0],[3.6,1.06],[4.4,1.2],[5.2,1.06],[6.1,1.12],[6.8,1.02],[7.8,1.12],[8.7,1.06],[10,1.12]])};
 const bx=kf(u,[[0,-200],[1.05,235]],outQ),scr=lerp(u,1.5,1.65)-lerp(u,3.5,3.75),point=u>1.15&&u<5.3?1:0,steal=lerp(u,5.2,5.45)-lerp(u,6.05,6.2),mute=u>5.9,back2=lerp(u,6.35,6.5)-lerp(u,7.3,7.5),burn=lerp(u,7.35,d-.03,0,1,lin),fear=scr>.4?1:0,chk=u>3.8&&u<5.1;
 const s:SQ={t,x:752+scr*22,lean:.06-scr*.2+steal*.16+back2*.22+(u>7.3&&u<8.2?.1:0),head:scr*-6+(chk?16+Math.sin(u*7)*5:0)-back2*3,scared:fear,jaw:steal>.3?.95:back2>.2||u>7.05&&u<8.1?.9+.1*Math.sin(u*40):done?.2:.12,belt:['fox'],hN:scr>.3?[680+Math.sin(u*50)*4,690]:chk?[680+Math.sin(u*8)*18,960]:back2>.2?[520,880]:done?[572,985+Math.sin(u*4)*8]:null,hF:scr>.3?[640+Math.sin(u*47)*4,710]:chk?[650,1030+Math.sin(u*8)*18]:steal>.3?[540,900+Math.sin(u*20)*8]:back2>.2?[500,850]:null},mo=pt(s,110,74),bm:P=[bx+32,G-556-46+70];
 const face:BF={jaw:u<5.3?.18+scr*(.82+.06*Math.sin(u*44)):mute?.75:.9,scared:mute?1:0,look:.5,blink:mute?0:blinkAt(t,.3)};
 return <Scene13 t={t} cam={cam} tint="#0f4a3a" on={scr>.3?(Math.sin(u*47)>0?1:.2):1} gust={scr*.6+back2} fire={kf(u,[[0,1],[1.5,1],[1.8,.55],[3.6,.55],[4,1],[7,1],[7.4,2],[8.6,2],[9.3,1]])} kid={{up:kf(u,[[0,.7],[1.4,.8],[1.7,.25],[3.7,.3],[4.2,1]]),happy:lerp(u,8.4,8.8)}}>
  {/* mist around her */}{!done&&Array.from({length:9},(_,i)=><ellipse key={i} cx={bx-200+i*50+Math.sin(u*1.3+i)*40} cy={G-8+(i%3)*22} rx={120} ry={30} fill="#a8d8c0" opacity={.2}/>)}
  {!done&&<Burn id="b2" t={t} k={burn} x={bx} w={160} y0={G-800} y1={G+30} c={GREEN}><g transform={`translate(${bx},${G})`}><Banshee t={t} lean={.05+scr*.06-(mute?.06:0)-back2*.1} head={scr*-8+(mute?Math.sin(u*20)*3:0)} blow={back2-scr*.4} point={point} hN={mute?[52,-418+Math.sin(u*22)*4]:scr>.3?[120,-300+Math.sin(u*30)*5]:[110,-280]} hF={point?[262,-440+Math.sin(u*40)*3*scr]:mute?[96,-408+Math.sin(u*22+1)*4]:[170,-330]} face={face}/></g></Burn>}
  <Rings u={u} from={1.5} to={3.4} at={bm} d={[430,30]} c="#8fffc0" every={.17} big={210}/>{scr>.2&&Array.from({length:9},(_,i)=>{const p=(u*2.4+rnd(i))%1;return <path key={i} d={`M${bm[0]+80+p*420},${620+i*66} q40,-26 80,0 t80,0`} stroke={i%2?'#dfffe8':'#6fe08a'} strokeWidth={9} fill="none" strokeLinecap="round" opacity={scr*(1-p)}/>})}
  <Sk {...s}/>
  {/* he breathes the scream in */}
  {steal>0&&Array.from({length:7},(_,i)=>{const p=((u-5.2)*1.9+i/7)%1,x=bm[0]+(mo[0]-bm[0])*p,y=bm[1]+(mo[1]-bm[1])*p-Math.sin(p*3.14)*70;return <ellipse key={i} cx={x} cy={y} rx={14+66*(1-p)} ry={18+84*(1-p)} fill="none" stroke={i%2?'#dfffe8':'#6fe08a'} strokeWidth={11} opacity={steal*(.4+.6*p)}/>})}
  {mute&&u<7.2&&<Bubble x={bx+40} y={470} s={lerp(u,5.95,6.1,0,.9,back)*(1-lerp(u,6.6,6.75))} w={150} tail={-1} c="#e4ffe8">. . .</Bubble>}
  <Rings u={u} from={6.35} to={7.3} at={mo} d={[-430,30]} c="#8fffc0" every={.14} big={210}/>
  {chk&&u>4.0&&<Q u={u} x={pt(s)[0]} y={540} n={2}/>}
  {u>7.0&&!done&&<NameFire t={t} x={500} y={470} s={lerp(u,7.0,7.2,0,1,back)*(1-lerp(u,8.0,8.18))} name="BANSHEE" c={['#1f9a5a','#a8f08a']}/>}
  {done&&<><Ash x={bx} y={G} t={t} s={lerp(u,d,d+.2,.4,1.15,back)}/><Burst u={u} at={d} p={[bx,1050]} d={.5}/><Prize u={u} at={d} from={[bx+20,760]} to={[515,965]} k="ban" t={t}/></>}</Scene13>};

/* ------------------------------------------------ fight 3: nobody can punish a good kid */
const List:React.FC<{t:number;s:number;st:number}>=({t,s,st})=>s<=0?null:<g transform={`translate(500,830) scale(${s}) rotate(${Math.sin(t*2)*1.5})`}><path d="M-270,-330 H270 V330 H-270Z" fill="#f0dfb4" stroke={K} strokeWidth={14} strokeLinejoin="round"/><path d="M-270,-330 H-216 V330 H-270Z" fill="#c9ab74"/>{[-342,342].map(y=><path key={y} d={`M-300,${y-26} H300 V${y+26} H-300Z`} fill="#a8432f" stroke={K} strokeWidth={12} strokeLinejoin="round"/>)}<text y={-232} fontFamily="Anton" fontSize={70} fill="#5a1a18" textAnchor="middle">KRAMPUS LIST</text><path d="M-180,-204 H200" stroke="#5a1a18" strokeWidth={8}/>
  <path d="M-128,-176 H128 V84 H-128Z" fill="#8fb8d8" stroke={K} strokeWidth={10}/><g transform="translate(-8,-24) scale(1.5)"><Stolen k="kid"/></g>{[0,1,2].map(i=><g key={i}><path d={`M-180,${134+i*56} h36 v36 h-36Z`} fill="#fff" stroke={K} strokeWidth={7}/><path d={`M-120,${152+i*56} h${[290,230,260][i]}`} stroke="#8a6a42" strokeWidth={12} strokeLinecap="round"/>{st>0&&<path d={`M-174,${150+i*56} l12,14 l26,-34`} stroke="#1f7a48" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round"/>}</g>)}
  {st>0&&<g transform={`translate(90,216) rotate(-13) scale(${st})`}><path d="M-190,-76 H190 V76 H-190Z" fill="#1f7a48" stroke="#fff" strokeWidth={20}/><path d="M-190,-76 H190 V76 H-190Z" fill="#1f7a48" stroke={K} strokeWidth={8}/><text y={45} fontFamily="Anton" fontSize={122} fill="#fff" textAnchor="middle" letterSpacing={5}>GOOD</text></g>}</g>;
export const F3:React.FC<{u:number}>=({u})=>{const t=u+T3,d=8.4,done=u>=d,cam:Cam={x:kf(u,[[0,260],[1.1,320],[1.8,520],[2.6,500],[4.4,460],[5.0,520],[6.8,500],[7.8,470],[8.9,560],[10.2,560]]),y:kf(u,[[0,820],[1.1,800],[1.8,860],[2.6,860],[4.4,850],[5.0,840],[6.8,860],[7.8,860],[8.9,880],[10.2,870]]),z:kf(u,[[0,1.14],[1.1,1.18],[1.8,.98],[2.6,1.06],[4.4,1.14],[5.0,1.1],[6.8,1.0],[7.8,1.06],[8.9,1.06],[10.2,1.12]])};
 const kx=kf(u,[[0,-240],[1.1,215]],lin),wk=u<1.1?1:0,spin=u*13,thr=lerp(u,1.65,1.88,0,1,lin),pull=lerp(u,2.3,3.0),loose=lerp(u,6.65,7.0,0,1,inQ),bound=u>1.88&&loose<=0,sx=u<3.1?762-pull*122:kf(u,[[6.95,640],[7.4,740]]),good=u>=4.75&&u<7.1,burn=lerp(u,7.6,d-.03,0,1,lin),shock=u>7.1?1:0,melt=lerp(u,5.1,5.5)*(1-shock);
 const s:SQ={t,x:sx+(bound&&!good?Math.sin(u*26)*5:0),lean:bound?(good?.02:-.12):.08+(shock&&!done?.14:0),head:bound&&!good?-10+Math.sin(u*14)*6:good?Math.sin(u*4)*7:0,scared:bound&&!good?1:0,jaw:shock&&!done?.85+.1*Math.sin(u*26):bound&&!good?.7:.05,mask:good?'kid':'smile',belt:['fox','ban'],hN:good?[sx-92,1010+Math.sin(u*4)*4]:bound?[sx-60,1040]:done?[572,985+Math.sin(u*4)*8]:null,hF:good?[sx-104,990+Math.sin(u*4)*4]:bound?[sx-30,1070]:shock&&!done?[520,860]:null},hd=pt(s);
 const kh:P=u<1.6?[200+Math.cos(spin)*16,-790+Math.sin(spin)*12]:u<6.6&&!melt?[180-pull*50+Math.sin(u*22)*5*(1-melt),-520]:shock?[-190,-900+Math.sin(u*30)*14]:[120,-420],hw:P=[kx+kh[0]*.95,G+kh[1]*.95];
 const Kr=<g transform={`translate(${kx},${G}) scale(.95)`}><Krampus t={t} walk={wk} lean={kf(u,[[0,.1],[1.5,-.1],[1.8,.24],[3.0,-.06],[4.4,.16],[5.1,.06],[7.1,.06],[7.3,-.16]])} hN={kh} hF={shock?[330,-880+Math.sin(u*30+1)*14]:melt>.4?[150,-440]:bound?[230-pull*60,-470]:[250,-430]} head={melt>.4?10+Math.sin(u*5)*5:shock?-10:Math.sin(t*3)*3} blink={melt>.5?.75:shock?0:blinkAt(t,.3)} gN={shock?.9:.12} rods/></g>;
 const cx=sx,e=lerp(u,5.35,5.6,0,1,back)*(1-lerp(u,6.6,6.75));
 return <Scene13 t={t} cam={cam} tint="#5a1a1a" fire={kf(u,[[0,1],[7.2,1],[7.6,2],[8.7,2],[9.4,1]])} kid={{up:kf(u,[[0,.7],[1.7,.3],[3.2,.8],[4.9,1.12]]),look:-1,hN:u>4.9&&u<7?[-40,6]:undefined,hF:u>4.9&&u<7?[42,6]:undefined,happy:lerp(u,8.7,9)}}
  over={e>0?<g><rect width={1080} height={1920} fill="#07070f" opacity={.62*Math.min(1,e)}/><List t={t} s={e} st={u<5.95?0:lerp(u,5.95,6.08,1.8,1)}/></g>:null}>
  {!done&&<><Sh x={kx} w={160}/><Burn id="b3" t={t} k={burn} x={kx} w={190} y0={G-880} y1={G+30}>{Kr}</Burn></>}
  <Sk {...s}/>
  {good&&<g transform={`translate(${hd[0]},${hd[1]-196+Math.sin(u*5)*6})`}><ellipse rx={74} ry={21} fill="none" stroke={K} strokeWidth={25}/><ellipse rx={74} ry={21} fill="none" stroke="#ffe07a" strokeWidth={12}/>{[0,1,2,3].map(i=><path key={i} d="M0,-18 L5,-5 L18,0 L5,5 L0,18 L-5,5 L-18,0 L-5,-5Z" transform={`translate(${Math.cos(u*2+i*1.57)*128},${70+Math.sin(u*2+i*1.57)*90}) scale(${.8+.4*Math.sin(u*8+i)})`} fill="#ffe07a" stroke={K} strokeWidth={4}/>)}</g>}
  <Smoke u={u} at={4.75} x={hd[0]} y={760} s={.62} c={['#fff1c8','#ffcf8a']}/><Smoke u={u} at={7.1} x={hd[0]} y={760} s={.5} c={['#c9c3d6','#6d6573']}/>
  {u>.5&&u<1.65&&<Chain n={9} pts={[hw,[hw[0]+60+Math.cos(spin-.7)*70,hw[1]-20+Math.sin(spin-.7)*50],[hw[0]+110+Math.cos(spin)*130,hw[1]-20+Math.sin(spin)*100]]}/>}
  {u>=1.65&&loose<1&&<Chain n={Math.round(5+10*thr)} pts={[[hw[0],hw[1]+loose*400],[(hw[0]+cx)/2,900+60*(1-pull)+loose*380],[hw[0]+(cx-70-hw[0])*thr,G-390+loose*380]]}/>}
  {u>1.88&&u<7.5&&[0,1,2].map(i=>{const f=loose;return <g key={i} opacity={1-lerp(u,7.2,7.5)}><Chain n={9} pts={[[cx-86,G-(300+i*64)*(1-f)-f*i*12],[cx,G-(250+i*64)*(1-f)+24-f*i*12],[cx+86,G-(314+i*64)*(1-f)-f*i*12]]}/></g>})}<Dust u={u} at={6.98} x={cx}/>
  <Rings u={u} from={.4} to={1.7} at={[hw[0]+40,hw[1]+60]} d={[260,90]} c="#ffb37a" every={.24}/><Burst u={u} at={1.88} p={[690,980]}/><Burst u={u} at={3.0} p={[600,900]} d={.3}/>
  {u>5.0&&u<5.5&&<Q u={u} x={kx+60} y={440} n={3}/>}
  {u>7.2&&!done&&<NameFire t={t} x={572} y={430} s={lerp(u,7.2,7.4,0,1,back)*(1-lerp(u,8.2,8.38))} name="KRAMPUS"/>}
  {done&&<><Ash x={kx} y={G} t={t} s={lerp(u,d,d+.2,.4,1.3,back)}/><Burst u={u} at={d} p={[kx,1020]} d={.5}/><Prize u={u} at={d} from={[kx+50,700]} to={[515,965]} k="kra" t={t}/></>}</Scene13>};

/* ------------------------------------------------ end card, real and fake */
const Board:React.FC<{u:number;table:any[]}>=({u,table})=><At y={296} s={lerp(u,.2,.45,0,1,back)}><div style={{width:800,background:'#0b0b14e6',border:'7px solid #ffc53d',borderRadius:26,padding:'14px 26px'}}><div style={txt(46,'#ffc53d',0)}>Leaderboard</div><div style={{display:'grid',gridTemplateColumns:'1fr 1.1fr',gap:'8px 34px',marginTop:8}}>{table.map(([f,n,v]:any)=><div key={f} style={{display:'flex',alignItems:'center',gap:12}}>{f.split(' ').map((q:string)=><Img key={q} src={staticFile(`flags/${q}.svg`)} style={{height:36,borderRadius:5}}/>)}<span style={txt(42,'#fff',0)}>{n}</span><span style={{...txt(42,'#7dff9d',0),marginLeft:'auto'}}>{v} {v===1?'pt':'pts'}</span></div>)}</div></div></At>;
const Ask:React.FC<{u:number;at:number;y:number;s?:number}>=({u,at,y,s=80})=><At y={y} s={lerp(u,at,at+.25,0,1,back)*(1+.025*Math.sin(u*8))}><div style={txt(s,'#fff',16)}>Comment <span style={{color:'#ff9326'}}>your country</span></div></At>;
const Fake:React.FC<{u:number;ep:any}>=({u,ep})=>{const t=u+T4,cam:Cam={x:520,y:850,z:kf(u,[[0,.94],[3,1.0]],lin)};return <><Scene13 t={t} cam={cam} fire={1.4} kid={{happy:1,up:1.15,look:-.6,hN:[-74,-10+Math.sin(u*12)*14],hF:[74,-14+Math.sin(u*12+1)*14]}}><Ash x={215} y={G} t={t}/><Sk t={t} x={720} lean={.0} head={-4} jaw={.35} belt={['fox','ban','kra']} hN={[560,880+Math.sin(u*9)*20]} hF={[590,760+Math.sin(u*9)*20]}/></Scene13><Board u={u} table={ep.table.map((r:any)=>r[0]==='US'?[r[0],r[1],4]:r)}/><Stamp t={u} at={.5} out={99} y={585} size={74} c="#1f7a48" a="Survived"/><Ask u={u} at={.7} y={1290} s={92}/></>};

/* ------------------------------------------------ boss: a voice that is not mine, a face under a face */
const B0=2.95,OR:FK[]=['smile','fox','ban','kra','kid','smile'],RP=[1.45,2.05,2.55,2.95,3.3],RQ=[8.55,8.88,9.13,9.33,9.5,9.64,9.76,9.87,9.96];
const Torn:React.FC<{u:number;at:number;p:P;d:number;k:FK}>=({u,at,p,d,k})=>{const q=u-at;return q<0||q>1.1?null:<g transform={`translate(${p[0]+d*q*330},${p[1]-q*620+q*q*1150}) rotate(${d*q*620}) scale(${d*1.15},1.15)`}><Stolen k={k} glow={false}/></g>};
export const F4:React.FC<{u:number;ep:any}>=({u:w,ep})=>{const u=w-B0,t=w+T4,d=54.2-T4-B0,done=u>=d,cam:Cam={x:500,y:kf(u,[[-.6,800],[.3,800],[1.2,860],[3.6,850],[5.4,870],[6.7,860],[8.2,850],[14,865]]),z:kf(u,[[-.6,1.5],[.3,1.42],[1.2,1.04],[3.6,1.14],[5.4,1.02],[6.7,1.1],[8.2,1.12],[8.6,1.0],[d,1.08],[d+2.2,1.0]])};
 const seq=u<8.4?RP:RQ,n=seq.filter(q=>u>=q).length,base=u<8.4?0:5,mask=OR[(base+n)%5],prev=OR[(base+n+4)%5],last=n?seq[n-1]:-9,next=done?undefined:seq[n],reach=done?.9+.1*Math.sin(u*11):next!==undefined?lerp(u,next-Math.min(.32,(next-(n?last:next-1))*.6),next):0,rip=n?1-lerp(u,last,last+.22):0;
 const inh=lerp(u,3.9,4.4)-lerp(u,5.3,5.6),name=lerp(u,4.55,4.75,0,1,back)*(1-lerp(u,5.5,5.65)),spk=u>6.2&&u<6.95?1:0,fire=lerp(u,6.75,7.05)*(1-lerp(u,8.0,8.25)),hush=lerp(u,7.75,7.98)*(1-lerp(u,8.35,8.5)),gl=u>9.2&&!done||done&&Math.sin(u*9)>.8,clap=1-lerp(u,.2,.9);
 const mk=(i:number,o:Partial<SQ>={}):SQ=>{const D=i?-1:1,x=(i?772:228)+D*(-60*clap)+D*-1*fire*16+Math.sin(u*46+i)*4*fire;return {t:t+i*.03,x,dir:D,lean:.06+Math.max(reach,rip,hush)*.13-inh*.14-fire*.1*(1-hush)+spk*.12,head:inh*-12+fire*Math.sin(u*30+i)*4,jaw:inh>.3?.55:spk?.95:rip>.3?.7:fire>.3?.8*(1-hush):.14,scared:fire>.4?1:0,mask,belt:['fox','ban','kra'],...o}};
 const L0=mk(0),R0=mk(1),mL=pt(L0),mR=pt(R0),mix=(a:P,b:P,k:number):P=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k],rest=(i:number):P=>i?[640,1010]:[360,1010];
 const muzL=pt(L0,100,50),muzR=pt(R0,100,50);
 const hand=(i:number):{hN:P|null;hF:P|null}=>{const tgt=i?mL:mR,muz=i?muzL:muzR,s=i?1:-1;if(hush>.02)return {hN:mix(rest(i),[muz[0]+s*14,muz[1]+6],hush),hF:null};if(fire>.3)return {hN:[(i?772:228)+s*190,650+Math.sin(u*28+i)*34],hF:[(i?772:228)-s*200,640+Math.sin(u*26+i)*34]};if(reach>0)return {hN:null,hF:mix(rest(i),[tgt[0]+s*66,tgt[1]-66],reach)};if(rip>0)return {hN:null,hF:mix(rest(i),[tgt[0]+s*120,tgt[1]-150],rip)};return {hN:null,hF:rest(i)}};
 const L:SQ={...L0,...hand(0)},Rr:SQ={...R0,...hand(1)};
 const Bl=(q:SQ)=>{const o=-(q.dir??1),h=pt(q);return fire>0?<g><g opacity={Math.min(1,fire*2)}><Flames t={t} x={h[0]+o*36} y={h[1]+120} w={104} h={90+fire*270} n={6}/></g><g style={{filter:`brightness(${1+fire*.18}) sepia(${fire*.45}) saturate(${1+fire*.8})`}}><Sk {...q}/></g><g opacity={Math.min(1,fire*2)}><Flames t={t+1} x={q.x+o*62} y={860} w={46} h={40+fire*90} n={3}/><Flames t={t+2} x={q.x+o*30} y={1240} w={92} h={30+fire*90} n={5}/></g>{Array.from({length:14},(_,i)=>{const p=(t*1.3+rnd(i))%1;return <path key={i} transform={`translate(${q.x+(rnd(i+9)-.5)*260+Math.sin(t*5+i)*20},${760-p*300}) rotate(${t*200+i*60}) scale(${1-p*.6})`} d="M-12,-3 L2,-10 L13,2 L-2,10Z" fill={i%3?'#3a3438':'#ffb52e'} opacity={(1-p)*fire}/>})}</g>:<Sk {...q}/>};
 const boss=<Scene13 t={t} cam={cam} tint={fire>.3?'#8a3a10':'#3a1c62'} fire={1+fire*1.6+name*.4} gust={fire*.4} kid={{up:kf(u,[[0,.7],[1.4,1],[6.6,.9],[6.9,.4],[8.3,1.1]]),look:Math.sin(u*4)>0?-1:.4}}
  over={gl?<>{Array.from({length:8},(_,i)=>{const j=Math.floor(u*22);return <rect key={i} y={rnd(j+i*9)*1920} width={1080} height={8+rnd(j+i)*40} fill={['#ff2b3d','#19e6ff','#fff'][i%3]} opacity={.14}/>})}</>:null}>
  {gl&&[-1,1].map(q=><g key={q} opacity={.3} style={{filter:`hue-rotate(${q*120}deg) saturate(2)`}} transform={`translate(${q*26},0)`}><Sk {...L} sh={0}/><Sk {...Rr} sh={0}/></g>)}
  {Bl(L)}{Bl(Rr)}
  {seq.slice(0,n).slice(-3).map((q,i,a)=>{const j=n-a.length+i,k=OR[(base+j)%5];return <g key={q}><Torn u={u} at={q} p={mL} d={-1} k={k}/><Torn u={u} at={q} p={mR} d={1} k={k}/><Burst u={u} at={q} p={mL} d={.24}/><Burst u={u} at={q} p={mR} d={.24}/></g>})}
  {/* the one name nobody may say, scratched out */}
  {name>0&&<g transform={`translate(500,470) scale(${name}) rotate(${Math.sin(u*4)*2})`}><path d="M-200,-74 Q0,-100 200,-74 Q236,0 200,66 Q0,92 -200,66 Q-236,0 -200,-74Z" fill="#fff" stroke={K} strokeWidth={10}/>{[0,1,2].map(i=><path key={i} d={`M-160,${-30+i*26} ${Array.from({length:9},(_,k)=>`L${-140+k*36},${(k%2?24:-26)+i*8-8+Math.sin(u*20+k)*4}`).join(' ')}`} stroke={K} strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round"/>)}<path d="M-70,86 L-128,150 L-20,90Z M70,86 L128,150 L20,90Z" fill="#fff" stroke={K} strokeWidth={9} strokeLinejoin="round"/></g>}
  {spk>0&&[0,1].map(i=><Rings key={i} u={u} from={6.2} to={6.8} at={pt(i?Rr:L,110,74)} d={[i?-140:140,-40]} c="#ffb52e" every={.16} big={110}/>)}<Burst u={u} at={6.75} p={[500,760]} d={.4}/>
  {u>8.0&&u<9&&[L,Rr].map((q,i)=>[0,1,2,3].map(j=>{const p=((u-8)*1.2+j*.25)%1;return <circle key={i+'-'+j} cx={q.x+(j-1.5)*46} cy={640-p*170} r={20+p*34} fill="#d9d6e4" stroke={K} strokeWidth={5} opacity={.75*(1-p)*(1-lerp(u,8.7,9))}/>}))}
  {done&&<Burst u={u} at={d} p={[500,800]} d={.7}/>}</Scene13>;
 return <>{w>2.0&&boss}<FakeEnd u={w} freeze={1.35} poke={1.95} tear={2.55} skin="#8b8390" card={v=><Fake u={v} ep={ep}/>}/></>};

/* ------------------------------------------------ end card: two voices call the kid home */
export const End:React.FC<{u:number;ep:any}>=({u,ep})=>{const t=u+TE,cam:Cam={x:500,y:kf(u,[[0,975],[7,965]],lin),z:kf(u,[[0,.82],[7,.85]],lin)},lk=Math.sin(u*2.6)>0?1:-1,c=(s:number)=>Math.max(0,Math.sin(u*2.6)*s),bel:FK[]=['fox','ban','kra'];
 return <><Scene13 t={t} cam={cam} tint="#3a1c52" fire={.8} hide>
   <Sk t={t+.4} x={205} y={1184} g={.82} dir={1} belt={bel} lean={.04+c(-1)*.1} jaw={.15+c(-1)*.6} hF={[365,860+Math.sin(u*5)*14]} sh={0}/><Sk t={t} x={840} belt={bel} lean={.04+c(1)*.1} jaw={.15+c(1)*.6} hF={[660,880+Math.sin(u*5+1)*14]}/>
   <Sh x={490} w={80}/><g transform={`translate(490,${G-190}) scale(1.25)`}><Kid5 t={t} happy={.3} look={lk} blink={blinkAt(t,.8)} hN={[-66,14+Math.sin(u*5)*5]} hF={[68,14-Math.sin(u*5)*5]}/></g>
   <Bubble x={320} y={515} s={.92*lerp(c(-1),.05,.3,0,1,back)} w={300} tail={-1} c="#e4ffd0">Come home!</Bubble><Bubble x={690} y={500} s={.92*lerp(c(1),.05,.3,0,1,back)} w={300} tail={1} c="#e4ffd0">Come home!</Bubble></Scene13>
  <Board u={u} table={ep.table}/>
  <Stamp t={u} at={.6} out={99} y={1306} size={58} c="#5b2a9a" a="Who is the original?"/>
  <At y={1392} s={lerp(u,1.6,1.85,0,1,back)}><span style={txt(42,'#ffcf6b',9)}>Porch or road? Comment to decide part 2</span></At>
  <Ask u={u} at={3.0} y={1466}/>
  <At y={1530} o={lerp(u,3.0,3.3)}><span style={txt(26,'#cdd3e2',5)}>Ep. 13 · random draw · seed {ep.seed}</span></At></>};
