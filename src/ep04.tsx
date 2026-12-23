import React from 'react';
import {Easing,Img,staticFile} from 'remotion';
import {K,kf,lerp,back,rnd,P} from './util';
import {blinkAt,txt,At,Stamp} from './ui';
import {Kid,Bone} from './rigs';
import {Krampus,Befana,Broom} from './rigs2';
import {Rings,Burst,Num,Note,Suck,Pull,Swallow,Chain,Sav,Sh,sit,G} from './scenes';
import {Scissors} from './busts';
import {Bubble,Kuc} from './ep02';
import {Candy} from './cast3';
import {Teke,TF,Gift,CSwallow,TiedSack,Coal} from './cast4';
import {Scene4,KidSpot4} from './arena4';
import {FakeEnd} from './twists';
import type {Cam} from './arena';
const lin=(x:number)=>x,inQ=Easing.in(Easing.quad),outQ=Easing.out(Easing.quad);
type BQ={t:number;x:number;y?:number;dir?:number;g?:number;fly?:boolean;walk?:number;lean?:number;hN?:P;hF?:P;head?:number;sack?:boolean;broom?:number|null;tilt?:number;sh?:number};
const Bef:React.FC<BQ>=({t,x,y=G,dir=-1,g=1.18,fly=false,walk=0,lean=.1,hN,hF,head=0,sack=true,broom=null,tilt=0,sh=1})=>{const a=Math.sin(t*2.6)*8;return <g>{!fly&&<Sh x={x} w={118} o={.55*sh}/>}<g transform={`translate(${x},${y}) scale(${(Math.abs(dir)<.12?.12:dir)*g},${g}) rotate(${fly?-6+Math.sin(t*4)*4+tilt:tilt})`}>{fly&&<g transform="translate(-170,-128) rotate(-84)"><Broom/></g>}<Befana t={t} walk={walk} fly={fly} lean={lean+Math.sin(t*2.6)*.012} hN={hN??(fly?[120,-160]:[84,-196+a])} hF={hF??(fly?[160,-170]:[128,-214-a])} head={head+Math.sin(t*2)*2} sack={sack} broom={broom} blink={blinkAt(t,.5)}/></g></g>};
type TQ={t:number;x:number;y?:number;dir?:number;g?:number;crawl?:number;lean?:number;hip?:number;hN?:P;hF?:P;head?:number;face?:TF;legs?:boolean;fN?:P;fF?:P;sickle?:number|null;sp?:number};
const Tek:React.FC<TQ>=({t,x,y=G,dir=1,g=1.2,crawl=0,lean=.78,hip=74,hN,hF,sp=17,face,...q})=>{const p=t*sp,f=(a:number):P=>[156+Math.sin(a)*88*crawl,-Math.max(0,Math.cos(a))*62*crawl];return <g><Sh x={x+(q.legs?0:40)*dir} w={q.legs?100:150}/><g transform={`translate(${x},${y}) scale(${dir*g},${g})`}><Teke t={t} lean={lean+Math.sin(t*2.8)*.02} hip={hip+Math.sin(t*3)*3+Math.abs(Math.sin(p))*10*crawl} hN={hN??f(p)} hF={hF??f(p+Math.PI)} face={{blink:blinkAt(t,.3),...face}} {...q}/></g></g>};
const Puff:React.FC<{u:number;at:number;p:P;n?:number;r?:number;d?:number;c?:string}>=({u,at,p,n=12,r=200,d=.8,c='#eef3ff'})=>{const e=(u-at)/d;return e<0||e>1?null:<>{Array.from({length:n},(_,i)=>{const a=i/n*6.283+.3,q=Math.sqrt(e);return <circle key={i} cx={p[0]+Math.cos(a)*r*q*(.7+rnd(i)*.5)} cy={p[1]+Math.sin(a)*r*.62*q*(.7+rnd(i+3)*.5)} r={(26+rnd(i+7)*34)*(1-e*.7)} fill={i%3?c:'#a9b6e0'} stroke={K} strokeWidth={6} opacity={1-e*e}/>})}</>};
/* snow thrown forward by the broom, to the left */
const Spray:React.FC<{u:number;x:number;k?:number}>=({u,x,k=1})=><>{Array.from({length:12},(_,i)=>{const p=(u*1.9+i/12)%1;return <circle key={i} cx={x-p*(130+rnd(i)*170)*k} cy={G-6-Math.sin(p*3.14)*(50+rnd(i+4)*110)*k} r={7+rnd(i+2)*12*(1-p*.5)} fill={i%3?'#eef3ff':'#a9b6e0'} stroke={K} strokeWidth={4} opacity={1-p*p}/>})}</>;
const sweepH=(u:number):{hN:P;hF:P;broom:number}=>({hN:[92+Math.sin(u*13)*26,-196],hF:[126+Math.sin(u*13)*26,-152],broom:-20+Math.sin(u*13)*13});
const Q:React.FC<{u:number;x:number;y:number;n?:number;c?:string;ch?:string}>=({u,x,y,n=3,c='#ffcf6b',ch='?'})=><>{Array.from({length:n},(_,i)=><Num key={i} x={x+Math.cos(u*3+i*6.283/n)*105} y={y+Math.sin(u*3+i*6.283/n)*22} s={.9} c={c}>{ch}</Num>)}</>;
const Hat:React.FC=()=><g strokeLinejoin="round"><path d="M-170,-6 Q-90,-34 -50,-34 L70,-38 Q140,-36 186,-14 Q110,20 30,14 Q-90,24 -170,-6Z" fill="#c69a45" stroke={K} strokeWidth={8}/><path d="M-72,-14 L-58,-106 Q-46,-136 -10,-126 Q26,-140 52,-118 Q70,-108 86,-22 Q10,2 -72,-14Z" fill="#dcb158" stroke={K} strokeWidth={8}/><path d="M-70,-18 L-66,-48 Q10,-30 80,-54 L86,-22 Q10,2 -70,-18Z" fill="#8e1f28" stroke={K} strokeWidth={6}/><path d="M-130,-6 l34,-10 M100,-20 l28,2 M34,-108 l6,24 M-72,-14 L-58,-106" stroke="#8f6a2a" strokeWidth={5} strokeLinecap="round"/></g>;

/* ------------------------------------------------ setup: four of them on the tracks, and a snowdrift that is not a snowdrift */
export const Setup:React.FC<{u:number}>=({u})=>{const t=u+7,out=3.05;const cam:Cam={x:kf(u,[[0,850],[.8,830],[1.6,400],[2.7,420],[3.3,640],[4.3,630],[5.2,560],[6,540]]),y:kf(u,[[0,1180],[.8,1150],[1.6,930],[2.7,920],[3.3,960],[4.3,960],[5.2,900],[6,890]]),z:kf(u,[[0,1.8],[.8,1.62],[1.6,1.02],[2.7,1.1],[3.3,1.3],[4.3,1.24],[5.2,1.04],[6,1.0]])};
 const cr=(a:number,b:number)=>kf(u,[[.7,a],[2.9,b]],lin)-lerp(u,3.0,3.4)*50-lerp(u,4.2,4.6)*76,wk=u<2.9?1:0,dark=(b:number)=>({filter:`brightness(${b})`}),b=lerp(u,out,out+.28,0,1,back),sw=u>4.0;
 return <Scene4 t={t} cam={cam} gate={-66} cut={0} ring={u>1?1:0}>
  <g style={dark(.55)}><Sav t={t} x={cr(-150,60)} dir={1} lean={.14} stride={wk*.5} full={.7} g={.92}/></g>
  <g style={dark(.62)} transform={`translate(${cr(0,190)},${G-6}) scale(.84)`}><Krampus t={t} walk={wk*.55} lean={.12} hN={[190,-420]} hF={[250,-470]} head={4} gN={.8}/></g>
  <g style={dark(.68)}><Kuc t={t} x={cr(130,312)} walk={wk*.7} hN={[88,-268]} hF={[100,-330]} blade={150} open={.4+.3*Math.sin(u*6)}/></g>
  <g style={dark(.8)}><Tek t={t} x={cr(200,352)} y={G+16} crawl={wk*.8} g={.98} head={-6} sp={13}/></g>
  <KidSpot4 t={t} up={kf(u,[[0,.4],[.35,1],[2.6,.8],[3.1,.5],[4.4,1]])}/>
  {b>0&&<Bef t={t} x={715} y={G+(1-b)*120} walk={sw?.6:0} lean={sw?.3:.04} head={sw?10+Math.sin(u*5)*4:-8+Math.sin(u*30)*(u<3.7?7:0)} {...(sw?sweepH(u):{hN:[120,-190] as P,hF:[182,-262] as P})} sack/>}
  {u<out+.05&&<g transform={`translate(715,${G+8}) scale(${1+Math.sin(u*40)*.012*(u>2.3?1:0)})`}><path d="M-150,0 Q-140,-150 -40,-196 Q30,-226 90,-160 Q150,-110 160,0 Q0,26 -150,0Z" fill="#dbe5fb" stroke={K} strokeWidth={9}/><path d="M-150,0 Q-140,-150 -40,-196 Q-60,-90 -20,10 Q-90,14 -150,0Z" fill="#93a4d2"/><path d="M30,-196 L52,-250" stroke={K} strokeWidth={22} strokeLinecap="round"/><path d="M30,-196 L52,-250" stroke="#8a5a2e" strokeWidth={10} strokeLinecap="round"/></g>}
  <Puff u={u} at={out} p={[715,1190]} r={270} n={16}/>{sw&&<Spray u={u} x={590} k={1.25}/>}<Burst u={u} at={out} p={[715,1080]}/>
  {u>.9&&u<2.8&&[0,1,2].map(i=><Num key={i} x={810+(i-1)*34} y={1046-i%2*16+Math.sin(u*20+i)*4} s={.62} c="#ff4350">!</Num>)}</Scene4>};

/* ------------------------------------------------ fight 1: the sound of two hands, and a present with two feet */
export const F1:React.FC<{u:number}>=({u})=>{const t=u+13,d=8.6,done=u>=d,hit=3.0;const cam:Cam={x:kf(u,[[0,240],[1.2,360],[2.5,440],[3.0,520],[3.8,560],[5.6,560],[6.6,560],[8.4,480],[9.0,520],[10.4,540]]),y:kf(u,[[0,1060],[1.2,1040],[2.5,960],[3.0,940],[3.8,790],[5.6,800],[6.6,880],[8.4,930],[9.0,900],[10.4,900]]),z:kf(u,[[0,1.4],[1.2,1.34],[2.5,1.12],[3.0,1.1],[3.8,1.02],[5.6,1.04],[6.6,1.06],[8.4,1.14],[9.0,1.06],[10.4,1.1]])};
 const tx=kf(u,[[0,-220],[1.3,250],[2.65,262],[3.05,430],[3.6,350],[5.6,350],[6.15,260],[6.95,260],[7.4,335],[8.6,335]],x=>x),crawl=u<1.35?1:u>2.65&&u<3.1?1.1:.1,jump=u>3.5&&u<5.9?Math.max(0,Math.sin((u-3.5)*7.8)):0,rear=lerp(u,2.1,2.5)-lerp(u,2.85,3.05),sl=lerp(u,2.93,3.05,0,1,lin),calm=lerp(u,6.0,6.6);
 const up=lerp(u,2.72,3.25,0,1,outQ)-lerp(u,8.9,9.7),fly=up>.02,bx=750+up*46+Math.sin(u*1.7)*22*up+lerp(u,8.9,9.7)*-44,by=G-up*(400-lerp(u,5.8,6.4)*80+Math.sin(u*2.6)*16);
 const gk=lerp(u,6.25,6.95,0,1,lin),gp:P=[kf(gk,[[0,665],[1,600]],lin),kf(gk,[[0,960],[1,G-4]],inQ)],gs=.95*lerp(u,6.2,6.4,.3,1,back)*(1+.04*Math.sin(u*14));
 const happy=lerp(u,7.0,7.3),dn=u-d,hop=done?Math.abs(Math.sin(dn*7))*26*lerp(u,9.0,9.3):0;
 return <Scene4 t={t} cam={cam} tint="#16506a" gate={u<hit+.2?kf(u,[[hit,0],[hit+.1,7],[hit+.2,0]]):0} cut={u>hit?u-hit+.001:0} ring={u<3?1:0}>
  <KidSpot4 t={t} up={kf(u,[[0,.6],[2.4,.1],[4,.8],[8.9,.6],[9.4,1.12]])} happy={lerp(u,9,9.4)}/>
  {done?<Tek t={t} x={335} y={G-hop} legs lean={.02+Math.sin(dn*7)*.05} hip={218} head={u<9.2?16:Math.sin(dn*7)*7} face={{mood:'happy'}} fN={[-34+Math.sin(dn*7)*20,0]} fF={[34+Math.cos(dn*7)*20,0]} hN={u<9.2?[-90,-250]:[-150+Math.sin(dn*14)*18,-440]} hF={u<9.2?[130,-260]:[160+Math.sin(dn*14)*18,-470]}/>
   :<Tek t={t} x={tx} y={G-jump*70} crawl={crawl} lean={.78-rear*.45-(u>3.5?.5*(1-calm):0)} hip={74+rear*50+(u>3.5?46*(1-calm):0)} head={u>3.5&&u<6?-26:happy?14:-4} sickle={u>1.9&&u<3.45?-50+sl*140:null} face={{mood:u<3.4?'mad':u<6.4?'confused':happy>.5?'happy':'scared'}}
     hN={rear>.05||(u>2.6&&u<3.4)?[-70+sl*330,-330+sl*170-Math.sin(sl*Math.PI)*170]:u>3.5&&calm<.5?[-40+Math.sin(u*18)*26,-450-jump*24]:happy>.5?[158,-70+Math.sin(u*9)*18]:undefined} hF={u>3.5&&calm<.5?[262+Math.cos(u*18)*18,-404-jump*24]:undefined}/>}
  {u<3.2&&[0,1,2,3,4,5].map(i=>{const at=.2+i*.27,k=(u-at)/.6;return k<0||k>1?null:<Num key={i} x={kf(at,[[0,-220],[1.3,250]],lin)+70+i%3*150} y={840-i%2*110-k*40} s={(1.0+i%2*.3)*lerp(k,0,.2,.3,1,back)*(1-lerp(k,.7,1))} c="#8ff5e6">TEKE</Num>})}
  {sl>0&&u<3.35&&<path d="M170,900 Q470,1000 560,1290" stroke="#fff" strokeWidth={30*(1-(u-2.9)/.45)+2} fill="none" strokeLinecap="round"/>}<Burst u={u} at={hit} p={[272,1142]}/><Puff u={u} at={3.05} p={[640,1300]} r={150} n={9}/>
  <Bef t={t} x={bx} y={by} fly={fly} sh={1} lean={fly?.28:.08-rear*.2} head={u>3.4&&u<6?12+Math.sin(u*9)*6:u>8.6?6:0} hN={u>6.0&&u<6.7?[150,-120]:undefined} sack={!(u>5.9&&u<6.9)}/>{fly&&<Sh x={bx} w={90} o={.3}/>}
  {u>5.9&&u<6.9&&<g transform={`translate(${bx-150},${by-190}) rotate(${-lerp(u,5.9,6.2)*95-15}) scale(.86)`}><path d="M-60,-6 C-150,60 -150,190 -80,214 Q0,234 80,212 C150,184 140,60 58,-6Z" fill="#7b4a8c" stroke={K} strokeWidth={10} transform="rotate(180) translate(0,-200)"/><path d="M-66,204 H64" stroke="#f3b53a" strokeWidth={16} strokeLinecap="round"/></g>}
  {u>4.0&&u<6&&[0,1].map(i=>{const p=((u-4)*1.2+i*.5)%1;return <Num key={i} x={bx-235-p*60} y={by-400-p*110} s={(.7+p*.4)*(1-p*p*p)} c="#ffcf6b">HA</Num>})}
  {gk>0&&!done&&<><Sh x={gp[0]} w={90*gk}/><g transform={`translate(${gp[0]},${gp[1]}) rotate(${(1-gk)*-50})`}><Gift s={gs}/></g></>}<Puff u={u} at={6.95} p={[600,1310]} r={130} n={8}/>
  {happy>0&&!done&&[0,1,2,3,4].map(i=>{const a=u*2+i*1.257;return <path key={i} d="M0,-20 L5,-5 L20,0 L5,5 L0,20 L-5,5 L-20,0 L-5,-5Z" transform={`translate(${600+Math.cos(a)*140},${1210+Math.sin(a)*100}) scale(${.8+.4*Math.sin(u*8+i)})`} fill="#ffe07a" stroke={K} strokeWidth={4}/>})}
  <Puff u={u} at={d} p={[320,1180]} r={300} n={18} d={.7}/></Scene4>};

/* ------------------------------------------------ fight 2: yes is wrong, no is wrong, so-so is perfect */
const Snip:React.FC<{u:number;on:number;cut:number;x:number;y:number;w:number;c:string;children:any}>=({u,on,cut,x,y,w,c,children})=>{const k=u-cut,s=lerp(u,on,on+.18,0,1,back);if(u<on||k>.75)return null;const id='sn'+Math.round(on*10);
 if(k<0)return <Bubble x={x} y={y} s={s*1.15} w={w} tail={1} c={c}>{children}</Bubble>;
 return <><defs><clipPath id={id+'a'}><path d={`M${x-400},${y-300} H${x+50} L${x-50},${y+300} H${x-400}Z`}/></clipPath><clipPath id={id+'b'}><path d={`M${x+400},${y-300} H${x+50} L${x-50},${y+300} H${x+400}Z`}/></clipPath></defs>{[-1,1].map(q=><g key={q} opacity={1-lerp(k,.5,.75)} transform={`translate(${q*(20+k*190)},${k*k*900-k*60}) rotate(${q*k*50} ${x} ${y})`}><g clipPath={`url(#${id+(q<0?'a':'b')})`}><Bubble x={x} y={y} s={1.15} w={w} tail={1} c={c}>{children}</Bubble></g></g>)}<path d={`M${x+80},${y-170} L${x-80},${y+170}`} stroke="#fff" strokeWidth={Math.max(0,24*(1-k*4))} strokeLinecap="round"/></>};
export const F2:React.FC<{u:number}>=({u})=>{const t=u+23.4,d=7.9,done=u>=d;const cam:Cam={x:kf(u,[[0,240],[1.0,340],[1.9,380],[2.5,530],[4.2,540],[4.9,600],[5.8,520],[6.8,520],[7.8,540],[8.4,600],[9.6,590]]),y:kf(u,[[0,900],[1.0,800],[1.9,800],[2.5,850],[4.2,850],[4.9,860],[5.8,880],[6.8,960],[7.8,990],[8.4,920],[9.6,900]]),z:kf(u,[[0,1.3],[1.0,1.32],[1.9,1.36],[2.5,1.08],[4.2,1.12],[4.9,1.24],[5.8,1.1],[6.8,1.12],[7.8,1.24],[8.4,1.08],[9.6,1.16]])};
 const kx=kf(u,[[0,-170],[1.1,270],[5.9,280],[7.4,372]],lin),walk=u<1.1?1:u>5.9&&u<7.4?.4:0,C=[3.0,4.0],sn=(()=>{let v=0;for(const c of C)v=Math.max(v,Math.min(lerp(u,c-.22,c),1-lerp(u,c+.12,c+.5)));return v})(),conf=u>5.0,shr=lerp(u,4.45,4.7,0,1,back)-lerp(u,5.7,6.0),op=lerp(u,6.1,6.45,.05,1,back),sk=u>6.1&&!done,yk=lerp(u,7.45,d-.02,0,1,inQ),at:P=[610,1140];
 const Ku=<Kuc t={t} x={kx} walk={walk} lean={.08+sn*.16-(conf?.06:0)} mood={u>7.2?'scared':conf?'confused':'mad'} head={conf?Math.sin(u*4)*12:u>1.1&&u<2.3?Math.sin(u*4)*8:-4} hN={conf?[70,-210]:[84+sn*110,-270-sn*250]} hF={conf?[118,-400+Math.sin(u*5)*14]:[120,-330]} blade={conf?165:150-sn*96} open={sn>.1?1-lerp(sn,.75,1):.35+.3*Math.sin(u*4.4)}/>;
 return <Scene4 t={t} cam={cam} tint="#5a1a3a">
  <KidSpot4 t={t} up={kf(u,[[0,.7],[2.6,.2],[4.4,.8],[8.2,.6],[8.7,1.12]])} happy={lerp(u,8.3,8.7)}/>
  {!done&&yk<=0&&Ku}
  <Bef t={t} x={kf(u,[[0,760],[2.9,760],[3.05,782],[3.6,764],[4.05,786],[4.4,760],[6.0,770],[6.4,800],[8.0,800],[8.7,690]])} lean={.08-sn*.16-shr*.06+(sk?.16:0)} head={shr>.2?-10+Math.sin(u*7)*6:sn>.2?-10:u>8?-4+Math.sin(u*6)*5:2} sack={!sk} hN={shr>.05?[84-shr*150,-196-shr*96]:sk?[128,-206]:u>8.3?[130,-250+Math.sin(u*9)*24]:undefined} hF={shr>.05?[128+shr*50,-214-shr*110]:sk?[150,-150]:undefined}/>
  <Bubble x={kx+185} y={500} s={lerp(u,.95,1.15,0,1,back)*(1-lerp(u,2.05,2.2))} w={340} tail={-1} c="#ffe1e6">Am I pretty?</Bubble>
  <Snip u={u} on={2.45} cut={C[0]} x={600} y={560} w={170} c="#d8ffe2">Yes!</Snip><Snip u={u} on={3.45} cut={C[1]} x={600} y={560} w={170} c="#ffd9d9">No!</Snip>{C.map(c=><Burst key={c} u={u} at={c} p={[600,560]} d={.26}/>)}
  <Bubble x={560} y={560} s={1.2*lerp(u,4.6,4.8,0,1,back)*(1-lerp(u,6.0,6.15))} w={250} tail={1} c="#fff3c0">So-so…</Bubble>
  {u>6.1&&u<7.3&&<Q u={u} x={kx+10} y={620}/>}
  {sk&&<><ellipse cx={at[0]+130} cy={G+6} rx={170} ry={20} fill="#04050a" opacity={.5}/><CSwallow id="c2" at={at} mir o={op} s={.96} rot={Math.sin(u*9)*1.5}>{yk>0&&<Pull from={[kx,G-280]} to={[at[0]+80,at[1]]} k={yk} spin={64}>{Ku}</Pull>}</CSwallow>{u>7.0&&<Suck t={t} at={at} a0={Math.PI}/>}</>}
  {/* the scissors stay behind, stuck in the snow */}
  {done&&(()=>{const k=lerp(u,d,d+.45,0,1,lin);return <><g transform={`translate(${470-k*70},${1000+k*k*220-Math.sin(k*Math.PI)*170}) rotate(${180+k*735}) scale(.9)`}><Scissors open={.35}/></g><path d="M330,1338 Q360,1300 398,1312 Q440,1298 474,1338 Q400,1352 330,1338Z" fill="#dbe5fb" stroke={K} strokeWidth={7} opacity={k<1?0:1}/><Puff u={u} at={d+.45} p={[400,1320]} r={110} n={8} d={.5}/></>})()}
  <Burst u={u} at={d} p={at} d={.4}/></Scene4>};

/* ------------------------------------------------ fight 3: chains, a level crossing, and the last train */
export const F3:React.FC<{u:number}>=({u})=>{const t=u+33,d=7.9,done=u>=d;const cam:Cam={x:kf(u,[[0,240],[1.1,300],[2.0,520],[3.2,500],[4.0,340],[4.9,360],[5.5,500],[6.6,480],[7.7,520],[8.4,600],[9.6,590]]),y:kf(u,[[0,760],[1.1,740],[2.0,850],[3.2,880],[4.0,900],[4.9,820],[5.5,860],[6.6,880],[7.7,960],[8.4,920],[9.6,900]]),z:kf(u,[[0,1.24],[1.1,1.28],[2.0,1.04],[3.2,1.14],[4.0,1.2],[4.9,1.14],[5.5,1.02],[6.6,1.06],[7.7,1.2],[8.4,1.08],[9.6,1.16]])};
 const kx=kf(u,[[0,-190],[1.2,190],[6.1,190],[7.35,340]],lin),walk=u<1.2?1:u>6.1&&u<7.35?.55:0,spin=u*13,thr=lerp(u,1.85,2.05,0,1,lin),bound=u>2.05&&u<5.55,pull=lerp(u,2.4,3.3),blind=lerp(u,5.0,5.3),free=u>=5.55,op=lerp(u,5.95,6.3,.05,1,back),sk=u>5.95&&!done,yk=lerp(u,7.45,d-.02,0,1,inQ),at:P=[620,1130];
 const bx=kf(u,[[2.05,762],[2.4,762],[3.3,610],[5.55,612],[5.95,822],[8.0,822],[8.7,690]]),train=u>5.2&&u<7.7?1500-(u-5.2)*1900:undefined,glow=lerp(u,4.7,5.3)-lerp(u,5.9,6.5);
 const kh:P=u<1.9?[205+Math.cos(spin)*16,-800+Math.sin(spin)*12]:bound&&!blind?[190-pull*60+Math.sin(u*22)*5,-520]:blind&&u<6.1?[-34,-752+Math.sin(u*30)*5]:[185+Math.sin(u*7)*26,-500+Math.cos(u*7)*26],hw:P=[kx+kh[0]*.95,G+kh[1]*.95];
 const Kr=<g transform={`translate(${kx},${G}) scale(.95)`}><Krampus t={t} walk={walk} lean={kf(u,[[0,.1],[1.8,-.1],[2.05,.24],[3.3,-.08],[4.9,.04],[5.3,-.2],[6.1,-.12],[6.8,.12]])} hN={kh} hF={blind&&u<6.1?[14,-772+Math.sin(u*30+1)*5]:bound?[230-pull*60,-470]:u>6.1?[225+Math.cos(u*6)*24,-420+Math.sin(u*6)*24]:[250,-430]} head={blind?-12+Math.sin(u*24)*4:Math.sin(t*3)*3} blink={u>5.1?1:blinkAt(t,.3)} gN={blind?.9:.12}/></g>;
 return <Scene4 t={t} cam={cam} tint="#4a1a1a" ring={u>3.2&&u<8.2?1:0} gate={kf(u,[[3.3,-66],[4.0,0],[8.3,0],[8.9,-66]])} train={train} blow={lerp(u,5.4,5.8)-lerp(u,7.2,7.8)}>
  <KidSpot4 t={t} up={kf(u,[[0,.7],[1.9,.1],[5.6,.7],[8.2,.6],[8.7,1.12]])} happy={lerp(u,8.3,8.7)}/>
  <Sh x={kx} w={150} o={done?0:.55}/>{!done&&yk<=0&&Kr}
  <Bef t={t} x={bx+(bound?Math.sin(u*24)*4:0)} tilt={bound?pull*9:0} lean={bound?-.1:sk?.24:.08} head={bound?-14+Math.sin(u*12)*5:u>8?-4+Math.sin(u*6)*5:0} sack={!sk} hN={bound?[36,-230]:sk?[128,-206]:u>8.3?[130,-250+Math.sin(u*9)*24]:undefined} hF={bound?[60,-200]:sk?[150,-150]:undefined}/>
  {u>.6&&u<1.9&&<Chain n={9} pts={[hw,[hw[0]+60+Math.cos(spin-.7)*70,hw[1]-20+Math.sin(spin-.7)*50],[hw[0]+110+Math.cos(spin)*130,hw[1]-20+Math.sin(spin)*100]]}/>}
  {u>=1.85&&u<5.2&&<Chain n={Math.round(5+12*thr)} pts={[hw,[(hw[0]+bx)/2,980+60*(1-pull)],[hw[0]+(bx-60-hw[0])*thr,G-280]]}/>}
  {u>2.05&&u<6.4&&[0,1,2].map(i=>{const f=lerp(u,5.2,5.55,0,1,inQ),cx=u<5.2?bx:612;return <g key={i} opacity={1-lerp(u,6.0,6.4)}><Chain n={9} pts={[[cx-78,G-(180+i*66)*(1-f)-f*i*12],[cx,G-(120+i*66)*(1-f)+26-f*i*12],[cx+78,G-(192+i*66)*(1-f)-f*i*12]]}/></g>})}
  <Burst u={u} at={2.05} p={[700,1060]}/><Rings u={u} from={.4} to={1.9} at={[hw[0]+40,hw[1]+60]} d={[260,90]} c="#ffb37a" every={.24}/>
  {u>3.3&&u<5&&[0,1,2,3].map(i=>{const k=(u-3.35-i*.42)/.55;return k<0||k>1?null:<Num key={i} x={440+i%2*130} y={520-i%2*50-k*50} s={.9*lerp(k,0,.2,.4,1,back)*(1-lerp(k,.7,1))} c="#ff7a80">DING</Num>})}
  {/* headlight */}
  {glow>0&&<g filter="url(#soft)"><defs><filter id="soft"><feGaussianBlur stdDeviation="16"/></filter></defs><path d={`M1400,1040 L-400,${330+Math.sin(u*40)*8} V1420 Z`} fill="#fff6c8" opacity={.42*glow}/><path d="M1400,1050 L-400,600 V1290 Z" fill="#fffdf0" opacity={.4*glow}/></g>}{blind>0&&u<6.5&&<Q u={u} x={kx+60} y={400} n={3} c="#fff6c8" ch="!"/>}
  {sk&&<><ellipse cx={at[0]+130} cy={G+6} rx={170} ry={20} fill="#04050a" opacity={.5}/><CSwallow id="c3" at={at} mir o={op} s={1.08} rot={Math.sin(u*9)*1.5}>{yk>0&&<Pull from={[kx,G-400]} to={[at[0]+80,at[1]]} k={yk} spin={60}>{Kr}</Pull>}</CSwallow>{u>7.0&&<Suck t={t} at={at} a0={Math.PI}/>}</>}
  {done&&(()=>{const k=lerp(u,d,d+.5,0,1,lin);return <g transform={`translate(${440-k*60},${1000+k*k*304-Math.sin(k*Math.PI)*150}) rotate(${k*380})`}><circle r={30} fill="#e8b13a" stroke={K} strokeWidth={8}/><path d="M-14,8 h28 M0,8 v16" stroke={K} strokeWidth={6}/><path d="M-10,-30 q10,-18 20,0" stroke={K} strokeWidth={8} fill="none"/></g>})()}
  <Burst u={u} at={d} p={at} d={.4}/></Scene4>};

/* ------------------------------------------------ end card, real and fake */
const EndPic:React.FC<{t:number;u:number;real:boolean}>=({t,u,real})=>{const cam:Cam={x:kf(u,[[0,500],[7,540]],lin),y:kf(u,[[0,840],[7,825]],lin),z:kf(u,[[0,.92],[7,.98]],lin)},k=Math.max(0,Math.sin(u*2.4))*Math.sin(u*19),j=Math.abs(Math.sin(u*6));
 return <Scene4 t={t} cam={cam}><Tek t={t} x={130} y={G-26-j*24} g={1.02} legs lean={Math.sin(u*6)*.07} hip={218} face={{mood:'happy'}} head={Math.sin(u*6)*8} fN={[-34+Math.sin(u*6)*22,0]} fF={[34+Math.cos(u*6)*22,0]} hN={[-140+Math.sin(u*12)*16,-420]} hF={[150+Math.sin(u*12)*16,-450]}/>
  <KidSpot4 t={t} up={1.1} happy={1}/><g transform={`translate(430,${G+4}) scale(${(real?1.42:1.12)+k*.03},${(real?1.42:1.12)-k*.03})`}><TiedSack k={k}>{real&&<g transform={`translate(6,-262) rotate(${-10+Math.sin(u*7)*5}) scale(.62)`}><Hat/></g>}</TiedSack></g>
  <Bef t={t} x={682} dir={-1} walk={.4} lean={.24} head={8+Math.sin(u*5)*6} sack={false} {...sweepH(u*.8)}/><Spray u={u} x={565} k={.5}/>
  {[0,1,2,3,4].map(i=><Candy key={i} i={i} s={.8} x={[250,60,540,820,150][i]} y={[1350,1346,1352,1348,1354][i]} r={i*50+Math.sin(u*3+i)*8}/>)}
  {real&&u>2.2&&[0,1,2,3,4].map(i=>{const a=(u-2.2-i*.7)/1.2;return a<0||a>1?null:<circle key={i} cx={510+a*40+Math.sin(a*8)*14} cy={920-a*150} r={14+a*26} fill="#3a3850" stroke={K} strokeWidth={5} opacity={.8*(1-a)}/>})}</Scene4>};
const Board:React.FC<{u:number;ep:any}>=({u,ep})=><At y={326} s={lerp(u,.2,.45,0,1,back)}><div style={{width:800,background:'#0b0b14e6',border:'7px solid #ffc53d',borderRadius:26,padding:'14px 26px'}}><div style={txt(46,'#ffc53d',0)}>Leaderboard</div><div style={{display:'grid',gridTemplateColumns:'1.25fr 1fr',gap:'8px 34px',marginTop:8}}>{ep.table.map(([f,n,v]:any,i:number)=><div key={f} style={{display:'flex',alignItems:'center',gap:12}}><Img src={staticFile(`flags/${f}.svg`)} style={{height:36,borderRadius:5}}/><span style={txt(42,'#fff',0)}>{n}</span><span style={{...txt(42,'#7dff9d',0),marginLeft:'auto',transform:`scale(${1+.12*Math.max(0,Math.sin((u-.8-i*.15)*5))*(u<1.5+i*.15&&u>.8+i*.15?1:0)})`}}>{v} {v===1?'pt':'pts'}</span></div>)}</div></div></At>;
const Ask:React.FC<{u:number;at:number;y?:number}>=({u,at,y=1412})=><At y={y} s={lerp(u,at,at+.25,0,1,back)*(1+.025*Math.sin(u*8))}><div style={txt(92,'#fff',17)}>Comment <span style={{color:'#ff9326'}}>your country</span></div></At>;
export const End:React.FC<{u:number;ep:any}>=({u,ep})=><><EndPic t={u+56.4} u={u} real/><Board u={u} ep={ep}/><Ask u={u} at={2.6}/><At y={1500} o={lerp(u,2.6,2.9)}><span style={txt(28,'#cdd3e2',5)}>Ep. 04 · random draw · seed {ep.seed}</span></At></>;

/* ------------------------------------------------ boss: the whistle comes back through the end card */
const B0=2.95;
const silMouth=(x:number,g:number,lean:number,hip:number,head:number):P=>{const c=Math.cos(lean),s=Math.sin(lean),nx=16*c+316*s+18,ny=-hip+16*s-316*c-84,a=head/57.3,mx=62*1.06,my=94*1.06;return [x+g*(nx+mx*Math.cos(a)-my*Math.sin(a)),G+g*(ny+mx*Math.sin(a)+my*Math.cos(a))]};
const BX=[330,392,452,514,574,632],SW=[5.05,5.95];
export const F4:React.FC<{u:number;ep:any}>=({u:w,ep})=>{const u=w-B0,t=w+42.6,d=8.65,done=u>=d;const cam:Cam={x:kf(u,[[-.6,300],[.1,300],[1.0,480],[1.7,460],[2.6,540],[3.6,520],[4.4,420],[5.4,520],[6.6,500],[7.4,470],[8.4,500],[9.1,560],[10.9,560]]),y:kf(u,[[-.6,560],[.1,560],[1.0,790],[1.7,800],[2.6,800],[3.8,790],[4.6,940],[5.4,960],[6.6,950],[7.4,900],[8.4,940],[9.1,880],[10.9,870]]),z:kf(u,[[-.6,1.7],[.1,1.62],[1.0,.98],[1.7,1.02],[2.6,1.0],[3.8,1.02],[4.6,1.16],[5.4,1.12],[6.6,1.2],[7.4,1.28],[8.4,1.14],[9.1,1.04],[10.9,1.1]])};
 const wh=u>.9&&u<2.3?.7+.3*Math.sin(u*28):0,vac=u>2.35&&u<3.75,st=lerp(u,3.85,4.3),hook=lerp(u,3.45,3.7,0,1,back)-lerp(u,3.95,4.2),bx=kf(u,[[1.0,748],[1.5,800],[2.4,800],[3.5,668],[3.75,668],[4.3,770],[4.9,770],[5.25,730],[5.7,765],[6.15,725],[6.7,770],[7.6,790],[8.7,790],[9.3,688]]),sc=2,busy=SW.some(s=>u>s-.1&&u<s+.6);
 const lean=kf(u,[[0,.16],[2.4,.1],[2.7,.26],[3.7,.3],[3.8,-.05],[4.3,.44],[6.9,.42],[7.3,.12],[7.55,-.02],[7.9,.2]]),hip=505-st*225,g=.99+.07*lerp(u,.2,.9)-.07*st,hd=st*14+(busy?Math.sin(u*22)*7:0)-lerp(u,7.35,7.5)*22,sx=205,mth=silMouth(sx,g,lean,hip,hd);
 const cT=7.05,ck=lerp(u,cT,cT+.36,0,1,lin),stuck=u>cT+.36,op=lerp(u,7.6,7.9,.05,1,back),sk=u>7.6&&!done,yk=lerp(u,8.15,d-.02,0,1,inQ),at:P=[630,1120];
 // counting starts over after every sweep
 const T0=[4.35,5.65,6.5];const rd=u<SW[0]?0:u<SW[1]?1:2,nums=[0,1,2].filter(i=>u>T0[rd]+i*(rd?.22:.2)&&u<(rd<2?SW[rd]:7.2)).length;
 const bone=(i:number):{x:number;y:number;r:number}=>{const k=lerp(u,3.7+i*.03,4.15+i*.04,0,1,lin);let x=460+(BX[i]-460)*k,y=1130+(1312-1130)*k*k-Math.sin(k*Math.PI)*170,r=k*(360+i*50);SW.forEach((s,q)=>{const z=lerp(u,s+i*.03,s+.5+i*.03,0,1,lin);if(z>0){const a=BX[(i*(q?5:1)+(q?0:0))%6],b=BX[(i+2+q)%6];x+=((q?BX[(i+5)%6]-BX[(i+2)%6]:BX[(i+2)%6]-BX[i])*z);y-=Math.sin(z*Math.PI)*(130+rnd(i+q)*110);r+=z*(420+i*40);void a;void b}});return {x,y,r}};
 const S=<Sav t={t} x={sx} dir={1} g={g} lean={lean} hip={hip} feet={st>.02?sit(st*.75):undefined} wh={stuck||u<.9?0:wh} wide={u>3.7&&u<4?1:busy||stuck?.9:0} head={hd} sack={!vac} full={u<2.4?1.1:.15} hN={vac?[380,1000]:null} hF={vac?[470,980]:st>.5&&!stuck?[BX[Math.max(0,nums-1)]-10,1210+Math.sin(u*14)*16]:stuck?[mth[0]+16+Math.sin(u*30)*6,mth[1]+70]:null} oF={stuck?.9:.4}/>;
 const boss=<Scene4 t={t} cam={cam} tint="#3a2a10" blow={wh?.7:0}>
  <KidSpot4 t={t} up={kf(u,[[0,.3],[1,.7],[2.4,.1],[4.2,.8],[9.0,.7],[9.4,1.12]])} happy={lerp(u,9,9.4)}/>
  {!done&&yk<=0&&S}
  {vac&&<Swallow id="s4b" at={[470,1130]} o={lerp(u,2.35,2.65,.05,1,back)} s={.9} rot={hook*-24+Math.sin(u*9)*1.5}/>}
  {vac&&u<3.6&&<Suck t={t} at={[480,1130]} a0={0}/>}
  {/* the whistle hits her like wind */}
  <Rings u={u} from={.95} to={2.3} at={mth} d={[420,240]} c="#ffcf6b" every={.24}/>{u>.95&&u<3.2&&[0,1,2,3,4,5].map(i=>{const a=(u-.95-i*.22)/1.1;return a<0||a>1?null:<Note key={i} i={i} x={mth[0]+30+a*330} y={mth[1]+a*300-Math.sin(a*3)*90} s={.5+a*.5} r={Math.sin(a*9+i)*18} o={a>.8?(1-a)*5:1}/>})}
  <Bef t={t} x={bx+(vac&&u<3.5?Math.sin(u*30)*4:0)} walk={vac?.2:busy?.8:0} lean={u>1.1&&u<2.3?-.16:vac?-.1+hook*.4:busy||(u>4.6&&u<6.6)?.3:u>7&&u<7.4?-.1+ck*.36:sk?.22:.06} head={u>1.1&&u<3.4?-14+Math.sin(u*15)*5:done?-6+Math.sin(u*7)*5:6} sack={!sk&&!done}
   broom={sk?null:u<2.35?null:vac?-20+hook*-62:u<4.6?-16:u<6.9?sweepH(u).broom:done?186:null} hN={u>1.1&&u<2.3?[110,-330]:vac?[100+hook*60,-200-hook*40]:u>=4.6&&u<6.9?sweepH(u).hN:u>=6.9&&u<7.6?[-110+ck*300,-300-Math.sin(ck*3.14)*20]:sk?[128,-206]:done?[156,-250+Math.sin(u*8)*14]:undefined} hF={u>1.1&&u<2.3?[160,-300]:vac?[134+hook*40,-160]:u>=4.6&&u<6.9?sweepH(u).hF:sk?[150,-150]:undefined}/>
  {vac&&u<3.5&&<Spray u={u} x={bx-60} k={.8}/>}{busy&&<Spray u={u} x={bx-140} k={1}/>}<Burst u={u} at={3.7} p={[500,1120]}/>
  {/* bones on the snow, never in the same order twice */}
  {u>3.7&&yk<.6&&!done&&BX.map((_,i)=>{const b=bone(i);return <g key={i} transform={`translate(${b.x},${b.y}) rotate(${b.r+80}) scale(.72)`}><Bone x={0} y={-24} r={0} l={58}/></g>})}
  {nums>0&&!done&&Array.from({length:nums},(_,i)=><Num key={rd+'-'+i} x={BX[i]+10} y={1210-(i%2)*14+Math.sin(u*8+i)*5} s={1.15*lerp(u,T0[rd]+i*(rd?.22:.2),T0[rd]+i*(rd?.22:.2)+.15,0,1,back)} c={i%2?'#ffe9a8':'#ff9326'}>{i+1}</Num>)}
  {busy&&<Q u={u} x={mth[0]-50} y={mth[1]-260} n={3} c="#ff6b62"/>}
  {/* one piece of coal ends the song */}
  {ck>0&&!stuck&&<Coal x={bx-170+(mth[0]-bx+170)*ck} y={960+(mth[1]-960)*ck-Math.sin(ck*Math.PI)*110} r={ck*500} s={1.4}/>}{stuck&&!done&&yk<=0&&<Coal x={mth[0]} y={mth[1]} r={12+Math.sin(u*20)*4} s={1.35}/>}<Burst u={u} at={cT+.36} p={mth} d={.3}/>
  {stuck&&!done&&[0,1,2].map(i=>{const p=((u-cT)*1.5+i*.33)%1;return <circle key={i} cx={mth[0]+30+p*60} cy={mth[1]-p*110} r={10+p*24} fill="#3a3850" stroke={K} strokeWidth={5} opacity={(1-p)*(1-yk)}/>})}
  {sk&&<><ellipse cx={at[0]+130} cy={G+6} rx={180} ry={20} fill="#04050a" opacity={.5}/><CSwallow id="c4" at={at} mir o={op} s={1.12} rot={Math.sin(u*11)*2}>{yk>0&&<Pull from={[sx+90,G-420]} to={[at[0]+80,at[1]]} k={yk} spin={56}>{S}</Pull>}</CSwallow><Suck t={t} at={at} a0={Math.PI}/></>}
  {done&&(()=>{const k=Math.exp(-(u-d)*1.2)*Math.sin((u-d)*15),h=lerp(u,d+.35,d+.9,0,1,back);return <g transform={`translate(375,${G+4}) scale(${1.4+k*.09},${1.4-k*.09})`}><TiedSack k={k}><g transform={`translate(6,${-200-h*62}) rotate(${-10+Math.sin(u*7)*5}) scale(.62)`}><Hat/></g></TiedSack></g>})()}
  <Burst u={u} at={d} p={at} d={.45}/><Puff u={u} at={d} p={[375,1260]} r={300} n={16}/></Scene4>;
 return <>{w>2.0&&boss}<FakeEnd u={w} freeze={1.35} poke={1.95} tear={2.55} skin="#a99775" card={v=><><EndPic t={v+42.6} u={v} real={false}/><Board u={v} ep={ep}/><Stamp t={v} at={.55} out={99} y={560} size={70} c="#1f7a48" a="Survived"/><Ask u={v} at={.75} y={1256}/></>}/></>};
