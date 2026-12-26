import React from 'react';
import {Easing,Img,staticFile} from 'remotion';
import {K,kf,lerp,back,rnd,P} from './util';
import {blinkAt,txt,At,Stamp} from './ui';
import {Bone,Hand} from './rigs';
import {Krampus} from './rigs2';
import {Sav,sit,Swallow,Pull,Suck,Rings,Note,Burst,Num,win,Sh,G,Chain} from './scenes';
import {Skinwalker} from './cast2';
import {Kid5} from './cast5';
import {Birch} from './ep08';
import {Gumiho,Bead,Tail,Mothman,MothFace,Xray} from './cast10';
import {Backdrop,Front,Shrine,Defs,Layer,Cam} from './arena';
const lin=(x:number)=>x,inQ=Easing.in(Easing.quad),outQ=Easing.out(Easing.quad);
const O={stroke:K,strokeWidth:8,strokeLinejoin:'round' as const,strokeLinecap:'round' as const};
const Scene:React.FC<{t:number;cam:Cam;children:any;over?:any;tint?:string;front?:boolean;dark?:number}>=({t,cam,children,over,tint='#1d2b52',front=true,dark=0})=><svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0}}><Defs/><Backdrop t={t} cam={cam}/><Layer cam={cam} d={1}><rect x={-900} y={2080} width={2900} height={700} fill="#07080f"/>{dark>0&&<rect x={-1500} y={-1500} width={4200} height={5000} fill="#05050c" opacity={dark}/>}{children}</Layer>{front&&<Front t={t} cam={cam}/>}<rect width={1080} height={1920} fill={tint} opacity={.14}/><rect width={1080} height={1920} fill="url(#vig)"/>{over}</svg>;
type KQ=Omit<React.ComponentProps<typeof Kid5>,'t'>;
const Spot:React.FC<{t:number;kid?:KQ|null;x?:number}>=({t,kid,x=-92})=><g transform={`translate(888,${G+6})`}>{kid!==null&&<><ellipse cx={x+4} cy={0} rx={62} ry={11} fill="#04050a" opacity={.5}/><g transform={`translate(${x},-152)`}><Kid5 t={t} blink={blinkAt(t,.8)} {...kid}/></g></>}<Shrine t={t}/></g>;
const Dust:React.FC<{u:number;at:number;x:number;y?:number;s?:number}>=({u,at,x,y=G,s=1})=>{const p=(u-at)/.5;return p<0||p>1?null:<>{[-1,1].map(q=>[0,1,2].map(i=><ellipse key={q+'-'+i} cx={x+q*(60+i*24+p*(90+i*40))*s} cy={y+4-p*30-i*4} rx={(20+p*40)*s} ry={(12+p*20)*s} fill="#8b8290" opacity={.55*(1-p)}/>))}</>};
const steps=(kx:number,k:number,u:number,d=-1)=>k>0&&[0,1,2].map(i=>{const a=(u*2.6+i*.33)%1;return <ellipse key={i} cx={kx+d*(60+a*70)} cy={G-a*30} rx={20+a*44} ry={12+a*20} fill="#8b8290" opacity={.4*(1-a)}/>});
const wind=(u:number)=>.65+.35*Math.sin(u*28);
/* the second Krampus: same beast, a head and a half taller, ash grey */
const Big:React.FC<React.ComponentProps<typeof Krampus>&{x:number;s:number;d?:number}>=({x,s,d=1,...q})=><g style={{filter:'saturate(.62) brightness(1.12) hue-rotate(-14deg)'}} transform={`translate(${x},${G}) scale(${s*d},${s})`}><Krampus {...q}/></g>;

/* ------------------------------------------------ setup: four shadows on the road. Count them again */
export const Setup:React.FC<{u:number}>=({u})=>{const t=u+8.4,cam:Cam={x:kf(u,[[0,810],[.55,800],[1.2,430],[2.5,430],[3.0,470],[4.6,520]]),y:kf(u,[[0,1190],[.55,1180],[1.2,930],[2.5,920],[3.0,840],[4.6,800]]),z:kf(u,[[0,1.8],[.55,1.66],[1.2,1.0],[2.5,1.05],[3.0,1.12],[4.6,1.26]])};
 const m=(1-lerp(u,.3,2.3,0,1,outQ))*-330,wk=u<2.2?1:0,eye=lerp(u,2.75,2.9),up=lerp(u,3.15,3.7,0,1,back),jump=(i:number)=>u>3.05?Math.sin(lerp(u,3.05+i*.05,3.4+i*.05,0,1,lin)*Math.PI)*46:0,turn=u>3.1;
 const sh=(o:number)=>({filter:`brightness(${o})`});const X=[60,235,430,650];const n=[1.15,1.42,1.69,1.96];
 return <Scene t={t} cam={cam}>
  <g style={sh(.55)} transform={`translate(${X[0]+m},${G-44-jump(0)}) scale(.86)`}><Krampus t={t+.5} walk={wk} lean={.1} hN={[170,-400]} hF={[240,-460]} head={turn?-14:2} gN={.7}/></g>
  <g style={sh(.62)} transform={`translate(${X[1]+m},${G-34-jump(1)}) scale(.84)`}><Krampus t={t} walk={wk} lean={.1} hN={[170,-420]} hF={[240,-440]} head={turn?-14:2} blink={blinkAt(t,.3)} gN={.7}/></g>
  <Chain n={9} pts={[[X[0]+m+70,G-330-jump(0)],[(X[0]+X[1])/2+m+50,G-170+Math.sin(u*9)*12],[X[1]+m+30,G-320-jump(1)]]}/>
  {/* the fifth one, at the back of the line, taller than everybody */}
  <Sav t={t} x={480+m} dir={turn?-1:1} g={.8+.2*up} lean={.3-.2*up} hip={330+175*up} stride={wk*.55} full={.35} head={14*(1-up)} closed={eye<1?1-eye:undefined} bright={.13+.87*lerp(u,2.8,3.5)} hF={up>.6?[400,G-760]:undefined} oF={.95}/>
  {eye>0&&u<3.4&&<g opacity={eye*(1-lerp(u,3.0,3.4))}><circle cx={540} cy={650} r={120} fill="#ff9d2e" opacity={.2}/></g>}
  <g style={sh(.7)} transform={`translate(${X[2]+m-20},${G-10-jump(2)}) scale(.92)`}><Skinwalker t={t} walk={wk} lean={.14} hN={[150,-300]} hF={[200,-360]} head={turn?-10:Math.sin(u*7)*4} blink={blinkAt(t,.2)}/></g>
  <g style={sh(.88)} transform={`translate(${X[3]+m-20},${G+22-jump(3)}) scale(.94)`}><ellipse cy={2} rx={150} ry={18} fill="#04050a" opacity={.5}/><Gumiho t={t} glide={wk} lean={.06} hN={[110,-360]} hF={[160,-400]} head={turn?-8:0} tails={.8} face={{fang:turn?.9:0,look:turn?-1:0,blink:blinkAt(t,.4)}}/></g>
  <g transform={`translate(${X[3]+m+122},${G+22-jump(3)-392})`}><Bead t={t} s={.5}/></g>
  <Spot t={t} kid={{up:kf(u,[[0,.6],[.4,1],[3.2,.9],[3.7,1.1]]),look:-1,happy:lerp(u,3.6,3.9)}}/>
  {/* counting the shadows */}
  {[0,1,2,3].map(i=>u>n[i]&&u<2.75?<Num key={i} x={[90,265,440,655][i]} y={[470,440,640,625][i]+Math.sin(u*6+i)*6} s={lerp(u,n[i],n[i]+.18,0,1.2,back)}>{i+1}</Num>:null)}
  {u>2.75&&<Num x={735} y={470+Math.sin(u*14)*4} s={lerp(u,2.75,2.95,0,1.75,back)} c="#ff4350">5?</Num>}
  <Burst u={u} at={3.5} p={[540,430]} d={.4}/></Scene>};

/* ------------------------------------------------ fight 1: a hundred harmless days start now */
export const F1:React.FC<{u:number}>=({u})=>{const t=u+13,d=7.8,W=win(u,d),done=u>=d;const cam:Cam={x:kf(u,[[0,330],[1.1,300],[2.2,320],[2.8,500],[4.2,520],[4.9,430],[6.2,440],[7.6,520],[8.3,520],[9.6,515]]),y:kf(u,[[0,900],[1.1,930],[2.2,930],[2.8,890],[4.2,870],[4.9,900],[6.2,920],[7.6,960],[8.3,880],[9.6,870]]),z:kf(u,[[0,1.05],[1.1,1.3],[2.2,1.36],[2.8,1.06],[4.2,1.14],[4.9,1.12],[6.2,1.2],[7.6,1.12],[8.3,1.0],[9.6,1.07]])};
 const reveal=lerp(u,1.0,1.7,0,1,back),gx=kf(u,[[0,60],[.9,215],[2.3,215],[2.65,350],[4.3,350],[5.0,250],[6.5,255],[7.5,430]]),lunge=lerp(u,2.35,2.65)-lerp(u,4.2,4.5),drain=u>2.65&&u<4.25,hope=lerp(u,4.75,5.05),give=lerp(u,5.55,6.15),yk=lerp(u,7.35,d-.02,0,1,inQ),sx=790,rec=lerp(u,2.6,2.75)-lerp(u,4.25,4.6);
 const sackOn=u<6.2||done,at:P=[590,1130],so=lerp(u,6.2,6.6,.05,1,back),st=lerp(u,6.0,6.4)-lerp(u,d,d+.45);
 const hF:P=lunge>.4?[250,-400]:hope>.4&&give<1?[190+give*30,-430]:[150,-385],bead0:P=[gx+hF[0]+34,G+hF[1]-24],held:P=[sx-168-50*st,G-600+175*st],bk=lerp(u,5.6,6.2,0,1,lin),bp:P=give<=0?bead0:[bead0[0]+(held[0]-bead0[0])*bk,bead0[1]+(held[1]-bead0[1])*bk-Math.sin(bk*Math.PI)*120];
 const day=Math.min(1,lerp(u,4.35,4.55,0,1,back))*(1-lerp(u,6.0,6.2));
 const Gu=<g transform={`translate(${gx},${G}) scale(1.12)`}><Gumiho t={t} glide={u<.9||yk>0||u>6.5?1:0} lean={.02+lunge*.2-hope*.03+(u>6.5?.1:0)} tails={.12+.88*reveal-(u>6.7?lerp(u,6.7,7.2)*.6:0)} claw={lunge>.3?.95:.5} hN={lunge>.3?[230,-470+Math.sin(u*20)*6]:hope>.5?[70,-400]:[96,-372]} hF={hF} head={lunge*4+(u>.95&&u<2.3?Math.sin(u*5)*3:0)-hope*8} face={{fang:u>1.0&&u<4.6?Math.min(1,reveal):0,hope:hope,blink:blinkAt(t,.4)}}/></g>;
 return <Scene t={t} cam={cam} tint="#5a1a3a">
  <Spot t={t} kid={{up:kf(u,[[0,.7],[2.6,.3],[5,.9],[8.2,.9],[8.6,1.1]]),look:-1,happy:lerp(u,5.2,5.5)}} x={104}/>
  {!done&&<Sh x={gx} w={170*(1-yk)}/>}
  <Sav t={t} x={sx+rec*18+st*30} dir={-1} lean={.1-rec*.22+(drain?Math.sin(u*30)*.012:0)+st*.2-(done?.1*W.up:0)} hip={505-(drain?70:0)*rec-st*235} feet={st>.02?sit(st):undefined} rec={rec*.75} sack={sackOn} full={done?.55:.15} kick={done?W.kick:undefined} swing={done?W.sw:0} hN={sackOn?null:[675,1000]} hF={u>4.35&&u<6.2?(u<5.5?[548,628]:[held[0],held[1]+30]):!sackOn?[bp[0]+20,bp[1]+26]:done?[sx-150,G-560-W.up*40]:null} oF={u>4.35?.3:.9} head={u>4.4&&u<6?5:st*10}/>
  {/* she drinks his strength through the bead */}
  {drain&&[0,1,2].map(i=><path key={i} d={`M700,${760+i*50} C${640},${640+i*70+Math.sin(u*9+i)*40} ${640},${900-i*30+Math.sin(u*8+i)*40} ${bead0[0]},${bead0[1]}`} stroke={i%2?'#d8ffff':'#58d6ea'} strokeWidth={12-i*2} fill="none" strokeLinecap="round" strokeDasharray="60 34" strokeDashoffset={u*560} opacity={.85*Math.min(1,(u-2.65)*5)*(1-lerp(u,4.0,4.25))}/>)}
  {!done&&yk<=0&&Gu}
  {!sackOn&&<><ellipse cx={at[0]+120} cy={G+6} rx={170} ry={20} fill="#04050a" opacity={.5}/><Swallow id="gu" at={at} mir o={so} s={.96} rot={Math.sin(u*9)*1.5}>{yk>0&&<Pull from={[430,G-280]} to={[at[0]+90,at[1]]} k={yk} spin={24}>{Gu}</Pull>}</Swallow></>}
  <g transform={`translate(${done?sx-168:bp[0]},${done?G-600-W.up*40:bp[1]})`}><Bead t={t} s={(drain?.95+.1*Math.sin(u*16):.72)+(done?.1:0)} k={drain?1.5:1}/></g>
  {/* his answer: a calendar of bones */}
  {day>0&&<g transform={`translate(502,${520+Math.sin(u*4)*6}) scale(${day*.92})`}><path d="M-128,-104 H128 L118,100 L60,90 L10,104 L-50,90 L-122,98Z" fill="#e8d6a8" {...O}/><path d="M-128,-104 H128 L126,-50 H-126Z" fill="#8e1f28" {...O} strokeWidth={6}/><text y={-62} fontFamily="Anton" fontSize={40} fill="#ffe3a0" textAnchor="middle">HARM NOBODY</text><text y={64} fontFamily="Anton" fontSize={104} fill={K} textAnchor="middle">100</text><text y={90} fontFamily="Anton" fontSize={24} fill="#5a3a20" textAnchor="middle">DAYS</text></g>}
  {hope>.3&&u<7&&[0,1,2,3].map(i=>{const q=Math.max(0,Math.sin(u*6+i*1.6));return <path key={i} transform={`translate(${gx+[-60,150,40,210][i]},${[640,560,540,690][i]}) scale(${q*1.5})`} d="M0,-20 L5,-5 L20,0 L5,5 L0,20 L-5,5 L-20,0 L-5,-5Z" fill="#fff6c8" stroke={K} strokeWidth={3}/>})}
  <Burst u={u} at={1.05} p={[230,880]} d={.45}/><Burst u={u} at={2.66} p={[650,790]}/><Burst u={u} at={6.18} p={held} d={.4}/>
  {u>7.3&&!done&&<Suck t={t} at={at} a0={Math.PI}/>}
  {done&&<Num x={455} y={600+Math.sin(u*6)*6} s={lerp(u,d+.35,d+.55,0,1.25,back)}>DAY 1</Num>}</Scene>};

/* ------------------------------------------------ fight 2: two kids, one set of bones too many */
export const F2:React.FC<{u:number}>=({u})=>{const t=u+22.6,d=7.2,W=win(u,d),done=u>=d;const cam:Cam={x:kf(u,[[0,620],[1.0,640],[1.8,720],[2.6,730],[3.3,600],[4.2,600],[5.4,605],[6.0,580],[7.1,520],[7.7,520],[9,510]]),y:kf(u,[[0,890],[1.0,930],[1.8,1090],[2.6,1090],[3.3,900],[4.2,1085],[5.4,1085],[6.0,960],[7.1,960],[7.7,880],[9,870]]),z:kf(u,[[0,1.0],[1.0,1.08],[1.8,1.7],[2.6,1.76],[3.3,1.04],[4.2,1.28],[5.4,1.31],[6.0,1.1],[7.1,1.12],[7.7,1.0],[9,1.07]])};
 const sx=235,fx=585,rx=838,S=1.42,fy=G-152*S,morph=u>1.15&&u<5.72,f1=Math.max(0,1-Math.abs(u-1.15)/.24),f2=Math.max(0,1-Math.abs(u-5.72)/.22),fl=Math.max(f1,f2),kx=kf(u,[[0,250],[1.0,fx],[5.72,fx],[6.05,655]],lin),bite=lerp(u,2.55,2.95)-lerp(u,3.4,3.6),xr=lerp(u,3.75,4.0,0,1,back)*(1-lerp(u,5.4,5.6)),n=u<4.0?0:Math.floor(lerp(u,4.0,4.7,0,270,lin)),over=u>4.7?Math.floor(lerp(u,4.7,5.2,0,13,lin)):0,yk=lerp(u,6.75,d-.02,0,1,inQ),tail=lerp(u,5.35,5.6,0,1,back);
 const sackOn=u<5.75||done,at:P=[420,1130],so=lerp(u,5.75,6.1,.05,1,back),st=lerp(u,3.35,3.75)-lerp(u,d,d+.45);
 const Sk=<g transform={`translate(${kx},${G}) scale(${u<1?1.02:-1.02},1.02)`}><Skinwalker t={t} walk={u<1?1:0} lean={u<1?.2:-.12} hN={u<1?[170,-330]:[140+Math.sin(u*40)*4,-450]} hF={u<1?[230,-380]:[190,-460]} head={u<1?4:-8} off={u<1?0:1} scared={u>5?1:0} jaw={u>5?.6:.2} blink={blinkAt(t,.2)}/></g>;
 const kid=(x:number,fake:boolean)=>{const hop=Math.abs(Math.sin(u*(fake?5:0)))*6;return <g><ellipse cx={x} cy={G+8} rx={92} ry={14} fill="#04050a" opacity={.5}/><g transform={`translate(${x},${fy+4-hop}) scale(${S})`}>
  {fake&&<g opacity={.999}><g transform={`translate(34,112) rotate(${-30+Math.sin(u*(tail>0?16:7))*12})`}>{(tail>0||u>1.9)&&<path transform={`scale(${tail>0?.5+tail*.6:.34})`} d="M0,-14 C60,-40 120,-20 150,-74 C166,-20 130,40 60,34 Q20,34 0,18Z" fill="#6d6573" {...O}/>}</g></g>}
  <Kid5 t={t} up={1} look={-1} happy={fake?1:lerp(u,7.4,7.6)} blink={fake?0:blinkAt(t,.8)} hN={fake&&bite>0?[-96,20+Math.sin(u*18)*5]:undefined} hF={fake?undefined:[44,30]}/>
  {fake&&<><g transform="translate(-5,0)">{[-20,16].map(x=><g key={x}><ellipse cx={x+4} cy={-6} rx={12} ry={14} fill="#c6ff6a" stroke={K} strokeWidth={5}/><ellipse cx={x} cy={-6} rx={3} ry={10} fill={K}/></g>)}</g><path d={`M-36,14 Q0,${30+bite*14} 36,14 Q${32},${36+bite*34} 0,${38+bite*36} Q-32,${36+bite*34} -36,14Z`} fill="#4c1420" {...O} strokeWidth={6}/><path d="M-30,18 l6,12 l7,-9 l6,12 l8,-10 l6,11 l8,-12 l6,10 l9,-15" fill="#fff3d6" stroke={K} strokeWidth={3} strokeLinejoin="round"/></>}</g></g>};
 return <Scene t={t} cam={cam} tint="#1c4a3a">
  <Spot t={t} kid={null}/>
  {u>=.0&&kid(rx-(u<.9?0:0),false)}
  {steps(kx,u<1?1:0,u)}{!morph&&!done&&<Sh x={kx} w={130*(1-yk)}/>}
  <Sav t={t} x={sx-55*st} dir={1} lean={.1+(u>2.4&&u<3.5?.12:0)+st*.22-(done?.1*W.up:0)} hip={505-st*235} feet={st>.02?sit(st):undefined} sack={sackOn} full={done?.8:.55} kick={done?W.kick:undefined} swing={done?W.sw:0} hN={sackOn?null:[345,1000]} hF={u>3.4&&u<5.6?[sx+190+Math.sin(u*7)*24,G-480+Math.sin(u*14)*24]:done&&W.tip>0?[sx+120*W.tip+10,G-420-W.tip*510]:u>1.6&&u<3.4?[sx+210,G-330+(u>2.4?70:0)]:null} oF={done&&W.tip>.5?.1:u>3.4&&u<5.6?.35:.8} wide={bite>.3?.5:0} head={kf(u,[[1.4,0],[1.8,10],[2.2,16],[2.8,8],[3.6,10],[5.6,4]])+(u>1.5&&u<2.6?Math.sin(u*8)*5:0)}/>
  {!morph&&!done&&yk<=0&&Sk}
  {morph&&kid(fx,true)}
  {fl>0&&<g>{Array.from({length:12},(_,i)=>{const a=i*.5236+u*3;return <path key={i} d={`M${fx},1100 L${fx+Math.cos(a)*400*fl},${1100+Math.sin(a)*440*fl} L${fx+Math.cos(a+.2)*350*fl},${1100+Math.sin(a+.2)*390*fl}Z`} fill={i%2?'#c6ff6a':'#fff'} opacity={.85}/>})}<ellipse cx={fx} cy={1100} rx={190*fl} ry={300*fl} fill="#f4ffd9"/></g>}
  {!sackOn&&<><ellipse cx={at[0]-120} cy={G+6} rx={170} ry={20} fill="#04050a" opacity={.5}/><Swallow id="sk" at={at} o={so} s={.96} rot={Math.sin(u*9)*1.5}>{yk>0&&<Pull from={[kx,G-280]} to={[at[0]-90,at[1]]} k={yk} spin={-40}>{Sk}</Pull>}</Swallow></>}
  {/* which one? */}
  {u>1.7&&u<3.4&&[fx,rx].map((x,i)=><Num key={i} x={x} y={fy-150+Math.sin(u*7+i*2)*8} s={lerp(u,1.7+i*.12,1.9+i*.12,0,1.15,back)}>?</Num>)}
  {xr>0&&<><g transform={`translate(${rx},${fy+2}) scale(${S*xr},${S*xr})`}><Xray t={t} n={1}/></g><g transform={`translate(${fx+20},${fy+2}) scale(${S*xr},${S*xr})`}><Xray t={t+.6} fake n={over/13}/></g>
   <Num x={rx} y={fy-200} s={1.0} c="#9ff2ff">{n}</Num><Num x={fx-60} y={fy-200} s={over?1.0+.25*Math.abs(Math.sin(u*18)):1.0} c={over?'#ff4350':'#9ff2ff'}>{n+over}</Num></>}
  {u>2.6&&u<3.5&&<Num x={fx-150} y={fy-40} s={lerp(u,2.6,2.75,0,1.3,back)} c="#ff4350">!</Num>}
  <Burst u={u} at={5.5} p={[fx+120,1200]} d={.35}/>{u>6.7&&!done&&<Suck t={t} at={at} a0={0}/>}
  {done&&<Num x={rx} y={fy-150+Math.sin(u*6)*6} s={lerp(u,d+.4,d+.6,0,1.15,back)} c="#7dff9d">REAL</Num>}</Scene>};

/* ------------------------------------------------ fight 3: a claw goes in, a claw comes out */
export const F3:React.FC<{u:number}>=({u})=>{const t=u+31.6,d=6.2,W=win(u,d),done=u>=d;const cam:Cam={x:kf(u,[[0,250],[1.1,330],[1.9,540],[2.6,540],[3.4,470],[4.4,500],[5.4,510],[6.1,520],[6.7,540],[8,500]]),y:kf(u,[[0,840],[1.1,850],[1.9,790],[2.6,830],[3.4,900],[4.4,900],[5.4,905],[6.1,900],[6.7,880],[8,900]]),z:kf(u,[[0,1.12],[1.1,1.04],[1.9,1.12],[2.6,1.06],[3.4,1.14],[4.4,1.16],[5.4,1.2],[6.1,1.1],[6.7,1.0],[8,1.02]])};
 const kx=kf(u,[[0,-190],[1.1,270],[1.7,360],[2.7,350],[3.3,300],[5.75,310]],lin),wk=u<1.1?1:0,hit=1.86,strike=lerp(u,1.35,1.62)-lerp(u,1.68,hit,0,1.6,inQ)+lerp(u,2.05,2.5,0,.6),rec=lerp(u,hit-.03,hit+.1)-lerp(u,2.4,2.8),st=lerp(u,2.6,3.0)-lerp(u,3.5,3.9),X=835,sackOn=u<2.75||done,so=lerp(u,2.75,3.1,.05,1,back),at:P=[590,1130],reach=lerp(u,3.9,4.5),grab=lerp(u,4.75,4.95),yk=lerp(u,5.55,d-.02,0,1,inQ),shk=grab*(1-yk);
 const hN:P=u<1.1?[180,-540+Math.sin(u*9)*20]:u<2.6?[200+Math.max(0,-strike)*170-Math.max(0,strike)*130,-620-Math.max(0,strike)*150+Math.max(0,-strike)*60]:[120,-470],hF:P=reach>0?[232+reach*26,-420+reach*196]:[250,-440+Math.sin(u*6)*16];
 const Kr=<g transform={`translate(${kx+Math.sin(u*46)*7*shk},${G})`}><Krampus t={t} walk={wk} rods={u<.01} lean={kf(u,[[0,.12],[1.1,-.06],[1.6,-.18],[1.86,.24],[2.4,.04],[3.3,.06],[4.4,.3],[4.8,.3],[5.0,.1],[5.5,.42]])} hN={hN} hF={hF} head={kf(u,[[0,0],[1.6,-6],[1.9,8],[2.8,-4],[4.3,12],[4.8,12],[4.95,-16]])+Math.sin(t*3)*2} blink={blinkAt(t,.3)} gN={u<2.7?.1:.7}/></g>;
 const br:P=[kx+hN[0],G+hN[1]],drop=lerp(u,2.65,3.05,0,1,inQ),waist:P=[kx-60,G-300];
 const tailEnd:P=[-420,G-60],hang:P=[sxDone(X),G-560];
 return <Scene t={t} cam={cam} tint="#4a1a1a">
  <Spot t={t} kid={{up:kf(u,[[0,.6],[1.8,.2],[3.6,.9],[6.6,.9],[7.0,1.1]]),look:-1,happy:lerp(u,6.5,6.8)}} x={104}/>
  {steps(kx,wk,u)}{!done&&<Sh x={kx} w={150*(1-yk)}/>}
  {!done&&<Chain n={13} pts={[tailEnd,[(kx-420)/2,G+(u<1.1?-30:10)+Math.sin(u*8)*10],[waist[0]+(at[0]+60-waist[0])*yk,waist[1]+(at[1]-waist[1])*yk]]}/>}
  {done&&<Chain n={25} pts={[tailEnd,[kf(u,[[6.2,300],[6.6,420]]),G+110+Math.sin(u*9)*4],hang]}/>}
  <Sav t={t} x={X+rec*24+st*35} dir={-1} lean={.1-rec*.26+st*.2-(done?.08*W.up:0)} hip={505-st*200-rec*40} rec={rec*.9} feet={st>.02?sit(st*.6):undefined} sack={sackOn} full={done?1.15:.8} kick={done?W.kick:undefined} swing={done?W.sw:0} hF={u>2.65&&u<3.5?[690,1010]:done&&W.tip>0?[X-(120*W.tip+10),G-420-W.tip*510]:u>3.8&&u<5.6?[X-120,G-640]:null} hN={u>2.65&&u<3.4?[740,1000]:null} oF={done&&W.tip>.5?.1:.6} wh={u>3.95&&u<4.8?wind(u)*.8:0} head={u>4.9&&u<6.2?8+Math.sin(u*12)*2:0}/>
  {!sackOn&&<ellipse cx={at[0]+120} cy={G+6} rx={170} ry={20} fill="#04050a" opacity={.5}/>}
  {!sackOn&&<Swallow id="kr" at={at} mir o={so} s={1.04} rot={Math.sin(u*(grab?30:7))*(grab?2.6:1.2)}>
   {grab<=0&&u>3.5&&[[660,1080],[668,1190]].map(([x,y],i)=><g key={i} opacity={lerp(u,3.5+i*.2,3.7+i*.2)}><ellipse cx={x-46} cy={y} rx={11} ry={(9+i*2)*(1-blinkAt(t,i))+1} fill={i?'#ffd24a':'#c6ff6a'}/><ellipse cx={x-20} cy={y} rx={9} ry={(9+i*2)*(1-blinkAt(t,i))+1} fill={i?'#ffd24a':'#c6ff6a'}/></g>)}
   {yk>0&&<Pull from={[kx+90,G-420]} to={[at[0]+90,at[1]]} k={yk} spin={62}>{Kr}</Pull>}</Swallow>}
  {!done&&yk<=0&&Kr}
  {/* something reaches back: a fox tail and a coyote's hand */}
  {grab>0&&yk<.5&&<g opacity={1-yk*2}><g transform={`translate(${at[0]-6},${at[1]+50}) scale(${grab})`}><Tail a={-2.75+Math.sin(u*9)*.06} l={330} w={38} c={.75}/></g><path d={`M${at[0]},${at[1]-40} Q540,${at[1]-120} ${590-grab*56},${at[1]-68}`} stroke={K} strokeWidth={50} fill="none" strokeLinecap="round"/><path d={`M${at[0]},${at[1]-40} Q540,${at[1]-120} ${590-grab*56},${at[1]-68}`} stroke="#6b4c32" strokeWidth={34} fill="none" strokeLinecap="round"/><Hand p={[590-grab*64,at[1]-66]} ang={172} open={.35} c="#8b8390" s={1.15} len={54}/></g>}
  {u<2.65&&<><Birch p={br} r={u<1.1?20+Math.sin(u*9)*12:40-strike*70}/><Hand p={br} ang={-60} open={.05} c="#a0362a" s={1.2}/></>}{u>=2.65&&u<5.2&&<g opacity={1-lerp(u,4.8,5.2)}><Birch p={[br[0]*(1-drop)+(kx-40)*drop,(G-620)*(1-drop)+(G+36)*drop]} r={30+drop*62}/></g>}
  <Burst u={u} at={hit} p={[680,720]}/>{u>1.72&&u<1.98&&[0,1,2].map(i=><path key={i} d={`M${440+i*14},${360+i*50} q190,60 200,${260-i*30}`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={.7}/>)}
  <Burst u={u} at={4.8} p={[520,1080]} d={.4}/>{u>4.85&&u<5.7&&<Num x={kx+225} y={500} s={lerp(u,4.85,5,0,1.6,back)} c="#ff4350">!</Num>}
  {u>3.95&&u<5.2&&[0,1,2].map(i=>{const a=(u-3.95-i*.28)/1.1;return a<0||a>1?null:<Note key={i} i={i} x={X-110-a*130} y={500-Math.sin(a*3)*70} s={.5*(1-a*.4)} o={a>.8?(1-a)*5:1}/>})}
  {u>5.4&&!done&&<Suck t={t} at={at} a0={Math.PI}/>}
  {done&&u>6.7&&<Num x={250} y={G-150+Math.sin(u*9)*6} s={lerp(u,6.7,6.9,0,1.5,back)} c="#ff4350">?</Num>}</Scene>};
/* where the chain leaves the sack on his shoulder (he faces left, the sack hangs on the right) */
function sxDone(x:number){return x+100}

/* ------------------------------------------------ the fifth card, then the other end of the chain */
export const F4:React.FC<{u:number}>=({u})=>{const t=u+39.6,d=14.6,W=win(u,d),done=u>=d,m1=6.35;const cam:Cam={x:kf(u,[[0,480],[.5,470],[1.5,380],[2.3,440],[3.3,560],[4.1,540],[5.2,500],[6.3,540],[6.8,430],[7.5,300],[8.4,500],[9.8,500],[11.6,500],[12.4,500],[13.2,430],[14.5,430],[15.1,480],[16.8,480]]),y:kf(u,[[0,900],[.5,720],[1.5,800],[2.3,790],[3.3,760],[4.1,840],[5.2,870],[6.3,960],[6.8,1120],[7.5,1080],[8.4,810],[9.8,800],[11.6,830],[12.4,830],[13.2,840],[14.5,900],[15.1,870],[16.8,860]]),z:kf(u,[[0,1.0],[.5,1.2],[1.5,1.04],[2.3,1.14],[3.3,1.3],[4.1,1.06],[5.2,1.04],[6.3,1.16],[6.8,1.4],[7.5,1.4],[8.4,.8],[9.8,.84],[11.6,.88],[12.4,.86],[13.2,.86],[14.5,.94],[15.1,1.0],[16.8,1.07]])};
 /* part one: Mothman */
 const dark=lerp(u,.02,.3)*(1-lerp(u,1.25,1.7))*.93,come=lerp(u,.9,1.55),hyp=lerp(u,2.0,2.4)-lerp(u,3.9,4.1),lit=lerp(u,4.0,4.25),hov=Math.sin(u*4)*16;
 const orb=(a:number):P=>[430+Math.cos(a)*170,760+Math.sin(a)*120],bA=kf(u,[[4.0,-.2],[5.5,-5.0]],lin);
 const hand:P=[640,740],bead:P=u<4.3?hand:u<5.4?(()=>{const k=lerp(u,4.3,4.6),o=orb(bA);return [hand[0]+(o[0]-hand[0])*k,hand[1]+(o[1]-hand[1])*k] as P})():(()=>{const k=lerp(u,5.4,5.95,0,1,inQ),o=orb(bA);return [o[0]+(700-o[0])*k,o[1]+(1130-o[1])*k-Math.sin(k*3.14)*90] as P})();
 const mo:P=u<4.3?[290+Math.sin(u*2.2)*14,kf(u,[[.9,-300],[1.55,800]],outQ)+hov]:u<5.55?(()=>{const k=lerp(u,4.3,4.75),o=orb(bA+.9);return [290+(o[0]-90-290)*k,800+(o[1]+30-800)*k+hov*.4] as P})():(()=>{const o=orb(kf(5.55,[[4.0,-.2],[5.5,-5.0]],lin)+.9),k=lerp(u,5.55,6.0,0,1,inQ);return [o[0]-90+(470-o[0]+90)*k,o[1]+30+(1080-o[1]-30)*k] as P})();
 const mk=lerp(u,6.0,m1-.02,0,1,inQ),sat:P=[590,1130],sackA=u>4.75&&u<m1,soA=lerp(u,4.75,5.1,.05,1,back);
 const Mo=<g transform={`translate(${mo[0]},${mo[1]}) scale(1.06)`}><Mothman t={t} flap={u<1.6||u>4.3?1:.35} lean={u>5.55?.5:u>4.3?Math.sin(bA)*.16:.04} hN={u>4.3?[80,-170]:hyp>.2?[120,-150+Math.sin(u*7)*8]:undefined} hF={u>4.3?[170,-180]:hyp>.2?[190,-120+Math.sin(u*7+1)*8]:undefined} legs={u>4.3?.8:0} head={lit*8} face={{hyp:Math.max(0,hyp),perk:lit,look:u>4.3?Math.cos(bA):.4,blink:hyp>.1||lit>.2?0:blinkAt(t,.1)}}/></g>;
 /* part two: the chain, the giant, the tug of war */
 const Z=1.34,bx=kf(u,[[7.6,-420],[8.5,150],[9.5,160],[11.9,118],[12.35,80],[13.1,120]],lin),bw=u>7.6&&u<8.5?1:0,tug=lerp(u,9.5,9.9)*(u<12.3?1:0),slip=kf(u,[[9.8,835],[10.5,790],[11.0,785],[11.9,705],[12.3,690]]),fr=lerp(u,12.3,12.95,0,1,inQ),yk=lerp(u,13.05,d-.02,0,1,inQ),free=u>=12.3&&!done;
 const X=u<9.8?kf(u,[[9.3,812],[9.8,835]]):u<12.3?slip:done?640:700,heave=tug*Math.sin(u*7);
 const hN:P=u<9.5?[170,-470+Math.sin(u*6)*14]:u<12.3?[60-heave*40,-440]:[90-fr*60,-500],hF:P=u<9.5?[250,-520+Math.sin(u*5)*16]:u<12.3?[168-heave*40,-415]:[190,-560];
 const kh:P=[bx+hF[0]*Z,G+hF[1]*Z];
 const mouth:P=free?[kf(u,[[12.3,500],[13.0,430],[13.4,400],[d,430]]),kf(u,[[12.3,900],[12.65,700],[13.0,860],[13.4,900],[d-.05,1080]])]:[X-190,935];
 const ss=free?kf(u,[[12.3,.95],[13.1,2.35],[13.9,2.35],[d-.03,1.15]]):.95;
 const Kr=<Big x={bx} s={Z} t={t} walk={bw} rods={u<12.3} lean={u<9.5?kf(u,[[8.4,.12],[8.8,-.04],[9.4,.04]]):u<12.3?-.14-heave*.1:kf(u,[[12.3,-.26],[12.9,-.34],[13.2,-.1]])} hN={hN} hF={hF} head={u<12.3?-4+Math.sin(u*9)*3:-14} blink={blinkAt(t,.3)} gN={u<9.5?.7:.05}/>;
 const cEnd:P=u<m1+.01?[935,G-560]:u<9.6?[X+100,G-560]:[mouth[0]+30,mouth[1]];
 const jerk=u>6.5&&u<7.6?Math.abs(Math.sin(u*17))*70*lerp(u,6.5,7.2):0;
 return <Scene t={t} cam={cam} tint={u<6.5?'#5a0f1c':'#3a1c52'} dark={0} over={<>{u<.95&&<rect width={1080} height={1920} fill="#fff" opacity={(u%.24<.05?.14:0)*(1-u)}/>}</>}>
  <Spot t={t} kid={{up:kf(u,[[0,.7],[.5,.1],[4.2,.9],[6.4,.8],[7.6,.1],[12.4,.7],[14.8,.9],[15.2,1.1]]),look:-1,happy:u<7?lerp(u,4.4,4.8)*(1-lerp(u,6.6,6.8)):lerp(u,14.7,15)}} x={104}/>
  {/* the chain of the last fight still hangs out of the sack */}
  {u<9.6&&!sackA&&<Chain n={25} pts={[u<7.6?[-420,G-60]:[bx+hN[0]*Z,G+hN[1]*Z],[kf(u,[[0,420],[7.2,420],[8.5,480]]),G+110-jerk*1.6-kf(u,[[7.5,0],[8.4,60],[9.3,40],[9.6,-120]])],cEnd]}/>}
  {sackA&&<Chain n={19} pts={[[-420,G-60],[200,G+60],[560,G+16]]}/>}
  {bw>0&&steps(bx,1,u)}{u>7.6&&!done&&<Sh x={bx} w={230*(1-yk)}/>}
  {!free&&u>=7.6&&!done&&Kr}
  {/* he holds on with both heels in the dirt */}
  {tug>0&&[0,1].map(i=><path key={i} d={`M${860+i*30},${G+8+i*14} H${Math.min(850,X+20)+i*30}`} stroke="#1a1c24" strokeWidth={16} strokeLinecap="round"/>)}
  <Sav t={t} x={X} dir={-1} lean={u<7?.08-hyp*.1:u<9.5?.1-lerp(u,8.3,8.6)*.14:u<12.3?-.34-heave*.05:done?.1-.12*W.up:kf(u,[[12.3,-.2],[12.6,.02],[14,.06]])} hip={u<9.5?505-(sackA?lerp(u,4.9,5.2)*90:0):u<12.3?430:505} feet={u>9.7&&u<12.3?[[60,0],[190,-6]]:undefined} rec={u<7?hyp*.35:u>8.3&&u<9.2?.8*(lerp(u,8.3,8.5)-lerp(u,8.9,9.2)):0}
   sack={!(sackA||(u>9.6&&!done))} full={done?1.75:u<m1?1.15:1.35} kick={done?W.kick:u>m1&&u<8?Math.sin(u*28)*.7:undefined} swing={done?W.sw:jerk>10?Math.sin(u*30)*7:0}
   hN={sackA?[675,1000]:tug>0||u>9.6&&u<12.3?[X-96,985]:null} hF={u>3.9&&u<4.35?[hand[0]+20,hand[1]+30]:sackA?[640,900]:u>9.6&&u<12.3?[X-150,880]:free?[X-150,G-650]:hyp>.2?[X-190,G-420+Math.sin(u*5)*16]:done&&W.tip>0?[X-(120*W.tip+10),G-420-W.tip*510]:null} oF={free?1:u>3.9&&u<4.35?.4:done&&W.tip>.5?.1:.35} wide={hyp>.2?1:u>8.4&&u<9.3?.8:0} head={hyp>.2?Math.sin(u*3)*9:free?-6:0} bright={1-dark*.8}/>
  {/* Mothman over everything, then into the light */}
  {dark>0&&<rect x={-1500} y={-1500} width={4200} height={5000} fill="#05050c" opacity={dark}/>}
  {u>.3&&u<1.2&&<g transform={`translate(${430},${560+Math.sin(u*9)*6}) scale(${lerp(u,.3,.9,.6,1.25)})`} opacity={lerp(u,.3,.45)*(1-lerp(u,1.0,1.2))}>{[230,190,150,115,85].map(q=><circle key={q} r={q} fill="#ff2430" opacity={.05}/>)}{[[-52,52],[62,42]].map(([x,r],i)=><g key={i}><ellipse cx={x} rx={r} ry={r*1.05*(u>.62&&u<.7?.1:1)} fill="#e0142a"/><ellipse cx={x} rx={r*.62} ry={r*.66*(u>.62&&u<.7?.1:1)} fill="#ff5a48"/><circle cx={x} r={u>.62&&u<.7?0:r*.3} fill="#ffd9a0"/></g>)}</g>}
  {u>.9&&u<6.0&&Mo}
  {hyp>.05&&<Rings u={u} from={2.1} to={3.9} at={[360,600]} d={[330,-150]} c="#ff4350" every={.26} big={150}/>}
  {sackA&&<><ellipse cx={sat[0]+120} cy={G+6} rx={170} ry={20} fill="#04050a" opacity={.5}/><Swallow id="mo" at={sat} mir o={soA} s={1.0} rot={Math.sin(u*9)*1.5}>{u>5.75&&<g transform={`translate(${Math.min(bead[0],690)},${bead[1]})`}><Bead t={t} s={1} k={1.4}/></g>}{u>=6.0&&<Pull from={[470,1080]} to={[sat[0]+90,sat[1]]} k={mk} spin={80}>{Mo}</Pull>}</Swallow></>}
  {u>3.95&&u<5.78&&<g transform={`translate(${bead[0]},${bead[1]})`}><Bead t={t} s={lerp(u,3.95,4.15,.2,1.1,back)} k={1.5}/></g>}
  {u>4.7&&u<5.6&&[0,1,2].map(i=>{const o=orb(bA+.4+i*.22);return <circle key={i} cx={o[0]} cy={o[1]} r={13-i*3} fill="#d8ffff" opacity={.7-i*.2}/>})}
  <Burst u={u} at={4.08} p={hand} d={.4}/><Burst u={u} at={1.5} p={[300,800]} d={.35}/><Burst u={u} at={m1} p={[640,1100]} d={.5}/>
  {u>5.9&&u<m1&&<Suck t={t} at={sat} a0={Math.PI}/>}
  {/* tug of war: taut chain, the sack in his arms */}
  {u>=9.6&&u<12.3&&<><Swallow id="tg" at={mouth} mir o={.55} s={.8} rot={6+Math.sin(u*20)*2}/><Chain n={Math.max(4,Math.round((mouth[0]-kh[0])/34)+1)} pts={[kh,[(kh[0]+mouth[0])/2,(kh[1]+mouth[1])/2+18+Math.sin(u*40)*6],[mouth[0]+20,mouth[1]]]}/><Hand p={[X-96,985]} ang={190} open={.1} c="#a99775" s={1.1}/><g style={{filter:'saturate(.62) brightness(1.12) hue-rotate(-14deg)'}}><Hand p={kh} ang={10} open={.05} c="#6e241d" s={1.6}/></g></>}
  {tug>0&&u<12.3&&[0,1,2,3].map(i=>{const a=(u*2.4+i*.25)%1;return <ellipse key={i} cx={X-30+a*110} cy={G-a*50} rx={16+a*40} ry={10+a*24} fill="#8b8290" opacity={.55*(1-a)}/>})}
  {tug>0&&[0,1,2].map(i=>{const p=(u*1.3+i/3)%1;return <path key={i} d="M0,-16 q-9,16 0,22 q9,-6 0,-22Z" transform={`translate(${X-20+i*44},${400+p*110}) scale(1.6)`} fill="#8fe2ff" stroke={K} strokeWidth={4} opacity={1-p}/>})}
  {/* he lets go. The giant pulls the whole sack over himself */}
  {free&&<Swallow id="bg" at={mouth} mir o={lerp(u,12.3,12.6,.55,1,back)} s={ss} rot={kf(u,[[12.3,6],[12.8,-26],[13.2,8],[14.5,0]])+(u>13?Math.sin(u*34)*2:0)}>{yk<=0?Kr:<Pull from={[bx+60,G-620]} to={[mouth[0]+130,mouth[1]]} k={yk} spin={30}>{Kr}</Pull>}</Swallow>}
  {free&&u<12.9&&[0,1,2,3].map(i=><path key={i} d={`M${mouth[0]+300+i*20},${mouth[1]-120+i*80} h190`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={.65*(1-fr)}/>)}
  <Burst u={u} at={12.3} p={[X-120,900]} d={.35}/><Burst u={u} at={12.98} p={[430,760]} d={.5}/>
  <Dust u={u} at={8.05} x={bx+60} s={1.6}/><Dust u={u} at={8.5} x={bx+40} s={2}/>
  {u>8.3&&u<8.73&&<Num x={X-10} y={190} s={lerp(u,8.3,8.42,0,1.7,back)} c="#ff4350">!</Num>}
  {u>12.55&&u<13.3&&<Num x={bx+330} y={215} s={lerp(u,12.55,12.7,0,2,back)} c="#ff4350">?</Num>}
  {u>13.4&&!done&&<Suck t={t} at={mouth} a0={Math.PI}/>}</Scene>};
/* names on screen for whoever watches without sound */
export const F4S:React.FC<{u:number}>=({u})=><><F4 u={u}/><Stamp t={u} at={1.6} out={3.9} x={385} y={352} size={50} c="#b3122b" a="Fifth card" b="Mothman, USA"/><Stamp t={u} at={6.45} out={7.5} y={352} size={52} c="#1f7a48" a="Fifth card: gone"/><Stamp t={u} at={8.75} out={10.4} x={640} y={352} size={50} c="#b3122b" a="Double spawn" b="big brother"/></>;

/* ------------------------------------------------ end card: five in one sack, and a lamp for the moth */
export const End:React.FC<{u:number;ep:any}>=({u,ep})=>{const t=u+56.4,cam:Cam={x:kf(u,[[0,500],[7,515]],lin),y:kf(u,[[0,840],[7,834]],lin),z:kf(u,[[0,.88],[7,.92]],lin)},k=Math.max(0,Math.sin(u*2.4))*Math.sin(u*19),c=lerp(u,3.0,3.25,0,1,back),ma=u*3.4,peek=(a:number)=>Math.max(0,Math.sin(u*1.5+a));
 return <><Scene t={t} cam={cam} tint="#3a1c52"><Spot t={t} kid={{up:1.05,happy:1,look:-1,hF:[70,10+Math.sin(u*10)*8]}} x={112}/>
  <Sav t={t} x={215} dir={1} lean={.05} full={0} sack={false} hN={[330,1000]} hF={[400,850+Math.sin(u*3)*10]} oF={.2} wh={u>3.6&&u<4.6?.8:0} head={6+Math.sin(u*2)*3}/>
  <g transform={`translate(545,${G-4}) scale(${2.0+k*.05},${2.0-k*.05})`}><ellipse cy={6} rx={170} ry={18} fill="#04050a" opacity={.5}/>
   {/* what sticks out of the top */}<g transform={`translate(-44,-216) scale(.36)`}><Tail a={-2.0+Math.sin(u*3)*.12} l={330} w={46} c={-.6}/></g><g transform={`translate(-8,-226) scale(.36)`}><Tail a={-1.6+Math.sin(u*3+1)*.12} l={300} w={44} c={.5} dark/></g>
   <g transform={`translate(52,${-206-peek(0)*22}) rotate(16)`}><path d="M-14,6 C-22,-40 -12,-78 22,-96 C18,-62 16,-30 14,6Z" fill="#a8937a" {...O} strokeWidth={5}/><path d="M-14,-18 l24,-6 M-14,-40 l24,-8 M-8,-60 l20,-8" stroke="#5b4a3a" strokeWidth={4}/></g>
   <path d={`M-40,-226 C-190,-190 ${-196-k*22},-40 -120,-6 Q0,18 120,-6 C${196+k*26},-40 170,-190 40,-226Z`} fill="#94703f" stroke={K} strokeWidth={7}/><path d={`M-40,-226 C-190,-190 ${-196-k*22},-40 -120,-6 Q-70,6 -40,6 C-140,-60 -110,-180 -10,-226Z`} fill="#4c3726" opacity={.75}/>
   {/* the lamp shines through the cloth, the moth goes round and round */}
   <g><circle cx={34} cy={-104} r={86} fill="#7ff5ff" opacity={.2+.05*Math.sin(u*7)}/><circle cx={34} cy={-104} r={52} fill="#d8ffff" opacity={.32}/><g transform={`translate(${34+Math.cos(ma)*46},${-104+Math.sin(ma)*34}) rotate(${ma*57.3+90}) scale(${.8+.25*Math.sin(u*30)},1)`} opacity={.8}><path d="M0,-12 C24,-34 44,-20 34,2 C28,16 10,14 0,8 C-10,14 -28,16 -34,2 C-44,-20 -24,-34 0,-12Z M-4,-14 h8 l2,30 h-12Z" fill="#2b1c1a"/></g><circle cx={34} cy={-104} r={15} fill="#f4ffff"/></g>
   <path d="M-46,-222 L-70,-262 L-22,-244 L0,-272 L26,-244 L70,-262 L46,-222Z" fill="#94703f" stroke={K} strokeWidth={6}/><path d="M-46,-222 H46" stroke="#e0c78f" strokeWidth={13} strokeLinecap="round"/><path d="M-118,-86 h50 v44 h-50Z" fill="#8e1f28" stroke={K} strokeWidth={5}/></g>
  <Chain n={9} pts={[[640,G-440],[760,G-330],[770,G+12]]}/>
  {u>3.7&&[0,1,2,3].map(i=>{const a=(u-3.7-i*.26)/1.2;return a<0||a>1?null:<Note key={i} i={i} x={400+a*60+Math.sin(a*8)*16} y={560-a*150} s={.42} o={a>.75?(1-a)*4:1}/>})}</Scene>
  <At y={286} s={lerp(u,.2,.45,0,1,back)}><div style={{width:800,background:'#0b0b14e6',border:'7px solid #ffc53d',borderRadius:26,padding:'14px 26px'}}><div style={txt(46,'#ffc53d',0)}>Leaderboard</div><div style={{display:'grid',gridTemplateColumns:'1.25fr 1fr',gap:'8px 34px',marginTop:8}}>{ep.table.map(([f,n,v]:any)=><div key={f} style={{display:'flex',alignItems:'center',gap:12}}><Img src={staticFile(`flags/${f}.svg`)} style={{height:36,borderRadius:5}}/><span style={txt(42,'#fff',0)}>{n}</span><span style={{...txt(42,'#7dff9d',0),marginLeft:'auto'}}>{f==='VE'?v-3+Math.round(3*lerp(u,.7,1.2)):v} {v===1?'pt':'pts'}</span></div>)}</div></div></At>
  <Stamp t={u} at={.6} out={99} y={1346} size={58} c="#5b2a9a" a="Who escapes first?"/>
  <At y={1462} s={c*(1+.025*Math.sin(u*8))}><div style={txt(80,'#fff',16)}>Comment <span style={{color:'#ff9326'}}>your country</span></div></At>
  <At y={1528} o={lerp(u,3.0,3.3)}><span style={txt(26,'#cdd3e2',5)}>Ep. 10 · random draw · seed {ep.seed}</span></At></>};
