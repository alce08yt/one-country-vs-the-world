import React from 'react';
import {Easing,Img,staticFile} from 'remotion';
import {K,kf,lerp,back,rnd,P} from './util';
import {blinkAt,txt,At,Stamp} from './ui';
import {Bone,Hand} from './rigs';
import {Llorona} from './rigs2';
import {Sav,sit,Swallow,Pull,Suck,Rings,Note,Burst,Num,win,Sh,G} from './scenes';
import {Skinwalker} from './cast2';
import {Chupacabra,Goat,Kid5,FatherMask,CHM} from './cast5';
import {Bubble} from './ep02';
import {KidCut} from './twists';
import {Backdrop,Front,Shrine,Defs,Layer,Cam} from './arena';
const lin=(x:number)=>x,inQ=Easing.in(Easing.quad),inC=Easing.in(Easing.cubic);
/* Venezuelan plains again: El Silbon's home. mid = things standing between the house and the road */
const Scene:React.FC<{t:number;cam:Cam;children:any;mid?:any;over?:any;tint?:string}>=({t,cam,children,mid,over,tint='#1d2b52'})=><svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0}}><Defs/><Backdrop t={t} cam={cam}/>{mid&&<Layer cam={cam} d={.74}>{mid}</Layer>}<Layer cam={cam} d={1}>{children}</Layer><Front t={t} cam={cam}/><rect width={1080} height={1920} fill={tint} opacity={.14}/><rect width={1080} height={1920} fill="url(#vig)"/>{over}</svg>;
type KQ=Omit<React.ComponentProps<typeof Kid5>,'t'>;
const Spot:React.FC<{t:number;kid?:KQ;goat?:number}>=({t,kid,goat})=><g transform={`translate(888,${G+6})`}>{goat!==undefined&&<g transform="translate(120,-14) scale(-.8,.8)"><Goat t={t} fear={goat}/></g>}<ellipse cx={-88} cy={0} rx={62} ry={11} fill="#04050a" opacity={.5}/><g transform="translate(-92,-152)"><Kid5 t={t} blink={blinkAt(t,.8)} {...kid}/></g><Shrine t={t}/></g>;
const Ch:React.FC<{x:number;y?:number;dir?:number;r?:number;s?:number;sh?:number;at?:P}&React.ComponentProps<typeof Chupacabra>>=({x,y=G,dir=1,r=0,s=1,sh=1,at=[0,0],...p})=><>{sh>0&&<Sh x={x} w={150*sh}/>}<g transform={`translate(${x},${y}) scale(${dir*s},${s}) rotate(${r} ${at[0]} ${at[1]})`}><Chupacabra {...p}/></g></>;
/* someone with the same hat, too dark to see */
const Shade:React.FC<React.ComponentProps<typeof Sav>&{k:number}>=({k,...p})=>{const g=p.g??.99,e=(x:number)=>p.x+x*g*p.dir,y=G-903*g;return <><Sav {...p} bright={.1+.9*k}/>{k<.9&&!p.stride&&<g opacity={1-k}><circle cx={e(70)} cy={y} r={90*g} fill="#ff9d2e" opacity={.16}/><ellipse cx={e(44)} cy={y} rx={14*g} ry={11*g} fill="#ffb52e"/><ellipse cx={e(101)} cy={y} rx={9*g} ry={10*g} fill="#ffb52e"/></g>}</>};
const Notes:React.FC<{u:number;at:number;n:number;a:P;b:P;s?:number;arc?:number}>=({u,at,n,a,b,s=.7,arc=60})=><>{Array.from({length:n},(_,i)=>{const k=(u-at-i*.24)/1.15;return k<0||k>1?null:<Note key={i} i={i} x={a[0]+(b[0]-a[0])*k} y={a[1]+(b[1]-a[1])*k+Math.sin(k*8+i)*arc*.6} s={s*(.7+k*.3)} r={Math.sin(k*9+i)*18} o={k>.8?(1-k)*5:1}/>})}</>;

/* ------------------------------------------------ setup: he whistles, and something on the horizon whistles back */
export const Setup:React.FC<{u:number}>=({u})=>{const t=u+7;const cam:Cam={x:kf(u,[[0,850],[.7,835],[1.4,440],[2.4,560],[3.2,600],[3.7,590],[4.6,585],[5.2,500],[6,480]]),y:kf(u,[[0,1170],[.7,1150],[1.4,1000],[2.4,870],[3.2,860],[3.7,820],[4.6,800],[5.2,920],[6,910]]),z:kf(u,[[0,1.8],[.7,1.7],[1.4,1.08],[2.4,1.06],[3.2,1.14],[3.7,1.9],[4.6,2.05],[5.2,1],[6,1.06]])};
 const cr=(a:number,b:number)=>kf(u,[[.8,a-150],[2.4,b]],lin)-lerp(u,2.5,2.8)*50,wk=u>.8&&u<2.4?.6:0,sx=kf(u,[[1.5,1290],[2.45,735]],lin),str=u<2.45,wh=u>2.55&&u<3.35?.65+.35*Math.sin(u*28):0,far=u>3.55&&u<4.7?.65+.35*Math.sin(u*28):0,dim=lerp(u,3.45,3.7)-lerp(u,4.75,5.05),dark={filter:'brightness(.62)'},hush={opacity:1-dim};
 return <Scene t={t} cam={cam} mid={u>3.4?<g transform="translate(0,-160)" opacity={lerp(u,3.4,3.6)-lerp(u,4.7,4.95)}><Shade t={0} k={0} x={600} dir={1} g={.6} lean={0} full={.7} wh={far} hF={far?[690,G-590]:null}/></g>:null}>
  <g style={hush}><g style={dark} transform={`translate(${cr(20,70)},${G-46}) scale(.8)`}><Llorona t={t} hN={[118,-420+Math.sin(u*3)*10]} hF={[190,-450]} blink={blinkAt(t,.3)}/></g>
  <g style={{filter:'brightness(.74)'}} transform={`translate(${cr(190,250)},${G-16}) scale(.95)`}><Sh x={0} w={0}/><Skinwalker t={t} walk={wk} lean={.2} hN={[170,-300]} hF={[215,-360+Math.sin(u*9)*12]} head={-4} jaw={.3}/></g>
  <Ch t={t} x={cr(330,420)} walk={wk*1.3} lean={.08-lerp(u,2.5,2.75)*.2} hN={[150,-120+Math.sin(u*8)*8]} hF={[190,-150]} face={{jaw:.35+.25*Math.sin(u*7),blink:blinkAt(t,.1),wide:lerp(u,2.6,2.8)}} up={lerp(u,2.55,2.8)}/></g>
  <Spot t={t} kid={{up:kf(u,[[0,.4],[.35,1]]),hN:[-46,78],look:-1}} goat={1}/>
  {u>1.5&&<g style={hush}><Sav t={t} x={sx} dir={-1} stride={str?1:0} lean={str?.3:.1+wh*.08} full={0} wh={wh} head={u>3.5?-8:0}/></g>}
  <Rings u={u} from={2.6} to={3.4} at={[620,480]} d={[-170,130]} c="#ffe3a0" every={.26} big={130}/>{u<3.6&&<Notes u={u} at={2.6} n={4} a={[600,490]} b={[260,760]}/>}
  {u>.9&&u<2&&[0,1,2].map(i=><Num key={i} x={800+(i-1)*34} y={1055-i%2*16+Math.sin(u*20+i)*4} s={.62} c="#ff4350">!</Num>)}
  {u>3.6&&u<4.8&&<Notes u={u} at={3.65} n={4} a={[640,740]} b={[800,640]} s={.34} arc={14}/>}</Scene>};

/* ------------------------------------------------ fight 1: nothing to drink */
export const F1:React.FC<{u:number}>=({u})=>{const t=u+13,d=8.6,W=win(u,d),done=u>=d;const cam:Cam={x:kf(u,[[0,330],[1.0,380],[1.8,480],[2.4,520],[3.0,510],[4.4,505],[5.2,480],[6.2,500],[7.6,480],[8.5,520],[9.1,540],[10.4,530]]),y:kf(u,[[0,1000],[1.0,960],[1.8,890],[2.4,840],[3.0,845],[4.4,835],[5.2,950],[6.2,960],[7.6,980],[8.5,980],[9.1,900],[10.4,880]]),z:kf(u,[[0,1.18],[1.0,1.22],[1.8,1.04],[2.4,1.14],[3.0,1.2],[4.4,1.24],[5.2,1.1],[6.2,1.16],[7.6,1.14],[8.5,1.26],[9.1,1.0],[10.4,1.08]])};
 const hold=u>2.45&&u<4.75,grab=lerp(u,1.95,2.3)-lerp(u,4.8,5.2),shk=hold?Math.sin(u*26)*7:0,arm:P=[505+shk,770+Math.sin(u*5)*14],st=lerp(u,5.2,5.7)-lerp(u,d,d+.45),sackAt:P=[600,1140],sackOn=u<5.55||done,so=lerp(u,5.55,5.85,.05,1,back),yk=lerp(u,8.1,d-.02,0,1,inQ);
 /* Chupacabra: lands by the goat, leaps, hangs from the arm, drops, sniffs, dives */
 const land=lerp(u,0,.42,0,1,inQ),jp=lerp(u,1.95,2.45,0,1,lin),fall=lerp(u,4.75,5.1,0,1,inQ),g0:P=[180,G],h0:P=[arm[0]-CHM[0]+6,arm[1]-CHM[1]],cx=u<1.95?180:u<2.45?g0[0]+(h0[0]-g0[0])*jp:u<4.75?h0[0]:kf(u,[[4.75,h0[0]],[5.1,270],[6.6,270],[7.6,330]],lin),cy=u<.42?G-(1-land)*900:u<1.95?G:u<2.45?g0[1]+(h0[1]-g0[1])*jp-Math.sin(jp*Math.PI)*210:u<4.75?h0[1]:h0[1]+(G-h0[1])*fall;
 const air=u<.36||(u>1.95&&u<5.05)?1:0,sick=lerp(u,4.7,4.9)-lerp(u,6.0,6.4),want=lerp(u,6.1,6.5),wk=u>6.6&&u<7.6?.8:0,sip=hold?Math.pow(Math.abs(Math.sin(u*8)),2):0;
 const C=<Ch t={t} x={cx} y={cy} sh={air||yk>0?0:1} r={hold?Math.sin(u*7)*7:u>1.95&&u<2.45?-18+jp*18:0} at={hold?[CHM[0],CHM[1]]:[0,-150]} walk={wk} air={air} lean={kf(u,[[.4,.3],[.7,0],[1.2,.12],[1.8,.26],[2.1,-.1],[4.9,.3],[5.6,.24],[6.4,0]])} hN={hold?[206,-168]:sick>.5?[96,-60]:[150,-110+Math.sin(u*9)*12]} hF={hold?[222,-214]:sick>.5?[130,-40]:[186,-150-want*60+Math.sin(u*11)*12]} head={hold?-6+sip*8:sick>.3?16+Math.sin(u*30)*4*sick:kf(u,[[.5,10],[1.2,16],[1.6,-10]])} up={hold?.8:want*.5} face={{jaw:hold?.12+sip*.2:sick>.3?.7:u>1.9&&u<2.45?1:.35+.2*Math.sin(u*7)+want*.3,sick:Math.max(0,sick),wide:hold&&u>3.6?.8:want,blink:hold||sick>.2?0:blinkAt(t,.1)}}/>;
 return <Scene t={t} cam={cam} tint="#5a2a1a">
  <Spot t={t} kid={{up:kf(u,[[0,.6],[2.3,.3],[5,.8],[9,.8],[9.4,1.1]]),happy:lerp(u,9,9.3),hF:u>9.2?[70,10+Math.sin(u*14)*8]:undefined}}/>
  <g transform={`translate(${kf(u,[[1.9,410],[2.6,70],[8.8,70],[9.6,130]],lin)},${G+22}) scale(${u>1.9&&u<8.8?-1:1},1)`}><Sh x={0} w={0}/><ellipse cy={4} rx={86} ry={12} fill="#04050a" opacity={.5}/><Goat t={t} fear={1-lerp(u,8.9,9.2)} look={u<1.9?10:0} chew={lerp(u,8.9,9.2)}/></g>
  {u<.7&&u>.36&&[0,1,2,3,4,5].map(i=>{const p=(u-.36)/.34,q=i%2?1:-1;return <ellipse key={i} cx={180+q*(70+i*16+p*120)} cy={G-p*34} rx={24+p*46} ry={14+p*24} fill="#8b8290" opacity={.5*(1-p)}/>})}
  {u>1.95&&u<2.5&&[0,1,2,3].map(i=><path key={i} d={`M${cx-70-i*46},${cy-60-i*44} l-130,${40+i*10}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={.55}/>)}
  <Sav t={t} x={745} dir={-1} lean={(hold?.12+Math.sin(u*26)*.012:.12)+st*.24-(done?.1*W.up:0)} hip={505-st*250} feet={st>.02?sit(st):undefined} sack={sackOn} full={done?.45:0} kick={done?W.kick:undefined} swing={done?W.sw:0} hN={sackOn?null:[640,1000]} hF={!sackOn?[480+Math.sin(u*7)*16,900+Math.cos(u*7)*26]:grab>.02?[arm[0]*grab+600*(1-grab),arm[1]*grab+900*(1-grab)]:done&&W.tip>0?[745-(120*W.tip+10),G-420-W.tip*510]:null} oF={done&&W.tip>.5?.1:!sackOn?.1:.5} head={(hold?16:0)+st*12} wide={u>2.45&&u<2.8?.8:0}/>
  {/* a juicy bone, waved like a menu */}
  {!sackOn&&!done&&<g transform={`translate(${480+Math.sin(u*7)*16},${900+Math.cos(u*7)*26}) rotate(${Math.sin(u*7)*16-20}) scale(1.25)`}><Bone x={0} y={-40} r={0} l={80}/></g>}
  {!done&&yk<=0&&C}
  {!sackOn&&!done&&<><ellipse cx={sackAt[0]+120} cy={G+6} rx={170} ry={20} fill="#04050a" opacity={.5}/><Swallow id="p1" at={sackAt} mir o={so} s={.92} rot={Math.sin(u*9)*1.5}>{yk>0&&<Pull from={[cx,G-150]} to={[sackAt[0]+90,sackAt[1]]} k={yk} spin={24}>{C}</Pull>}</Swallow></>}
  <Burst u={u} at={2.45} p={arm}/>{/* only dust comes out of him */}
  {hold&&u>3.0&&[0,1,2,3].map(i=>{const p=((u-3)*1.3+i*.25)%1;return <ellipse key={i} cx={arm[0]-20-p*60+i*10} cy={arm[1]+30+p*120} rx={8+p*22} ry={6+p*15} fill="#c9b896" opacity={.7*(1-p)}/>})}
  {u>4.75&&u<6.1&&Array.from({length:7},(_,i)=>{const p=((u-4.75)*1.4+i/7)%1;return <ellipse key={i} cx={cx+170+p*150} cy={cy-190+Math.sin(i*2)*20-p*50} rx={10+p*42} ry={8+p*28} fill="#c9b896" opacity={.75*(1-p)*(1-lerp(u,5.8,6.1))}/>})}
  {u>3.5&&u<4.75&&[0,1].map(i=><Num key={i} x={330+i*64} y={600+Math.sin(u*9+i)*12} s={lerp(u,3.5,3.65,0,1.05,back)}>?</Num>)}{want>.2&&u<7.9&&<Num x={cx+40} y={G-440+Math.sin(u*10)*10} s={want*1.2} c="#ff4350">!</Num>}
  {u>8.0&&!done&&<Suck t={t} at={sackAt} a0={Math.PI}/>}</Scene>};

/* ------------------------------------------------ fight 2: his father's voice, and a kid with a bowl of ash (surprise event) */
const CUT=5.4,CD=.95;
export const F2:React.FC<{u:number}>=({u})=>{const cut=u-CUT,s=u<CUT?u:u<CUT+CD?CUT:u-CD,t=s+23.4,d=7.9-CD,W=win(s,d),done=s>=d;const cam:Cam={x:kf(s,[[0,520],[1.0,500],[1.9,480],[2.6,470],[3.4,400],[4.4,340],[5.2,470],[5.4,480],[5.9,520],[6.4,500],[7.0,470],[7.6,520],[9.4,510]]),y:kf(s,[[0,880],[1.0,870],[1.9,830],[2.6,820],[3.4,760],[4.4,670],[5.2,830],[5.4,830],[5.9,870],[6.4,900],[7.0,960],[7.6,890],[9.4,880]]),z:kf(s,[[0,1.02],[1.0,1.04],[1.9,1.1],[2.6,1.12],[3.4,1.16],[4.4,1.42],[5.2,1.14],[5.4,1.16],[5.9,1.06],[6.4,1.08],[7.0,1.2],[7.6,1.0],[9.4,1.08]])};
 const hit=5.95,kx=kf(s,[[0,1230],[1.0,640],[4.2,640],[5.35,545],[hit,545],[6.4,560],[d,545]],lin),kd=kf(s,[[hit+.02,-1],[hit+.16,1]]),wk=s<1||(s>4.2&&s<5.35)?.8:0,on=lerp(s,1.45,1.8,0,1,back),frz=lerp(s,2.6,3.0)-lerp(s,6.0,6.2),claw=lerp(s,4.4,5.2),hurt=s>hit,yk=lerp(s,d-.42,d-.02,0,1,inQ);
 const lean=s<1?.24:hurt?-.14+Math.sin(s*40)*.02:.1+claw*.1,head=hurt?-8:Math.sin(s*5)*4,hip=286+Math.sin(t*2.8)*3-wk*Math.abs(Math.sin(t*8.4))*12,hx=44*Math.cos(lean)+290*Math.sin(lean),hy=-hip+44*Math.sin(lean)-290*Math.cos(lean);
 const S=<g transform={`translate(${kx},${G}) scale(${Math.abs(kd)<.12?.12:kd},1)`}><Skinwalker t={t} walk={wk} lean={lean} hN={hurt?[96+Math.sin(s*40)*5,-430]:s<1.8&&s>1.05?[120,-440+60*(1-on)]:[150+claw*10,-290-claw*250]} hF={hurt?[140,-470]:claw>0?[210+claw*20,-330-claw*210]:[210,-340+Math.sin(s*5)*10]} head={head} off={hurt?1:0} scared={hurt?1:0} jaw={hurt?.8:.15} blink={hurt?.5:blinkAt(t,.2)}/>{on>0&&!hurt&&<g transform={`translate(${hx},${hy}) rotate(${head}) scale(.98) translate(10,-4) rotate(${(1-on)*-50}) translate(${(1-on)*70},${(1-on)*130}) scale(1.22)`}><FatherMask id="fmw"/></g>}</g>;
 const st=lerp(s,6.1,6.4)-lerp(s,d,d+.45),sackAt:P=[395,1140],sackOn=s<6.2||done,so=lerp(s,6.2,6.42,.05,1,back),tr=frz>.3?Math.sin(s*48)*3:0,thr=lerp(s,5.55,5.8,0,1,inQ);
 const bowl:P=s<5.42?[-46,40]:[kf(s,[[5.42,30],[5.6,34],[5.8,-92],[6.3,-60]]),kf(s,[[5.42,20],[5.6,-30],[5.8,6],[6.3,46]])];
 return <Scene t={t} cam={cam} tint="#1c4a3a" over={<KidCut b={cut} d={CD} t={u} kid={<Kid5 t={u} brave={1} legs={0} bowl hN={[-44,74]}/>}/>}>
  <g style={frz>.02?{filter:`saturate(${1-.7*frz}) brightness(${1-.12*frz})`}:undefined}><Sav t={frz>.5?t*.25:t} x={205+tr} dir={1} lean={.1-frz*.06+st*.26-(done?.12*W.up:0)} hip={505-st*250-frz*34} feet={st>.02?sit(st):undefined} sack={sackOn} full={done?.8:.45} kick={frz>.4?Math.sin(u*34)*.8:done?W.kick:undefined} swing={done?W.sw:0} wide={frz} closed={frz>.3?0:undefined} head={frz*20+st*10} hN={sackOn?null:[340,1000]} hF={!sackOn?[350,1235]:frz>.05?[205+150+frz*30,G-430-frz*120]:done&&W.tip>0?[205+(120*W.tip+10),G-420-W.tip*510]:null} oF={done&&W.tip>.5?.1:.8}/></g>
  {!done&&yk<=0&&<><Sh x={kx} w={130}/>{S}</>}
  {!sackOn&&!done&&<><ellipse cx={sackAt[0]-120} cy={G+6} rx={170} ry={20} fill="#04050a" opacity={.5}/><Swallow id="p2" at={sackAt} o={so} s={.92} rot={Math.sin(s*9)*1.5}>{yk>0&&<Pull from={[kx,G-280]} to={[sackAt[0]-80,sackAt[1]]} k={yk} spin={-64}>{S}</Pull>}</Swallow></>}
  <Spot t={t} kid={{up:kf(s,[[0,.5],[1.5,.2],[4.4,.8],[5.4,1]]),brave:s>5.3&&s<6.9?1:0,happy:lerp(s,6.9,7.1),bowl:s>4.8&&s<7,hN:s>4.8&&s<7?bowl:undefined,hF:s>7.3?[72,6+Math.sin(s*14)*10]:undefined}}/>
  {/* the borrowed voice */}
  <Rings u={s} from={2.0} to={3.6} at={[kx-90,790]} d={[-250,-60]} c="#c6ff6a" every={.3} big={120}/><Bubble x={560} y={500} s={lerp(s,2.2,2.4,0,1,back)*(1-lerp(s,3.9,4.1))} w={200} tail={1} c="#eaffc9">Son?</Bubble>
  {frz>.3&&s<5.4&&[0,1,2].map(i=>{const p=(s*.9+i*.33)%1;return <path key={i} d="M0,-16 q-9,16 0,22 q9,-6 0,-22Z" transform={`translate(${330+i*22},${430+i*30+p*110}) scale(1.2)`} fill="#8fe2ff" stroke={K} strokeWidth={4} opacity={1-p}/>})}
  {/* ash */}
  {s>5.68&&s<6.9&&Array.from({length:22},(_,i)=>{const k=lerp(s,5.68+rnd(i)*.12,hit+rnd(i+3)*.08,0,1,lin),q=Math.max(0,s-hit),x=716+(560-716)*k-(rnd(i+9)-.5)*q*330,y=1176+(800-1176)*k-Math.sin(k*Math.PI)*70+(rnd(i+5)-.5)*(90*k+q*300);return <ellipse key={i} cx={x} cy={y} rx={(14+rnd(i+2)*26)*(.5+k*.8+q)} ry={(11+rnd(i+4)*20)*(.5+k*.8+q)} fill={i%3?'#c9c6cf':'#8d8a98'} stroke={q>.1?'none':K} strokeWidth={4} opacity={.9*(1-lerp(s,6.3,6.9))}/>})}
  <Burst u={s} at={hit} p={[560,790]} d={.45}/>
  {hurt&&s<7.2&&[-1,1].map(h=>{const q=s-hit;return <g key={h} transform={`translate(${590+h*q*190},${790-q*260+q*q*1150}) scale(-1.2,1.2) rotate(${h*-q*330})`} opacity={1-lerp(s,6.8,7.2)}><FatherMask half={h} id={'fm'+h}/></g>})}
  {s>d-.5&&!done&&<Suck t={t} at={sackAt} a0={0}/>}</Scene>};

/* ------------------------------------------------ fight 3: the river takes him, only the hat comes back */
export const F3:React.FC<{u:number}>=({u})=>{const t=u+33,d=7.9,W=win(u,d),done=u>=d;const cam:Cam={x:kf(u,[[0,440],[1.1,450],[1.9,520],[2.8,570],[3.8,560],[4.8,540],[5.4,540],[6.4,520],[7.2,510],[7.8,520],[8.5,540],[9.8,530]]),y:kf(u,[[0,860],[1.1,850],[1.9,900],[2.8,900],[3.8,880],[4.8,850],[5.4,745],[6.4,740],[7.2,740],[7.8,760],[8.5,880],[9.8,870]]),z:kf(u,[[0,1.06],[1.1,1.12],[1.9,1.02],[2.8,1.12],[3.8,1.2],[4.8,1.0],[5.4,.82],[6.4,.78],[7.2,.77],[7.8,.8],[8.5,1.0],[9.8,1.08]])};
 const wy=kf(u,[[.3,1420],[1.6,1180],[2.1,985],[5.4,985],[6.6,1080],[7.9,1230],[9.0,1420]]),sink=lerp(u,1.75,2.35,0,1,inQ)-lerp(u,5.0,6.0,0,1,Easing.out(Easing.cubic)),big=lerp(u,5.1,6.3,0,1,back)*(1-lerp(u,d+.05,d+.6)),g=.99+.45*big,bob=Math.sin(u*2.6)*12;
 const swim=u>1.2&&u<6,fl=(985-Math.min(985,wy))*0,lx=kf(u,[[0,150],[1.5,190],[3.2,250],[4.7,400],[5.3,330],[6.2,300]]),afr=lerp(u,5.2,5.6),lift=lerp(u,6.35,7.0),drop=lerp(u,7.35,d-.02,0,1,inQ);
 /* after 6.2 she hangs from his hand */
 const ly0=G-kf(u,[[1.0,0],[2.1,150],[5.4,150],[6.3,120]])+Math.sin(u*2.2)*8,topY=ly0-690,hold=u>6.25,hp:P=[kf(u,[[6.3,lx],[7.0,455],[7.3,520]]),kf(u,[[6.3,topY+30],[7.0,250],[7.3,250]])];const lp:P=hold?[hp[0],hp[1]+660]:[lx,ly0];
 const sackAt:P=[540,930],sackOn=u<6.35||done,so=lerp(u,6.45,6.75,.05,1,back);
 const Ll=<g transform={`translate(${lp[0]},${lp[1]}) rotate(${hold?Math.sin(u*13)*7:0} 0 -660)`}><Llorona t={hold?t*2.4:t} blink={blinkAt(t,.2)} hN={hold?[110+Math.sin(u*24)*40,-560+Math.cos(u*24)*50]:afr>.2?[80,-560]:u>3.4&&u<5?[190,-420]:[118,-508+Math.sin(u*9)*6]} hF={hold?[160+Math.cos(u*22)*40,-380+Math.sin(u*22)*50]:afr>.2?[130,-590]:u>3.4&&u<5?[230,-400]:[150,-486+Math.sin(u*9+1)*6]}/></g>;
 const wave=(o:number,k:number)=>`M-900,${wy+o} ${Array.from({length:29},(_,i)=>`L${-860+i*100},${wy+o+Math.sin(u*3.2+i*k)*18-(i%2?16:0)}`).join(' ')} L2000,2600 H-900Z`;
 const sx=720,hatY=wy-22+bob;
 return <Scene t={t} cam={cam} tint="#12405e" mid={<><g transform="translate(806,834) scale(.62)"><Goat t={t} fear={u<5?1:.2} chew={u>8?1:0}/></g><g transform="translate(915,732) scale(.62)"><Kid5 t={t} blink={blinkAt(t,.6)} happy={lerp(u,8,8.3)} hF={u>8.1?[70,4+Math.sin(u*14)*10]:u>2.4&&u<5?[24,14]:undefined} hN={u>2.4&&u<5?[-24,14]:undefined}/></g></>}>
  <g transform={`translate(888,${G+6})`}><Shrine t={t}/></g>
  <path d={wave(-34,1.7)} fill="#27506f" stroke={K} strokeWidth={6} opacity={wy<1410?.92:0}/>
  <g transform={`translate(0,${sink>0?sink*(hatY-405*1):0})`}><Sav t={sink>.5?t*.3:t} x={sx} dir={-1} g={g} lean={sink>.4?0:kf(u,[[1.0,.14],[1.7,-.12],[2.3,0],[5.3,0],[6.1,.3],[7.0,.1],[7.5,.16],[8.3,0]])} rec={u<2.3?lerp(u,1.55,1.75)*.9:0} full={done?1.2:.8} sack={sackOn} kick={done?W.kick:undefined} swing={done?W.sw:0} head={sink>.4?0:u>5.5&&u<d?14:0} wide={u>1.5&&u<2.4?1:0} hN={sackOn?null:[sackAt[0]+90,sackAt[1]-20]} hF={u>5.7&&u<7.45?[kf(u,[[5.7,470],[6.3,lx+6],[6.32,hp[0]]],lin),hold?hp[1]:kf(u,[[5.7,520],[6.25,topY+20]])]:u>=7.45&&!done?[500,430]:done&&W.tip>0?[sx-(120*W.tip+10),G-420-W.tip*510]:null} oF={hold&&u<7.4?.05:.6}/></g>
  {/* his eyes under the brim, just before he stands up */}
  {!done&&!hold&&<>{Ll}</>}
  <Rings u={u} from={.2} to={2.6} at={[lx+60,760]} d={[330,80]} c="#8fe2ff"/>
  {hold&&!done&&(drop<=0?<>{Ll}{u<7.42&&<Hand p={[hp[0]+2,hp[1]-74]} ang={98} open={1} c="#6f6050" s={1.3}/>}</>:null)}
  {!sackOn&&!done&&<Swallow id="p3" at={sackAt} rot={-90} o={so} s={1.18}>{drop>0&&<Pull from={[lp[0],lp[1]-330]} to={[sackAt[0],sackAt[1]+130]} k={drop} spin={30}>{Ll}</Pull>}</Swallow>}
  {wy<1410&&<g><path d={wave(0,1.3)} fill="#3a7196" stroke={K} strokeWidth={6} opacity={.9}/><path d={wave(44,2.1)} fill="#2c5a7c" opacity={.9}/>{Array.from({length:12},(_,i)=><path key={i} d={`M${-300+i*160+Math.sin(u*2+i)*30},${wy+40+i%3*52} h${70+i%3*24}`} stroke="#bfe9fa" strokeWidth={7} strokeLinecap="round" opacity={.8}/>)}</g>}
  {/* rings around the hat, bubbles that get fewer */}
  {u>2.35&&u<5.2&&<>{[0,1,2].map(i=>{const p=(u*.7+i*.33)%1;return <ellipse key={i} cx={sx-10} cy={wy+22} rx={150+p*190} ry={16+p*26} fill="none" stroke="#dff6ff" strokeWidth={7*(1-p)+1} opacity={.8*(1-p)}/>})}{[0,1,2,3,4].map(i=>{const p=(u*1.2+i*.2)%1;return u>4&&u<4.8?null:<circle key={i} cx={sx-60+i*30+Math.sin(u*5+i)*8} cy={wy+150-p*150} r={8+i%3*5} fill="none" stroke="#dff6ff" strokeWidth={5} opacity={1-p}/>})}</>}
  {u>5.05&&u<6.4&&Array.from({length:14},(_,i)=>{const p=((u-5.05)*1.1+rnd(i)*.4)%1,q=i%2?1:-1;return <path key={i} d="M0,-22 q-13,22 0,30 q13,-8 0,-30Z" transform={`translate(${sx+q*(60+rnd(i+2)*110+p*190)},${wy-Math.sin(p*Math.PI)*(180+rnd(i+6)*190)}) scale(${1+rnd(i)*.8})`} fill="#8fd0ee" stroke={K} strokeWidth={4}/>})}
  {hold&&!done&&Array.from({length:9},(_,i)=>{const p=(u*1.7+i/9)%1;return <path key={i} d="M0,-18 q-10,18 0,24 q10,-6 0,-24Z" transform={`translate(${lp[0]-110+i*28},${lp[1]-20+p*330})`} fill="#8fd0ee" stroke={K} strokeWidth={4} opacity={1-p}/>})}
  {/* the sack leaks a river */}
  {u>d+.6&&u<9.6&&[0,1].map(i=>{const x=sx+100+i*74,y=868-i*20,w=Math.sin(u*9+i)*8,e=x+46+i*34+w,D=`M${x},${y} C${x+34},${y-14} ${e-6},${y+120} ${e},${G+4}`;return <g key={i} fill="none" strokeLinecap="round"><path d={D} stroke={K} strokeWidth={21}/><path d={D} stroke="#6fc3ea" strokeWidth={11}/><path d={D} stroke="#dff6ff" strokeWidth={4} strokeDasharray="26 44" strokeDashoffset={-u*420}/>{[0,1,2].map(k=>{const p=(u*2.4+k*.33)%1;return <circle key={k} cx={e+(k-1)*(20+p*50)} cy={G-Math.sin(p*3.14)*46} r={8*(1-p)+2} fill="#8fd0ee" stroke={K} strokeWidth={4}/>})}</g>})}
  <Burst u={u} at={1.75} p={[640,900]} d={.45}/><Burst u={u} at={6.3} p={hp} d={.3}/></Scene>};

/* ------------------------------------------------ boss: the same man twice. Everything on the right happens on the left too */
const SwSack:React.FC<{x:number;y:number;r:number}>=({x,y,r})=><g transform={`translate(${x},${y}) rotate(${r}) scale(1.15)`}><path d="M-60,-6 C-160,60 -160,200 -84,226 Q0,246 84,224 C160,196 150,60 58,-6Z" fill="#94703f" stroke={K} strokeWidth={10}/><path d="M-60,-6 C-160,60 -160,200 -84,226 Q-40,240 -20,236 C-90,170 -70,60 -20,-4Z" fill="#4c3726" opacity={.75}/><path d="M-70,-10 L-90,-52 L-40,-34 L0,-64 L42,-34 L88,-52 L66,-8Z" fill="#94703f" stroke={K} strokeWidth={8} strokeLinejoin="round"/><path d="M-66,-6 H64" stroke="#e0c78f" strokeWidth={16} strokeLinecap="round"/><path d="M4,80 h64 v56 h-64Z" fill="#8e1f28" stroke={K} strokeWidth={6}/><path d="M-4,92 l16,2 M-4,124 l16,0 M60,90 l16,-2" stroke="#e0c78f" strokeWidth={5}/></g>;
const Mirror:React.FC<{children:any}>=({children})=><g transform="translate(1000,0) scale(-1,1)">{children}</g>;
const R0=9.45,R1=10.75,WN=11.6;
const vOf=(u:number)=>u<R0?u:u<R1?kf(u,[[R0,9.3],[R1,3.7]],lin):u<WN?kf(u,[[R1,6.1],[WN,6.9]],lin):6.74+.26*Math.abs(((u-WN)*1.25)%1*2-1);
export const F4:React.FC<{u:number}>=({u})=>{const v=vOf(u),t=v+43,rew=u>=R0&&u<R1,loop=u>=WN,gl=rew||loop;
 const cam:Cam=gl||u>=R1?{x:500,y:kf(u,[[R0,880],[R1,830],[WN,800],[13.8,820]]),z:kf(u,[[R0,1.06],[R1,1.0],[WN,1.06],[13.8,1.0]])}:{x:kf(v,[[0,440],[1.6,450],[2.3,500],[9.4,500]]),y:kf(v,[[0,820],[1.6,760],[2.3,800],[3.4,770],[4.4,780],[5.4,820],[6.5,820],[6.95,780],[7.8,960],[9.4,1010]]),z:kf(v,[[0,1.1],[1.6,1.08],[2.3,1.0],[3.4,1.08],[4.4,1.05],[5.4,1.02],[6.5,1.04],[6.95,1.14],[7.8,1.02],[9.4,1.08]])};
 const tip=lerp(v,2.2,2.5,0,1,back)-lerp(v,3.2,3.5),wh=v>3.8&&v<5.25?.65+.35*Math.sin(v*28):0,dir=kf(v,[[5.4,-1],[5.55,1],[6.0,1],[6.15,-1]]),cl=lerp(v,6.45,6.9,0,1,inC)-lerp(v,7.0,7.35),sw=v>6.4&&v<7.36,rec=lerp(v,6.92,7.05)-lerp(v,7.3,7.6),st=lerp(v,7.5,7.9),open=v>7.75,so=lerp(v,7.75,8.05,.05,1,back),sackAt:P=[678,1140];
 const One=(e:number,x0:number,bright:number)=>{const X=815+x0+rec*24,q:React.ComponentProps<typeof Sav>={t,x:X,dir,stride:e,lean:e?.28:.12-tip*.08+(sw?.28*cl:0)-rec*.14+st*.24+(v>5.4&&v<6.15?-.02:0),hip:505-st*245-rec*20,feet:st>.02?sit(st):undefined,rec:rec*.6,wh,full:1.2,sack:!sw&&!open,hN:sw?[700-cl*110,560+cl*30]:open?[700,1000]:null,hF:sw?[670-cl*110,630]:open?[664+Math.sin(v*11)*14,1250]:tip>.02?[X-150-(X-150-512)*tip,G-430-tip*170+Math.sin(v*5)*22*tip]:wh>0?[X-165,G-690]:null,oF:tip>.5?1:.6,head:st*16+(tip>.3?Math.sin(v*5)*5:0)};const bag=sw&&<SwSack x={kf(v,[[6.4,925],[6.9,600],[7.36,925]])} y={kf(v,[[6.4,530],[6.65,410],[6.9,650],[7.36,530]])} r={cl*64}/>;return <>{cl<.25&&bag}{e?<Sav {...q} bright={bright}/>:<Shade {...q} k={bright}/>}{cl>=.25&&bag}{open&&<><ellipse cx={sackAt[0]+120} cy={G+6} rx={170} ry={20} fill="#04050a" opacity={.5}/><Swallow id="p4" at={sackAt} mir o={so} s={.9} rot={Math.sin(v*9)*1.5}/></>}</>};
 const ent=lerp(v,0,1.6,430,0,lin),str=v<1.6&&u<R0?1:0,lit=lerp(v,1.7,2.2);
 const loopP=(q:number):P=>[500+185*Math.cos(q*6.283),1090+100*Math.sin(q*12.566)];
 return <Scene t={t} cam={cam} tint="#3a1c52" over={gl?<g>
   {Array.from({length:9},(_,i)=>{const j=Math.floor(u*22);return <rect key={i} x={0} y={rnd(j+i*9)*1920} width={1080} height={8+rnd(j+i)*46} fill={['#ff2b3d','#19e6ff','#fff'][i%3]} opacity={rew?.24:.15}/>})}{Array.from({length:64},(_,i)=><rect key={'s'+i} y={i*30+(u*90)%30} width={1080} height={5} fill={K} opacity={.2}/>)}
   {rew&&<g transform="translate(500,640)" opacity={Math.sin(u*20)>-.5?1:.35}>{[-1,1].map(k=><path key={k} d={`M${k*62-58},0 L${k*62+54},-66 V66Z`} fill="#fff" stroke={K} strokeWidth={14} strokeLinejoin="round"/>)}</g>}</g>:null}>
  <Spot t={t} kid={{up:kf(v,[[0,.6],[2,.9],[6.4,.6],[6.9,.1],[7.8,.8]])}}/>
  {v<1.7&&u<R0?<Sav t={t} x={815} dir={-1} lean={.1} full={1.2} head={-4} wide={lerp(v,1.0,1.3)*.6}/>:One(0,0,1)}
  <Mirror>{One(str,ent,u<R0?Math.max(.06,lit):1)}</Mirror>
  {/* two whistles meet halfway and neither gives in */}
  {!rew&&v<6.2&&<><Notes u={v} at={3.8} n={5} a={[640,470]} b={[520,560]} s={.62} arc={36}/><Mirror><Notes u={v} at={3.8} n={5} a={[640,470]} b={[520,560]} s={.62} arc={36}/></Mirror>{[4.5,4.9,5.3].map(a=><Burst key={a} u={v} at={a} p={[500,540]} d={.32}/>)}</>}
  {v>5.5&&v<6.1&&<>{[250,750].map(x=><Num key={x} x={x} y={330} s={1.3}>?</Num>)}</>}
  <Burst u={v} at={6.9} p={[500,760]} d={.45}/>
  {/* bones that never stop changing sacks */}
  {v>8.0&&<g opacity={lerp(v,8.0,8.25)}><path d={'M'+Array.from({length:49},(_,i)=>loopP(i/48).map(n=>n.toFixed(1)).join(',')).join(' L')+'Z'} fill="none" stroke="#ffcf6b" strokeWidth={26} opacity={.24+.1*Math.sin(v*12)}/>{Array.from({length:9},(_,i)=>{const p=loopP((v*.42+i/9)%1);return <g key={i} transform={`translate(${p[0]},${p[1]}) rotate(${v*340+i*50}) scale(.72)`}><Bone x={0} y={-30} r={0} l={60}/></g>})}</g>}
  {v>7.95&&u<R0&&<><Suck t={t} at={sackAt} a0={Math.PI}/><Mirror><Suck t={t} at={sackAt} a0={Math.PI}/></Mirror></>}</Scene>};

/* ------------------------------------------------ end card: two hats, one confused kid */
export const End:React.FC<{u:number;ep:any}>=({u,ep})=>{const t=u+56.4,cam:Cam={x:500,y:kf(u,[[0,972],[7,960]],lin),z:kf(u,[[0,.78],[7,.81]],lin)},lk=Math.sin(u*2.6)>0?1:-1,c=lerp(u,3.0,3.25,0,1,back),tp=Math.max(0,Math.sin(u*1.4)),one=<Sav t={t} x={805} dir={-1} lean={.06} full={1.1} head={-4-tp*4} wh={u>3.4&&u<4.4?.8:0}/>;
 return <><Scene t={t} cam={cam} tint="#3a1c52"><rect x={-600} y={2080} width={2300} height={500} fill="#07080f"/><g transform={`translate(888,${G+6})`}><Shrine t={t}/></g>{one}<Mirror>{one}</Mirror>
   <g transform={`translate(600,${G+20}) scale(-.86,.86)`}><ellipse cy={4} rx={86} ry={12} fill="#04050a" opacity={.5}/><Goat t={t} chew={1} look={lk*8}/></g><ellipse cx={450} cy={G+26} rx={80} ry={12} fill="#04050a" opacity={.5}/><g transform={`translate(450,${G-165}) scale(1.25)`}><Kid5 t={t} happy={.4} look={lk} blink={blinkAt(t,.8)} hN={[-30,50]} hF={[34,20]}/></g>
   {[0,1,2].map(i=><Num key={i} x={450+Math.cos(u*2.4+i*2.1)*88} y={1010+Math.sin(u*2.4+i*2.1)*18} s={.72}>?</Num>)}{u>3.4&&<><Notes u={u} at={3.4} n={3} a={[660,470]} b={[540,610]} s={.5} arc={20}/><Mirror><Notes u={u} at={3.4} n={3} a={[660,470]} b={[540,610]} s={.5} arc={20}/></Mirror></>}</Scene>
  <At y={296} s={lerp(u,.2,.45,0,1,back)}><div style={{width:800,background:'#0b0b14e6',border:'7px solid #ffc53d',borderRadius:26,padding:'14px 26px'}}><div style={txt(46,'#ffc53d',0)}>Leaderboard</div><div style={{display:'grid',gridTemplateColumns:'1.25fr 1fr',gap:'8px 34px',marginTop:8}}>{ep.table.map(([f,n,v]:any,i:number)=><div key={f} style={{display:'flex',alignItems:'center',gap:12}}><Img src={staticFile(`flags/${f}.svg`)} style={{height:36,borderRadius:5}}/><span style={txt(42,'#fff',0)}>{n}</span><span style={{...txt(42,'#7dff9d',0),marginLeft:'auto'}}>{v} {v===1?'pt':'pts'}</span></div>)}</div></div></At>
  <Stamp t={u} at={.6} out={99} y={1306} size={58} c="#5b2a9a" a="Who is the original?"/>
  <At y={1392} s={lerp(u,1.6,1.85,0,1,back)}><span style={txt(49,'#ffcf6b',10)}>Left or right? Comment to decide part 2</span></At>
  <At y={1466} s={c*(1+.025*Math.sin(u*8))}><div style={txt(80,'#fff',16)}>Comment <span style={{color:'#ff9326'}}>your country</span></div></At>
  <At y={1530} o={lerp(u,3.0,3.3)}><span style={txt(26,'#cdd3e2',5)}>Ep. 05 · random draw · seed {ep.seed}</span></At></>};
