import React from 'react';
import {Easing,Img,staticFile} from 'remotion';
import {K,kf,lerp,back,rnd,P} from './util';
import {blinkAt,txt,At,Stamp} from './ui';
import {Rings,Burst,Num,Sh,G} from './scenes';
import {Anansi,Skinwalker} from './cast2';
import {Bat,Tongue} from './cast3';
import {Kid5} from './cast5';
import {Bubble} from './ep02';
import {As,Steam,mouth,AQ} from './ep03';
import {Tek,Dust,Speed} from './ep11';
import {Scene12,Spot12,Train,trainX,Board,ROOF,HOLE} from './arena12';
import type {Cam} from './arena';
const lin=(x:number)=>x,inQ=Easing.in(Easing.quad),outQ=Easing.out(Easing.quad);
/* scene start times, the same as in episodes/ep12/build.py */
const T0=5.9,T1=11,T2=21,T3=31,T4=41.2,TE=56.4;
/* somebody flies through the train door: in front of the train first, inside it at the end */
const Fly:React.FC<{c:P;to:P;k:number;spin?:number;s1?:number;arc?:number;children:any}>=({c,to,k,spin=0,s1=.55,arc=150,children})=><g transform={`translate(${c[0]+(to[0]-c[0])*k},${c[1]+(to[1]-c[1])*k-Math.sin(k*Math.PI)*arc}) rotate(${spin*k}) scale(${1+(s1-1)*k}) translate(${-c[0]},${-c[1]})`}>{children}</g>;
const Smoke:React.FC<{u:number;at:number;x:number;y?:number;s?:number}>=({u,at,x,y=G-300,s=1})=><>{Array.from({length:14},(_,i)=>{const p=(u-at+.1)/.65;if(p<0||p>1)return null;const a=i*.449;return <circle key={i} cx={x+Math.cos(a*2.4)*(20+rnd(i+5)*120+p*200)*s} cy={y+Math.sin(a*2.4)*(20+rnd(i+5)*170+p*200)*s} r={(95+rnd(i)*60)*(1-p*.75)*s} fill={i%2?'#3a2f5a':'#7a5a96'} stroke={K} strokeWidth={6} opacity={1-p*p}/>})}</>;
const Sweat:React.FC<{u:number;x:number;y:number}>=({u,x,y})=><>{[0,1,2].map(i=>{const p=(u*1.4+i*.33)%1;return <path key={i} d="M0,-16 q-9,16 0,22 q9,-6 0,-22Z" transform={`translate(${x+i*44},${y+p*90+(i%2)*30}) scale(1.6)`} fill="#8fe2ff" stroke={K} strokeWidth={4} opacity={1-p}/>})}</>;
/* the test: a big eye with the kid mirrored in it. flip = upside down, as in the legend */
const Eye:React.FC<{t:number;x:number;y?:number;s:number;flip:boolean;m:number;tag?:string;tc?:string;tk?:number;id:string}>=({t,x,y=800,s,flip,m,tag,tc='#1f7a48',tk=0,id})=>{if(s<=0)return null;const bl=.93+.07*Math.sin(t*3.1),br=Math.sin(t*2.6)*4,look=Math.sin(t*1.3)*7;return <g transform={`translate(${x},${y}) scale(${s*m},${s})`}><clipPath id={id+'p'}><path d="M-216,-318 L222,-350 L206,322 L-226,346Z"/></clipPath><clipPath id={id+'e'}><path d={`M-196,6 Q-20,${-262*bl-20} 186,-22 Q30,${236*bl+16} -196,6Z`}/></clipPath><clipPath id={id+'i'}><ellipse cx={look} cy={-8} rx={102} ry={118}/></clipPath>
 <path d="M-216,-318 L222,-350 L206,322 L-226,346Z" fill="#4f9a86" stroke={K} strokeWidth={30} strokeLinejoin="round"/><g clipPath={`url(#${id}p)`}><path d="M-240,-360 H-90 L-160,60 L-90,360 H-240Z" fill="#28584f"/><path d="M60,-360 L240,-360 V-120 Q160,-240 60,-360Z" fill="#74bca2"/><path d={`M-226,${-120+br} Q-20,${-330+br} 214,${-170+br} L226,${-240+br} Q-10,${-400+br} -240,${-190+br}Z`} fill={K}/>{[[-170,190,60],[-60,226,80],[80,204,70]].map(([a,b,w],i)=><path key={i} d={`M${a},${b} q${w/2},24 ${w},0`} stroke="#28584f" strokeWidth={11} fill="none" strokeLinecap="round"/>)}<path d="M-196,6 Q-20,-300 200,-40 M-196,6 Q30,270 196,-20" stroke="#173a38" strokeWidth={60} fill="none" opacity={.55}/></g>
 <g clipPath={`url(#${id}e)`}><rect x={-240} y={-240} width={480} height={480} fill="#ffd34d"/><path d="M-200,-40 Q0,-230 200,-60 V-240 H-200Z" fill="#c98a1e" opacity={.55}/>{Array.from({length:18},(_,i)=>{const a=i*.349;return <path key={i} d={`M${look+Math.cos(a)*112},${-8+Math.sin(a)*128} L${look+Math.cos(a)*170},${-8+Math.sin(a)*180}`} stroke="#ff9326" strokeWidth={8} strokeLinecap="round" opacity={.7}/>})}
  <ellipse cx={look} cy={-8} rx={112} ry={128} fill="#a30f28" stroke={K} strokeWidth={9}/><g clipPath={`url(#${id}i)`}><rect x={-140} y={-150} width={290} height={290} fill="#141031"/><g transform={`translate(${look},-8) scale(${m},${flip?-1:1})`}><path d="M-140,62 H140 V150 H-140Z" fill="#6a5a96"/><path d="M-140,62 H140" stroke="#ffd34d" strokeWidth={6}/><circle cx={62} cy={-72} r={20} fill="#ffe7b0"/><g transform="translate(-4,-14) scale(.92)"><Kid5 t={t} look={0} blink={0} legs={0}/></g></g></g><ellipse cx={look-44} cy={-66} rx={26} ry={18} fill="#fff" opacity={.9}/></g>
 <path d={`M-196,6 Q-20,${-262*bl-20} 186,-22 Q30,${236*bl+16} -196,6Z`} fill="none" stroke={K} strokeWidth={17} strokeLinejoin="round"/>
 {tag&&tk>0&&<g transform={`translate(0,300) scale(${m*tk},${tk}) rotate(-4)`}><path d="M-150,-52 H150 V52 H-150Z" fill={tc} stroke="#fff" strokeWidth={16}/><path d="M-150,-52 H150 V52 H-150Z" fill={tc} stroke={K} strokeWidth={7}/><text y={32} fontFamily="Anton" fontSize={88} fill="#fff" textAnchor="middle">{tag}</text></g>}</g>};
/* his own hands and wings for a relaxed stance, looking left from x */
const base=(t:number,x:number,dir:number,o:Partial<AQ>={}):AQ=>({t,x,dir,g:1,lean:.1,wing:.12,flap:.2,...o,face:{jaw:.12,look:.5,...o.face}});

/* ------------------------------------------------ setup: somebody else's station, and a train no night creature wants to catch */
export const Setup:React.FC<{u:number}>=({u})=>{const t=u+T0,cam:Cam={x:kf(u,[[0,330],[1.3,380],[2.0,640],[2.6,765],[3.4,770],[4.2,560],[5.1,530]]),y:kf(u,[[0,960],[1.3,940],[2.0,900],[2.6,700],[3.4,700],[4.2,870],[5.1,870]]),z:kf(u,[[0,1.2],[1.3,1.08],[2.0,1.12],[2.6,1.36],[3.4,1.42],[4.2,1.0],[5.1,1.04]])};
 const m=(1-lerp(u,0,1.7,0,1,outQ))*-330,wk=u<1.6?1:0,land=1.35,bat=u<land,bx=kf(u,[[0,1080],[.7,900],[land,790]],lin),by=kf(u,[[0,380],[.7,560],[land,900]],lin),fear=lerp(u,3.1,3.3),[tx,v]=[u<3.55?9000:3900-(u-3.55)*4700,u<3.55?0:1],w=base(t,790,-1,{g:.6+.4*lerp(u,land,land+.25,0,1,back),wing:kf(u,[[land,1],[2.0,.9],[2.5,.2],[3.1,.2],[3.35,.8],[5,.7]]),flap:fear?.6:.3,lean:.1-fear*.2,head:u>2.2&&u<4.4?14:0,hN:fear>.2?[690,960+Math.sin(u*28)*6]:null,hF:fear>.2?[640,900+Math.sin(u*30)*6]:null,face:{jaw:fear?.6:.3*(1-lerp(u,1.8,2.2)),scared:u>3.2?1:0,look:.6}});
 return <Scene12 t={t} cam={cam} ring={lerp(u,2.9,3.2)} train={<Train t={t} x={tx} v={v}/>} board={<Board t={t} flip={u<2.35?1:u<2.95?Math.cos((u-2.35)*31.4):1}/>} kid={<Spot12 t={t} kid={{up:kf(u,[[0,.4],[.5,1],[3.6,.7],[4.4,1]])}}/>}>
  <g transform={`translate(${-20+m},${480+Math.sin(u*2)*20}) scale(.72)`} style={{filter:'brightness(.7)'}}><path d="M10,-230 V-1500" stroke="#f7f0da" strokeWidth={7}/><g transform="translate(0,214)"><Anansi t={t} walk={0} air={1} hN={[120,-250]} hF={[160,-280]} head={8} face={{}}/></g></g>
  <g style={{filter:'brightness(.5)'}}><As {...base(t+.8,-65+m,1,{walk:wk*.8,wing:.4,g:.96})}/></g>
  <g style={{filter:'brightness(.72)'}} transform={`translate(${105+m},${G})`}><Skinwalker t={t} walk={wk*.7} lean={.2} hN={[170,-300]} hF={[215,-360+Math.sin(u*14)*12]} head={-4} jaw={.2+.2*Math.sin(u*9)}/></g>
  <Tek t={t} x={250+m} crawl={wk||.12} sickle={-30} face={{mood:'mad'}}/>
  {bat?<g transform={`translate(${bx},${by}) scale(-1,1) rotate(-14)`}><Bat t={t} f={17} face={{jaw:.4}}/></g>:<As {...w}/>}
  <Burst u={u} at={land} p={[780,880]} d={.4}/>{fear>.3&&<Sweat u={u} x={820} y={500}/>}{u>3.1&&u<3.7&&<Num x={905} y={560} s={lerp(u,3.1,3.25,0,1.2,back)} c="#ff4350">!</Num>}
  {u>.2&&u<1.5&&[0,1,2].map(i=><Num key={i} x={900+(i-1)*34} y={1010-i%2*16+Math.sin(u*20+i)*4} s={.62} c="#ff4350">!</Num>)}</Scene12>};

/* ------------------------------------------------ fight 1: he owns every story, but not this one */
const Rib:React.FC<{x:number;y:number;k:number;r?:number;w?:number;id:string;fall?:number;text:string}>=({x,y,k,r=0,w=150,id,fall=0,text})=>k<=0?null:<g transform={`translate(${x},${y+fall*fall*700}) rotate(${r+fall*50}) scale(${k},1)`} opacity={1-lerp(fall,.7,1)}><path d={`M${-w},-26 Q0,26 ${w},-30 L${w+4},16 Q0,72 ${-w-4},20Z`} fill="#fff3d6" stroke={K} strokeWidth={8} strokeLinejoin="round"/><path id={id} d={`M${-w+8},12 Q0,62 ${w-6},8`} fill="none"/><text fontFamily="Anton" fontSize={30} fill="#5a489e" textAnchor="middle"><textPath href={`#${id}`} startOffset="50%">{text}</textPath></text></g>;
export const F1:React.FC<{u:number}>=({u})=>{const t=u+T1,d=8.2,done=u>=d,X=500,[tx,v]=trainX(u,X,5.0,8.75),cam:Cam={x:kf(u,[[0,330],[.9,360],[1.7,540],[2.6,560],[3.2,560],[4.2,540],[5.2,500],[6.3,480],[7.6,560],[8.7,560],[10,540]]),y:kf(u,[[0,880],[.9,960],[1.7,930],[2.6,880],[3.2,860],[4.2,890],[5.2,870],[6.3,900],[7.6,900],[8.7,870],[10,870]]),z:kf(u,[[0,1.15],[.9,1.16],[1.7,1.04],[2.6,1.1],[3.2,1.18],[4.2,1.12],[5.2,.98],[6.3,1.05],[7.6,1.2],[8.7,1.02],[10,1.06]])};
 const land=lerp(u,0,.75,0,1,outQ),ax=kf(u,[[0,215],[2.9,215],[4.0,285],[5.9,285],[6.4,300]]),tie=(i:number)=>lerp(u,1.15+i*.28,1.4+i*.28,0,1,back),loose=(i:number)=>lerp(u,3.9+i*.14,4.8+i*.14,0,1,lin),bound=lerp(u,1.2,1.5)-lerp(u,3.9,4.2),awe=u>2.9,open=lerp(u,5.15,5.4,0,1,back)*(1-lerp(u,d-.2,d-.02,0,1,inQ)),jump=lerp(u,6.45,7.05,0,1,lin),whisper=lerp(u,2.4,2.8)-lerp(u,4.4,4.8),point=lerp(u,4.8,5.1)-lerp(u,7.6,8.0);
 const w=base(t,790,-1,{lean:.1+whisper*.16+(u>1.2&&u<2.3?Math.sin(u*30)*.012:0),wing:kf(u,[[0,.2],[1.1,.4],[1.3,.02],[3.9,.02],[4.3,.22],[5,.15],[8.2,.2],[8.6,.8],[10,.5]]),flap:.4,head:whisper*6-point*4,hN:bound>.3?[735,1050]:done?[950,640+Math.sin(u*11)*40]:null,hF:bound>.3?(whisper>.4?[640,770+Math.sin(u*3)*6]:[700,1010]):point>.3?[610,870+Math.sin(u*6)*8]:null,face:{jaw:whisper>.3?.25+.2*Math.sin(u*14):u>1.1&&u<2.2?.6:done?.45:.12,scared:u>1.2&&u<2.3?1:0,look:.6}});
 const L=(q:P):P=>[(q[0]-ax)/1.08,(q[1]-G)/1.08],pull=u>1.1&&u<3.3;
 const A=<g transform={`translate(${ax},${G-(1-land)*820}) scale(1.08)`}>{u<1.1&&<path d="M-30,-300 V-1500" stroke="#f7f0da" strokeWidth={6} opacity={1-lerp(u,.8,1.1)}/>}<Anansi t={t} walk={u>2.9&&u<4||u>5.9&&u<6.45?.8:0} air={land<.97||jump>0?1:0} lean={pull&&!awe?-.12:awe&&u<6?.16:0} hN={awe?[118,-210+Math.sin(u*5)*6]:L([ax+178+Math.sin(u*13)*14,G-196])} hF={awe?[146,-250+Math.sin(u*5+1)*6]:L([ax+214,G-250+Math.sin(u*9)*12])} head={awe?Math.sin(u*3)*4+4:Math.sin(u*5)*5} face={{mood:awe?'awe':'sly',talk:awe?0:Math.abs(Math.sin(u*11)),blink:awe?0:blinkAt(t,.2),look:.6}}/></g>;
 const seat=lerp(u,7.1,7.5),inside=jump>=.8?(jump<1?<Fly c={[300,G-220]} to={[X,1080]} k={jump} spin={0}>{A}</Fly>:<g transform={`translate(${tx-60-seat*325},${1200-seat*62+Math.sin(u*9)*4}) scale(${.6+seat*.22})`}><Anansi t={t} walk={0} hN={[150,-330]} hF={[176,-350]} head={Math.sin(u*4)*5} face={{mood:done&&u>8.5?'awe':'awe',look:.7,blink:blinkAt(t,.2)}}/></g>):null;
 return <Scene12 t={t} cam={cam} tint="#4a2f1a" ring={lerp(u,3.9,4.1)*(1-lerp(u,9.6,9.9))} light={open} train={<Train t={t} x={tx} v={v} open={open}>{inside}</Train>} kid={<Spot12 t={t} kid={{up:kf(u,[[0,.7],[1.2,.3],[4,.8],[8.4,.8],[8.8,1.1]]),happy:lerp(u,8.3,8.6)}}/>}>
  <Dust u={u} at={.7} x={215}/>{jump<.5&&<Sh x={ax} w={150*land*(1-jump)}/>}
  {jump<=0?A:jump<.8?<Fly c={[300,G-220]} to={[X,1080]} k={jump}>{A}</Fly>:null}
  {/* words, spun into thread */}
  {pull&&[0,1,2].map(i=>{const k=tie(i)*(1-lerp(u,2.9,3.2));return k>0?<g key={i} fill="none" strokeLinecap="round">{[K,'#fff3d6'].map((c,q)=><path key={c} d={`M${ax+200},${G-215-i*30} Q${(ax+800)/2},${930+i*50+Math.sin(u*9+i)*20} ${ax+200+(675-ax-200)*k},${G-215-i*30+(925+i*72-(G-215-i*30))*k}`} stroke={c} strokeWidth={q?6:14}/>)}</g>:null})}
  <As {...w}/>{[0,1,2].map(i=>u>1.15&&u<5.2?<Rib key={i} id={'rb'+i} x={766} y={905+i*70} k={tie(i)} r={[-4,3,-3][i]} w={[136,122,112][i]} fall={loose(i)} text={['ONCE UPON A TIME','LONG, LONG AGO','AND THEN...'][i]}/>:null)}
  {[0,1,2].map(i=><Burst key={i} u={u} at={1.35+i*.28} p={[766,905+i*70]} d={.26}/>)}
  <Bubble x={600} y={560} s={lerp(u,2.55,2.75,0,1,back)*(1-lerp(u,4.3,4.5))} w={330} tail={1} c="#efffd6">Psst... so...</Bubble>
  {awe&&u<4.6&&[0,1].map(i=><Num key={i} x={ax+130+i*70} y={[830,790][i]+Math.sin(u*7+i)*8} s={lerp(u,2.95+i*.15,3.1+i*.15,0,.95,back)*(1-lerp(u,4.3,4.6))}>!</Num>)}
  {u>5.4&&u<6.5&&<Num x={ax+110} y={800+Math.sin(u*9)*8} s={lerp(u,5.4,5.55,0,1.1,back)}>?</Num>}
  {done&&<Burst u={u} at={d} p={[X,980]} d={.6}/>}</Scene12>};

/* ------------------------------------------------ fight 2: nobody is faster on the ground. So he leaves the ground */
export const F2:React.FC<{u:number}>=({u})=>{const t=u+T2,d=8.2,done=u>=d,X=560,[tx,v]=trainX(u,X,5.5,9.25),cam:Cam={x:kf(u,[[0,520],[1.5,560],[1.9,640],[2.7,480],[4.3,420],[5.4,380],[6.2,400],[7.2,470],[8.1,540],[9,520],[10,520]]),y:kf(u,[[0,890],[1.5,890],[1.9,880],[2.7,745],[4.3,745],[5.4,750],[6.2,750],[7.2,745],[8.1,745],[9,735],[10,735]]),z:kf(u,[[0,.95],[1.5,.98],[1.9,1.06],[2.7,.87],[4.3,.88],[5.4,.94],[6.2,.93],[7.2,.9],[8.1,.92],[9,.87],[10,.88]])};
 const hop=1.72,roof=2.75,z1=u<.62,z2=u>.72&&u<1.12,z3=u>1.35&&u<1.84;
 /* after he is gone she races up and down below him, then stops under the hole */
 const race=u>2.5&&u<4.35,rk=(u-2.5)*3.4,tri=Math.asin(Math.sin(rk*Math.PI/2))/(Math.PI/2),rx=300+tri*280,rd=Math.cos(rk*Math.PI/2)>0?1:-1;
 const lift=lerp(u,5.95,6.7),sw=Math.sin((u-6.2)*5)*lift*(1-lerp(u,6.9,7)),fl=lerp(u,7.0,7.65,0,1,lin),x=z1?kf(u,[[0,1250],[.6,-260]],lin):z2?kf(u,[[.72,-260],[1.1,1300]],lin):u<1.35?-900:u<2.5?kf(u,[[1.35,-300],[1.84,560],[2.5,300]],lin):race?rx:kf(u,[[4.35,300+Math.asin(Math.sin(6.29*Math.PI/2))/(Math.PI/2)*280],[4.7,170]]),dir=z1?-1:race?rd:u<2.1||u>4.35?1:-1;
 const y=-lift*165,grab=lerp(u,5.62,5.8),peek=u>4.4&&u<5.9;
 const T=(sh=true)=><g transform={`rotate(${sw*14} ${HOLE} 740)`}><Tek t={t} x={x+lift*10} y={y} dir={dir} crawl={z1||z2||z3||race?1:.12} sp={26} sh={sh&&lift<.3} sickle={u<4.4?(z3?-85:-30):null} rot={lift*-14} head={peek?-20+Math.sin(u*6)*4:lift>.2?Math.sin(u*14)*6:0} hN={lift>.2?[190,-170+Math.sin(u*16)*30]:undefined} hF={lift>.2?[230,-120-Math.sin(u*16)*30]:undefined} face={{mood:u<4.4?'mad':u<5.6?'confused':'scared'}}/></g>;
 const tc:P=[x+80,G-200+y],hold=u>=5.62&&fl<=0,l1=lerp(u,4.75,5.62,0,1),wr:AQ=base(t,430,-1,{y:ROOF+8,hip:196,lean:.2,feet:[[-66,0],[70,0]],wing:kf(u,[[roof,1],[3.3,.7],[4.2,.25],[8.2,.3],[8.6,1],[10,.8]]),flap:done?.8:.3,head:kf(u,[[roof,0],[3.3,12],[4.6,14],[8,12],[8.6,-4]]),hN:done?[590,330+Math.sin(u*11)*36]:[340,640],hF:[300,560+Math.sin(u*3)*8],face:{jaw:u<4.6?.2+.15*Math.sin(u*8):u<7.2?.85:.5,look:.7}}),m=mouth(wr),hole:P=[HOLE+4,694];
 const w=base(t,790,-1,{lean:.1-lerp(u,1.5,1.7)*.2,wing:kf(u,[[0,.2],[1.3,.3],[1.7,1]]),flap:.6,face:{jaw:.3,scared:u>.3&&u<1.7?1:0,look:.4}});
 const seat=lerp(u,7.7,8.05),end:P=[X-10,1100];
 const inside=fl>=.8?(fl<1?<Fly c={tc} to={end} k={fl} spin={-330}>{T(false)}</Fly>:<g transform={`translate(${tx-40-seat*335},${1230-seat*130}) scale(.72)`}><g transform={`translate(0,${-G})`}><Tek t={t} x={0} sh={false} hN={[200,-250]} hF={[240,-240]} lean={.4} face={{mood:done?'happy':'confused',look:.5}} head={Math.sin(u*5)*5}/></g></g>):null;
 const open=lerp(u,5.6,5.85,0,1,back)*(1-lerp(u,d-.2,d-.02,0,1,inQ));
 const bk=lerp(u,hop,roof,0,1,lin);
 return <Scene12 t={t} cam={cam} tint="#12304a" ring={lerp(u,4.3,4.5)*(1-lerp(u,9.8,10))} light={open} lx={X} train={<Train t={t} x={tx} v={v} open={open}>{inside}</Train>}
  under={<>{u<1.84?null:u<9&&fl<=0&&T()}{/* the tongue comes out below the roof */}{l1>.45&&fl<.3&&<Tongue a={hole} b={hold?tc:u<5.62?[HOLE+4+Math.sin(u*7)*14,700+((G-330)-700)*lerp(u,5.1,5.62)]:tc} k={fl>0?1-fl*3.2:1} t={t} sag={hold?20:36} coil={hold?1:0} cr={[84,26]}/>}</>}
  roof={<>{u>=roof&&<As {...wr} sh={0}/>}{l1>0&&fl<.5&&<Tongue a={m} b={hole} k={Math.min(1,l1*2.2)*(1-lerp(fl,.25,.5))} t={t} sag={-34}/>}</>}
  kid={<Spot12 t={t} kid={{up:kf(u,[[0,.6],[.6,.1],[3,.7],[8.6,.8],[9,1.1]]),happy:lerp(u,8.3,8.6)}}/>}>
  {u<1.84&&u>-1&&!(u>1.12&&u<1.35)&&T()}
  {u<hop&&<As {...w}/>}{u>=hop&&u<roof&&<g transform={`translate(${790-360*bk},${880-560*Math.sin(bk*Math.PI*.62)}) scale(-1,1) rotate(-12)`}><Bat t={t} f={24} face={{jaw:.4}}/></g>}
  {(z1||z2||z3)&&<Speed x={x} d={z1?-1:1} t={t}/>}{race&&<Speed x={x} d={dir} t={t}/>}
  {u>1.74&&u<2.05&&[0,1,2].map(i=><path key={i} d={`M${640+i*24},${800+i*46} q150,60 190,${230-i*30}`} stroke={i===1?'#fff':'#9fe6e2'} strokeWidth={14} fill="none" strokeLinecap="round" opacity={1-lerp(u,1.88,2.05)}/>)}
  <Burst u={u} at={hop} p={[790,860]} d={.4}/><Burst u={u} at={roof} p={[430,440]} d={.4}/><Dust u={u} at={1.86} x={650}/>
  {u>4.45&&u<5.5&&<Num x={x+150} y={930+Math.sin(u*8)*8} s={lerp(u,4.45,4.6,0,1.1,back)}>?</Num>}{u>=5.6&&u<6.3&&<Num x={x+190} y={900} s={lerp(u,5.6,5.72,0,1.3,back)} c="#ff4350">!</Num>}
  <Burst u={u} at={5.64} p={tc} d={.3}/>{fl>0&&fl<.8&&<Fly c={tc} to={end} k={fl} spin={-330}>{T(false)}</Fly>}{done&&<Burst u={u} at={d} p={[X,980]} d={.6}/>}</Scene12>};

/* ------------------------------------------------ fight 3: two of him. The eyes know */
export const F3:React.FC<{u:number}>=({u})=>{const t=u+T3,d=8.4,done=u>=d,X=500,[tx,v]=trainX(u,X,7.35,8.95),cam:Cam={x:kf(u,[[0,260],[1.1,300],[1.8,320],[2.3,510],[4.0,520],[7.2,500],[8.2,470],[9,540],[10.2,540]]),y:kf(u,[[0,860],[1.1,820],[1.8,860],[2.3,880],[4.0,870],[7.2,880],[8.2,900],[9,870],[10.2,870]]),z:kf(u,[[0,1.15],[1.1,1.22],[1.8,1.16],[2.3,.96],[4.0,1.0],[7.2,1.0],[8.2,1.06],[9,1.0],[10.2,1.06]])};
 const M=1.55,R=7.25,sx=kf(u,[[0,-180],[1.0,225]],lin),fake=u>=M&&u<R,s1=lerp(u,2.35,2.75),s2=lerp(u,3.0,3.4),q=s1<1?s1:1-s2,cross=(s1>0&&s1<1)||(s2>0&&s2<1),h=Math.sin(q*Math.PI)*90,xa=790-560*q,xb=230+560*q;
 const slap=lerp(u,3.62,3.76,0,1,outQ)*(1-lerp(u,3.86,4.05)),hurt=lerp(u,3.76,3.84)-lerp(u,4.2,4.8),lash=lerp(u,7.42,7.58,0,1,outQ),fl=lerp(u,7.72,8.25,0,1,lin),open=lerp(u,7.42,7.62,0,1,back)*(1-lerp(u,d-.16,d-.02,0,1,inQ));
 const w=base(t,xa+hurt*40,q>.5?1:-1,{y:G-h,lean:.12-hurt*.34+(u>7.3&&u<8?.08:0),wing:kf(u,[[1.4,.15],[1.7,.6],[2.3,.8],[3.5,.7],[4.2,.2],[8.3,.2],[8.8,1],[10,.6]]),flap:cross?1:.3,head:-hurt*14,hN:hurt>.3?[900,1010]:done?[950,640+Math.sin(u*11)*40]:null,hF:hurt>.3?[610,900]:null,face:{jaw:u>1.6&&u<2.3?.7:u>7.35&&u<8.3?.9:hurt*.8,scared:u>1.6&&u<2.3||hurt>.4?1:0,look:.6}});
 const c=base(t+.05,xb,q>.5?-1:1,{y:G-h,lean:.12,wing:kf(u,[[1.5,1],[2.3,.8],[3.5,.7],[4.2,.2]]),flap:cross?1:.3,face:{jaw:u>3.55&&u<4.05?.9:.2+.1*Math.sin(u*9),look:.6}}),m=mouth(w),mc=mouth(c),kc:P=[230,G-300];
 const S=(sc:number)=><g transform={`translate(${u<M?sx:230},${G})`}><Skinwalker t={t} walk={u<1.0?1:0} lean={sc?-.06:.16} hN={sc?[130+Math.sin(u*40)*5,-480]:u>1.05?[100,-430]:[170,-330+Math.sin(u*9)*12]} hF={sc?[170,-500]:u>1.05?[136,-440]:[200,-360]} head={sc?-12:Math.sin(u*6)*5} off={sc?.95:lerp(u,1.1,1.5)*.6} scared={sc} jaw={sc?.8:.3+.2*Math.sin(u*10)} blink={sc?0:blinkAt(t,.2)}/></g>;
 const inside=fl>=.8?(fl<1?<Fly c={kc} to={[X,1080]} k={fl} spin={-340}>{S(1)}</Fly>:<g transform={`translate(${tx-350},1262) scale(.78)`}><Skinwalker t={t} walk={0} lean={.02} hN={[120,-470]} hF={[170,-480]} head={Math.sin(u*12)*5} off={.95} scared={1} jaw={.5}/></g>):null;
 const e1=lerp(u,4.1,4.3,0,1,back)*(1-lerp(u,7.0,7.15)),e2=lerp(u,6.35,6.55,0,1,back)*(1-lerp(u,7.0,7.15));
 return <Scene12 t={t} cam={cam} tint="#4a1a3a" ring={lerp(u,6.2,6.4)*(1-lerp(u,9.8,10))} light={open} train={<Train t={t} x={tx} v={v} open={open}>{inside}</Train>} kid={<Spot12 t={t} kid={{up:kf(u,[[0,.6],[1.5,.4],[2.3,1],[8.6,.8],[9,1.1]]),look:u>2.2&&u<4?Math.sin(u*6):-1,happy:lerp(u,8.5,8.8)}}/>}
  over={e1>0?<g><rect width={1080} height={1920} fill="#07071a" opacity={.62*Math.min(1,e1)}/><Eye id="ea" t={t} x={u<6.35?500:kf(u,[[6.35,500],[6.55,272]])} s={e1*(u<6.35?1.24:kf(u,[[6.35,1.24],[6.55,1.0]]))} flip m={-1} tag="REAL" tk={lerp(u,5.5,5.65,0,1,back)}/><Eye id="eb" t={t} x={728} s={e2} flip={false} m={1} tag="FAKE" tc="#b3122b" tk={lerp(u,6.7,6.82,0,1,back)}/></g>:null}>
  {u<M&&S(0)}{fake&&<As {...c} sh={cross?.5:1}/>}<As {...w} sh={cross?.5:1}/>
  <Smoke u={u} at={M} x={230}/><Smoke u={u} at={R} x={230}/>{u>=R&&fl<=0&&S(1)}{fl>0&&fl<.8&&<Fly c={kc} to={[X,1080]} k={fl} spin={-340}>{S(1)}</Fly>}
  {cross&&[0,1,2,3].map(i=><path key={i} d={`M${280+i*30},${700+i*110} H${740-i*20}`} stroke={i%2?'#fff':'#a5dcc0'} strokeWidth={10} strokeLinecap="round" opacity={.6}/>)}
  {u>2.4&&u<4&&<Num x={905} y={1010+Math.sin(u*8)*8} s={lerp(u,2.4,2.55,0,1,back)}>?</Num>}
  {slap>0&&<Tongue a={mc} b={[700,870]} k={slap} t={t} sag={-60}/>}<Burst u={u} at={3.76} p={[710,870]} d={.36}/>
  {lash>0&&fl<.4&&<Tongue a={m} b={fl>0?[kc[0]+(X-kc[0])*fl,kc[1]]:kc} k={lash*(1-lerp(fl,.05,.4))} t={t} sag={-46} coil={u>7.56&&fl<=0?1:0} cr={[80,28]}/>}<Burst u={u} at={7.58} p={kc} d={.25}/>
  {done&&<Burst u={u} at={d} p={[X,980]} d={.6}/>}</Scene12>};

/* ------------------------------------------------ boss: the train opens, and he gets off */
const PH=[8.1,9.7,10.9,11.75,12.3,12.72];
const Knot:React.FC<{p:P;t:number;s?:number}>=({p,t,s=1})=><g transform={`translate(${p[0]},${p[1]}) rotate(${Math.sin(t*9)*8}) scale(${s})`} fill="none" strokeLinecap="round">{[[K,40],['#e0567e',25],['#ffa9bf',7]].map(([c,w])=><g key={c} stroke={c as string} strokeWidth={w as number}><path d="M-64,8 C-30,-66 40,-60 34,0 C28,56 -36,50 -30,-6 C-24,-50 40,-44 66,-4"/></g>)}</g>;
export const F4:React.FC<{u:number}>=({u})=>{const t=u+T4,d=13,done=u>=d,X=500,arr=.75,tx=u<arr?X+(arr-u)*(arr-u)*5200:X+(u>13.3?Math.sin(u*40)*3:0),v=u<arr?1-u/arr:0,cam:Cam={x:kf(u,[[0,520],[1.0,500],[1.9,420],[3.2,500],[14,500]]),y:kf(u,[[0,900],[1.0,940],[1.9,900],[3.2,872],[14,872]]),z:kf(u,[[0,1.0],[1.0,1.2],[1.9,1.12],[3.2,.95],[5.4,1.0],[7.8,1.05],[8.6,.95],[12.9,.98],[15.2,1.0]])};
 const xL=205,xR=795,out=lerp(u,1.25,2.1,0,1,lin),open=done?0:lerp(u,.85,1.1,0,1,back)*(1-lerp(u,2.4,2.6))+lerp(u,5.5,5.8,0,1,back)*(1-lerp(u,12.86,12.98,0,1,inQ)),burn=lerp(u,5.8,6.2)*(1-lerp(u,7.8,8.1)),wings=lerp(u,3.35,3.6)-lerp(u,4.3,4.6),lash=lerp(u,4.35,4.6,0,1,outQ),tied=u>=4.6&&u<8.0;
 /* one throws the other in, the other walks out again; every round is quicker */
 let ph=-1;for(let i=0;i<PH.length;i++)if(u>=PH[i])ph=i;const len=ph>=0?(PH[ph+1]??d)-PH[ph]:1,p=ph>=0&&!done?Math.min(1,(u-PH[ph])/len):0,vic=ph%2===0?0:1,last=ph===PH.length-1;
 const air=ph>=0?lerp(p,.16,last?.8:.44,0,1,lin):0,back1=ph>=0&&!last?lerp(p,.56,.96,0,1,lin):0,gone=done||air>=1&&back1<=0,lk=ph>=0?lerp(p,.02,.12,0,1,outQ)*(1-lerp(air,.1,.5)):0;
 const one=(i:number,o:Partial<AQ>={}):AQ=>{const D=i?-1:1,x=i?xR:xL,J=Math.sin(u*46+i)*3*burn;return base(t+i*.02,x+J-D*burn*18,D,{lean:.12-burn*.22+wings*-.06,wing:Math.max(.15,wings,burn*.75,ph>=0?.4:0),flap:wings||ph>=0?.8:.4,hip:316-burn*30,hN:burn>.4?[x+D*70,1010]:wings>.4?[x+D*150,G-400]:null,hF:burn>.4?[x+D*150,880+Math.sin(u*30)*5]:wings>.4?[x+D*190,G-350]:null,head:burn*-10,...o,face:{jaw:u>4.3?.85:wings>.3?.6:.12,scared:burn>.4||ph>=3?1:0,look:.6,...o.face}})};
 const thrower=one(1-vic,{lean:ph>=0?.12-Math.sin(Math.min(1,p/.4)*Math.PI)*.22:.12}),victim=one(vic),V:P=[vic?xR:xL,G-320],DP:P=[X,1060];
 const R0=one(1),L0=one(0),mR=mouth(R0),mL=mouth(L0),mid:P=[500,(mR[1]+mL[1])/2-6+Math.sin(u*14)*8];
 const walkOut=(k:number,i:number,g0=.6)=>{const s=g0+(1-g0)*k,x=X+((i?xR:xL)-X)*k,y=1222+(G-1222)*k;return <As {...base(t,x,k<.92?(i?1:-1):(i?-1:1),{g:s,y,walk:1,wing:.3,face:{jaw:.3}})} sh={k>.7?1:0}/>};
 const inside=u<2.1&&u>.6&&out<.15?walkOut(0,0):ph>=0&&!done?(air>=.8&&air<1?<Fly c={V} to={DP} k={air} spin={vic?300:-300}><As {...victim} sh={0}/></Fly>:back1>0&&back1<.12||gone?walkOut(0,vic):null):done?<As {...base(t,X-395,1,{g:.8,y:1362,lean:.02,wing:0,hN:[X-290,1010],hF:[X-250,940+Math.sin(u*9)*6],face:{jaw:.8,scared:1,look:.6}})} sh={0}/>:null;
 const endR=base(t,xR,-1,{lean:.02-Math.sin(u*7)*.05,wing:.6,flap:.8,hN:[690,960],hF:[640,880+Math.sin(u*20)*5],feet:[[-20,0],[110,0]],face:{jaw:.9,scared:1,look:.6}}),mE=mouth(endR);
 const e=lerp(u,1.95,2.15,0,1,back)*(1-lerp(u,3.05,3.2)),gl=u>11.7&&u<13.3,trail=ph>=2&&!done;
 return <Scene12 t={t} cam={cam} tint={burn>.3?'#8a3a10':'#3a1c62'} ring={u<1?1:lerp(u,5.3,5.5)} light={Math.max(0,open)*(1+burn*.5)} train={<Train t={t} x={tx} v={v} open={Math.max(0,open)}>{inside}</Train>} kid={<Spot12 t={t} kid={{up:kf(u,[[0,.8],[1.4,.4],[3,.8],[5.8,.6],[9,1]]),look:ph>=0?(vic?1:-1):-1}}/>}
  over={<>{e>0&&<g><rect width={1080} height={1920} fill="#07071a" opacity={.62*Math.min(1,e)}/><Eye id="ec" t={t} x={272} s={e} flip m={-1} tag="REAL" tk={lerp(u,2.45,2.57,0,1,back)}/><Eye id="ed" t={t} x={728} s={e} flip m={1} tag="REAL" tk={lerp(u,2.65,2.77,0,1,back)}/></g>}{gl&&Array.from({length:8},(_,i)=>{const j=Math.floor(u*22);return <rect key={i} y={rnd(j+i*9)*1920} width={1080} height={8+rnd(j+i)*40} fill={['#ff2b3d','#19e6ff','#fff'][i%3]} opacity={.14}/>})}</>}>
  {/* he steps out of the light */}
  {out>=.15&&out<1&&walkOut((out-.15)/.85,0)}{u>.9&&u<1.7&&<Num x={905} y={1000} s={lerp(u,.9,1.05,0,1.2,back)} c="#ff4350">!</Num>}
  {ph<0&&!done&&<>{out>=1&&<As {...L0}/>}<As {...one(1,u<2?{lean:.04,face:{jaw:u>1.2?.6:.1,scared:u>1.2?1:0}}:{})}/>
   {lash>0&&<><Tongue a={mL} b={[mid[0]-46,mid[1]]} k={lash} t={t} sag={tied?-20:-70}/><Tongue a={mR} b={[mid[0]+46,mid[1]]} k={lash} t={t} sag={tied?20:70}/></>}{tied&&<Knot p={mid} t={t} s={lerp(u,4.6,4.8,.4,1,back)*(1-lerp(u,7.85,8))}/>}<Burst u={u} at={4.6} p={mid} d={.4}/>
   {burn>.1&&[xL,xR].map(q=><Steam key={q} u={u} x={q} y={760} n={8} w={90} s={1.2}/>)}</>}
  {ph>=0&&!done&&<><As {...thrower}/>{trail&&air>0&&air<.8&&[.1,.2].map(o=><g key={o} opacity={.35} style={{filter:`hue-rotate(${o*900}deg) saturate(2)`}}><Fly c={V} to={DP} k={Math.max(0,air-o)} spin={vic?300:-300}><As {...victim} sh={0}/></Fly></g>)}{air<=0&&<As {...victim}/>}{air>0&&air<.8&&<Fly c={V} to={DP} k={air} spin={vic?300:-300}><As {...victim} sh={0}/></Fly>}{back1>=.12&&walkOut(back1,vic)}{p>.96&&back1>=1&&null}
   {lk>0&&<Tongue a={mouth(thrower)} b={[V[0]+(DP[0]-V[0])*air,V[1]+(DP[1]-V[1])*air]} k={lk} t={t} sag={vic?50:-50} coil={air<=0&&p>.1?1:0} cr={[80,26]}/>}<Burst u={u} at={PH[ph]+len*.14} p={V} d={.22}/><Burst u={u} at={PH[ph]+len*(last?.8:.44)} p={DP} d={.26}/></>}
  {done&&<><As {...endR}/><Tongue a={mE} b={[X+4,900]} k={1} t={t} sag={12}/><Knot p={[(mE[0]+X)/2,(mE[1]+900)/2]} t={t} s={.86}/><Steam u={u} x={xR} y={760} n={5} w={80}/><Burst u={u} at={d} p={[X,980]} d={.7}/></>}
  </Scene12>};

/* ------------------------------------------------ end card: one on the train, one on the platform, one tongue */
export const End:React.FC<{u:number;ep:any}>=({u,ep})=>{const t=u+TE,X=500,cam:Cam={x:500,y:kf(u,[[0,972],[7,962]],lin),z:kf(u,[[0,.8],[7,.83]],lin)},lk=Math.sin(u*2.6)>0?1:-1,c=lerp(u,3.0,3.25,0,1,back),pt=(s:number)=>Math.max(0,Math.sin(u*2.6)*s);
 const R=base(t,830,-1,{g:.96,lean:.02-pt(1)*.08,wing:.55,flap:.6,hN:[730,980],hF:[680,900+Math.sin(u*20)*4],feet:[[-20,0],[110,0]],face:{jaw:.9,look:.6,scared:pt(1)>.5?1:0}}),m=mouth(R),k:P=[(m[0]+X)/2+(pt(1)-pt(-1))*16,(m[1]+905)/2];
 return <><Scene12 t={t} cam={cam} tint="#3a1c52" ring={1} train={<Train t={t} x={X+Math.sin(u*38)*2}><As {...base(t+.4,X-395,1,{g:.8,y:1362,lean:.02,wing:0,hN:[X-290,1010],hF:[X-250,940+Math.sin(u*9)*6],face:{jaw:.8,look:.6,scared:pt(-1)>.5?1:0}})} sh={0}/></Train>} kid={<Spot12 t={t} hide/>}>
   <As {...R}/><Tongue a={m} b={[X+4,905]} k={1} t={t} sag={10}/><Knot p={k} t={t} s={.86}/>
   <Sh x={420} w={80}/><g transform={`translate(420,${G-196}) scale(1.3)`}><Kid5 t={t} happy={.4} look={lk} blink={blinkAt(t,.8)} hN={[-66,14+Math.sin(u*5)*5]} hF={[68,14-Math.sin(u*5)*5]}/></g>{[0,1].map(i=><Num key={i} x={330+i*180} y={1050+Math.sin(u*4+i*2)*9} s={.8}>?</Num>)}</Scene12>
  <At y={286} s={lerp(u,.2,.45,0,1,back)}><div style={{width:800,background:'#0b0b14e6',border:'7px solid #ffc53d',borderRadius:26,padding:'14px 26px'}}><div style={txt(46,'#ffc53d',0)}>Leaderboard</div><div style={{display:'grid',gridTemplateColumns:'1.15fr 1fr',gap:'10px 30px',marginTop:8}}>{ep.table.map(([f,n,v]:any)=><div key={f} style={{display:'flex',alignItems:'center',gap:12}}>{f.split(' ').map((q:string)=><Img key={q} src={staticFile(`flags/${q}.svg`)} style={{height:36,borderRadius:5}}/>)}<span style={txt(42,'#fff',0)}>{n}</span><span style={{...txt(42,'#7dff9d',0),marginLeft:'auto'}}>{v} {v===1?'pt':'pts'}</span></div>)}</div></div></At>
  <Stamp t={u} at={.6} out={99} y={1306} size={58} c="#5b2a9a" a="Who is the original?"/>
  <At y={1392} s={lerp(u,1.6,1.85,0,1,back)}><span style={txt(42,'#ffcf6b',9)}>Train or platform? Comment to decide part 2</span></At>
  <At y={1466} s={c*(1+.025*Math.sin(u*8))}><div style={txt(80,'#fff',16)}>Comment <span style={{color:'#ff9326'}}>your country</span></div></At>
  <At y={1530} o={lerp(u,3.0,3.3)}><span style={txt(26,'#cdd3e2',5)}>Ep. 12 · random draw · seed {ep.seed}</span></At></>};
