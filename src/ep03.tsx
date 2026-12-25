import React from 'react';
import {Easing,Img,staticFile} from 'remotion';
import {K,kf,lerp,back,rnd,P} from './util';
import {blinkAt,txt,At,Stamp} from './ui';
import {Kid} from './rigs';
import {Krampus,Befana,Broom} from './rigs2';
import {Rings,Burst,Num,Sh,G} from './scenes';
import {Skinwalker} from './cast2';
import {Bubble,Kuc} from './ep02';
import {Aswang,Bat,Tongue,SaltJar,SaltPile,Whip,Candy,asMouth,AP,AsF} from './cast3';
import {Scene3,KidSpot3} from './arena3';
import type {Cam} from './arena';
const lin=(x:number)=>x,inQ=Easing.in(Easing.quad),outQ=Easing.out(Easing.quad);
/* the savior in world coordinates */
export type AQ={t:number;x:number;dir:number;g?:number;lean?:number;hip?:number;walk?:number;hN?:P|null;hF?:P|null;head?:number;headS?:number;wing?:number;flap?:number;open?:number;face?:AsF;feet?:[P,P];y?:number};
const aq=(q:AQ):AP=>{const g=q.g??1,st=q.walk??0,sp=q.t*8.4,y=q.y??G,loc=(w:P):P=>[(w[0]-q.x)/g*q.dir,(w[1]-y)/g],f=(p:number,a:number):P=>[a+Math.sin(p)*100*st,-Math.max(0,Math.cos(p))*46*st],br=Math.sin(q.t*2.6);
 return {t:q.t,lean:(q.lean??.16)+br*.016,hip:(q.hip??316)+br*3-(st?Math.abs(Math.sin(sp))*14:0),fN:q.feet?q.feet[0]:f(sp,-54),fF:q.feet?q.feet[1]:f(sp+Math.PI,58),hN:q.hN?loc(q.hN):[112+Math.sin(q.t*2.1)*9+Math.sin(sp)*50*st,-250+Math.sin(q.t*2.6)*11],hF:q.hF?loc(q.hF):[190+Math.sin(q.t*2.3+1)*9-Math.sin(sp)*50*st,-330+Math.sin(q.t*2.9)*13],head:(q.head??0)+Math.sin(q.t*1.9)*2,headS:q.headS,wing:q.wing,flap:q.flap,open:q.open,face:{sway:Math.sin(q.t*2.4)*8,blink:(q.face?.scared??0)>.5?0:blinkAt(q.t,.9),...q.face}}};
export const mouth=(q:AQ):P=>{const g=q.g??1,m=asMouth(aq(q));return [q.x+m[0]*g*q.dir,(q.y??G)+m[1]*g]};
export const As:React.FC<AQ&{sh?:number}>=q=>{const g=q.g??1;return <g><Sh x={q.x} w={130*(q.sh??1)} o={.55*(q.sh??1)}/><g transform={`translate(${q.x},${q.y??G}) scale(${g*(Math.abs(q.dir)<.12?.12:q.dir)},${g})`}><Aswang {...aq(q)}/></g></g>};
/* finisher: the tongue lets go and the nightmare sails off into the first light behind the village */
const SUN:P=[96,985];
const Fling:React.FC<{c:P;k:number;spin:number;children:any}>=({c,k,spin,children})=>{const e=Math.pow(k,.8);return <g transform={`translate(${c[0]+(SUN[0]-c[0])*e},${c[1]+(SUN[1]-c[1])*e-Math.sin(e*Math.PI)*330}) rotate(${spin*k}) scale(${1-k*.93}) translate(${-c[0]},${-c[1]})`}>{children}</g>};
const Trail:React.FC<{c:P;k:number}>=({c,k})=><>{Array.from({length:12},(_,i)=>{const q=k-i*.035;if(q<=0||k>=1.25)return null;const e=Math.pow(Math.min(1,q),.8);return <circle key={i} cx={c[0]+(SUN[0]-c[0])*e+(rnd(i)-.5)*30} cy={c[1]+(SUN[1]-c[1])*e-Math.sin(e*Math.PI)*330+(rnd(i+7)-.5)*30} r={(20-i)*(1-e*.7)} fill={i%2?'#fff1b8':'#ffcf6b'} opacity={.6*(1-i/12)}/>})}</>;
const dawnAt=(u:number,d:number)=>lerp(u,d-.95,d-.35)-lerp(u,d+.5,d+1.3);
export const Steam:React.FC<{u:number;x:number;y:number;n?:number;w?:number;s?:number}>=({u,x,y,n=6,w=60,s=1})=><>{Array.from({length:n},(_,i)=>{const p=(u*1.5+i/n)%1;return <circle key={i} cx={x+(rnd(i)-.5)*w*2+Math.sin(p*7+i)*16} cy={y-p*190*s} r={(12+p*34)*s} fill="#eaf4ff" stroke={K} strokeWidth={4} opacity={.75*(1-p)}/>})}</>;
const Bef:React.FC<{t:number;x:number;y:number;dir?:number;g?:number;fly?:boolean;walk?:number;lean?:number;hN:P;hF:P;head?:number;sack?:boolean;broom?:number|null}>=({t,x,y,dir=1,g=1.12,fly=false,walk=0,lean=.12,hN,hF,head=0,sack=true,broom=null})=><g transform={`translate(${x},${y}) scale(${dir*g},${g}) rotate(${fly?-6+Math.sin(t*4)*4:0})`}>{fly&&<g transform="translate(-170,-128) rotate(-84)"><Broom/></g>}<Befana t={t} walk={walk} fly={fly} lean={lean} hN={hN} hF={hF} head={head} sack={sack} broom={broom} blink={blinkAt(t,.5)}/></g>;
/* candy the witch loses in fight 1 stays on the ground until somebody wants it */
const CX0=[352,418,476,540,598,668],CY=[1352,1388,1346,1392,1356,1386];

/* ------------------------------------------------ setup: his village, his roofs, one jar he cannot touch */
export const Setup:React.FC<{u:number}>=({u})=>{const t=u+7;const cam:Cam={x:kf(u,[[0,850],[.8,820],[1.6,430],[2.7,440],[3.3,650],[4.2,640],[5.2,610],[6,560]]),y:kf(u,[[0,1190],[.8,1160],[1.6,960],[2.7,940],[3.3,890],[4.2,935],[5.2,950],[6,920]]),z:kf(u,[[0,1.8],[.8,1.62],[1.6,1.0],[2.7,1.1],[3.3,1.34],[4.2,1.24],[5.2,1.2],[6,1.02]])};
 const cr=(a:number,b:number)=>kf(u,[[.8,a],[3.0,b]],lin)-lerp(u,3.1,3.4)*40,wk=u<3?1:0,dark={filter:'brightness(.6)'},land=2.75,bat=u<land,bx=kf(u,[[1.2,1010],[2.0,820],[land,750]],lin),by=kf(u,[[1.2,300],[2.0,560],[land,900]],lin),pop=lerp(u,land,land+.3,0,1,back),back2=lerp(u,4.0,4.35,0,1,outQ);
 const w:AQ={t,x:750+back2*26,dir:-1,g:.5+.5*pop,wing:kf(u,[[land,1],[3.6,1],[4.0,.25],[4.3,.8],[5.4,.5]]),flap:u<3.7?1:.3,lean:.12-back2*.2+lerp(u,5.1,5.6)*.16,hN:back2>.1?[680,960+Math.sin(u*20)*5]:[600,900],hF:back2>.1?[620,890+Math.sin(u*22)*5]:[560,800],head:back2*-8,face:{jaw:u<4?kf(u,[[2.8,0],[3.05,.9],[3.6,.7],[3.9,.1]]):.5*(1-lerp(u,5,5.4)),scared:u>4.05&&u<5.1?1:0,look:u>4?.6:0}};
 return <Scene3 t={t} cam={cam}>
  <g style={{filter:'brightness(.7)'}}><Bef t={t} x={cr(220,300)} y={880+Math.sin(u*3)*30} fly g={.86} lean={.3} hN={[110,-150]} hF={[150,-170]}/></g>
  <g style={dark} transform={`translate(${cr(-110,40)},${G-10}) scale(.9)`}><Krampus t={t} walk={wk*.55} lean={.12} hN={[190,-420]} hF={[250,-470]} head={4} gN={.8}/></g>
  <g style={dark} transform={`translate(${cr(90,220)},${G})`}><Skinwalker t={t} walk={wk*.7} lean={.24} hN={[170,-300]} hF={[215,-360+Math.sin(u*14)*12]} head={-4} jaw={.2+.2*Math.sin(u*9)}/></g>
  <g style={dark}><Kuc t={t} x={cr(240,372)} walk={wk*.7} hN={[88,-268]} hF={[100,-330]} blade={150} open={.4+.3*Math.sin(u*6)}/></g>
  <KidSpot3 t={t} up={kf(u,[[0,.4],[.35,1],[2.6,.8],[3.1,.5],[4.4,1]])}/>
  {bat?u>1.1&&<g transform={`translate(${bx},${by}) scale(-1,1) rotate(${-14})`}><Bat t={t} f={17} face={{jaw:.4}}/></g>:<As {...w}/>}
  <g transform={`translate(520,${G-68}) scale(.85)`}><ellipse cy={-2} rx={96} ry={16} fill="#04050a" opacity={.5}/><g transform={`rotate(${u>3.9&&u<4.3?Math.sin(u*50)*2:0})`}><SaltJar/></g></g>
  {u>4.0&&u<5.4&&Array.from({length:7},(_,i)=>{const a=-2.6+i*.35,r=70+14*Math.sin(u*9+i);return <path key={i} d={`M${520+Math.cos(a)*r},${1040+Math.sin(a)*r} l${Math.cos(a)*34},${Math.sin(a)*34}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={(1-lerp(u,5,5.4))*lerp(u,4,4.2)}/>})}
  <Burst u={u} at={land} p={[740,860]} d={.42}/>
  {u>1.0&&u<2.8&&[0,1,2].map(i=><Num key={i} x={796+(i-1)*34} y={1050-i%2*16+Math.sin(u*20+i)*4} s={.62} c="#ff4350">!</Num>)}</Scene3>};

/* ------------------------------------------------ fight 1: a witch with no chimney and a floor that is never clean */
export const F1:React.FC<{u:number}>=({u})=>{const t=u+13,d=9.0,done=u>=d;const cam:Cam={x:kf(u,[[0,640],[.7,470],[1.3,420],[2.1,440],[2.8,560],[4.0,540],[5.2,600],[6.0,590],[7.2,500],[8.3,540],[9.1,440],[9.9,560],[11,550]]),y:kf(u,[[0,850],[.7,870],[1.3,900],[2.1,960],[2.8,900],[4.0,960],[5.2,1010],[6.0,960],[7.2,1000],[8.3,940],[9.1,880],[9.9,880],[11,870]]),z:kf(u,[[0,1.04],[.7,1.05],[1.3,1.08],[2.1,1.12],[2.8,1.12],[4.0,1.2],[5.2,1.3],[6.0,1.14],[7.2,1.26],[8.3,1.06],[9.1,1.0],[9.9,1.02],[11,1.1]])};
 const fly=u<2.05,bx=fly?kf(u,[[0,1180],[.55,430],[1.1,230],[2.05,196]],lin):kf(u,[[6.1,196],[8.2,400]],lin),by=fly?kf(u,[[0,860],[.7,900],[1.2,950],[1.75,940],[2.05,G]],x=>x)+(u<1.75?Math.sin(u*6)*16:0):G,face=u<.6?-1:1;
 const sw=u>3.7&&u<5.0,sweep=u>6.1&&u<8.3,coal=(i:number)=>(u-2.3-i*.27)/.36,thr=u>2.2&&u<3.5?Math.sin((u-2.3)*Math.PI*2/.27):0,shield=lerp(u,2.35,2.55)-lerp(u,3.5,3.8);
 const kick=lerp(u,5.1,5.35)-lerp(u,5.45,5.7),jt=lerp(u,5.32,5.75,0,1,inQ),hot=u>5.5&&u<6.9,hop=hot&&u<6.6?Math.abs(Math.sin((u-5.5)*8)):0,lash=lerp(u,8.2,8.42,0,1,outQ),fl=lerp(u,8.52,d,0,1,lin),tl=lash*(1-lerp(u,8.6,8.85));
 const px1=lerp(u,5.6,6.1,0,1,outQ)*500,front=sweep||u>=8.2?Math.max(280,bx+130):280,left=Math.max(0,500-front);
 const w:AQ={t,x:782,dir:-1,g:1.02,y:G-hop*34,lean:kf(u,[[2.3,.14],[2.5,-.06],[3.6,.1],[5.1,-.1],[5.4,-.2],[6.6,.08],[8.0,-.08],[8.42,.34],[8.9,-.14],[9.4,.04]]),head:kf(u,[[4.9,0],[5.3,16],[6.6,0],[8.0,-10],[8.42,8],[9.2,-10],[9.8,0]]),wing:kf(u,[[0,.1],[2.3,.3],[2.5,.85],[3.6,.85],[4.0,.1],[8.4,.2],[9.05,1],[10,1],[10.6,.6]]),flap:done?1:.2,
  feet:kick>.02?[[-54,0],[58+kick*96,-kick*70]]:hot&&hop>.05?[[-54,0],[90+Math.sin(u*30)*8,-70]]:undefined,hN:shield>.2?[650,990]:done?[590,1010+Math.sin(u*7)*10]:hop?[660,970+Math.sin(u*24)*14]:null,hF:shield>.2?[600,900]:done?[930,620]:hop?[600,890+Math.sin(u*22)*14]:null,
  face:{jaw:kf(u,[[5.4,.1],[5.6,.8],[6.5,.6],[6.8,.1],[8.0,.1],[8.2,.9],[8.9,.8],[9.2,.3]]),scared:hot&&u<6.7?1:0,look:u<8?.5:0}};
 const m=mouth(w),bc:P=[bx,G-250];
 const B=<Bef t={t} x={bx} y={by} dir={face} fly={fly} walk={sweep?1:0} lean={fly?.3:sweep?.32:sw?.26:.08-thr*.08} head={sweep||sw?14:Math.sin(u*(fly?9:4))*8} sack broom={sweep||sw?-20+Math.sin(u*17)*13:null} hN={fly?[120,-160]:sweep||sw?[92+Math.sin(u*17)*26,-196]:[80+thr*50,-300-Math.abs(thr)*60]} hF={fly?[160,-170]:sweep||sw?[126+Math.sin(u*17)*26,-152]:[120,-210]}/>;
 return <Scene3 t={t} cam={cam} tint="#3a1c52" dawn={dawnAt(u,d)}>
  <KidSpot3 t={t} up={kf(u,[[0,.8],[2.3,.2],[5,.7],[9.1,.6],[9.6,1.15]])} happy={lerp(u,9.2,9.6)}/>
  {!fly&&!done&&<Sh x={bx} w={115} o={.55*(1-fl)}/>}{u<1.1&&B}<As {...w}/>
  {/* the jar goes over */}
  <g transform={`translate(${676},${G-4}) rotate(${-93*jt} -50 0)`}><SaltJar full={1-jt} label={jt<.98}/></g>
  {u>5.45&&u<6.1&&Array.from({length:14},(_,i)=>{const p=((u-5.45)*2+i*.07)%1;return <circle key={i} cx={440-p*(60+rnd(i)*160)} cy={1290-Math.sin(p*3.1)*(50+rnd(i+4)*70)+p*70} r={5+rnd(i)*7} fill="#f3f7ff" stroke={K} strokeWidth={3}/>})}
  {hot&&<Steam u={u} x={700} y={1270} n={6} w={34}/>}{hot&&u<6.6&&<Num x={560} y={620} s={lerp(u,5.5,5.65,0,1.3,back)} c="#ff4350">!</Num>}
  {/* coal */}
  {u<4.2&&[0,1,2,3].map(i=>{const k=coal(i);if(k<0)return null;const hit=k>=1,f=lerp(k,1,2.6,0,1,lin),x=hit?660-f*(60+i*26):300+k*360,y=hit?850+(1330-850)*f*f-Math.sin(f*Math.PI)*70:1000-k*150-Math.sin(k*Math.PI)*130;return <path key={i} transform={`translate(${x},${y}) rotate(${k*260})`} d="M-24,4 L-16,-18 L6,-24 L25,-8 L20,16 L-4,23Z" fill="#2a2833" stroke={K} strokeWidth={7} opacity={1-lerp(u,3.9,4.2)}/>})}{[0,1,2,3].map(i=><Burst key={i} u={u} at={2.66+i*.27} p={[670,850-i%2*60]} d={.2}/>)}
  {/* no chimney anywhere */}
  {u>.9&&u<2.0&&[0,1,2].map(i=><Num key={i} x={bx+[-170,235,300][i]} y={by-[560,560,470][i]+Math.sin(u*5+i*2.1)*18} s={.9}>?</Num>)}
  {!done&&u>=1.1&&(fl<=0?B:<Fling c={bc} k={fl} spin={-420}>{B}</Fling>)}<Trail c={bc} k={fl}/>
  {/* she sweeps: salt goes in, candy falls out */}
  <SaltPile x0={530-(left+30)*Math.min(1,px1/500)} x1={530} y={1354} h={150*lerp(u,5.6,6.1)*Math.min(1,left/170)}/>
  {(sweep||sw)&&[0,1,2,3].map(i=>{const a=(u*3+i*.25)%1;return <ellipse key={i} cx={bx+150+a*70} cy={G-a*50} rx={14+a*36} ry={9+a*22} fill={sweep?'#eaf2ff':'#8b8290'} opacity={.55*(1-a)}/>})}
  {sweep&&Array.from({length:12},(_,i)=>{const p=(u*1.7+i/12)%1;return <circle key={i} cx={bx+150-p*300} cy={1300-Math.sin(p*Math.PI)*620-p*250} r={6+rnd(i)*8} fill="#f3f7ff" stroke={K} strokeWidth={3}/>})}
  {CX0.map((x,i)=>{const at=6.5+i*.28,k=lerp(u,at,at+.5,0,1,lin);if(u<at)return null;const sx=bx-130;return <Candy key={i} i={i} s={.9} x={k<1?sx+(x-sx)*k:x} y={k<1?920+(CY[i]-920)*k*k-Math.sin(k*Math.PI)*170:CY[i]} r={k<1?k*500:i*40}/>})}
  {lash>0&&u<8.9&&<Tongue a={m} b={fl>0?[bx-80,G-330]:bc} k={tl} t={t} sag={-40} coil={u>8.36&&fl<=0?1:0}/>}
  <Burst u={u} at={8.4} p={bc} d={.25}/>{done&&<Burst u={u} at={d} p={SUN} d={.6}/>}</Scene3>};

/* ------------------------------------------------ fight 2: tik-tik. Loud is far, faint is right above you */
export const F2:React.FC<{u:number}>=({u})=>{const t=u+24,d=8.9,done=u>=d;const cam:Cam={x:kf(u,[[0,320],[1.2,380],[2.4,560],[3.4,600],[4.4,480],[5.6,440],[6.8,420],[8.1,430],[9.0,400],[9.8,520],[11,540]]),y:kf(u,[[0,880],[1.2,820],[2.4,900],[3.4,800],[4.4,880],[5.6,820],[6.8,780],[8.1,780],[9.0,860],[9.8,880],[11,870]]),z:kf(u,[[0,1.2],[1.2,1.32],[2.4,1.06],[3.4,1.1],[4.4,1.16],[5.6,1.24],[6.8,1.16],[8.1,1.14],[9.0,1.0],[9.8,1.02],[11,1.08]])};
 const up=2.75,sx=kf(u,[[0,-170],[1.2,275],[2.9,290],[4.6,372]],lin),walk=u<1.2?1:u>3.0&&u<4.6?.35:0,turn=kf(u,[[4.7,1],[4.9,-1],[5.7,-1],[5.9,1]]),bat=u>=up&&u<4.0,H=1135,drop=lerp(u,5.9,6.9),hx=500,lash=lerp(u,7.55,7.8,0,1,outQ),fl=lerp(u,8.4,d,0,1,lin),lift=lerp(u,7.95,8.4,0,1,x=>x);
 const w:AQ={t,x:812,dir:-1,g:1.02,wing:kf(u,[[0,.15],[2.2,.2],[2.7,1]]),flap:1,lean:kf(u,[[1.6,.12],[2.3,.3],[2.7,-.1]]),hip:316-60*(lerp(u,2.2,2.5)-lerp(u,2.55,2.75)),head:kf(u,[[1.2,0],[1.8,-8],[2.3,8]]),face:{jaw:.15,look:.6}};
 const h:AQ={t,x:hx,dir:-1,g:1,y:H-(1-drop)*560,lean:.04,wing:u<8?.12+.1*Math.sin(u*2):.3,hN:[hx-60,700+(1-drop)*-560],hF:[hx-110,760+(1-drop)*-560],head:kf(u,[[6.9,0],[7.4,10],[7.8,-4]]),face:{jaw:kf(u,[[7.2,.1],[7.5,.9],[8.7,.8]]),look:.7,sway:Math.sin(t*2)*4,hang:true}};
 // hanging: the same rig mirrored top to bottom around y=0
 const hy=(1-drop)*-620,hm=mouth({...h,y:H,hN:[hx-60,900],hF:[hx-110,860]}),m:P=[hm[0],H-hm[1]+0+hy];
 const sc:P=[sx,G-330],pull:P=[sx+(hx-70-sx)*lift*.4,G-330-lift*70];
 const end:AQ={t,x:740,dir:-1,g:1.02,wing:kf(u,[[9.3,1],[10.2,1],[10.8,.5]]),flap:1,lean:.02,hN:[560,1010+Math.sin(u*7)*10],hF:[880,640],head:-6,face:{jaw:.5}};
 const S=<g transform={`translate(${sx+(pull[0]-sc[0])},${G+(pull[1]-sc[1])}) scale(${Math.abs(turn)<.12?.12:turn},1)`}><Skinwalker t={t} walk={walk} lean={u>7.5?-.1:.14} hN={u>7.5?[130+Math.sin(u*40)*5,-500]:u>4.8&&u<7.5?[120,-320]:u<3?[170,-330+Math.sin(u*9)*12]:[150,-280]} hF={u>7.5?[160,-520]:[200,-360]} head={u>6.9&&u<7.6?-16:Math.sin(u*6)*6} off={u>5.6?lerp(u,5.6,6)*.9:0} scared={u>5.8?1:0} jaw={u<2.8?Math.abs(Math.sin(u*11))*.8:u>7.5?.9:.15} blink={u>5.8?0:blinkAt(t,.2)}/></g>;
 const tik=(at:number,x:number,y:number,s:number,o=1)=>{const k=(u-at)/.75;return k<0||k>1?null:<g opacity={o}><Num x={x} y={y-k*34} s={s*lerp(k,0,.18,.3,1,back)*(1-lerp(k,.75,1))} c="#c6ff6a">TIK</Num></g>};
 return <Scene3 t={t} cam={cam} tint="#1c4a3a" dawn={dawnAt(u,d)}>
  <KidSpot3 t={t} up={kf(u,[[0,.3],[1.1,1.05],[2.4,1],[3.2,.5],[9.2,.5],[9.6,1.15]])} happy={lerp(u,9.2,9.6)}/>
  {CX0.map((x,i)=><Candy key={i} i={i} s={.9} x={x} y={CY[i]} r={i*40}/>)}
  {/* somebody else's voice */}
  <Rings u={u} from={.9} to={2.5} at={[sx+90,820]} d={[330,20]} c="#c6ff6a" every={.3} big={120}/><Bubble x={sx+120} y={520} s={lerp(u,.8,1.0,0,1,back)*(1-lerp(u,2.5,2.7))} w={330} tail={-1} c="#efffd6">Come home!</Bubble>
  {u<up&&<As {...w}/>}{u>9.3&&<As {...end} g={1.02*lerp(u,9.3,9.55,.4,1,back)}/>}
  {bat&&<g transform={`translate(${800-(u-up)*70},${880-Math.pow((u-up)/1.1,1.5)*900}) scale(-1,1)`}><Bat t={t} f={20} face={{jaw:.4}}/></g>}<Burst u={u} at={up} p={[760,840]} d={.3}/><Burst u={u} at={9.3} p={[740,860]} d={.35}/>
  {/* loud and far, then small and close */}
  {tik(3.0,530,560,2.1)}{tik(3.45,650,730,2.3)}{tik(3.95,790,820,2.0)}{tik(4.5,640,560,1.4)}{tik(5.1,560,520,.95,.9)}{tik(5.65,690,440,.6,.8)}{tik(6.2,470,470,.42,.75)}
  {!done&&<Sh x={sx} w={130} o={.55*(1-lift)}/>}
  {/* he hangs from the dark like a bat */}
  {u>5.9&&u<9.25&&<g transform={`translate(0,${hy-lerp(u,9.0,9.25)*800})`}><g transform={`translate(${hx},${H-G}) scale(1,-1) translate(${-hx},${-G})`}><g transform={`rotate(${Math.sin(u*2.2)*2.4} ${hx} ${G})`}><g transform={`translate(${hx},${G}) scale(-1,1)`}><Aswang {...aq({...h,y:G,hN:[hx-70,1000],hF:[hx-120,930]})}/></g></g></g></g>}
  {!done&&(fl<=0?S:<Fling c={pull} k={fl} spin={-380}>{S}</Fling>)}<Trail c={pull} k={fl}/>
  {u>5.7&&u<7.5&&[0,1].map(i=>{const p=((u-5.7)*1.3+i*.5)%1;return <path key={i} d="M0,0 q-12,20 0,28 q12,-8 0,-28Z" transform={`translate(${sx-60+i*150},${640+p*90})`} fill="#8fe2ff" stroke={K} strokeWidth={5} opacity={1-p}/>})}
  {u>6.95&&u<7.6&&<Num x={sx-110} y={620} s={lerp(u,6.95,7.1,0,1.4,back)} c="#ff4350">!</Num>}
  {lash>0&&u<8.85&&<Tongue a={m} b={fl>0?[pull[0]-60,pull[1]+20]:[pull[0],pull[1]+30]} k={lash*(1-lerp(u,8.5,8.85))} t={t} sag={150} coil={u>7.78&&fl<=0?1:0} cr={[84,26]}/>}
  <Burst u={u} at={7.8} p={sc} d={.28}/>{done&&<Burst u={u} at={d} p={SUN} d={.6}/>}</Scene3>};

/* ------------------------------------------------ fight 3: never answer her, throw candy */
export const F3:React.FC<{u:number}>=({u})=>{const t=u+35,d=8.3,done=u>=d;const cam:Cam={x:kf(u,[[0,260],[1.0,360],[1.9,420],[2.5,620],[3.1,620],[4.0,520],[5.2,440],[6.6,380],[7.6,440],[8.4,380],[9.2,540],[10.5,550]]),y:kf(u,[[0,960],[1.0,820],[1.9,760],[2.5,660],[3.1,720],[4.0,900],[5.2,980],[6.6,980],[7.6,900],[8.4,870],[9.2,880],[10.5,870]]),z:kf(u,[[0,1.3],[1.0,1.3],[1.9,1.4],[2.5,1.36],[3.1,1.28],[4.0,1.08],[5.2,1.24],[6.6,1.24],[7.6,1.06],[8.4,1.0],[9.2,1.02],[10.5,1.1]])};
 const kx=kf(u,[[0,-160],[1.1,300],[2.3,320],[2.5,440],[3.1,380],[4.3,350],[4.9,350],[6.9,235]],lin),walk=u<1.1?1:u>4.4&&u<6.9?.5:0,cut=u>2.52,rec=lerp(u,2.48,2.62)-lerp(u,3.0,3.4),jab=lerp(u,2.32,2.5,0,1,inQ),want=u>4.0,bend=want?lerp(u,4.2,4.7)*(.55+.45*Math.abs(Math.sin(u*3.2))):0,tw=(i:number)=>(u-3.35-i*.2)/.5,arm=u>3.2&&u<4.6?Math.sin((u-3.35)*Math.PI*2/.2*.5):0,lash=lerp(u,7.3,7.52,0,1,outQ),fl=lerp(u,7.75,d,0,1,lin);
 const w:AQ={t,x:776+rec*24,dir:-1,g:1.02,wing:kf(u,[[0,.15],[2.4,.2],[2.6,.7],[3.2,.15],[7.6,.2],[8.4,1],[9.4,1],[10,.5]]),flap:done?1:.2,lean:.12-rec*.3+arm*.06+kf(u,[[6.9,0],[7.2,-.18],[7.52,.2],[8.2,-.14],[8.8,-.06]]),head:kf(u,[[2.4,0],[2.6,-18],[3.2,4],[7.0,0],[7.2,-10],[7.52,8],[8.4,-10],[9,0]]),hN:rec>.3?[900,1010]:arm?[650-arm*70,930-Math.abs(arm)*60]:done?[590,1010+Math.sin(u*7)*10]:null,hF:rec>.3?[590,840]:done?[930,620]:null,
  face:{scared:rec>.4?1:0,jaw:u<1.4?.1:kf(u,[[2.5,.1],[2.62,.7],[3.2,.2],[7.1,.1],[7.3,.9],[8.2,.8],[8.7,.3]]),look:.5}};
 const m=mouth(w),kc:P=[kx,G-300],mood=u>7.4?'scared':u>4.0?'confused':'mad';
 const Ku=<Kuc t={t} x={kx} dir={u>5.3&&u<7.3?-1:1} walk={walk} lean={bend>0?.1+bend*.62:.1+jab*(1-lerp(u,2.8,3.2))*.16} mood={mood} head={bend>0?bend*14:u<2.3&&u>.9?Math.sin(u*5)*9:-6} hN={want?[120,-250+bend*150]:[kf(u,[[1.1,84],[2.2,10],[2.5,130],[3.2,118]]),kf(u,[[1.1,-270],[2.2,-590],[2.5,-600],[2.9,-420],[3.2,-330]])]} hF={want?[150,-330+bend*210]:[120,-400]} blade={want?190:kf(u,[[1.1,150],[2.2,-40],[2.5,18],[3.2,24]])} open={u>2.4&&u<3?Math.abs(Math.sin((u-2.4)*17)):.35+.3*Math.sin(u*4.4)}/>;
 return <Scene3 t={t} cam={cam} tint="#4a1a2a" dawn={dawnAt(u,d)}>
  <KidSpot3 t={t} up={kf(u,[[0,.6],[2.3,.1],[4,.7],[8.6,.6],[9.1,1.15]])} happy={lerp(u,8.7,9.1)}/>
  <As {...w}/>{!done&&fl<=0&&Ku}
  <Bubble x={kx+150} y={500} s={lerp(u,1.0,1.2,0,1,back)*(1-lerp(u,2.15,2.3))} w={350} tail={-1} c="#ffe1e6">Am I pretty?</Bubble>
  {/* a lock of hair is gone */}
  <Burst u={u} at={2.5} p={[650,640]}/>{u>2.4&&u<2.75&&<path d="M430,560 Q640,500 850,700" stroke="#fff" strokeWidth={26*(1-(u-2.4)/.35)+2} fill="none" strokeLinecap="round"/>}{cut&&u<3.9&&<path transform={`translate(${690-(u-2.5)*60},${620+Math.pow(u-2.5,2)*560-(u-2.5)*180}) rotate(${(u-2.5)*300})`} d="M-10,-40 C18,-20 -14,10 12,40 L-6,44 C-26,10 6,-14 -24,-36Z" fill="#1b1524" stroke={K} strokeWidth={6}/>}
  {/* the witch's candy, one after the other */}
  {CX0.map((x,i)=>{const k=tw(i),gx=[470,420,360,300,250,200][i],gy=[1356,1390,1350,1384,1352,1388][i],eaten=5.0+i*.36;if(u>eaten&&i<5)return null;if(k<0)return <Candy key={i} i={i} s={.9} x={x} y={CY[i]-Math.max(0,1+k*2)*60} r={i*40}/>;const q=Math.min(1,k);return <Candy key={i} i={i} s={1.05} x={690+(gx-690)*q} y={850+(gy-850)*q*q-Math.sin(q*Math.PI)*230} r={q*620+i*40}/>})}
  {u>4.2&&u<7.3&&[0,1,2].map(i=>{const p=((u-4.2)*.8+i*.33)%1;return <path key={i} transform={`translate(${kx-50+i*70},${620-p*120}) scale(${.6+p*.6})`} d="M0,14 C-34,-10 -20,-36 0,-18 C20,-36 34,-10 0,14Z" fill="#ff5a7a" stroke={K} strokeWidth={7} opacity={1-p}/>})}
  {!done&&fl>0&&<Fling c={kc} k={fl} spin={-460}>{Ku}</Fling>}<Trail c={kc} k={fl}/>
  {lash>0&&u<8.25&&<Tongue a={m} b={fl>0?[kc[0]-60,kc[1]]:kc} k={lash*(1-lerp(u,7.9,8.2))} t={t} sag={-46} coil={u>7.5&&fl<=0?1:0} cr={[76,28]}/>}
  <Burst u={u} at={7.5} p={kc} d={.25}/>{done&&<Burst u={u} at={d} p={SUN} d={.6}/>}</Scene3>};

/* ------------------------------------------------ boss: a whip made of stingray, and an old friend with a sack of salt */
const Post:React.FC<{whip:boolean}>=({whip})=><g transform={`translate(452,${G-14})`}><path d="M-15,0 L-12,-560 H12 L16,0Z" fill="#93803f" stroke={K} strokeWidth={8}/><path d="M-13,-120 h27 M-13,-260 h26 M-12,-400 h25" stroke={K} strokeWidth={6}/><path d="M0,-470 L48,-486 M0,-470 L-46,-484" stroke={K} strokeWidth={18} strokeLinecap="round"/><path d="M0,-470 L48,-486 M0,-470 L-46,-484" stroke="#93803f" strokeWidth={8} strokeLinecap="round"/>{whip&&<g transform="translate(-34,-474)"><path d="M0,0 C-60,40 -60,160 0,170 C60,170 66,60 10,50 C-30,46 -30,120 4,126 L10,250" fill="none" stroke={K} strokeWidth={28} strokeLinecap="round"/><path d="M0,0 C-60,40 -60,160 0,170 C60,170 66,60 10,50 C-30,46 -30,120 4,126 L10,250" fill="none" stroke="#a07a55" strokeWidth={14} strokeLinecap="round"/>{[[-46,66,-80],[-36,140,-130],[36,156,60],[50,96,20]].map(([x,y,r],i)=><path key={i} transform={`translate(${x},${y}) rotate(${r})`} d="M-8,0 L0,-26 L8,0Z" fill="#ece1c6" stroke={K} strokeWidth={4}/>)}<path d="M10,206 V262" stroke={K} strokeWidth={38} strokeLinecap="round"/><path d="M10,206 V262" stroke="#b3122b" strokeWidth={24} strokeLinecap="round"/></g>}</g>;
const HITS=[3.55,4.55,5.35];
export const F4:React.FC<{u:number}>=({u})=>{const t=u+45.5,d=7.9,out=u>=d;const cam:Cam={x:kf(u,[[0,220],[.9,260],[1.6,520],[2.2,480],[2.8,400],[3.5,560],[5.0,560],[5.9,620],[7.0,640],[7.9,620],[8.8,560],[10.5,520]]),y:kf(u,[[0,640],[.9,680],[1.6,820],[2.2,860],[2.8,860],[3.5,880],[5.0,880],[5.9,800],[7.0,840],[7.9,840],[8.8,820],[10.5,850]]),z:kf(u,[[0,1.36],[.9,1.36],[1.6,1.04],[2.2,1.16],[2.8,1.24],[3.5,1.04],[5.0,1.1],[5.9,1.02],[7.0,1.07],[7.9,1.04],[8.8,1.0],[10.5,1.04]])};
 const kx=kf(u,[[0,-140],[1.0,196]],lin),got=u>2.35,crack=(()=>{let v=0;for(const h of HITS)v=Math.max(v,Math.min(lerp(u,h-.16,h,0,1,inQ),1-lerp(u,h+.1,h+.45)));return v})(),wind=HITS.some(h=>u>h-.6&&u<h-.14)?1:0,hurt=(()=>{let v=0;for(const h of HITS)if(u>h)v=Math.max(v,1-lerp(u,h+.1,h+.7));return v})(),low=lerp(u,5.4,6.4),salt=lerp(u,6.15,6.4)-lerp(u,7.6,7.85),lash=lerp(u,1.2,1.42,0,1,outQ)*(1-lerp(u,1.75,2.0));
 const kh:P=!got?(u>1.7?[kf(u,[[1.7,200],[2.3,252]]),kf(u,[[1.7,-470],[2.3,-330]])]:[190,-430]):[kf(u,[[2.35,252],[2.8,235],[5.75,235],[6.15,120]])-wind*300*(1-crack)+crack*70,kf(u,[[2.35,-330],[2.8,-420]])+wind*40*(1-crack)-crack*40],hand:P=[kx+kh[0]*1.02,G+kh[1]*1.02],s=out?.8+.2*Math.sin(u*5):0;
 const w:AQ={t,x:778+hurt*26,dir:-1,g:1.02,wing:kf(u,[[0,.2],[.9,1],[1.5,1],[2.4,.4],[3.5,.6],[5.4,.5],[6.4,.12]]),flap:u<1.6?1:.3,hip:316-low*150,feet:[[-54+low*40,0],[58+low*60,0]],lean:.1-hurt*.3+low*.22+kf(u,[[1.0,0],[1.15,-.14],[1.42,.2],[2.0,0]]),head:-hurt*16+low*22,hN:low>.4?[900,1130+Math.sin(u*30)*5]:hurt>.2?[920,1000]:[660,960],hF:low>.4?[620,1060+Math.sin(u*28)*5]:hurt>.2?[610,900]:[600,860],face:{jaw:u>1.05&&u<2?.9:Math.max(hurt*.8,low*.6),scared:u>2.6?1:0,look:.6}};
 const m=mouth(w),bfx=kf(u,[[5.35,1260],[6.0,900],[7.9,890],[9.0,720],[10.5,700]]),bfy=kf(u,[[5.35,640],[6.0,800],[7.9,800],[9.0,900],[10.5,890]])+Math.sin(u*4)*12,p0:P=[bfx-150,bfy-125],top=out?0:G-520+low*170;
 const late=lerp(u,5.7,6.1),wc:P=[(hand[0]+w.x)/2-crack*0,hand[1]-300*(1-crack)-110],we:P=crack>.02?[hand[0]+(w.x-90-hand[0])*crack+(1-crack)*-60,hand[1]+(930-hand[1])*crack-(1-crack)*120]:[hand[0]+150-late*150+Math.sin(u*3)*(30-late*16),hand[1]+270+Math.sin(u*4)*14],c2:P=crack>.02?wc:[hand[0]+160-late*60,hand[1]-130+late*50+Math.sin(u*3)*20];
 const e=u-d,bx=kf(u,[[d,770],[8.7,830],[9.3,900],[10.5,1260]],x=>x),by=kf(u,[[d,1010],[8.7,980],[9.3,1080],[10.5,420]],x=>x),grab=u>9.3;
 return <Scene3 t={t} cam={cam} tint="#4a1a1a">
  <Post whip={!got}/><KidSpot3 t={t} hide={grab} up={kf(u,[[0,.8],[1.2,.5],[3.5,.15],[5.4,.7],[7.9,.4],[8.9,1.1]])}/>
  {!out&&<As {...w}/>}
  <Sh x={kx} w={155}/><g transform={`translate(${kx},${G}) scale(1.02)`}><Krampus t={t} walk={u<1?1:0} lean={kf(u,[[0,.1],[1.42,.02],[1.6,-.12],[2.2,.14],[2.8,-.04]])+crack*.2-wind*.12} hN={kh} hF={out?[240,-600+Math.sin(u*9)*16]:[230,-400]} head={(u>1.6&&u<2.3?12:0)+(out?-14+Math.sin(u*14)*5:Math.sin(t*3)*3)} blink={blinkAt(t,.3)} gN={got?.1:.7}/></g>
  {got&&<Whip h={hand} c={c2} e={we}/>}
  <Rings u={u} from={.2} to={1.2} at={[kx+90,700]} d={[220,60]} c="#ffb37a" every={.28}/>
  {lash>0&&<Tongue a={m} b={[kx+100,G-520]} k={lash} t={t} sag={-50}/>}<Burst u={u} at={1.42} p={[kx+100,G-520]} d={.3}/>
  {u>2.4&&u<3.4&&[0,1,2].map(i=><Num key={i} x={640+(i-1)*50} y={500-i%2*20+Math.sin(u*20+i)*4} s={lerp(u,2.5,2.65,0,1,back)} c="#ff4350">!</Num>)}
  {HITS.map(h=><Burst key={h} u={u} at={h} p={[680,930]} d={.34}/>)}
  {/* family helps family */}
  {u>5.3&&<Bef t={t} x={bfx} y={bfy} dir={-1} fly g={1.02} lean={.28} sack={!(u>5.9&&!out)} hN={u>5.9&&!out?[150,-190]:[120,-160]} hF={u>5.9&&!out?[185,-200]:[160,-170]} head={Math.sin(u*6)*5}/>}
  {u>5.9&&!out&&<><g transform={`translate(${p0[0]-10},${p0[1]-70}) rotate(${-100-lerp(u,5.9,6.2)*25}) scale(.8)`}><path d="M-60,-6 C-150,60 -150,190 -80,214 Q0,234 80,212 C150,184 140,60 58,-6Z" fill="#7b4a8c" stroke={K} strokeWidth={10}/><path d="M-60,-6 C-150,60 -150,190 -80,214 Q-40,226 -20,224 C-90,160 -70,60 -20,-4Z" fill="#3a2150" opacity={.75}/><path d="M-66,-6 H64" stroke="#f3b53a" strokeWidth={16} strokeLinecap="round"/></g>
   {salt>0&&<><path d={`M${p0[0]-62},${p0[1]-40} Q${p0[0]-110},${p0[1]-20} ${w.x-30},${p0[1]+120} L${w.x-50},${G-60} H${w.x+116} L${w.x+40},${p0[1]+110} Q${p0[0]-30},${p0[1]-60} ${p0[0]-50},${p0[1]-90}Z`} fill="#f3f7ff" stroke={K} strokeWidth={7} strokeLinejoin="round" opacity={.62*salt}/>{Array.from({length:30},(_,i)=>{const p=(u*2.2+i/30)%1;return <circle key={i} cx={w.x+15+(rnd(i)-.5)*(60+p*190)} cy={p0[1]+p*(G-p0[1])} r={5+rnd(i+3)*9} fill="#fff" stroke={K} strokeWidth={3} opacity={salt}/>})}</>}</>}
  {u>6.2&&<SaltPile x0={690-lerp(u,6.2,7.8)*90} x1={860+lerp(u,6.2,7.8)*70} y={G+30} h={lerp(u,6.2,7.8)*70}/>}{u>6.25&&!out&&<Steam u={u} x={w.x-20} y={top+60} n={8} w={90} s={1.2}/>}
  {/* a cloud of salt, and a small singed bat takes the kid home */}
  {out&&e<1&&Array.from({length:14},(_,i)=>{const a=i*.449,r=60+e*330;return <circle key={i} cx={770+Math.cos(a)*r} cy={1040+Math.sin(a)*r*.7} r={(90+rnd(i)*50)*(1-e*.8)} fill={i%3?'#eaf4ff':'#a9b9d6'} stroke={K} strokeWidth={6} opacity={1-e}/>})}
  {out&&<g transform={`translate(${bx},${by}) scale(${lerp(u,d,d+.3,.4,1)})`}><g transform={`rotate(${Math.sin(u*9)*9})`}>{grab&&<g transform="translate(0,132) scale(.86)"><Kid t={t} up={1} happy={1} blink={0}/></g>}<Bat t={t} f={24} face={{scared:1,jaw:.3}} burnt={1}/></g></g>}{out&&u<9.6&&<Steam u={u} x={bx} y={by-40} n={4} w={50} s={.7}/>}
  {out&&[0,1,2].map(i=>{const p=((u-d)*1.1+i*.33)%1;return <Num key={i} x={kx+215+p*70} y={640-p*110} s={.5+p*.5} c="#ffcf6b">HA</Num>})}</Scene3>};

/* ------------------------------------------------ end card: the Christmas family keeps the village */
export const End:React.FC<{u:number;ep:any}>=({u,ep})=>{const t=u+56;const cam:Cam={x:kf(u,[[0,500],[7,540]],lin),y:kf(u,[[0,830],[7,815]],lin),z:kf(u,[[0,.9],[7,.96]],lin)},p=lerp(u,.25,.5,0,1,back),c=lerp(u,3.7,3.95,0,1,back),k=Math.sin(u*3),h:P=[425+k*14,G-560+k*14];
 return <><Scene3 t={t} cam={cam}><KidSpot3 t={t} up={0} hide/>
   <g transform={`translate(${kf(u,[[0,800],[7,965]],lin)},${620+Math.sin(u*2)*26}) scale(.62)`}><g transform={`rotate(${Math.sin(u*4)*7})`}><g transform="translate(0,132) scale(.86)"><Kid t={t} up={1} happy={1} blink={blinkAt(t,.8)}/></g><Bat t={t} f={11} face={{blink:blinkAt(t,.3),scared:u<2?1:0}} burnt={1}/></g></g>
   <Whip h={h} c={[h[0]+50,h[1]-200]} e={[h[0]+230+k*30,h[1]-170+k*24]}/><Sh x={210} w={155}/><g transform={`translate(210,${G}) scale(1.02)`}><Krampus t={t} walk={0} lean={.02} hN={[(h[0]-210)/1.02,(h[1]-G)/1.02]} hF={[230,-390+Math.sin(u*5)*12]} head={-6+Math.sin(u*7)*4} blink={blinkAt(t,.3)} gN={.1}/></g>
   <Sh x={745} w={120}/><Bef t={t} x={745} y={G+10} dir={-1} g={1.18} walk={.6} lean={.2} head={6+Math.sin(u*5)*6} broom={-20+Math.sin(u*9)*12} hN={[92+Math.sin(u*9)*24,-196]} hF={[126+Math.sin(u*9)*24,-152]}/>
   {[0,1,2].map(i=>{const a=(u*2+i*.33)%1;return <ellipse key={i} cx={575-a*70} cy={G-a*46} rx={14+a*34} ry={9+a*20} fill="#eaf2ff" opacity={.5*(1-a)}/>})}<SaltPile x0={850} x1={1030} y={1376} h={54}/></Scene3>
  <At y={326} s={p}><div style={{width:800,background:'#0b0b14e6',border:'7px solid #ffc53d',borderRadius:26,padding:'14px 26px'}}><div style={txt(46,'#ffc53d',0)}>Leaderboard</div><div style={{display:'grid',gridTemplateColumns:'1.25fr 1fr',gap:'8px 34px',marginTop:8}}>{ep.table.map(([f,n,v]:any,i:number)=><div key={f} style={{display:'flex',alignItems:'center',gap:12}}><Img src={staticFile(`flags/${f}.svg`)} style={{height:36,borderRadius:5}}/><span style={txt(42,'#fff',0)}>{n}</span><span style={{...txt(42,'#7dff9d',0),marginLeft:'auto',transform:`scale(${1+.3*Math.max(0,Math.sin((u-.8-i*.15)*5))*(u<1.5+i*.15&&u>.8+i*.15?1:0)})`}}>{v} {v===1?'pt':'pts'}</span></div>)}</div></div></At>
  <Stamp t={u} at={1.9} out={99} y={1262} size={76} c="#b3122b" a="Revenge in part 2?"/>
  <At y={1408} s={c*(1+.025*Math.sin(u*8))}><div style={txt(92,'#fff',17)}>Comment <span style={{color:'#ff9326'}}>your country</span></div></At>
  <At y={1500} o={lerp(u,3.7,4)}><span style={txt(28,'#cdd3e2',5)}>Ep. 03 · random draw · seed {ep.seed}</span></At></>};
