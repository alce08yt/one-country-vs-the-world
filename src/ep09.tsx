import React from 'react';
import {Easing,Img,staticFile} from 'remotion';
import {K,kf,lerp,back,rnd,P} from './util';
import {blinkAt,txt,At,Stamp} from './ui';
import {Sav,sit,Swallow,Pull,Suck,Rings,Note,Burst,Num,win,Sh,G} from './scenes';
import {Anansi} from './cast2';
import {Bat,Tongue} from './cast3';
import {Kid5} from './cast5';
import {Bubble} from './ep02';
import {As,Steam,mouth,AQ} from './ep03';
import {Bigfoot,BigFace,Hound,houndMouth,Fire,LogSeat,Marsh,Stick,Doll,Goo,SaltBlock,SaltStump,Cooler,Camera,Photo} from './cast9';
import {Blackout} from './twists';
import {Scene9} from './arena9';
import type {Cam} from './arena';
const lin=(x:number)=>x,inQ=Easing.in(Easing.quad),outQ=Easing.out(Easing.quad);
const FX=480,FY=G-34;
type KQ=Omit<React.ComponentProps<typeof Kid5>,'t'>;
/* the kid behind the cooler box; cam = holds the camera */
const Spot:React.FC<{t:number;kid?:KQ;on?:number;cam?:boolean;hide?:boolean}>=({t,kid,on=1,cam=false,hide})=><g transform={`translate(930,${G+6})`}>{!hide&&<g transform="translate(-14,-206)"><Kid5 t={t} blink={blinkAt(t,.8)} look={-1} {...kid} {...(cam?{hN:[-40,62] as P,hF:[34,62] as P}:{})}/>{cam&&<g transform={`translate(${-6+Math.sin(t*34)*2},${(1-(kid?.up??1))*70+56}) scale(.62)`}><Camera/></g>}</g>}<Cooler t={t} on={on}/></g>;
const Stump:React.FC<{block?:boolean}>=({block=true})=><g transform={`translate(632,${G-20})`}><SaltStump block={block}/></g>;
const Camp:React.FC<{t:number;k?:number;blow?:number}>=({t,k=1,blow=0})=><g transform={`translate(${FX},${FY})`}><Fire t={t} k={k} blow={blow}/></g>;
const wind=(u:number)=>.65+.35*Math.sin(u*28);
const Notes:React.FC<{u:number;at:number;n:number;a:P;b:P;s?:number;s2?:number;every?:number}>=({u,at,n,a,b,s=.7,s2,every=.24})=><>{Array.from({length:n},(_,i)=>{const k=(u-at-i*every)/1.15;return k<0||k>1?null:<Note key={i} i={i} x={a[0]+(b[0]-a[0])*k} y={a[1]+(b[1]-a[1])*k+Math.sin(k*8+i)*30} s={s+((s2??s)-s)*k} r={Math.sin(k*9+i)*18} o={k>.8?(1-k)*5:1}/>})}</>;
const Bag:React.FC<{x:number;y:number;r:number;s?:number}>=({x,y,r,s=1.1})=><g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}><path d="M-60,-6 C-160,60 -160,200 -84,226 Q0,246 84,224 C160,196 150,60 58,-6Z" fill="#94703f" stroke={K} strokeWidth={10}/><path d="M-60,-6 C-160,60 -160,200 -84,226 Q-40,240 -20,236 C-90,170 -70,60 -20,-4Z" fill="#4c3726" opacity={.75}/><path d="M-70,-10 L-90,-52 L-40,-34 L0,-64 L42,-34 L88,-52 L66,-8Z" fill="#94703f" stroke={K} strokeWidth={8} strokeLinejoin="round"/><path d="M-66,-6 H64" stroke="#e0c78f" strokeWidth={16} strokeLinecap="round"/><path d="M4,80 h64 v56 h-64Z" fill="#8e1f28" stroke={K} strokeWidth={6}/></g>;
const Dust:React.FC<{u:number;at:number;x:number;s?:number}>=({u,at,x,s=1})=>{const p=(u-at)/.5;return p<0||p>1?null:<>{[-1,1].map(q=>[0,1,2].map(i=><ellipse key={q+'-'+i} cx={x+q*(60+i*24+p*(90+i*40))*s} cy={G+4-p*30-i*4} rx={(20+p*40)*s} ry={(12+p*20)*s} fill="#8b8290" opacity={.55*(1-p)}/>))}</>};
const Silk:React.FC<{d:string;w?:number}>=({d,w=6})=><g fill="none" strokeLinecap="round"><path d={d} stroke={K} strokeWidth={w+7}/><path d={d} stroke="#f7f0da" strokeWidth={w}/></g>;
const Shade:React.FC<React.ComponentProps<typeof Sav>&{k:number}>=({k,...p})=>{const g=p.g??.99,e=(x:number)=>p.x+x*g*p.dir,y=G-903*g;return <><Sav {...p} bright={.1+.9*k}/>{k<.9&&<g opacity={1-k}><circle cx={e(70)} cy={y} r={90*g} fill="#ff9d2e" opacity={.16}/><ellipse cx={e(44)} cy={y} rx={14*g} ry={11*g} fill="#ffb52e"/><ellipse cx={e(101)} cy={y} rx={9*g} ry={10*g} fill="#ffb52e"/></g>}</>};

/* ------------------------------------------------ setup: three shadows in Bigfoot's forest, and somebody already at the fire */
export const Setup:React.FC<{u:number}>=({u})=>{const t=u+7,cam:Cam={x:kf(u,[[0,880],[.7,860],[1.5,560],[2.6,470],[3.3,330],[4.2,300],[5.0,430],[6.2,470]]),y:kf(u,[[0,1170],[.7,1150],[1.5,800],[2.6,800],[3.3,920],[4.2,930],[5.0,985],[6.2,985]]),z:kf(u,[[0,1.75],[.7,1.62],[1.5,1.0],[2.6,1.08],[3.3,1.12],[4.2,1.2],[5.0,1.32],[6.2,1.4]])};
 const lit=lerp(u,3.0,3.5),tw=Math.sin(u*2.4)*10,stk:P=[FX+6+tw,1096+Math.sin(u*3)*8],hd:P=[352,1068],bx=kf(u,[[.6,900],[2.8,380],[6.2,480]],lin);
 return <Scene9 t={t} cam={cam} mid={<><g transform={`translate(${kf(u,[[.8,560],[2.8,640]],lin)},1190) scale(.68)`} style={{filter:'brightness(.34)'}}><Bigfoot t={t} lean={.05} fN={[-78+Math.sin(u*6)*(u<2.8?40:0),0]} hN={[-150,-240]} hF={[220,-260]} head={-6} face={{}}/></g><g>{[56,104].map((q,i)=><ellipse key={q} cx={kf(u,[[.8,560],[2.8,640]],lin)+q} cy={706-i*5} rx={11-i*3} ry={9} fill="#ffb03a" opacity={blinkAt(t,.2)>.3?0:1}/>)}</g></>}>
  <g transform={`translate(${bx},${470+Math.sin(u*5)*26}) scale(.55)`} style={{filter:'brightness(.3)'}}><Bat t={t} f={15}/></g>
  <g transform={`translate(860,${560+Math.sin(u*2)*30}) scale(.6)`} style={{filter:'brightness(.38)'}}><path d="M-40,-230 V-1500" stroke="#f7f0da" strokeWidth={6}/><g transform="translate(0,214) scale(-1,1)"><Anansi t={t} walk={0} air={1} hN={[120,-250]} hF={[160,-280]} head={8} face={{}}/></g></g>
  <Stump/><g transform={`translate(215,${G})`}><LogSeat/></g>
  <Sav t={t} x={215} dir={1} lean={.2} hip={262} feet={sit(1)} full={.4} sack={false} head={kf(u,[[3.6,0],[4.2,-8],[5.0,10]])+Math.sin(u*3)*2} hN={[290,1104]} hF={hd} oF={.1} bright={.16+.84*lit} wide={lerp(u,4.4,4.7)*.4}/>{lit<.9&&<g opacity={1-lit}><ellipse cx={318} cy={676} rx={13} ry={10} fill="#ffb52e"/><ellipse cx={375} cy={686} rx={9} ry={9} fill="#ffb52e"/></g>}
  <g transform={`translate(70,${G-230})`}><Bag x={0} y={0} r={0} s={.98}/></g>
  <Camp t={t}/><Stick a={[hd[0]-30,hd[1]-10]} b={stk}><g transform="translate(-4,0)"><Marsh s={1.15} burn={lerp(u,3.5,6)}/></g></Stick>
  {u>4&&[0,1,2].map(i=>{const p=(u*.8+i*.33)%1;return <path key={i} d={`M${stk[0]+i*14-14},${stk[1]-40-p*120} q14,-18 0,-36 q-14,-18 0,-34`} stroke="#fff4e4" strokeWidth={7} fill="none" strokeLinecap="round" opacity={.6*(1-p)}/>})}
  <Burst u={u} at={3.05} p={[300,640]}/>
  <Spot t={t} cam kid={{up:kf(u,[[0,.5],[.35,1]])}}/>
  {u>.5&&u<2.6&&[0,1,2].map(i=><Num key={i} x={916+(i-1)*34} y={1000-i%2*16+Math.sin(u*20+i)*4} s={.62} c="#ff4350">!</Num>)}</Scene9>};

/* ------------------------------------------------ fight 1: the sticky doll, this time in marshmallow */
const Fairy:React.FC<{t:number}>=({t})=><g>{[-1,1].map(q=><path key={q} d={`M0,-10 C${q*30},-70 ${q*84},-60 ${q*66},-14 C${q*76},20 ${q*30},26 0,0Z`} fill="#c8f4ff" opacity={.85} {...{stroke:K,strokeWidth:5}} transform={`scale(${1+.12*Math.sin(t*40)},1)`}/>)}<circle r={70} fill="#d9ff8a" opacity={.25}/><path d="M-16,4 H16 L28,50 L10,42 L0,56 L-10,42 L-28,50Z" fill="#6cba62" stroke={K} strokeWidth={5}/><path d="M14,14 L50,6 M-14,14 L-34,34" stroke={K} strokeWidth={14} strokeLinecap="round"/><path d="M14,14 L50,6 M-14,14 L-34,34" stroke="#c98a5c" strokeWidth={7} strokeLinecap="round"/><circle cy={-18} r={24} fill="#c98a5c" stroke={K} strokeWidth={6}/><path d="M-26,-20 Q-20,-52 2,-48 Q28,-46 26,-18 L12,-32 L-8,-30Z" fill="#2a1a24" stroke={K} strokeWidth={5}/><circle cx={-4} cy={-15} r={4.5} fill={K}/><circle cx={12} cy={-15} r={4.5} fill={K}/><ellipse cx={5} cy={-3} rx={4} ry={5} fill={K}/></g>;
const Tale:React.FC<{t:number;k:number;u:number}>=({t,k,u})=>k<=0?null:<g transform={`translate(330,540) scale(${k}) rotate(${Math.sin(t*2)*2})`}>{Array.from({length:8},(_,i)=>{const a=i*.785+.2;return <Silk key={i} d={`M${Math.cos(a)*170},${Math.sin(a)*170} L${Math.cos(a)*246},${Math.sin(a)*246}`} w={5}/>})}<circle r={192} fill="#2a2140" stroke={K} strokeWidth={24}/><circle r={192} fill="none" stroke="#f7f0da" strokeWidth={9} strokeDasharray="34 9"/><clipPath id="tale"><circle r={184}/></clipPath><g clipPath="url(#tale)"><circle cx={-90} cy={-110} r={38} fill="#ffe7b0"/><path d="M-200,110 Q0,84 200,112 V200 H-200Z" fill="#3f6a4a"/>
  <path d="M96,120 C100,40 84,-60 120,-190 H200 V130Z" fill="#5a3d32" stroke={K} strokeWidth={7}/>
  <g transform="translate(16,120)"><path d="M-54,0 Q-66,-70 -38,-90 Q-60,-150 0,-156 Q60,-150 38,-90 Q66,-70 54,0 Q0,14 -54,0Z" fill="#7a4a26" stroke={K} strokeWidth={8}/><path d="M-54,0 Q-66,-70 -38,-90 Q-60,-150 -10,-156 Q-40,-90 -16,4Z" fill="#472818" opacity={.8}/><circle cx={-14} cy={-118} r={7} fill="#ffe7b0"/><circle cx={16} cy={-118} r={7} fill="#ffe7b0"/><path d="M-12,-98 q14,10 28,0" stroke="#ffe7b0" strokeWidth={5} fill="none"/><path d="M20,-60 q10,30 2,46 M-34,-30 q4,16 0,28" stroke="#c98a4a" strokeWidth={7} strokeLinecap="round" fill="none"/></g>
  {(()=>{const p=lerp(u,2.7,3.4),x=-170+p*104+(p>=1?Math.sin(u*30)*4:0),y=-20+p*60;return <g><g transform={`translate(${x},${y}) rotate(${p>=1?Math.sin(u*22)*8:-8})`}><Fairy t={t}/></g>{p>=1&&<path d={`M${x+44},${y+6} L-28,58`} stroke="#7a4a26" strokeWidth={13} strokeLinecap="round"/>}</g>})()}</g></g>;
export const F1:React.FC<{u:number}>=({u})=>{const t=u+13,d=8.6,W=win(u,d),done=u>=d;const cam:Cam={x:kf(u,[[0,300],[.9,330],[1.7,470],[2.4,440],[4.5,450],[5.0,480],[6.0,460],[7.0,460],[7.8,500],[8.5,530],[9.1,540],[10.4,530]]),y:kf(u,[[0,820],[.9,900],[1.7,900],[2.4,860],[4.5,870],[5.0,870],[6.0,900],[7.0,905],[7.8,980],[8.5,980],[9.1,890],[10.4,880]]),z:kf(u,[[0,1.12],[.9,1.14],[1.7,1.06],[2.4,1.0],[4.5,1.03],[5.0,1.04],[6.0,1.12],[7.0,1.13],[7.8,1.12],[8.5,1.24],[9.1,1.0],[10.4,1.08]])};
 const sx=768,land=lerp(u,0,.75,0,1,outQ),ax=kf(u,[[0,225],[5.3,225],[6.4,272],[7.5,272],[8.1,300]],lin),hook=lerp(u,1.15,1.45,0,1,lin),bagX=kf(u,[[1.5,650],[2.5,470],[2.75,470],[3.15,668]]),drag=u>1.5&&u<3.1,grab=lerp(u,2.45,2.7)-lerp(u,3.3,3.5),roast=lerp(u,3.45,3.8)-lerp(u,4.7,4.9),dp=lerp(u,4.85,5.2,0,1,inQ),s1=lerp(u,6.55,6.7,0,1,inQ),s2=lerp(u,6.92,7.07,0,1,inQ),pull=lerp(u,7.2,7.5),st=lerp(u,7.1,7.45)-lerp(u,d,d+.45),open=u>7.2&&!done,so=lerp(u,7.2,7.5,.05,1,back),sackAt:P=[640,1140],yk=lerp(u,8.12,d-.02,0,1,inQ),dollX=440;
 const L=(w:P):P=>[(w[0]-ax)/1.08,(w[1]-G)/1.08],h1:P=[dollX-58-pull*(22+Math.sin(u*26)*8),1254],h2:P=[dollX-40-pull*(20+Math.sin(u*26+1)*8),1130],idle1:P=[ax+178+Math.sin(u*13)*14,G-196+Math.cos(u*13)*18],idle2:P=[ax+214,G-236+Math.sin(u*9)*12],mixp=(a:P,b:P,k:number):P=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k],hN=mixp(idle1,h1,s1),hF=u>5.35&&u<6.3?[ax+228,G-330+Math.sin(u*16)*26] as P:mixp(idle2,h2,s2),stuck=s1>=1;
 const wob=(u>6.7?Math.sin(u*26)*2.2*(1-s1*.3):0)+Math.exp(-Math.max(0,u-5.2)*5)*Math.sin((u-5.2)*30)*(u>5.2?8:0);
 const A=<><g transform={`translate(${dollX+(dp<1?(1-dp)*190:0)},${G+18-(1-dp)*430}) rotate(${(1-dp)*-50}) scale(1.02)`}>{u>4.85&&<Doll t={t} wob={wob} drip={1}/>}</g><g transform={`translate(${ax},${G-(1-land)*820}) scale(1.08)`}>{u<1.1&&<path d="M-30,-300 V-1500" stroke="#f7f0da" strokeWidth={6} opacity={1-lerp(u,.8,1.1)}/>}<Anansi t={t} walk={u>5.3&&u<6.4?.7:0} air={land<.97?1:0} lean={drag?-.14:-pull*.2} hN={L(hN)} hF={L(hF)} head={stuck?-8+Math.sin(u*22)*3:Math.sin(u*5)*5} face={{mood:stuck?'awe':'sly',talk:stuck?0:Math.abs(Math.sin(u*11)),blink:blinkAt(t,.2),look:.5}}/></g>
  {stuck&&<Goo a={[dollX-30,1250]} b={h1} t={t} w={34}/>}{s2>=1&&<Goo a={[dollX-14,1120]} b={h2} t={t} w={30}/>}{pull>.4&&<Goo a={[dollX-70,G]} b={[ax+100,G-6]} t={t} w={26}/>}</>;
 return <Scene9 t={t} cam={cam} tint="#4a2f1a" over={<Tale t={t} u={u} k={lerp(u,2.15,2.45,0,1,back)*(1-lerp(u,4.5,4.7))}/>}>
  <Spot t={t} cam kid={{up:kf(u,[[0,.7],[2.3,.5],[5.3,.95],[9.2,1.05]]),happy:Math.max(lerp(u,6.7,6.9),0)}}/><Stump/><Camp t={t}/>
  <Dust u={u} at={.7} x={225}/><Dust u={u} at={5.2} x={dollX} s={.7}/><Sh x={ax} w={150*land*(1-yk)}/>
  <Sav t={t} x={sx} dir={-1} lean={.1+grab*.24+st*.26-(done?.1*W.up:0)} hip={505-st*250-grab*90} feet={st>.02?sit(st):undefined} sack={done} full={.45} kick={done?W.kick:undefined} swing={done?W.sw:0} hN={open?[680,1000]:null} hF={open?[630+Math.sin(u*8)*10,1262]:grab>.3?[bagX+26,1066]:roast>.3?[660,930]:u>4.7&&u<5.2?[640,960]:done&&W.tip>0?[sx-(120*W.tip+10),G-420-W.tip*510]:null} oF={grab>.3||roast>.3?.1:done&&W.tip>.5?.1:.6} head={grab>.3?14:st*12+roast*8} wide={u>1.5&&u<2.5?.7:0}/>
  {roast>.3&&<Stick a={[690,910]} b={[FX+70,1070+Math.sin(u*5)*8]}>{[0,1,2].map(i=><g key={i} transform={`translate(${-i*52-4},0) rotate(90)`}><Marsh s={.9} burn={lerp(u,3.6,4.8)}/></g>)}</Stick>}
  {!open&&!done&&<><ellipse cx={bagX} cy={G+4} rx={130} ry={16} fill="#04050a" opacity={.5}/><Bag x={bagX} y={1076} r={drag?Math.sin(u*20)*4-8*(1-grab):0}/></>}
  {hook>0&&u<2.95&&<Silk d={`M${hF} Q${(hF[0]+bagX)/2},${1000+Math.sin(u*9)*14} ${hF[0]+(bagX-60-hF[0])*hook},${hF[1]+(1062-hF[1])*hook}`} w={7}/>}{u>1.45&&u<2.95&&<Silk d={`M${bagX-74},1068 q74,26 146,-2`} w={9}/>}
  {!done&&yk<=0&&A}
  <Bubble x={215} y={870} s={lerp(u,5.5,5.7,0,1.05,back)*(1-lerp(u,6.4,6.55))} w={210} tail={1} c="#fff3d6">Hello?</Bubble>
  <Burst u={u} at={6.7} p={[dollX-50,1250]} d={.3}/><Burst u={u} at={7.07} p={[dollX-36,1130]} d={.3}/><Burst u={u} at={1.45} p={[bagX-60,1060]} d={.3}/>
  {open&&<><ellipse cx={sackAt[0]+120} cy={G+6} rx={170} ry={20} fill="#04050a" opacity={.5}/><Swallow id="m1" at={sackAt} mir o={so} s={.92} rot={Math.sin(u*9)*1.5}>{yk>0&&<Pull from={[360,G-170]} to={[sackAt[0]+90,sackAt[1]]} k={yk} spin={20}>{A}</Pull>}</Swallow></>}
  {u>7.9&&!done&&<Suck t={t} at={sackAt} a0={Math.PI}/>}</Scene9>};

/* ------------------------------------------------ fight 2, BLACKOUT: he blows out every light. The camera brings its own */
const FL=[3.0,4.3,6.3];
export const F2:React.FC<{u:number}>=({u})=>{const t=u+23.4,d=7.9,W=win(u,d),done=u>=d;const cam:Cam={x:kf(u,[[0,300],[.9,330],[1.7,400],[2.2,500],[6.6,500],[7.1,460],[7.8,500],[8.4,530],[9.6,520]]),y:kf(u,[[0,760],[.9,740],[1.7,800],[2.2,860],[6.6,860],[7.1,850],[7.8,960],[8.4,890],[9.6,880]]),z:kf(u,[[0,1.06],[.9,1.14],[1.7,1.04],[2.2,1.0],[6.6,1.0],[7.1,1.1],[7.8,1.16],[8.4,1.0],[9.6,1.07]])};
 const scr=(p:P):P=>[540+(p[0]-cam.x)*cam.z,960+(p[1]-cam.y)*cam.z];
 const dark=lerp(u,1.5,1.72)-lerp(u,6.62,6.9),fi=FL.findIndex((f,i)=>u>=f&&u<f+[.46,.46,.6][i]),fk=fi>=0?1-lerp(u,FL[fi]+[.28,.28,.5][fi],FL[fi]+[.46,.46,.6][fi]):0,uf=fi>=0?FL[fi]:u,fire=1-lerp(u,1.2,1.62)+lerp(u,6.6,7.0),gust=lerp(u,.9,1.15)-lerp(u,1.8,2.2);
 const roar=lerp(u,.85,1.0)-lerp(u,1.8,2.0),bx=u<1.2?kf(u,[[0,-190],[.8,205]],lin):kf(uf,[[2.0,205],[3.0,262],[4.3,318],[6.3,300]],lin),shot=u>=FL[2],shy=lerp(u,6.75,7.0),st=lerp(u,6.8,7.1)-lerp(u,d,d+.45),open=u>6.95&&!done,so=lerp(u,6.95,7.2,.05,1,back),sackAt:P=[640,1140],yk=lerp(u,7.42,d-.02,0,1,inQ),holds=u>1.9&&u<6.95;
 const wob=Math.sin(u*28)*(shy>0&&shy<1?3:0),log=shot?null:u<.9?-30+Math.sin(u*9)*4:fi===0?-24:fi===1?66:-20;
 const hN:P=shot?(shy>.1?[84+wob,-742]:[-190,-560]):fi===0?[70,-720]:fi===1?[180,-520]:u<.9?[60,-380]:[-150,-470-roar*60],hF:P=shot?(shy>.1?[178-wob,-730]:[250,-640]):fi===1?[250,-430]:u<.9?[200,-330]:[230,-430-roar*120];
 const B=(k=0)=><g transform={`translate(${bx+k},${G}) scale(.94)`}><Bigfoot t={shot?t:uf+23} lean={shot?-.04-shy*.02:u<1.8?.04+roar*.12:fi===1?.26:.16} fN={u<.85?[-78+Math.sin(u*15)*90,-Math.max(0,Math.cos(u*15))*50]:fi===0?[-150,0]:undefined} fF={u<.85?[84-Math.sin(u*15)*90,-Math.max(0,-Math.cos(u*15))*50]:fi===0?[150,-70]:undefined} hN={hN} hF={hF} log={log} head={shot?(shy>.1?10+wob:-6):-roar*16} open={shy>.1?.35:.8} face={{jaw:shot?(shy>0?0:.35):Math.max(roar,fi>=0?.8:.1),shy:shot?shy:0,wide:shot&&shy<.3?1:0,blink:shy>.6?1:0,look:shot?.8:.4}}/></g>;
 const camP:P=[612,770],k=dark*(1-fk),E1=scr([bx+84,G-775+(u>2?Math.sin(u*2.2)*14:0)]),E2=scr([720,G-897]),E3=scr([924,1124]);
 const ph=(i:number)=>lerp(u,FL[i]+.34,FL[i]+.6,0,1,back);
 const Pic=({i}:{i:number})=><Photo id={'ph'+i} x={i===2?300:[210,470][i]} y={i===2?0:[1150,1180][i]} r={[-9,7,-4][i]} s={1} blur={i===2?0:16}><g transform={i===2?'translate(-14,24) scale(.66)':`translate(${i?34:-30},20) scale(.62)`}><BigFace shy={0} wide={i===2?1:0} jaw={i===2?.3:.8} look={.6}/></g></Photo>;
 return <Scene9 t={t} cam={cam} tint="#123a4a" on={1-lerp(u,1.45,1.6)+lerp(u,6.7,6.95)} gust={gust} over={<>
   <Blackout t={t} k={k} eyes={[{x:E1[0],y:E1[1],gap:66,r:15,c:'#ffb03a',look:1},{x:E2[0],y:E2[1],gap:50,r:12,c:'#ffe07a',look:-1},{x:E3[0],y:E3[1],gap:36,r:14,c:'#ffffff',wide:.6,look:-1}]}>
    {holds&&(()=>{const c=scr([camP[0]-60,camP[1]-4]),g=.5+.5*Math.sin(u*9);return <g><ellipse cx={c[0]} cy={c[1]} rx={9} ry={24} fill="#8fd8ff" opacity={.35+.4*g}/><path d={`M${c[0]-34*g},${c[1]-14} h${68*g} M${c[0]},${c[1]-14-34*g} v${68*g}`} stroke="#fff" strokeWidth={5} strokeLinecap="round"/></g>})()}
    {[0,1,2].map(i=>{const a=(u-2.0-i*.5);return a<0||a>.7?null:<path key={i} d={`M${120+i*90},1360 q40,-${40+a*40} 80,0`} stroke="#8fb0c8" strokeWidth={8*(1-a/.7)+1} fill="none"/>})}</Blackout>
   {[0,1].map(i=>{const s=ph(i)*(1-lerp(u,6.2,6.35));return s>0?<g key={i} transform={`translate(${[210,470][i]},${[1150,1180][i]}) scale(${s*.86}) translate(${-[210,470][i]},${-[1150,1180][i]})`}><Pic i={i}/></g>:null})}
   {FL.map(f=>u>=f&&u<f+.2?<rect key={f} width={1080} height={1920} fill="#fff" opacity={1-(u-f)/.2}/>:null)}</>}>
  <Spot t={t} on={1-lerp(u,1.45,1.6)+lerp(u,6.7,6.95)} kid={{up:kf(u,[[0,.7],[1.0,.35],[2.5,.8],[8.4,.8],[8.8,1.1]]),happy:Math.max(lerp(u,6.8,7))}}/><Stump/><Camp t={t} k={Math.max(0,fire)} blow={gust*(1-lerp(u,1.6,1.8))*1.4}/>
  {!done&&<Sh x={bx} w={200*(1-yk)}/>}{u<.85&&<Dust u={u%.42} at={0} x={bx}/>}
  <Sav t={t} x={768} dir={-1} lean={.1+gust*-.16+st*.26-(done?.1*W.up:0)} hip={505-st*250} feet={st>.02?sit(st):undefined} rec={gust*.5} sack={!open} full={done?1.2:.5} kick={done?W.kick:undefined} swing={done?W.sw:gust*14} hN={open?[680,1000]:holds?[camP[0]+44,camP[1]+44]:null} hF={open?[630+Math.sin(u*8)*10,1262]:holds?[camP[0]-8,camP[1]+62]:done&&W.tip>0?[768-(120*W.tip+10),G-420-W.tip*510]:null} oF={holds?.1:done&&W.tip>.5?.1:.6} head={st*12+(holds?4:0)}/>
  {holds&&<g transform={`translate(${camP[0]},${camP[1]})`}><Camera s={1.1} flash={fi>=0?1:0}/></g>}
  {fi>=0&&fi<2&&<g opacity={.4}>{B(-46)}{B(46)}</g>}{!done&&yk<=0&&(fi>=0&&fi<2?<g opacity={.75}>{B()}</g>:B())}
  <Rings u={u} from={.95} to={1.75} at={[bx+130,600]} d={[420,60]} c="#d9e6c4" every={.2} big={210}/>
  {gust>.1&&Array.from({length:16},(_,i)=>{const p=(u*2.6+rnd(i))%1;return <path key={i} d={`M${200+p*900},${480+i*52} h${70+rnd(i)*110}`} stroke="#e8f2ea" strokeWidth={8} strokeLinecap="round" opacity={gust*.6*Math.sin(p*3.14)}/>})}
  {/* the one photo that came out */}
  {u>6.75&&u<7.55&&<g transform={`translate(${bx+165},${960-lerp(u,6.75,7,0,30)}) scale(${lerp(u,6.75,6.95,0,.86,back)*(1-lerp(u,7.3,7.42))}) translate(-300,0)`}><Pic i={2}/></g>}<Burst u={u} at={6.85} p={[bx+165,930]} d={.4}/>
  {open&&<><ellipse cx={sackAt[0]+120} cy={G+6} rx={170} ry={20} fill="#04050a" opacity={.5}/><Swallow id="m2" at={sackAt} mir o={so} s={1} rot={Math.sin(u*9)*1.5}>{yk>0&&<Pull from={[bx,G-420]} to={[sackAt[0]+120,sackAt[1]]} k={yk} spin={96}>{B()}</Pull>}</Swallow></>}
  {u>7.35&&!done&&<Suck t={t} at={sackAt} a0={Math.PI}/>}</Scene9>};

/* ------------------------------------------------ fight 3: the one animal he is afraid of, and a block of salt for deer */
export const F3:React.FC<{u:number}>=({u})=>{const t=u+33,d=7.9,W=win(u,d),done=u>=d;const cam:Cam={x:kf(u,[[0,300],[1.0,400],[1.9,430],[2.5,470],[3.6,500],[4.2,560],[4.9,560],[5.5,560],[6.4,500],[7.0,470],[7.8,500],[8.4,530],[9.6,520]]),y:kf(u,[[0,900],[1.0,890],[1.9,910],[2.5,900],[3.6,870],[4.2,850],[4.9,880],[5.5,880],[6.4,900],[7.0,960],[7.8,980],[8.4,890],[9.6,880]]),z:kf(u,[[0,1.1],[1.0,1.06],[1.9,1.1],[2.5,1.05],[3.6,1.0],[4.2,1.1],[4.9,1.08],[5.5,1.12],[6.4,1.06],[7.0,1.1],[7.8,1.2],[8.4,1.0],[9.6,1.07]])};
 const M=1.75,U=6.55,dog=u>=M&&u<U,ax=kf(u,[[0,-180],[1.1,215]],lin),hx=kf(u,[[M,215],[2.6,225],[3.7,270],[4.05,270],[4.35,330],[4.7,262],[5.4,262]],lin),leap=lerp(u,4.05,4.7,0,1,lin),hy=-Math.sin(leap*Math.PI)*150,fear=lerp(u,2.1,2.4)-lerp(u,5.5,5.8),take=lerp(u,4.75,5.1),held=u>4.95&&u<6.95,lash=lerp(u,5.38,5.52,0,1,outQ),burn=lerp(u,5.6,5.9),st=lerp(u,6.75,7.05)-lerp(u,d,d+.45),open=u>6.95&&!done,so=lerp(u,6.95,7.2,.05,1,back),sackAt:P=[640,1140],yk=lerp(u,7.42,d-.02,0,1,inQ),X=768+fear*24+(fear>.4?Math.sin(u*46)*4:0);
 const salt:P=[kf(u,[[4.95,632],[5.3,606]]),kf(u,[[4.95,1140],[5.3,800]])],bk=dog?(u<4.05?Math.max(0,Math.sin(u*11)):u<4.8?1:u<5.3?.25:.9):0,mo=houndMouth(),g=.95,hm:P=[hx+mo[0]*g,G+hy+mo[1]*g];
 const w:AQ={t,x:dog||u<M?ax:hx+20,dir:1,g:1.02,walk:u<1.1?1:0,lean:u<M?.16+lerp(u,1.3,M)*.5:.02,hip:316-(u<M?lerp(u,1.3,M)*110:0),wing:u<M?.3:.15,hN:u>=U?[hx+150,1010+Math.sin(u*28)*8]:null,hF:u>=U?[hx+190,960+Math.sin(u*26)*8]:null,head:u>=U?-10:4,face:{jaw:u<M?.3+.2*Math.sin(u*9):.9,scared:u>=U?1:0,look:.6}};
 const mw=mouth(w),A=<><As {...w} sh={yk>0?0:1}/>{u>=U&&<Tongue a={mw} b={[mw[0]+120,mw[1]+150]} k={1} t={t} sag={-40} w={34}/>}</>;
 return <Scene9 t={t} cam={cam} tint="#4a1a1a">
  <Spot t={t} cam kid={{up:kf(u,[[0,.7],[2.0,.35],[5.0,.7],[8.4,.8],[8.8,1.1]]),happy:lerp(u,8.2,8.5)}}/><Stump block={u<4.95||u>=6.95}/><Camp t={t}/>
  <Sav t={t} x={X} dir={-1} lean={.1-fear*.24+take*.1*(1-lerp(u,6.7,7))+st*.26-(done?.1*W.up:0)} hip={505-st*250-(u>4.75&&u<5.1?Math.sin((u-4.75)/.35*3.14)*120:0)} feet={st>.02?sit(st):fear>.4&&u<4.7?[[-56,-Math.max(0,Math.sin(u*11))*110],[50,-Math.max(0,-Math.sin(u*11))*110]]:undefined} rec={fear*.6*(1-take)} wide={fear} sack={!open} full={done?1.2:.8} kick={done?W.kick:undefined} swing={done?W.sw:0} hN={open?[680,1000]:held?[salt[0]+56,salt[1]+30]:null} hF={open?[630+Math.sin(u*8)*10,1262]:u>4.75&&u<4.95?[640,1100]:held?[salt[0]+30,salt[1]-34]:done&&W.tip>0?[768-(120*W.tip+10),G-420-W.tip*510]:null} oF={held?.2:done&&W.tip>.5?.1:.7} head={st*12-fear*4}/>
  {fear>.4&&u<4.9&&[0,1,2].map(i=>{const p=(u*1.4+i*.33)%1;return <path key={i} d="M0,-16 q-9,16 0,22 q9,-6 0,-22Z" transform={`translate(${620+i*110+(i===2?60:0)},${360+p*90}) scale(1.5)`} fill="#8fe2ff" stroke={K} strokeWidth={4} opacity={1-p}/>})}
  {u<M&&A}{u>=U&&!done&&yk<=0&&A}
  {dog&&<><Sh x={hx} w={250}/><g transform={`translate(${hx},${G+hy}) scale(${g*lerp(u,M,M+.25,.5,1,back)})`}><Hound t={t} bark={bk} air={u>4.05&&u<4.7?1:0} run={0} crouch={u>3.75&&u<4.05?.7:u<4?.12:0} scared={burn} head={burn>.3?-10+Math.sin(u*30)*4:-4+bk*-8}/></g></>}
  {/* smoke when he changes shape */}
  {[M,U].map(m=>Array.from({length:12},(_,i)=>{const p=(u-m+.1)/.65;if(p<0||p>1)return null;const a=i*.5236;return <circle key={m+'-'+i} cx={(m===M?240:300)+Math.cos(a*2.4)*(20+rnd(i+5)*120+p*230)} cy={G-250+Math.sin(a*2.4)*(20+rnd(i+5)*130+p*200)} r={(90+rnd(i)*60)*(1-p*.75)} fill={i%2?'#3a2f4a':'#6a5a86'} stroke={K} strokeWidth={6} opacity={1-p*p}/>}))}
  {bk>.6&&u<4.9&&u>2.0&&[0,1,2].map(i=><path key={i} d={`M${hm[0]+70+i*4},${hm[1]-30+(i-1)*44} l${44+bk*20},${(i-1)*24}`} stroke="#fff" strokeWidth={9} strokeLinecap="round"/>)}
  {held&&u<6.95&&<><Rings u={u} from={5.0} to={5.3} at={salt} d={[0,0]} c="#fff" every={.2} big={100}/><g transform={`translate(${salt[0]+Math.sin(u*44)*burn*4},${salt[1]}) rotate(${-6+Math.sin(u*5)*3}) scale(1.08)`}><SaltBlock melt={burn}/></g></>}
  {lash>0&&u<U&&<Tongue a={hm} b={[salt[0]-40,salt[1]+8]} k={lash} t={t} sag={-40} w={24+burn*12}/>}
  {burn>0&&u<6.85&&<><Steam u={u} x={salt[0]-50} y={salt[1]-20} n={7} w={50} s={1.2}/>{Array.from({length:8},(_,i)=>{const p=(u*2.4+rnd(i))%1,a=2.2+rnd(i+3)*2.4;return u>U+.2?null:<circle key={i} cx={salt[0]-46+Math.cos(a)*p*130} cy={salt[1]+Math.sin(a)*p*110+p*p*90} r={8*(1-p)+3} fill="#f3f7ff" stroke={K} strokeWidth={3}/>})}</>}
  <Burst u={u} at={5.52} p={[salt[0]-40,salt[1]]} d={.4}/>{u>5.55&&u<6.5&&<Num x={330} y={760} s={lerp(u,5.55,5.7,0,1.5,back)} c="#ff4350">!</Num>}
  {open&&<><ellipse cx={sackAt[0]+120} cy={G+6} rx={170} ry={20} fill="#04050a" opacity={.5}/><Swallow id="m3" at={sackAt} mir o={so} s={.95} rot={Math.sin(u*9)*1.5}>{yk>0&&<Pull from={[hx+20,G-300]} to={[sackAt[0]+90,sackAt[1]]} k={yk} spin={64}>{A}</Pull>}</Swallow></>}
  {u>7.35&&!done&&<Suck t={t} at={sackAt} a0={Math.PI}/>}</Scene9>};

/* ------------------------------------------------ boss: each hears the other far away, so each is right behind the other. Round and round the fire */
const OM=[[3.4,0],[4.2,.75],[5.6,1.15],[7.4,1.7],[8.7,2.7],[9.05,0],[9.6,0],[10.2,-2.4],[12,-4.6],[13.9,-7]];
const TH=(()=>{const a=[0];for(let i=1;i<=1400;i++)a.push(a[i-1]+kf(i*.01,OM,lin)*.01);return (u:number)=>{const q=Math.max(0,Math.min(13.99,u))*100,i=Math.floor(q);return a[i]+(a[Math.min(1400,i+1)]-a[i])*(q-i)}})();
export const F4:React.FC<{u:number}>=({u})=>{const t=u+42.6,cam:Cam={x:kf(u,[[0,560],[1.2,470],[2.0,640],[3.2,650],[4.2,510],[14,500]]),y:kf(u,[[0,700],[1.2,680],[2.0,720],[3.2,720],[4.2,935],[14,930]]),z:kf(u,[[0,1.3],[1.2,1.2],[2.0,1.18],[3.2,1.2],[4.2,.94],[8.7,.96],[9.5,1.0],[10.5,.93],[14,.96]])};
 const w0=kf(u,OM,lin),sg=w0<-.01||u>9.3?-1:1,th=TH(u),gap=kf(u,[[3.6,1.12],[7.4,Math.PI]]),spd=Math.min(1,Math.abs(w0)/1.4),turn=kf(u,[[9.08,1],[9.3,-1]]),lit=lerp(u,1.3,2.0,0,1),gl=u>11.6,snap=u>=12.05&&u<12.35;
 const w1=u>2.1&&u<3.0?wind(u):0,w2=u>2.7&&u<3.5?wind(u):0,hear=lerp(u,9.05,9.2)-lerp(u,9.6,9.8);
 const pos=(a:number)=>{const s=Math.sin(a);return {x:500+285*Math.cos(a),s,g:.83+.11*s,y:G+4+52*s}};
 const One=(i:number,ghost=0)=>{const a=1.2+th-(i?gap:0)-ghost*.34*sg,p=pos(a),dr=Math.max(-1,Math.min(1,-p.s*10))*turn,early=i===1&&u<2.0;if(i===1&&u<1.15)return null;const q:React.ComponentProps<typeof Sav>={t:t+i*.9,x:0,dir:u<3.4?-1:(Math.abs(dr)<.4?(dr<0?-.4:.4):dr),lean:.1+spd*.2,stride:spd,full:.8,wh:i?w1:w2,wide:hear*.8+(gl?.6:0),head:i===0&&u<2?-6:hear*Math.sin(u*14)*6,hF:u<1.9&&i===0?[-190,G-930]:undefined};
  return {z:p.s,el:<g key={i+'-'+ghost} transform={`translate(${p.x},${p.y}) scale(${p.g/.99}) translate(0,${-G})`} opacity={ghost?.42/ghost:1} style={ghost?{filter:`hue-rotate(${i?150:-60}deg) saturate(2.4)`}:undefined}>{early||(i===1&&lit<1)?<Shade {...q} k={lit}/>:<Sav {...q}/>}</g>}};
 const gh=lerp(u,10.3,10.9)>0?(u>11.5?3:u>10.9?2:1):0,all=[0,1].flatMap(i=>[...Array.from({length:gh},(_,k)=>One(i,k+1)),One(i)]).filter(Boolean) as {z:number;el:any}[];all.sort((a,b)=>a.z-b.z);
 const H0=pos(1.2),H1=pos(1.2-1.12),spin=lerp(u,5,13,0,1,lin);
 return <Scene9 t={t} cam={cam} tint="#3a1c52" gust={spin*.5} on={.9} over={<>
   {snap&&<rect width={1080} height={1920} fill="#fff" opacity={1-(u-12.05)/.3}/>}{gl&&Array.from({length:8},(_,i)=>{const j=Math.floor(u*22);return <rect key={i} y={rnd(j+i*9)*1920} width={1080} height={8+rnd(j+i)*40} fill={['#ff2b3d','#19e6ff','#fff'][i%3]} opacity={.14}/>})}</>}>
  <Stump/><Spot t={t} cam kid={{up:kf(u,[[0,.8],[1.2,.8],[1.6,.4],[4,.7],[11.6,.7],[12,1.1]]),look:u>4?-Math.sign(Math.sin(u*3)):-1}}/>
  {/* tracks around the fire */}{Array.from({length:22},(_,i)=>{const a=i*.2856,k=lerp(u,4+i*.18,4.3+i*.18);return <ellipse key={i} cx={500+285*Math.cos(a)} cy={G+22+62*Math.sin(a)} rx={20} ry={8} fill="#16211f" opacity={.6*k}/>})}
  {all.filter(o=>o.z<0).map(o=>o.el)}
  <g transform={`translate(500,${G-16})`}><Fire t={t} k={1} tall={spin*.9} spin={spin*7}/></g>
  {all.filter(o=>o.z>=0).map(o=>o.el)}
  {/* a tiny whistle, somewhere far away on the left */}
  <Notes u={u} at={.25} n={5} a={[90,640]} b={[330,560]} s={.18} s2={.4}/>{u>.4&&u<1.8&&<Num x={H0.x-190} y={430} s={lerp(u,.45,.6,0,1.3,back)}>?</Num>}
  <Notes u={u} at={2.1} n={4} a={[H1.x+110,420]} b={[960,330]} s={.8} s2={.2}/><Notes u={u} at={2.7} n={4} a={[H0.x-185,590]} b={[180,620]} s={.8} s2={.2}/>
  {u>1.6&&u<2.4&&<Num x={H1.x+40} y={360} s={lerp(u,1.6,1.75,0,1.5,back)} c="#ff4350">!</Num>}
  {hear>.2&&[0,1].map(i=>{const p=pos(1.2+th-(i?gap:0));return <Num key={i} x={p.x} y={i?430:400} s={hear*1.5} c="#ff4350">!</Num>})}
  {/* arrows: who is following whom */}
  {u>5.6&&[0,1].map(i=>{const a0=1.2+th-(i?gap:0)+(sg>0?.55:-.55),n=9,pt=(k:number)=>{const a=a0+sg*k*(Math.PI-1.25)/n;return [500+372*Math.cos(a),G+4+60*Math.sin(a)]},o=lerp(u,5.6,6)*(1-hear);const p=Array.from({length:n+1},(_,k)=>pt(k)),e=p[n],f=p[n-1],r=Math.atan2(e[1]-f[1],e[0]-f[0])*57.3;return <g key={i} opacity={o*.9} fill="none" strokeLinecap="round" strokeLinejoin="round">{[K,i?'#19e6ff':'#ff9326'].map((c,k)=><g key={c} stroke={c} strokeWidth={k?10:22}><path d={'M'+p.map(q=>q.map(v=>v.toFixed(1)).join(',')).join(' L')}/><path d="M-26,-20 L4,0 L-26,20" transform={`translate(${e[0]},${e[1]}) rotate(${r})`}/></g>)}</g>})}
  </Scene9>};

/* ------------------------------------------------ end card: two at the camp, one in the photo */
export const End:React.FC<{u:number;ep:any}>=({u,ep})=>{const t=u+56.4,cam:Cam={x:500,y:kf(u,[[0,972],[7,960]],lin),z:kf(u,[[0,.78],[7,.81]],lin)},lk=Math.sin(u*2.6)>0?1:-1,c=lerp(u,3.0,3.25,0,1,back),pt=(s:number)=>Math.max(0,Math.sin(u*2.6)*s),dev=lerp(u,.3,1.6);
 const one=(s:number)=><Sav t={t+(s>0?0:.5)} x={500+s*325} dir={-s} g={.9} lean={.12+pt(s)*.05} full={.9} head={6-pt(s)*4} wide={pt(s)*.6} hF={[500+s*(218-pt(s)*18),G-430-pt(s)*130]} oF={.3} wh={u>3.6&&u<4.5?.7:0}/>;
 return <><Scene9 t={t} cam={cam} tint="#3a1c52"><rect x={-600} y={2080} width={2300} height={500} fill="#050d12"/><g transform={`translate(330,${G-60}) scale(.8)`}><Fire t={t} k={.9}/></g><Spot t={t} hide/>{one(1)}{one(-1)}
   <g transform={`translate(500,${988+Math.sin(u*3)*4}) scale(1.3)`}><Kid5 t={t} happy={.4} look={lk} blink={blinkAt(t,.8)} legs={0}/></g>
   <Photo id="fin" x={500} y={1196+Math.sin(u*3)*4} r={Math.sin(u*2)*1.5} s={1.12*lerp(u,.05,.3,0,1,back)}><g transform="translate(0,58) scale(.3)"><Fire t={t} k={1}/></g><g transform={`translate(4,72) scale(.165) translate(-500,${-G})`}><Sav t={t*.4} x={500} dir={lk} lean={.05} full={.8} sh={false}/></g><rect x={-100} y={-110} width={200} height={190} fill="#2c3a38" opacity={1-dev}/></Photo>{u>.25&&[-1,1].map(q=><g key={q} transform={`translate(${500+q*134},${1160+Math.sin(u*3)*4})`}><path d="M-15,-13 h30 M-16,0 h32 M-15,13 h30" stroke={K} strokeWidth={22} strokeLinecap="round"/><path d="M-15,-13 h30 M-16,0 h32 M-15,13 h30" stroke="#cf8f63" strokeWidth={10} strokeLinecap="round"/></g>)}</Scene9>
  <At y={296} s={lerp(u,.2,.45,0,1,back)}><div style={{width:800,background:'#0b0b14e6',border:'7px solid #ffc53d',borderRadius:26,padding:'14px 26px'}}><div style={txt(46,'#ffc53d',0)}>Leaderboard</div><div style={{display:'grid',gridTemplateColumns:'1.25fr 1fr',gap:'8px 34px',marginTop:8}}>{ep.table.map(([f,n,v]:any)=><div key={f} style={{display:'flex',alignItems:'center',gap:12}}><Img src={staticFile(`flags/${f}.svg`)} style={{height:36,borderRadius:5}}/><span style={txt(42,'#fff',0)}>{n}</span><span style={{...txt(42,'#7dff9d',0),marginLeft:'auto'}}>{v} {v===1?'pt':'pts'}</span></div>)}</div></div></At>
  <Stamp t={u} at={.6} out={99} y={1306} size={58} c="#5b2a9a" a="Who is in the photo?"/>
  <At y={1392} s={lerp(u,1.6,1.85,0,1,back)}><span style={txt(49,'#ffcf6b',10)}>Left or right? Comment to decide part 2</span></At>
  <At y={1466} s={c*(1+.025*Math.sin(u*8))}><div style={txt(80,'#fff',16)}>Comment <span style={{color:'#ff9326'}}>your country</span></div></At>
  <At y={1530} o={lerp(u,3.0,3.3)}><span style={txt(26,'#cdd3e2',5)}>Ep. 09 · random draw · seed {ep.seed}</span></At></>};
