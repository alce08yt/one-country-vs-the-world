import React from 'react';
import {Easing,Img,staticFile} from 'remotion';
import {K,kf,lerp,back,rnd,P} from './util';
import {blinkAt,txt,At,R,Stamp} from './ui';
import {Kuchi,Kid,Bone} from './rigs';
import {Sav,Rings,Burst,Num,Note,Suck,Sh,G} from './scenes';
import {Wendigo,Skinwalker,Anansi,wenMouth,Mask,WP,WF} from './cast2';
import {Scene2,KidSpot2} from './arena2';
import type {Cam} from './arena';
const lin=(x:number)=>x,inQ=Easing.in(Easing.quad);
/* the savior in world coordinates; returns the mouth too, so meals can find it */
type WQ={t:number;x:number;dir:number;g?:number;lean?:number;hip?:number;walk?:number;hN?:P|null;hF?:P|null;head?:number;belly:number;kick?:number;headS?:number;open?:number;face?:WF;feet?:[P,P];y?:number};
const wq=(q:WQ):WP=>{const g=q.g??1,st=q.walk??0,sp=q.t*7.6,y=q.y??G,loc=(w:P):P=>[(w[0]-q.x)/g*q.dir,(w[1]-y)/g],f=(p:number,a:number):P=>[a+Math.sin(p)*100*st,-Math.max(0,Math.cos(p))*46*st],br=Math.sin(q.t*2.5),lean=(q.lean??.16)+br*.016;
 return {t:q.t,lean,hip:(q.hip??330)+br*3-(st?Math.abs(Math.sin(sp))*14:0),fN:q.feet?q.feet[0]:f(sp,-54),fF:q.feet?q.feet[1]:f(sp+Math.PI,58),hN:q.hN?loc(q.hN):[128+Math.sin(q.t*2.1)*8+q.belly*16+Math.sin(sp)*50*st,-262+Math.sin(q.t*2.6)*10],hF:q.hF?loc(q.hF):[206+Math.sin(q.t*2.3+1)*8+q.belly*14-Math.sin(sp)*50*st,-330+Math.sin(q.t*2.9)*12],head:(q.head??0)+Math.sin(q.t*1.9)*2,belly:q.belly,kick:q.kick,headS:q.headS,open:q.open,face:{sway:Math.sin(q.t*2.4)*8,blink:(q.face?.jaw??0)>.5?0:blinkAt(q.t,.9),...q.face}}};
const mouth=(q:WQ):P=>{const g=q.g??1,m=wenMouth(wq(q));return [q.x+m[0]*g*q.dir,(q.y??G)+m[1]*g]};
const Wen:React.FC<WQ>=q=>{const g=q.g??1;return <g><Sh x={q.x} w={130+q.belly*12}/><g transform={`translate(${q.x},${q.y??G}) scale(${g*(Math.abs(q.dir)<.12?.12:q.dir)},${g})`}><Wendigo {...wq(q)}/></g></g>};
/* a nightmare flying into the mouth: shrinks and spins on the way */
const Eat:React.FC<{c:P;m:P;k:number;spin:number;children:any}>=({c,m,k,spin,children})=><g transform={`translate(${c[0]+(m[0]-c[0])*k},${c[1]+(m[1]-c[1])*k-Math.sin(k*Math.PI)*60}) rotate(${spin*k}) scale(${1-k*.84}) translate(${-c[0]},${-c[1]})`}>{children}</g>;
/* belly after a meal: pops out, wobbles, something inside kicks */
const full=(u:number,d:number,a:number,b:number)=>u<d?a:b+Math.exp(-(u-d)*3)*Math.sin((u-d)*16)*.5;
const bump=(u:number,d:number)=>u<d?0:Math.exp(-(u-d)*.7)*Math.sin((u-d)*14);
export const Bubble:React.FC<{x:number;y:number;s:number;w:number;tail:number;c?:string;children:any}>=({x,y,s,w,tail,c='#fff',children})=>s<=0?null:<g transform={`translate(${x},${y}) scale(${s})`}><path d={`M${-w/2},-44 Q0,-66 ${w/2},-44 Q${w/2+24},0 ${w/2},38 Q${w/4},52 ${tail>0?30:0},50 L${tail*70},96 L${tail>0?-6:-34},50 Q${-w/3},52 ${-w/2},38 Q${-w/2-24},0 ${-w/2},-44Z`} fill={c} stroke={K} strokeWidth={8} strokeLinejoin="round"/><text y={19} fontFamily="Anton" fontSize={54} fill={K} textAnchor="middle">{children}</text></g>;
export const Kuc:React.FC<{t:number;x:number;dir?:number;walk?:number;lean?:number;hN:P;hF:P;blade:number;open?:number;mood?:'mad'|'confused'|'scared';head?:number;y?:number}>=({t,x,dir=1,walk=0,lean=.08,hN,hF,blade,open=.5,mood='mad',head=0,y=G})=>{const p=t*10.5,f=(a:number,b:number):P=>[b+Math.sin(a)*64*walk,-Math.max(0,Math.cos(a))*36*walk];return <><Sh x={x} w={104}/><g transform={`translate(${x},${y}) scale(${dir},1)`}><Kuchi lean={lean+Math.sin(t*2.7)*.014} hip={286+Math.sin(t*2.7)*3} fN={f(p,-34)} fF={f(p+Math.PI,32)} hN={hN} hF={hF} blade={blade} open={open} sway={Math.sin(t*2.9)*9-walk*14} head={head+Math.sin(t*2.2)*2} face={{mood,blink:blinkAt(t,.4),look:mood==='confused'?Math.sin(t*6):0}} breath={Math.sin(t*2.7)}/></g></>};
const Frame:React.FC<{x:number;y:number;r:number;s?:number;bite?:number}>=({x,y,r,s=1,bite=0})=><g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d={bite?'M-20,-96 L-68,-96 V96 H68 V20 L40,30 L48,60 H-46 V-74 H-30Z':'M-68,-96 H68 V96 H-68Z M-46,-74 V74 H46 V-74Z'} fillRule="evenodd" fill="#ffc53d" stroke={K} strokeWidth={8} strokeLinejoin="round"/><path d="M-60,-84 V80" stroke="#fff0b0" strokeWidth={6}/></g>;

/* ------------------------------------------------ setup: four on the road, and a thief chewing on a golden frame */
export const Setup:React.FC<{u:number}>=({u})=>{const t=u+8.5;const cam:Cam={x:kf(u,[[0,850],[.8,830],[1.6,440],[2.8,420],[3.4,650],[4.4,660],[5.5,560]]),y:kf(u,[[0,1180],[.8,1160],[1.6,960],[2.8,960],[3.4,800],[4.4,780],[5.5,900]]),z:kf(u,[[0,1.8],[.8,1.66],[1.6,1.0],[2.8,1.1],[3.4,1.42],[4.4,1.5],[5.5,1.02]])};
 const cr=(a:number,b:number)=>kf(u,[[.9,a],[3.2,b]],lin)-lerp(u,4.1,4.4)*46,wk=u<3.2?1:0,rise=lerp(u,2.7,3.4),bite=lerp(u,3.7,3.85,0,1,inQ),dark={filter:'brightness(.62)'};
 const w:WQ={t,x:826-10*rise,dir:-1,g:1,lean:.3-.16*rise,hip:200+130*rise,belly:0,head:16*(1-rise)-(bite?4:0),feet:[[-54+(1-rise)*30,0],[58+(1-rise)*30,0]],face:{jaw:u>3.4?kf(u,[[3.4,.1],[3.68,.95],[3.82,0],[4.0,.5],[4.12,0],[4.3,.4],[4.42,0],[4.6,.35],[4.72,0]]):.1,wide:u>4.8?.5:0}};
 const m=mouth(w),up=lerp(u,3.2,3.65),fy=m[1]+30+(1-up)*190,fx=m[0]-26;w.hN=[fx+44,fy+(u<3.8?70:110)];w.hF=[fx-34,fy+(u<3.8?74:120)];
 return <Scene2 t={t} cam={cam}>
  <g style={dark}><Sav t={t} x={cr(-90,60)} dir={1} lean={.16} stride={wk*.5} full={.6}/></g>
  <g style={dark}><Kuc t={t} x={cr(30,168)} walk={wk*.7} hN={[88,-268]} hF={[100,-330]} blade={150} open={.4+.3*Math.sin(u*6)}/></g>
  <g style={{filter:'brightness(.75)'}} transform={`translate(${cr(180,300)},${G})`}><Skinwalker t={t} walk={wk*.7} lean={.24} hN={[170,-300]} hF={[215,-360+Math.sin(u*14)*12]} head={-4} jaw={u>3?.4+.3*Math.sin(u*14):.1}/></g>
  <g style={dark} transform={`translate(${cr(300,390)},${470+Math.sin(u*2)*34}) rotate(${Math.sin(u*2.2)*7}) scale(.72)`}><path d="M-40,-230 V-1500" stroke="#ffd36b" strokeWidth={7}/><g transform="translate(0,214)"><Anansi t={t} walk={0} air={1} hN={[120,-250]} hF={[160,-280]} head={8} face={{}}/></g></g>
  <Wen {...w}/>{u<3.8&&<Frame x={fx} y={fy} r={Math.sin(u*5)*5-8} s={.86}/>}{u>=3.8&&u<4.9&&Array.from({length:9},(_,i)=>{const p=(u-3.8)/1.1;return <path key={i} transform={`translate(${m[0]+(rnd(i)-.5)*420*p},${m[1]-rnd(i+4)*260*p+p*p*760}) rotate(${p*600+i*40})`} d="M-16,-9 L14,-12 L18,8 L-12,12Z" fill="#ffc53d" stroke={K} strokeWidth={6}/>})}
  <Burst u={u} at={3.8} p={m}/>
  <KidSpot2 t={t} up={kf(u,[[0,.4],[.35,1],[2.8,.8],[4.0,.5],[4.8,1]])}/>
  {u>1.2&&u<3.2&&[0,1,2].map(i=><Num key={i} x={812+(i-1)*34} y={1056-i%2*16+Math.sin(u*20+i)*4} s={.62} c="#ff4350">!</Num>)}</Scene2>};

/* ------------------------------------------------ fight 1: Anansi hears a story he does not own */
const Thread:React.FC<{a:P;b:P;sag:number;w?:number}>=({a,b,sag,w=8})=>{const d=`M${a[0]},${a[1]} Q${(a[0]+b[0])/2},${(a[1]+b[1])/2+sag} ${b[0]},${b[1]}`;return <g fill="none" strokeLinecap="round"><path d={d} stroke={K} strokeWidth={w+9}/><path d={d} stroke="#ffd36b" strokeWidth={w}/></g>};
export const F1:React.FC<{u:number}>=({u})=>{const t=u+14,d=8.3,done=u>=d;const cam:Cam={x:kf(u,[[0,300],[1.0,330],[2.0,520],[3.6,540],[4.6,530],[5.5,550],[6.4,550],[7.6,560],[8.3,600],[8.9,540],[10,520]]),y:kf(u,[[0,820],[1.0,960],[2.0,940],[3.6,930],[4.6,980],[5.5,820],[6.4,900],[7.6,880],[8.3,800],[8.9,900],[10,890]]),z:kf(u,[[0,1.2],[1.0,1.3],[2.0,1.06],[3.6,1.14],[4.6,1.16],[5.5,1.22],[6.4,1.12],[7.6,1.26],[8.3,1.44],[8.9,1.0],[10,1.08]])};
 const ax=kf(u,[[0,230],[5.5,232],[7.0,430],[7.7,452]],lin),drop=lerp(u,0,.85,0,1,Easing.out(Easing.back(1.2))),awe=u>5.2,wk=u>5.5&&u<7.6?.8:0,yk=lerp(u,7.85,d-.02,0,1,inQ),bind=lerp(u,1.6,3.4)-(done?1:0);
 const w:WQ={t,x:742,dir:-1,g:done?1+.07*lerp(u,d,d+.4,0,1,back):1,belly:full(u,d,0,1),kick:bump(u,d+.3),lean:kf(u,[[1.6,.12],[2.0,-.06],[4.4,-.02],[5.4,.2],[7.2,.18],[7.75,-.1],[8.2,.42],[8.9,.1]]),head:kf(u,[[4.4,0],[5.2,12],[7.2,10],[7.75,-14],[8.2,4],[9.0,0]]),headS:kf(u,[[7.3,1],[7.8,1.5],[8.3,1.5],[8.7,1]]),
  hN:bind>.1&&!done?[700,G-300]:done?[690,kf(u,[[8.4,960],[8.9,1070]])]:null,hF:bind>.1&&!done?[650,G-350]:u>9?[640+Math.sin(u*9)*14,770]:null,
  face:{jaw:u>4.9&&u<6.9?.25+.2*Math.abs(Math.sin(u*7)):kf(u,[[7.2,.1],[7.75,1],[8.28,1],[8.36,0],[8.55,.35],[8.7,0]]),wide:u>1.7&&u<3.5?.8:0,sleep:u>4.9&&u<6.6?.45:0}};
 const m=mouth(w),A=<g transform={`translate(${ax},${G-(1-drop)*900})`}><Anansi t={t} walk={wk} air={drop<.96?1:0} lean={awe?.12:0} hN={u<3.7&&u>1.0?[150+Math.sin(u*13)*16,-300+Math.cos(u*13)*26]:awe?[86,-400]:[120,-236+Math.sin(u*6)*20]} hF={u<3.7&&u>1.0?[190+Math.cos(u*13)*16,-320]:awe?[170,-250]:[165,-270]} head={awe?10:Math.sin(u*5)*5} face={{mood:awe?'awe':'sly',talk:awe?0:Math.abs(Math.sin(u*11)),blink:blinkAt(t,.2)}}/></g>;
 const hand:P=[ax+165,G-310],words=['ONCE','UPON','A','TIME'];
 return <Scene2 t={t} cam={cam} tint="#3a2a10">
  <KidSpot2 t={t} up={kf(u,[[0,.8],[2,.3],[5,.7],[8.8,.6],[9.2,1.15]])} happy={lerp(u,8.8,9.2)}/>
  {drop<1&&<path d={`M${ax-20},${G-300-(1-drop)*900} V-900`} stroke="#ffd36b" strokeWidth={8}/>}
  {!done&&<Sh x={ax} w={170*drop}/>}<Wen {...w}/>
  {/* web of words: threads fly, wrap, and the first words of every story ride on them */}
  {bind>0&&[0,1,2,3,4].map(i=>{const k=lerp(u,1.6+i*.3,1.95+i*.3),y=G-240-i*66,o=u>7.75?Math.sin(u*60)*4:0;return k<=0?null:<g key={i}><Thread a={[742-104*k-8,y+o]} b={[742+100*k,y-22+o]} sag={52} w={10}/><Thread a={[742-100*k,y+30+o]} b={[742+96*k,y+10]} sag={40} w={6}/></g>})}
  {u>1.0&&u<4.6&&[0,1,2,3].map(i=>{const k=lerp(u,1.0+i*.35,1.4+i*.35,0,1,lin);return k<=0?null:<Thread key={i} a={hand} b={[hand[0]+(655-hand[0])*k,hand[1]+(G-250-i*78-hand[1])*k]} sag={30+Math.sin(u*5+i)*18}/>})}
  {u>1.1&&u<4.7&&words.map((s,i)=>{const k=(u-1.15-i*.62)/1.0;return k<0||k>1?null:<Num key={s} x={hand[0]+10+k*165} y={hand[1]-40-i*24*k-Math.sin(k*Math.PI)*90-k*120} s={.5+.5*Math.sin(k*Math.PI)} c={i%2?'#ffe9a8':'#ff9326'}>{s}</Num>})}
  {/* the copied cry for help */}
  <Rings u={u} from={4.9} to={6.6} at={m} d={[-250,90]} c="#9ff2ff" every={.36} big={110}/><Bubble x={410} y={530} s={lerp(u,5.2,5.4,0,1,back)*(1-lerp(u,6.8,7.0))} w={250} tail={1} c="#d9f8ff">Help me…</Bubble>
  {!done&&(yk<=0?A:<Eat c={[ax,G-230]} m={m} k={yk} spin={-200}>{A}</Eat>)}
  {u>7.75&&!done&&<Suck t={t} at={m} a0={Math.PI*.9}/>}
  {done&&u<9.4&&Array.from({length:10},(_,i)=>{const p=(u-d)/1.1;return <path key={i} d="M-30,0 Q0,18 30,0" transform={`translate(${742+Math.cos(i*.63)*(100+p*260)},${G-430+Math.sin(i*.63)*(120+p*200)+p*p*400}) rotate(${i*50+p*300})`} fill="none" stroke="#ffd36b" strokeWidth={9} strokeLinecap="round" opacity={Math.max(0,1-p)}/>})}
  <Burst u={u} at={d} p={m} d={.45}/></Scene2>};

/* ------------------------------------------------ fight 2: a stolen shape has no hunger */
export const F2:React.FC<{u:number}>=({u})=>{const t=u+24,d=8.7,done=u>=d;const cam:Cam={x:kf(u,[[0,780],[1.0,700],[2.2,570],[3.6,570],[4.2,540],[5.2,515],[6.0,480],[6.9,560],[7.6,600],[8.6,440],[9.2,470],[10.5,490]]),y:kf(u,[[0,900],[1.0,860],[2.2,820],[3.6,780],[4.2,880],[5.2,860],[6.0,890],[6.9,860],[7.6,860],[8.6,780],[9.2,890],[10.5,880]]),z:kf(u,[[0,1.2],[1.0,1.3],[2.2,1.16],[3.6,1.24],[4.2,1.04],[5.2,1.1],[6.0,1.16],[6.9,1.2],[7.6,1.1],[8.6,1.36],[9.2,1.0],[10.5,1.08]])};
 const sx=kf(u,[[0,1240],[.9,730],[4,730],[4.1,790],[7.2,790],[7.9,800]],lin),leap=u<.9?Math.sin(u/.9*Math.PI)*230:0,copy=u>4.0&&u<6.95,fl=Math.max(1-Math.abs(u-4.0)/.22,1-Math.abs(u-6.95)/.22,0),yk=lerp(u,8.25,d-.02,0,1,inQ),gr=u>5.4&&u<6.7?Math.sin(u*34)*.5:0;
 const w:WQ={t,x:228,dir:1,g:done?1.07+.08*lerp(u,d,d+.4,0,1,back):1.07,belly:full(u,d,1,2),kick:gr+bump(u,d+.3),lean:kf(u,[[0,.1],[.9,-.1],[1.6,.12],[5.4,.1],[6.0,.22],[7.4,.2],[8.1,-.1],[8.6,.42],[9.3,.06]]),head:kf(u,[[4.2,0],[5.0,-8],[5.7,16],[6.3,0],[7.6,0],[8.1,-14],[8.6,4],[9.3,-4]]),headS:kf(u,[[7.7,1],[8.2,1.5],[8.7,1.5],[9.1,1]]),
  hN:u>5.3&&u<6.3?[300,1030]:done?[330,1040+Math.sin(u*8)*16]:null,hF:u>6.3&&u<7.7?[620,840+Math.sin(u*20)*5]:null,open:u>6.3&&u<7.7?.3:.8,
  face:{jaw:kf(u,[[5.4,.1],[5.9,.45],[6.4,.1],[7.6,.1],[8.1,1],[8.68,1],[8.76,0],[9.0,.4],[9.15,0]]),wide:u>4.1&&u<5.2?1:0}};
 const m=mouth(w),c2:WQ={t:t+.4,x:800,dir:-1,g:1.07,belly:1,lean:.1,head:u>5.6?kf(u,[[5.6,0],[6.1,22],[6.6,-6]]):0,hN:u>5.9?[690,1030]:null,face:{wide:u>5.8?1:0,look:Math.sin(u*5),jaw:.1}};
 const S=<g transform={`translate(${sx},${G-leap}) scale(-1,1)`}><Skinwalker t={t} walk={u<.9||u>7.2?1:0} lean={u<.9?.3:u>7?-.16:.16} hN={u>7?[150+Math.sin(u*40)*4,-440]:u>1.9&&u<3.8?[120,-440+Math.sin(u*9)*10]:[176,-300]} hF={u>7?[200,-450]:u>1.9?[190,-400]:[230,-420]} head={u>7?-8:Math.sin(u*7)*5} off={kf(u,[[3.3,0],[3.8,1]],x=>x)*(u<4?1:0)+(u>6.9?1:0)} scared={u>7?1:0} jaw={u<3.9?Math.abs(Math.sin(u*10))*.7:.6} blink={blinkAt(t,.2)}/></g>;
 return <Scene2 t={t} cam={cam} tint="#1c4a3a">
  <KidSpot2 t={t} up={kf(u,[[0,.4],[1.6,.7],[4.2,1],[6.9,.4],[9.0,.6],[9.4,1.15]])} happy={lerp(u,9.0,9.4)}/>
  {/* stolen voices: every mask speaks with somebody else's mouth */}
  <Rings u={u} from={1.9} to={3.7} at={[600,820]} d={[-200,40]} c="#c6ff6a" every={.3} big={130}/>
  <Wen {...w}/>{!done&&<Sh x={sx} w={130}/>}
  {copy&&<><g transform="translate(770,1090)"><path d={`M40,-60 C150,-50 ${190+Math.sin(u*9)*16},20 ${180+Math.sin(u*9)*26},110 C130,120 80,60 20,10Z`} fill="#6d6573" stroke={K} strokeWidth={8} strokeLinejoin="round"/><path d={`M${180+Math.sin(u*9)*26},110 l-34,-34 l40,-10Z`} fill="#d8d2dc"/></g><Wen {...c2}/></>}
  {!copy&&!done&&yk<=0&&S}
  {u>1.7&&u<4.0&&[0,1,2,3].map(i=>{const a=u*2.4+i*1.57,k=lerp(u,1.7+i*.12,2.1+i*.12,0,1,back)*(1-lerp(u,3.7,3.98));return <g key={i} transform={`translate(${770+Math.cos(a)*(190*k)},${500+Math.sin(a)*46*k})`}><Mask s={.62*k+.01} r={Math.sin(u*6+i)*14} c={['#d9a986','#a9c0a4','#c9b6d8','#efdfcd'][i]} sad={i%2>0} glow={1}/></g>})}
  {fl>0&&<g>{Array.from({length:12},(_,i)=>{const a=i*.5236+u*3;return <path key={i} d={`M800,900 L${800+Math.cos(a)*480*fl},${900+Math.sin(a)*560*fl} L${800+Math.cos(a+.2)*430*fl},${900+Math.sin(a+.2)*500*fl}Z`} fill={i%2?'#c6ff6a':'#fff'} opacity={.85}/>})}<ellipse cx={800} cy={900} rx={260*fl} ry={440*fl} fill="#f4ffd9" opacity={Math.min(1,fl*1.4)}/></g>}
  {/* real hunger growls, the copy has none */}
  {u>5.4&&u<6.6&&[0,1,2].map(i=>{const k=((u-5.4)*1.6+i*.33)%1;return <path key={i} d={`M${300+k*70+i*8},${1010-k*20} q26,-30 0,-60 q-26,-30 0,-60`} fill="none" stroke="#ff9326" strokeWidth={10*(1-k)+2} strokeLinecap="round" opacity={1-k}/>})}
  {u>5.9&&u<6.9&&[0,1].map(i=><Num key={i} x={770+i*70} y={455+Math.sin(u*9+i)*12} s={lerp(u,5.9,6.05,0,.95,back)} c="#c6ff6a">?</Num>)}
  {u>6.4&&u<7.7&&<Num x={510} y={560} s={lerp(u,6.4,6.55,0,1.5,back)} c="#ff4350">!</Num>}
  {!done&&yk>0&&<Eat c={[sx,G-320]} m={m} k={yk} spin={220}>{S}</Eat>}
  {u>8.1&&!done&&<Suck t={t} at={m} a0={0}/>}<Burst u={u} at={d} p={m} d={.45}/></Scene2>};

/* ------------------------------------------------ fight 3: the question comes back */
export const F3:React.FC<{u:number}>=({u})=>{const t=u+34.5,d=8.5,done=u>=d;const cam:Cam={x:kf(u,[[0,280],[1.1,360],[1.7,600],[2.4,600],[3.4,520],[4.6,520],[5.6,560],[6.6,530],[7.6,540],[8.4,600],[9,540],[10.5,540]]),y:kf(u,[[0,980],[1.1,920],[1.7,640],[2.4,680],[3.4,840],[4.6,880],[5.6,820],[6.6,880],[7.6,860],[8.4,800],[9,890],[10.5,870]]),z:kf(u,[[0,1.3],[1.1,1.14],[1.7,1.42],[2.4,1.3],[3.4,1.26],[4.6,1.1],[5.6,1.2],[6.6,1.24],[7.6,1.14],[8.4,1.4],[9,1.0],[10.5,1.1]])};
 const kx=kf(u,[[0,-160],[1.15,300],[1.55,310],[1.72,400],[2.4,330],[6.6,330],[7.6,310]],lin),walk=u<1.15?1:0,cut=u>1.72,rec=lerp(u,1.7,1.82)-lerp(u,2.5,3.2),conf=u>6.1,yk=lerp(u,8.05,d-.02,0,1,inQ),jab=lerp(u,1.55,1.72,0,1,inQ);
 const w:WQ={t,x:796+rec*20,dir:-1,g:done?1.15+.07*lerp(u,d,d+.4,0,1,back):1.15,belly:full(u,d,2,3),kick:Math.sin(t*7)*.2*Math.max(0,Math.sin(t*1.7))+bump(u,d+.3),lean:.1-rec*.26+kf(u,[[5.0,0],[5.5,.14],[7.2,.1],[7.9,-.16],[8.4,.3],[9.1,-.02]]),head:kf(u,[[1.7,0],[1.82,-20],[3,-4],[5.2,0],[5.6,8],[7.3,4],[7.9,-14],[8.4,4],[9.2,-4],[9.6,-16],[10.2,0]]),headS:kf(u,[[7.5,1],[8.0,1.42],[8.5,1.42],[8.9,1]]),
  hN:done?[700,1010+Math.sin(u*7)*14]:null,hF:rec>.3?[620,560]:u>3.8&&u<5.2?[640,900]:null,
  face:{cut:cut?1:0,wide:Math.max(rec,0),sleep:done?kf(u,[[9.2,0],[9.6,.6],[10.3,.35]]):0,jaw:u>5.3&&u<6.6?.2+.3*Math.abs(Math.sin(u*9)):kf(u,[[7.4,.1],[7.9,1],[8.48,1],[8.56,0],[9.1,0],[9.6,.75],[10.2,.05]])}};
 const m=mouth(w);const Ku=<Kuc t={t} x={kx} walk={walk} lean={conf?-.08:.1+jab*(1-lerp(u,2.0,2.4))*.14} mood={u>7.4?'scared':conf?'confused':'mad'} head={conf?Math.sin(u*4)*10:u>2.4?-8:0} hN={conf?[92,-262]:[kf(u,[[1.1,84],[1.45,10],[1.7,130],[2.4,118],[3,118]]),kf(u,[[1.1,-270],[1.45,-590],[1.7,-600],[2.4,-560],[3,-540]])]} hF={conf?[106,-520]:[120,-380]} blade={conf?158:kf(u,[[1.1,150],[1.45,-40],[1.7,18],[3,22]])} open={u>1.6&&u<2.2?Math.abs(Math.sin((u-1.6)*17)):.35+.3*Math.sin(u*4.4)}/>;
 const yn=lerp(u,3.7,3.9,0,1,back)*(1-lerp(u,5.2,5.4));
 return <Scene2 t={t} cam={cam} tint="#4a1a2a">
  <KidSpot2 t={t} up={kf(u,[[0,.6],[1.6,.1],[4,.6],[8.9,.6],[9.4,1.1]])} happy={lerp(u,8.9,9.2)-lerp(u,9.7,10)}/>
  <Wen {...w}/>{!done&&yk<=0&&Ku}
  {/* the tip of an antler falls */}
  {cut&&u<3.1&&<g transform={`translate(${830+(u-1.72)*50},${330+Math.pow(u-1.72,2)*640-(u-1.72)*160}) rotate(${(u-1.72)*420})`}><path d="M0,34 L0,-34 M0,6 L30,-24" stroke={K} strokeWidth={30} strokeLinecap="round"/><path d="M0,34 L0,-34 M0,6 L30,-24" stroke="#d3c5a8" strokeWidth={16} strokeLinecap="round"/></g>}
  <Burst u={u} at={1.72} p={[620,560]}/>{u>1.6&&u<1.95&&<path d="M420,470 Q640,430 860,640" stroke="#fff" strokeWidth={26*(1-(u-1.6)/.35)+2} fill="none" strokeLinecap="round"/>}
  {/* both straight answers are traps */}
  {yn>0&&[['YES',250],['NO',480]].map(([s,x],i)=><g key={s as string} transform={`translate(${x},${540+Math.sin(u*4+i)*10}) scale(${yn}) rotate(${i?5:-5})`}><rect x={-92} y={-56} width={184} height={104} rx={18} fill="#f3e6d8" stroke={K} strokeWidth={9}/><text y={24} fontFamily="Anton" fontSize={76} fill={K} textAnchor="middle">{s}</text>{u>4.2+i*.25&&<path d="M-84,-48 L84,42 M84,-48 L-84,42" stroke="#e0162f" strokeWidth={13} strokeLinecap="round"/>}</g>)}
  {/* her own voice, out of his mouth */}
  <Rings u={u} from={5.3} to={6.6} at={m} d={[-230,60]} c="#ff9db0" every={.28} big={120}/><Bubble x={440} y={530} s={lerp(u,5.45,5.65,0,1,back)*(1-lerp(u,7.0,7.2))} w={320} tail={1} c="#ffe1e6">Am I pretty?</Bubble>
  {u>6.2&&u<7.9&&[0,1,2].map(i=><Num key={i} x={kx+20+Math.cos(u*3+i*2.1)*130} y={680+Math.sin(u*3+i*2.1)*24} s={.95}>?</Num>)}
  {!done&&yk>0&&<Eat c={[kx,G-300]} m={m} k={yk} spin={-240}>{Ku}</Eat>}
  {u>7.9&&!done&&<Suck t={t} at={m} a0={Math.PI*.9}/>}<Burst u={u} at={d} p={m} d={.45}/></Scene2>};

/* ------------------------------------------------ boss: seven bones too many */
const N=7,T0=(i:number)=>2.6+i*.44;
export const F4:React.FC<{u:number}>=({u})=>{const t=u+45,fall=7.7,burp=9.0;const cam:Cam={x:kf(u,[[0,240],[1.2,280],[2.0,500],[3.4,520],[5.6,560],[6.6,570],[7.4,560],[7.8,560],[8.9,580],[9.3,500],[11,500]]),y:kf(u,[[0,700],[1.2,640],[2.0,860],[3.4,840],[5.6,850],[6.6,850],[7.4,860],[7.8,900],[8.9,880],[9.3,860],[11,850]]),z:kf(u,[[0,1.3],[1.2,1.46],[2.0,1.0],[3.4,1.06],[5.6,1.12],[6.6,1.06],[7.4,1.0],[7.8,1.0],[8.9,1.02],[9.3,.96],[11,1.0]])};
 let ate=0;for(let i=0;i<N;i++)ate+=lerp(u,T0(i)+.42,T0(i)+.55,0,1,back);
 const sit=lerp(u,7.3,fall,0,1,inQ),out=u>=burp,df=lerp(u,burp,burp+.5),sl=lerp(u,5.7,6.8)*(1-lerp(u,burp-.1,burp+.05)),chew=u>2.5&&u<5.9?Math.pow(Math.abs(Math.cos((u-2.58)/.44*Math.PI)),2):0;
 const w:WQ={t,x:796+df*62,dir:-1,g:1.22+ate*.026-df*.36,belly:3+ate*.1-df*3.2,kick:chew*.3+(u>8.2&&!out?Math.sin(u*46)*.9*lerp(u,8.2,8.9):0)+(u>fall&&u<8.2?Math.exp(-(u-fall)*4)*Math.sin((u-fall)*22):0),lean:kf(u,[[1.4,.02],[5.8,.06],[6.4,-.1],[6.9,.14],[7.3,-.06],[7.7,.02],[8.9,-.05],[9.1,.3],[10,.24]]),hip:330-sit*128,feet:[[-54+sit*150,0],[58+sit*170,0]],head:kf(u,[[5.8,0],[6.4,-10],[6.9,18],[7.3,6],[7.7,26],[8.8,20],[9.05,-14],[10,6]])+(u>7.7&&!out?Math.sin(u*2.4)*4:0),headS:kf(u,[[8.7,1],[9.02,1.35],[9.4,1.3],[9.8,1]]),
  hN:sit>.2&&!out?[770,1240]:null,hF:u>2.4&&u<5.8?[580,830+Math.sin(u*14)*16]:sit>.2?[560,1230]:null,
  face:{cut:1,sleep:sl,wide:out?1:u<2.4?.6:0,jaw:u<5.9?.1+chew*.7:u<burp-.25?kf(u,[[6.0,.1],[6.3,.7],[6.7,.1],[7.8,.15],[8.7,.25]]):kf(u,[[8.75,.2],[9.0,1],[9.7,1],[10.0,.2]])}};
 const m=mouth(w),str=u<1.3,sx=kf(u,[[0,-190],[1.3,176]],lin),wh=u>1.35&&u<2.3?.65+.35*Math.sin(u*28):0,cyc=u>2.4&&u<5.8?((u-2.6)/.44%1+1)%1:0,thr=Math.sin(cyc*Math.PI*2);
 const fly=(i:number,to:P):[P,number]=>{const k=lerp(u,burp+.02+i*.1,burp+.72+i*.12,0,1,lin);return [[m[0]+(to[0]-m[0])*k,m[1]+(to[1]-m[1])*k-Math.sin(k*Math.PI)*(330-i*70)],k]};
 const spit=(i:number,to:P,dy:number,spin:number,c:any)=>{const [p,k]=fly(i,[to[0],to[1]-dy]);return <g transform={`translate(${p[0]},${p[1]}) rotate(${spin*(1-k)}) scale(${.2+.8*Math.min(1,k*1.5)}) translate(0,${dy})`}>{c}</g>};
 return <Scene2 t={t} cam={cam} tint="#40300f">
  <KidSpot2 t={t} up={kf(u,[[0,.8],[2,.4],[6,.7],[7.7,.2],[9,.1],[10,.6]])}/>
  <Wen {...w}/>
  <Sav t={t} x={sx} dir={1} g={1.02} lean={(str?.24:.1)+(thr>0?thr*.1:0)-(u>9.8?.05:0)} stride={str?1:0} full={kf(u,[[2.5,1.5],[5.8,.5]])} wh={wh} head={u>6&&u<8?-6:0} hF={u>2.4&&u<5.8?[sx+180+thr*70,880-thr*150]:u>9.7?[sx+130,G-930]:null} oF={u>9.7?.15:undefined}/>
  {u>1.35&&u<3.2&&[0,1,2,3,4].map(i=>{const a=(u-1.35-i*.24)/1.1;return a<0||a>1?null:<Note key={i} i={i} x={330+a*330} y={500+Math.sin(a*7+i)*50} s={.6+a*.3} r={Math.sin(a*9+i)*18} o={a>.8?(1-a)*5:1}/>})}
  {/* he feeds, and he counts */}
  {Array.from({length:N},(_,i)=>{const k=(u-T0(i))/.46;if(k<0||k>1)return null;const x=sx+270+(m[0]-24-sx-270)*k,y=760+(m[1]+24-760)*k-Math.sin(k*Math.PI)*190;return <g key={i} transform={`translate(${x},${y}) rotate(${k*540}) scale(${1.15-k*.35})`}><Bone x={0} y={-35} r={0} l={70}/></g>})}
  {Array.from({length:N},(_,i)=>{const b=T0(i)+.44;return u<b||u>b+.75?null:<Num key={i} x={440+(i%3)*30} y={500-lerp(u,b,b+.75)*110} s={lerp(u,b,b+.14,0,1.25,back)*(1-lerp(u,b+.5,b+.75))} c={i%2?'#fff':'#ffcf6b'}>{i+1}</Num>})}
  {/* asleep on his feet, then on the ground */}
  {u>6.4&&u<7.75&&[0,1,2].map(i=>{const p=((u-6.4)*.8+i*.33)%1;return <Num key={i} x={m[0]-70-p*90} y={m[1]-120-p*230} s={.5+p*.7} c="#9ff2ff">Z</Num>})}
  {u>fall&&u<fall+.7&&[0,1,2,3,4,5].map(i=>{const p=(u-fall)/.7,sgn=i%2?1:-1;return <ellipse key={i} cx={740+sgn*(110+i*24+p*190)} cy={G-p*46} rx={30+p*60} ry={18+p*30} fill="#c08a7a" opacity={.6*(1-p)}/>})}<Burst u={u} at={fall} p={[786,1290]} d={.4}/>
  {/* everybody out */}
  {out&&<><Rings u={u} from={burp} to={burp+.6} at={m} d={[-200,-120]} c="#c6ff6a" every={.16} big={210}/>
   {spit(0,[425,G],320,-500,<g transform="scale(.96)"><Skinwalker t={t} walk={0} lean={.12} hN={[90,-230]} hF={[120,-250]} head={0} off={.9} jaw={.6}/></g>)}
   {spit(1,[40,G],300,-640,<g transform={`translate(${-40},${-G})`}><Kuc t={t} x={40} hN={[90,-268]} hF={[110,-420]} blade={150}/></g>)}
   {spit(2,[262,G+34],230,-420,<g transform="scale(.9)"><Anansi t={t} walk={0} hN={[130,-400]} hF={[170,-390]} head={0} face={{talk:.6}}/></g>)}</>}</Scene2>};

/* ------------------------------------------------ end card: they keep the road, he keeps the kid safe */
export const End:React.FC<{u:number;ep:any}>=({u,ep})=>{const t=u+56;const cam:Cam={x:kf(u,[[0,500],[7,540]],lin),y:kf(u,[[0,830],[7,815]],lin),z:kf(u,[[0,.86],[7,.92]],lin)},p=lerp(u,.25,.5,0,1,back),c=lerp(u,3.7,3.95,0,1,back),wx=kf(u,[[0,770],[7,890]],lin),limp=Math.abs(Math.sin(t*3.8))*10;
 return <><Scene2 t={t} cam={cam}><KidSpot2 t={t} up={0} hide/>
   <g transform={`translate(${wx},${1200-limp}) scale(.52)`}><g transform="translate(-2,-676) rotate(10)"><Kid t={t} up={1} happy={1} blink={blinkAt(t,.8)}/></g><Wendigo {...wq({t,x:0,y:0,dir:1,g:1,belly:.2,walk:.55,lean:.26,head:14+Math.sin(t*3.8)*5,face:{cut:1,sleep:.3}})}/></g>
   <Sav t={t} x={330} dir={1} lean={.04} full={.9} hF={[460,G-930+Math.sin(u*3)*6]} oF={.15} head={-4}/>
   <Kuc t={t} x={90} hN={[88,-268]} hF={[116,-400+Math.sin(u*5)*12]} blade={150} open={.4+.3*Math.sin(u*6)}/>
   <g transform={`translate(520,${G+14})`}><Sh x={0} w={0}/><Skinwalker t={t} walk={0} lean={.06} hN={[110,-230]} hF={[130,-260+Math.sin(u*6)*12]} head={Math.sin(u*4)*5} jaw={.3+.3*Math.sin(u*9)}/></g>
   <g transform={`translate(800,${G+60}) scale(-.8,.8)`}><Anansi t={t} walk={0} hN={[120,-390+Math.sin(u*8)*14]} hF={[170,-380-Math.sin(u*8)*14]} head={Math.sin(u*5)*6} face={{talk:Math.abs(Math.sin(u*8)),blink:blinkAt(t,.2)}}/></g></Scene2>
  <At y={318} s={p}><div style={{width:790,background:'#0b0b14e6',border:'7px solid #ffc53d',borderRadius:26,padding:'14px 26px'}}><div style={txt(46,'#ffc53d',0)}>Leaderboard</div><div style={{display:'grid',gridTemplateColumns:'1.25fr 1fr',gap:'8px 34px',marginTop:8}}>{ep.table.map(([f,n,v]:any,i:number)=><div key={f} style={{display:'flex',alignItems:'center',gap:12}}><Img src={staticFile(`flags/${f}.svg`)} style={{height:38,borderRadius:5}}/><span style={txt(44,'#fff',0)}>{n}</span><span style={{...txt(44,'#7dff9d',0),marginLeft:'auto',transform:`scale(${1+.3*Math.max(0,Math.sin((u-.8-i*.15)*5))*(u<1.5+i*.15&&u>.8+i*.15?1:0)})`}}>{v} {v===1?'pt':'pts'}</span></div>)}</div></div></At>
  <Stamp t={u} at={1.9} out={99} y={1255} size={76} c="#b3122b" a="Revenge in part 2?"/>
  <At y={1408} s={c*(1+.025*Math.sin(u*8))}><div style={txt(92,'#fff',17)}>Comment <span style={{color:'#ff9326'}}>your country</span></div></At>
  <At y={1500} o={lerp(u,3.7,4)}><span style={txt(28,'#cdd3e2',5)}>Ep. 02 · random draw · seed {ep.seed}</span></At></>};
