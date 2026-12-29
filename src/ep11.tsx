import React from 'react';
import {Easing,Img,staticFile} from 'remotion';
import {K,kf,lerp,back,rnd,P} from './util';
import {blinkAt,txt,At,Stamp} from './ui';
import {Bone} from './rigs';
import {Sav,Swallow,Rings,Note,Burst,Num,Sh,G} from './scenes';
import {Teke,TF} from './cast4';
import {Kid5} from './cast5';
import {Ponti,Nail,Frangi,Petals,PetalBurst,Banana,BananaFruit,LooseLeg} from './cast11';
import {Betrayal} from './twists';
import {Backdrop,Front,Shrine,Defs,Layer,Cam} from './arena';
const lin=(x:number)=>x,inQ=Easing.in(Easing.quad),outQ=Easing.out(Easing.quad);
/* scene start times, the same as in episodes/ep11/build.py */
const T0=5.9,T1=11,T2=21,T3=31,T4=41.2,TE=56.4;
const Scene:React.FC<{t:number;cam:Cam;children:any;over?:any;tint?:string;far?:any}>=({t,cam,children,over,far,tint='#1d2b52'})=><svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0}}><Defs/><Backdrop t={t} cam={cam}/>{far&&<Layer cam={cam} d={.42}>{far}</Layer>}<Layer cam={cam} d={1}><rect x={-1200} y={2080} width={3500} height={1100} fill="#07080f"/>{children}</Layer><Front t={t} cam={cam}/><rect width={1080} height={1920} fill={tint} opacity={.14}/><rect width={1080} height={1920} fill="url(#vig)"/>{over}</svg>;
type KQ=Omit<React.ComponentProps<typeof Kid5>,'t'>;
const Spot:React.FC<{t:number;kid?:KQ|null;x?:number}>=({t,kid,x=104})=><g transform={`translate(888,${G+6})`}>{kid!==null&&<><ellipse cx={x+4} cy={0} rx={62} ry={11} fill="#04050a" opacity={.5}/><g transform={`translate(${x},-152)`}><Kid5 t={t} blink={blinkAt(t,.8)} {...kid}/></g></>}<Shrine t={t}/></g>;
export const Dust:React.FC<{u:number;at:number;x:number;s?:number}>=({u,at,x,s=1})=>{const p=(u-at)/.5;return p<0||p>1?null:<>{[-1,1].map(q=>[0,1,2].map(i=><ellipse key={q+'-'+i} cx={x+q*(60+i*24+p*(90+i*40))*s} cy={G+4-p*30-i*4} rx={(20+p*40)*s} ry={(12+p*20)*s} fill="#8b8290" opacity={.55*(1-p)}/>))}</>};
export const Speed:React.FC<{x:number;d:number;t:number;y?:number}>=({x,d,t,y=1210})=><>{[0,1,2,3,4].map(i=><path key={i} d={`M${x-d*(130+rnd(i+Math.floor(t*20))*70)},${y-110+i*50} h${-d*(170+rnd(i)*190)}`} stroke={i%2?'#fff':'#9fe6e2'} strokeWidth={9} strokeLinecap="round" opacity={.75}/>)}</>;
const wind=(u:number)=>.65+.35*Math.sin(u*28);
/* Pontianak in the world. y = how high she floats; nail = angle of the nail in her near hand (0 points down, -90 forward); nape = the nail in her own neck */
type PQ=React.ComponentProps<typeof Ponti>&{x:number;y?:number;dir?:number;s?:number;nail?:number|null;glow?:number;nape?:number;o?:number;sh?:boolean};
const Po:React.FC<PQ>=({x,y=0,dir=1,s=.95,nail=null,glow=0,nape=0,o=1,sh=true,...q})=>{const f=y-26+Math.sin(q.t*2.6)*11,d=Math.abs(dir)<.12?.12:dir,l=q.lean??0,hx=22*Math.cos(l)+268*Math.sin(l),hy=-330+22*Math.sin(l)-268*Math.cos(l);return <g opacity={o}>{sh&&<Sh x={x} w={118*Math.max(.35,1+y/900)} o={.5*Math.max(.3,1+y/700)}/>}<g transform={`translate(${x},${G+f}) scale(${d*s},${s})`}><Ponti {...q} face={{blink:blinkAt(q.t,.5),...q.face}}/>
 {nape>0&&<g transform={`translate(${hx-66-(1-nape)*90},${hy+40}) rotate(-104)`}><g transform="translate(0,22)"><Nail l={104} glow={nape}/></g></g>}
 {nail!==null&&<g transform={`translate(${q.hN[0]+6},${q.hN[1]-2}) rotate(${nail}) translate(0,74)`}><Nail glow={glow}/></g>}</g></g>};
/* Teke Teke in the world. pin: golden nail through the cap, flower on top. two: the second one, violet uniform */
type TQ={t:number;x:number;y?:number;dir?:number;g?:number;crawl?:number;lean?:number;hip?:number;hN?:P;hF?:P;head?:number;face?:TF;legs?:boolean;fN?:P;fF?:P;sickle?:number|null;sp?:number;rot?:number;pin?:number;two?:boolean;sh?:boolean};
export const Tek:React.FC<TQ>=({t,x,y=0,dir=1,g=1.16,crawl=0,lean=.78,hip=74,hN,hF,sp=19,face,rot=0,pin=0,two=false,sh=true,...q})=>{const p=t*sp,f=(a:number):P=>[156+Math.sin(a)*88*crawl,-Math.max(0,Math.cos(a))*62*crawl],L=lean+Math.sin(t*2.8)*.02,H=hip+Math.sin(t*3)*3+Math.abs(Math.sin(p))*10*crawl,br=Math.sin(t*3)*3,c=Math.cos(L),s=Math.sin(L),nx=10*c+(172+br)*s+4,ny=-H+10*s-(172+br)*c-66,d=Math.abs(dir)<.12?.12:dir;
 return <g>{sh&&<Sh x={x+(q.legs?0:40)*dir} w={(q.legs?100:150)*(1+y/900)} o={.55*(1+y/900)}/>}<g transform={`translate(${x},${G+y}) scale(${d*g},${g}) rotate(${rot})`}><g style={two?{filter:'hue-rotate(58deg) saturate(1.15)'}:undefined}><Teke t={t} lean={L} hip={H} hN={hN??f(p)} hF={hF??f(p+Math.PI)} bones face={{blink:blinkAt(t,.3),...face}} {...q}/></g>
 {pin>0&&<g transform={`translate(${nx},${ny}) rotate(${q.head??0})`}><g transform={`translate(-22,${-132-(1-pin)*70}) rotate(-24)`}><Nail l={92} glow={.6}/></g><Frangi x={-46} y={-62} s={pin*.95} r={Math.sin(t*2)*8}/></g>}</g></g>};
/* a point of El Silbon's hat: x,dir,g,lean,hip as given to Sav */
const hat=(x:number,dir:number,g:number,lean:number,px=-14,py=-556,hip=505):P=>{const c=Math.cos(lean),s=Math.sin(lean);return [x+dir*g*(px*c-py*s),G+g*(-hip+px*s+py*c+hip-505)]};
/* what the nail does to him: flower on the hat, pink cheeks, nail through the crown */
const Sweet:React.FC<{t:number;x:number;dir:number;g:number;lean:number;k:number;nail?:boolean;fl?:number}>=({t,x,dir,g,lean,k,nail=true,fl=1})=>{const n=hat(x,dir,g,lean,-24,-542),f=hat(x,dir,g,lean,-52,-478),c1=hat(x,dir,g,lean,14,-366),c2=hat(x,dir,g,lean,100,-360);return <g>{nail&&<g transform={`translate(${n[0]},${n[1]-(1-k)*90}) rotate(${-20*dir})`}><Nail glow={.7} l={108} s={g}/></g>}{fl>0&&<><Frangi x={f[0]} y={f[1]} s={k*1.35*g*fl} r={Math.sin(t*2)*8}/>{[c1,c2].map((c,i)=><ellipse key={i} cx={c[0]} cy={c[1]} rx={[21,11][i]*k*g} ry={12*k*g} fill="#ff8a7a" opacity={.6*fl}/>)}</>}</g>};
const Ha:React.FC<{u:number;at:number;x:number;y:number;s:number;c?:string;r?:number}>=({u,at,x,y,s,c='#fff',r=0})=>{const k=u-at;return k<0||k>1.1?null:<g transform={`rotate(${r} ${x} ${y})`} opacity={1-lerp(k,.8,1.1)}><Num x={x+Math.sin(u*40)*3*s} y={y-k*34*s} s={lerp(k,0,.16,0,s,back)} c={c}>HA</Num></g>};

/* ------------------------------------------------ setup: three nails, four nightmares */
export const Setup:React.FC<{u:number}>=({u})=>{const t=u+T0,cam:Cam={x:kf(u,[[0,330],[1.4,370],[1.9,640],[2.6,650],[3.5,655],[4.3,520],[5.1,510]]),y:kf(u,[[0,980],[1.4,950],[1.9,760],[2.6,720],[3.5,715],[4.3,880],[5.1,870]]),z:kf(u,[[0,1.18],[1.4,1.08],[1.9,1.3],[2.6,1.55],[3.5,1.6],[4.3,1.0],[5.1,1.05]])};
 const m=(1-lerp(u,0,1.7,0,1,outQ))*-330,wk=u<1.6?1:0,dn=lerp(u,1.25,2.0,0,1,outQ),turn=kf(u,[[3.75,1],[4.0,-1]]),n=[2.62,2.86,3.1],back1=lerp(u,4.0,4.4)*-40;
 return <Scene t={t} cam={cam} tint="#1d3b52">
  <Sav t={t} x={-30+m*1.1+back1} dir={1} g={.94} lean={.14} stride={wk*.5} full={.8} bright={.4}/><Sav t={t+.7} x={170+m+back1} dir={1} g={.88} lean={.14} stride={wk*.5} full={.6} bright={.52} wh={u<1.6?wind(u)*.8:0}/>
  <g style={{filter:'brightness(.72)'}}><Tek t={t} x={130+m+back1} crawl={wk||.12} sickle={-30}/></g><g style={{filter:'brightness(.9)'}}><Tek t={t+.4} two x={305+m+back1} crawl={wk||.12} face={{mood:'mad'}}/></g>
  <Spot t={t} x={104} kid={{up:kf(u,[[0,.4],[.5,1],[4.0,.9]]),look:-1,happy:lerp(u,2.4,2.8)}}/>
  <Po t={t} x={690} y={-1150*(1-dn)-20} dir={turn} fly={1-dn} hN={u>2.3&&u<3.7?[-92+Math.sin(u*5)*4,-668]:u>3.7?[96,-320]:[130,-330]} hF={u>3.7?[140,-350]:[170,-360+Math.sin(u*3)*14]} head={u>2.3&&u<3.7?6:0} face={{laugh:u>3.8?.6+.3*Math.sin(u*14):0,look:u<3.7?.5:.3,pins:3}} claw={.9}/>
  {n.map((q,i)=>u>q&&u<3.75?<Num key={i} x={[545,618,715][i]} y={[520,450,430][i]} s={lerp(u,q,q+.16,0,.72,back)}>{i+1}</Num>:null)}
  {u>4.05&&<>{[0,1,2,3].map(i=><Num key={i} x={[36,200,262,440][i]} y={[380,440,930,930][i]} s={lerp(u,4.05+i*.1,4.2+i*.1,0,.9,back)} c="#ff4350">{i+1}</Num>)}</>}
  <Petals t={t} n={16} o={lerp(u,.5,1.2)}/><Notes u={u} at={.1} n={4}/></Scene>};
const Notes:React.FC<{u:number;at:number;n:number;a?:P;b?:P;s0?:number;s1?:number;every?:number}>=({u,at,n,a=[300,560],b=[640,420],s0=.7,s1=.3,every=.3})=><>{Array.from({length:n},(_,i)=>{const k=(u-at-i*every)/1.2;return k<0||k>1?null:<Note key={i} i={i} x={a[0]+(b[0]-a[0])*k} y={a[1]+(b[1]-a[1])*k+Math.sin(k*8+i)*28} s={s0+(s1-s0)*k} r={Math.sin(k*9+i)*18} o={k>.8?(1-k)*5:1}/>})}</>;

/* ------------------------------------------------ fight 1: she lives in the banana tree, and half girls cannot climb */
const BX=640;
export const F1:React.FC<{u:number}>=({u})=>{const t=u+T1,d=8.2,done=u>=d,cam:Cam={x:kf(u,[[0,330],[1.1,380],[2.0,520],[2.7,560],[3.6,560],[6.0,560],[7.0,500],[8.1,470],[8.8,500],[10,510]]),y:kf(u,[[0,1010],[1.1,960],[2.0,900],[2.7,760],[3.6,770],[6.0,780],[7.0,860],[8.1,960],[8.8,890],[10,880]]),z:kf(u,[[0,1.3],[1.1,1.1],[2.0,1.0],[2.7,.88],[3.6,.9],[6.0,.93],[7.0,.95],[8.1,1.2],[8.8,1.02],[10,1.07]])};
 const hit=2.36,tx=kf(u,[[0,-260],[.95,190],[1.9,170],[hit,480],[2.7,430],[3.2,500],[6.6,500],[7.0,470]],u>1.9&&u<hit?inQ:lin),run=u<.95||(u>1.9&&u<hit),up=lerp(u,1.95,2.45,0,1,outQ),dive=lerp(u,6.55,7.35),shake=u>hit?Math.sin((u-hit)*34)*9*Math.exp(-(u-hit)*2.6):0;
 /* two tries at the trunk, two slides back down */
 const cl=kf(u,[[3.2,0],[3.9,-250],[4.05,-255],[4.5,0],[4.75,0],[5.45,-330],[5.65,-338],[6.15,0]]),onT=u>3.05&&u<6.2,slide=(u>4.05&&u<4.5)||(u>5.65&&u<6.15);
 const px=u<6.55?BX+10:kf(u,[[6.55,BX+10],[7.35,255]]),py=-300*up*(1-dive)-Math.sin(dive*Math.PI)*150,pdir=u<6.55?-1:kf(u,[[6.7,-1],[6.95,1]]),draw=lerp(u,5.6,5.95),tap=lerp(u,7.75,8.05)-lerp(u,8.05,d-.02,0,1,inQ),pull=u>5.55&&u<5.95;
 const hN:P=done?[150+Math.sin(u*3)*8,-300]:pull?[-92,-668]:draw>=1?[150+tap*50,-400-tap*95]:u<1.9?[140,-330+Math.sin(u*3)*10]:[110,-250];
 return <Scene t={t} cam={cam} tint="#12404a">
  <Spot t={t} x={104} kid={{up:kf(u,[[0,.6],[1.9,.2],[3.4,.9],[8.6,.9],[9.0,1.1]]),look:-1,happy:lerp(u,3.6,3.9)}}/>
  <g transform={`translate(${BX},${G+4})`}><Banana t={t} shake={shake} front={false}/>{u<2.12&&<Banana t={t} shake={shake} front/>}</g>
  {u<6.55&&<Po t={t} x={px} y={py} dir={pdir} sh={u<2.2} fly={u>1.95&&u<2.5?.9:0} hN={hN} hF={u>2.5?[190,-300+Math.sin(u*8)*16]:[170,-380]} nail={!pull&&draw>=1?-30:null} glow={1} face={{laugh:u>3.9?.55+.4*Math.sin(u*15):u>1.9&&u<2.5?.3:0,shock:u>1.7&&u<2.2?.6:0,look:u>2.5?-.2:.3,pins:draw>=.5?2:3}} head={u>2.6?10:0}/>}
  {u>=2.12&&<g transform={`translate(${BX},${G+4})`}><Banana t={t} shake={shake} front fruit={u<5.7?1:.001}/></g>}
  {/* claw marks stay in the bark */}
  {u>4.05&&[0,1,2,3].map(i=><path key={i} d={`M${BX-34+i*13},${G-300+(i%2)*14} V${G-300+lerp(u,4.05,4.5,0,190)}`} stroke="#22331f" strokeWidth={6} strokeLinecap="round"/>)}
  {u>=hit&&u<7&&<g transform={`translate(${BX-20},${G-190}) rotate(${62+shake})`} opacity={1-lerp(u,6.6,7)}><g transform="translate(-110,0) scale(.95)"><path d="M0,60 V-120" stroke={K} strokeWidth={24} strokeLinecap="round"/><path d="M0,60 V-120" stroke="#8a5a2e" strokeWidth={12} strokeLinecap="round"/><path d="M-12,-108 C20,-190 70,-190 100,-160 C70,-158 40,-140 14,-92Z" fill="#d9e6f2" stroke={K} strokeWidth={8}/></g></g>}
  {/* a banana lands on the cap */}
  {u>5.62&&u<7.3&&(()=>{const k=lerp(u,5.62,6.2,0,1,inQ),b=Math.max(0,u-6.2);return <g transform={`translate(${BX-34-k*60-b*130},${740+k*330+(b>0?-420*b+900*b*b:0)}) rotate(${u*300})`}><BananaFruit/></g>})()}
  <Tek t={t} x={onT?BX-96+Math.sin(u*30)*(slide?3:0):tx} y={cl} rot={onT?-46:0} sh={!onT} crawl={run?1:onT&&!slide?.8:.12} sickle={u<hit?(u>1.5?-70:-30):null} pin={u>=d-.04?1:0} lean={u>1.3&&u<1.9?.62:.78}
    hN={done?[222+Math.sin(u*9)*16,-92]:undefined} hF={done?[272-Math.sin(u*9)*16,-100]:undefined} head={u>6.2&&u<8?Math.sin(u*9)*9:done?Math.sin(u*5)*5:onT?-14:0} face={{mood:done?'happy':slide||u>6.15?'scared':u>hit&&u<3.1?'confused':'mad'}}/>
  {u>=6.55&&<Po t={t} x={done?kf(u,[[d,255],[9,225]]):px} y={py} dir={pdir} fly={u<7.35?.8:0} lean={u<7.35?.18:.05+(u>8.05&&u<d+.2?.16:0)} hN={hN} hF={[180,-300]} nail={done?null:kf(u,[[7.3,-30],[7.75,-44],[8.05,-64],[d,-40]])} glow={1} face={{laugh:done?.35+.3*Math.sin(u*13):0,pins:2,look:.6}} head={6}/>}
  {run&&<Speed x={tx} d={1} t={t}/>}<Burst u={u} at={hit} p={[BX-30,1120]} d={.42}/><Dust u={u} at={.95} x={190}/><Dust u={u} at={4.5} x={540}/><Dust u={u} at={6.15} x={540}/>
  {u>1.0&&u<1.9&&<Num x={BX-20} y={470} s={lerp(u,1.0,1.15,0,1.3,back)} c="#ff4350">!</Num>}
  {[2.9,3.3,4.1,4.3,5.7,5.95].map((a,i)=><Ha key={a} u={u} at={a} x={[430,850,400,860,420,850][i]} y={[560,520,520,590,560,540][i]} s={.85} r={i%2?10:-10} c={i%2?'#ffcf6b':'#fff'}/>)}
  <PetalBurst u={u} at={d} p={[560,1000]} n={26} r={430}/><Petals t={t} n={12} o={.9}/></Scene>};

/* the first one is gentle now and watches from the roadside */
const DoneTeke:React.FC<{t:number;x?:number;y?:number;s?:number}>=({t,x=60,y=-60,s=.72})=><g transform={`translate(${x},${G+y}) scale(${s}) translate(${-x},${-G})`}><Tek t={t} x={x} pin={1} face={{mood:'happy'}} head={Math.sin(t*3)*5} hN={[222+Math.sin(t*8)*16,-92]} hF={[272-Math.sin(t*8)*16,-100]}/></g>;

/* ------------------------------------------------ fight 2: she wants legs, he carries bones */
const SM:P=[285,1120];
export const F2:React.FC<{u:number}>=({u})=>{const t=u+T2,d=8.2,done=u>=d,bt=5.3,cam:Cam={x:kf(u,[[0,520],[1.5,540],[2.0,620],[3.4,560],[3.9,510],[5.2,515],[6.3,430],[7.2,470],[8.1,510],[10,515]]),y:kf(u,[[0,880],[1.5,880],[2.0,900],[3.4,890],[3.9,910],[5.2,905],[6.3,930],[7.2,860],[8.1,850],[10,860]]),z:kf(u,[[0,.9],[1.5,.92],[2.0,1.0],[3.4,.95],[3.9,1.0],[5.2,1.03],[6.3,1.0],[7.2,.9],[8.1,.92],[10,.97]])};
 const z1=u<.62,z2=u>.72&&u<1.12,z3=u>1.35&&u<1.86,tx=z1?kf(u,[[0,1250],[.6,-260]],lin):z2?kf(u,[[.72,-260],[1.1,1300]],lin):u<1.35?-900:kf(u,[[1.35,-300],[1.84,640],[2.6,610],[bt+.1,610]],lin),tdir=z1?-1:u<4.15?1:kf(u,[[4.15,1],[4.35,-1]]);
 const rec=lerp(u,1.82,1.95)-lerp(u,2.5,2.9),leap=lerp(u,bt+.62,bt+.95,0,1,inQ),inside=u>=bt+.95&&u<7.3,out=lerp(u,7.3,7.95,0,1,lin),fight=inside?1:0,shk=fight*Math.sin(u*44);
 const sx=kf(u,[[7.3,85],[7.9,60]]),legsOn=u>=d-.45,tw:P=[SM[0]+(500-SM[0])*out,-Math.sin(out*Math.PI)*360*(1-out*.2)],bt0=lerp(u,3.85,4.2,0,1,inQ);
 return <Scene t={t} cam={cam} tint={u>bt&&u<d?'#3a1c62':'#3c2450'} over={<Betrayal b={u-bt} d={.95} t={t}/>}>
  <g transform="translate(700,1240) scale(.42)"><Banana t={t}/></g>
  <Spot t={t} x={104} kid={{up:kf(u,[[0,.6],[.6,.1],[3.6,.8],[5.4,.4],[7.8,.9],[8.6,1.1]]),look:-1,happy:lerp(u,8.2,8.5)}}/>
  {/* El Silbon waits with the sack wide open */}
  <Sav t={t} x={sx+shk*10} dir={1} g={.96} lean={u<bt?.16:fight?-.12+shk*.05:done?-.12:.02} sack={false} hN={done?null:[SM[0]-120,985+shk*8]} hF={done?[sx+150,G-380]:[SM[0]-64,948-shk*8]} oF={done?1:.15} wide={u>bt+.9?1:0} rec={done?.35:0} head={u<bt?8:fight?Math.sin(u*30)*4:-8} stride={0}/>
  {!done&&<ellipse cx={SM[0]-110} cy={G+6} rx={170} ry={20} fill="#04050a" opacity={.5}/>}
  {(u<bt+.62||z1||z2)&&u>-1&&!(u>1.12&&u<1.35)&&<Tek t={t} two x={tx} y={-Math.sin(lerp(u,1.55,2.1,0,1,lin)*Math.PI)*190} dir={tdir} crawl={z1||z2||z3?1:.12} sp={26} sickle={u<4.15?(z3?-90:-40+Math.sin(u*5)*10):null} head={u>4.3?Math.sin(u*5)*4:0} face={{mood:u<4.1?'mad':u<bt?'confused':'happy',look:0}} hN={u>4.7&&u<bt+.62?[170,-150]:undefined}/>}
  {done?null:<Swallow id="p2" at={SM} o={1+fight*.1*Math.sin(u*30)} s={.95} rot={Math.sin(u*(fight?38:5))*(fight?5:1.2)}>{leap>0&&leap<1&&<g transform={`translate(${610+(SM[0]-120-610)*leap-610},${-Math.sin(leap*Math.PI)*150}) `}><Tek t={t} two x={610} dir={-1} sh={false} face={{mood:'happy'}} crawl={.6}/></g>}</Swallow>}
  {done&&<><ellipse cx={SM[0]-20} cy={G+6} rx={150} ry={18} fill="#04050a" opacity={.5}/><Swallow id="p3" at={[SM[0]+70,1238]} o={.12+.03*Math.sin(u*4)} s={.62} rot={7}/></>}
  {/* a bone rolls out: clack */}
  {u>3.8&&u<bt+.9&&<g transform={`translate(${SM[0]+bt0*110},${1200+bt0*106}) rotate(${90+bt0*360}) scale(.9)`}><Bone x={0} y={-30} r={0} l={64}/></g>}
  {u>4.55&&u<bt&&<g transform={`translate(${610},${800+Math.sin(u*4)*6}) scale(${lerp(u,4.55,4.75,0,1,back)})`}><circle cx={-24} cy={128} r={14} fill="#fff" stroke={K} strokeWidth={6}/><circle cx={-6} cy={98} r={20} fill="#fff" stroke={K} strokeWidth={6}/><path d="M-120,10 C-160,-60 -100,-110 -50,-96 C-20,-140 60,-136 78,-92 C140,-96 156,-10 110,20 C100,70 20,80 -10,58 C-50,84 -120,62 -120,10Z" fill="#fff" stroke={K} strokeWidth={8}/><g transform="translate(-34,-18)"><LooseLeg s={.44} r={8}/></g><g transform="translate(34,-18)"><LooseLeg s={.44} r={-4}/></g></g>}
  {/* bones fly while she looks for a matching pair */}
  {u>bt+.95&&u<8.3&&Array.from({length:14},(_,i)=>{const b=bt+1.0+i*.13,p=(u-b)/.95;if(p<0||p>1)return null;const vx=-80+rnd(i)*520,vy=520+rnd(i+9)*420;return <g key={i} transform={`translate(${SM[0]+30+vx*p},${1080-vy*p+1020*p*p}) rotate(${p*700*(i%2?1:-1)+i*50}) scale(${.85})`}><Bone x={0} y={-30} r={0} l={50+rnd(i)*24}/></g>})}
  {/* and out she comes, on a pair that nearly fits */}
  {u>=7.3&&<Tek t={t} two x={done?500+Math.sin(u*7)*8:tw[0]} y={done?-Math.abs(Math.sin(u*7))*26:tw[1]} legs={legsOn} lean={legsOn?.06:.5} hip={legsOn?250:110} fN={done?[-34+Math.sin(u*7)*30,-Math.max(0,Math.sin(u*7))*40]:[-60,-30]} fF={done?[40-Math.sin(u*7)*30,-Math.max(0,-Math.sin(u*7))*40]:[70,-10]} hN={legsOn?[164,-330+Math.sin(u*9)*24]:[210,-110]} hF={legsOn?[212,-370-Math.sin(u*9)*24]:[250,-130]} face={{mood:'happy'}} head={Math.sin(u*7)*5}/>}
  <Po t={t} x={kf(u,[[7.9,930],[8.7,880]])+rec*40} y={-215+lerp(u,8,8.7)*90} dir={-1} s={.92} lean={-rec*.2} hN={rec>.3?[90,-400]:[130,-330]} hF={u>bt+.8&&u<8?[170,-420]:[170,-370]} head={-rec*8} face={{pins:2,shock:u<5.3?Math.max(.0,rec):u<7.6?1:0,laugh:u>8?.4+.3*Math.sin(u*14):0,look:.3}} torn={u>1.9?1:0}/>
  {(z1||z2||z3)&&<Speed x={tx} d={z1?-1:1} t={t}/>}
  {u>1.78&&u<2.1&&[0,1,2].map(i=><path key={i} d={`M${730+i*24},${800+i*46} q150,60 190,${230-i*30}`} stroke={i===1?'#fff':'#c9a5ff'} strokeWidth={14} fill="none" strokeLinecap="round" opacity={1-lerp(u,1.92,2.1)}/>)}
  <PetalBurst u={u} at={1.84} p={[900,960]} n={14} r={280}/><Burst u={u} at={1.84} p={[880,940]}/><Burst u={u} at={4.2} p={[395,1300]} d={.3}/><Burst u={u} at={7.32} p={[SM[0]+40,1080]} d={.4}/><Burst u={u} at={d} p={[500,1000]} d={.5}/><Dust u={u} at={d} x={500} s={1.2}/>
  <Petals t={t} n={8} x0={560} o={.8}/></Scene>};

/* ------------------------------------------------ fight 3: his whistle and her laugh play the same trick */
export const F3:React.FC<{u:number}>=({u})=>{const t=u+T3,d=8.4,done=u>=d,cam:Cam={x:kf(u,[[0,430],[1.6,500],[2.4,540],[2.9,520],[4.2,530],[4.9,390],[6.2,370],[7.4,380],[8.3,390],[9.0,470],[10.2,480]]),y:kf(u,[[0,850],[1.6,840],[2.4,830],[2.9,690],[4.2,680],[4.9,620],[6.2,590],[7.4,640],[8.3,690],[9.0,795],[10.2,800]]),z:kf(u,[[0,1.05],[1.6,1.12],[2.4,1.1],[2.9,.96],[4.2,1.0],[4.9,1.26],[6.2,1.42],[7.4,1.2],[8.3,1.18],[9.0,1.0],[10.2,1.05]])};
 const van=2.42,sx=kf(u,[[0,60],[1.7,330],[van,400],[3.2,380],[8,380]]),reach=lerp(u,1.8,van-.02)-lerp(u,2.9,3.3),str=u<1.7?.5:0,near=lerp(u,4.5,5.0),fear=lerp(u,6.1,6.35)*(1-lerp(u,d-.03,d)),tap=lerp(u,7.5,7.95)-lerp(u,7.95,d-.02,0,1,inQ),ln=done?.02+.1*lerp(u,8.9,9.3):kf(u,[[0,.1],[1.8,.12],[van,.36],[3.2,-.04],[6.0,.02],[6.4,-.02]])+fear*Math.sin(u*34)*.006;
 const listen=u>2.9&&u<6.1;
 return <Scene t={t} cam={cam} tint={near>.5&&!done?'#5a0f3c':'#1a2f5a'} far={u>2.7&&u<4.7?<g opacity={lerp(u,2.7,2.9)*(1-lerp(u,4.4,4.7))}><g transform={`translate(${690+Math.sin(u*2)*10},${800}) scale(.3)`}><Ponti t={t} hN={[150,-470]} hF={[190,-450]} fly={.6} lean={.1} face={{laugh:.7+.3*Math.sin(u*16),pins:2}}/></g></g>:null}>
  <DoneTeke t={t} x={-50} y={-120} s={.6}/>
  <Spot t={t} x={104} kid={{up:kf(u,[[0,.6],[1.8,.3],[3.2,.8],[8.8,.8],[9.2,1.1]]),look:-1,happy:lerp(u,8.7,9)}}/>
  {/* he is behind her while the sound comes from the hills */}
  {near>0&&<Po t={t} x={done?kf(u,[[d,165],[9.1,700]]):165} y={done?kf(u,[[d,-330],[8.8,-420],[9.2,-30]]):-330-lerp(u,7.2,7.8)*105} dir={done?kf(u,[[9.0,1],[9.25,-1]]):1} o={near} sh={u>9} s={.98} fly={u>d&&u<9.1?.8:0} lean={.12+tap*.05} hN={done?[130,-330]:u<6.9?[120,-400+Math.sin(u*4)*8]:u<7.2?[-92,-668]:[190+tap*22,-500-tap*62]} hF={[170,-420]} head={8} face={{laugh:done?.3+.25*Math.sin(u*13):.25+.2*Math.sin(u*9),look:.8,pins:u>7.1?1:2}}/>}
  <Sav t={t} x={sx} dir={1} stride={str} lean={ln} full={.12} wh={u<1.7?wind(u):listen&&u<4.4?wind(u)*.7:0} wide={fear} closed={done?1:listen&&u>3.2&&u<4.6?.9:undefined} hF={reach>.05?[sx+150+reach*150,G-560-reach*40]:done?[sx+190,G-520+Math.sin(u*4)*12]:fear>.4?[sx+170,G-520+Math.sin(u*34)*6]:null} oF={done?.2:reach>.3?1:.7} head={done?6+Math.sin(u*3)*4:listen?-10+Math.sin(u*3)*4:fear*-4}/>
  {u>7.2&&!done&&(()=>{const n=hat(sx,1,.99,ln,-24,-542);return <g transform={`translate(${n[0]-14},${n[1]-96+Math.sin(u*9)*5*(1-tap)+lerp(u,7.95,d-.02,0,90,inQ)}) rotate(-20)`}><Nail glow={1.2} l={108}/></g>})()}
  {done&&<><Sweet t={t} x={sx} dir={1} g={.99} lean={ln} k={lerp(u,d-.03,d+.2,.3,1,back)}/><Frangi x={sx+208} y={G-548+Math.sin(u*4)*12} s={lerp(u,8.7,8.95,0,1.3,back)} r={u*20}/></>}
  {u<van&&<Po t={t} x={700} y={-20} dir={1} hN={[120,-360]} hF={u>.5?[96,-560]:[170,-380]} claw={.5} head={Math.sin(u*3)*4} face={{look:.9,pins:2}}/>}
  <PetalBurst u={u} at={van} p={[700,900]} n={34} r={360} d={1.2}/><PetalBurst u={u} at={4.55} p={[200,640]} n={10} r={180}/>
  <Notes u={u} at={.1} n={6} a={[sx+170,640]} b={[960,470]} s0={.8} s1={.22} every={.26}/>
  {/* loud means far */}
  {[2.95,3.2,3.45,3.75,4.0].map((a,i)=><Ha key={a} u={u} at={a} x={[740,900,800,930,740][i]} y={[430,520,400,760,860][i]} s={[1.7,1.9,1.7,1.4,1.4][i]} r={[-10,0,10,-6,8][i]} c={i%2?'#ffcf6b':'#fff'}/>)}<Rings u={u} from={2.85} to={4.2} at={[690,560]} d={[-60,60]} c="#fff" every={.22} big={330}/>
  {/* soft means close */}
  {[4.85,5.35,5.85].map((a,i)=><Ha key={a} u={u} at={a} x={[306,330,300][i]} y={[318,300,322][i]} s={.55} c="#ffd0dc" r={-8}/>)}
  {fear>.3&&[0,1].map(i=>{const p=(u*1.2+i*.5)%1;return <path key={i} d="M0,-16 q-9,16 0,22 q9,-6 0,-22Z" transform={`translate(${sx+150+i*26},${330+i*50+p*120}) scale(1.5)`} fill="#8fe2ff" stroke={K} strokeWidth={4} opacity={1-p}/>})}
  {u>6.1&&u<6.9&&<Num x={sx+190} y={300} s={lerp(u,6.1,6.25,0,1.1,back)} c="#ff4350">!</Num>}
  <PetalBurst u={u} at={d} p={[sx+40,420]} n={26} r={430}/><Petals t={t} n={12} o={.85}/></Scene>};

/* ------------------------------------------------ boss: he can count, and he has read the legend */
const COOL={filter:'hue-rotate(-24deg) saturate(.72) brightness(.94)'};
export const F4:React.FC<{u:number}>=({u})=>{const t=u+T4,d=13,done=u>=d,cam:Cam={x:kf(u,[[0,380],[1.4,410],[2.1,410],[2.7,350],[3.1,340],[4.6,520],[5.6,560],[6.5,500],[7.3,470],[9,480],[10.4,500],[11.4,510],[12.8,515],[13.6,510],[15.2,500]]),y:kf(u,[[0,820],[1.4,740],[2.1,720],[2.7,620],[3.1,620],[4.6,780],[5.6,780],[6.5,700],[7.3,540],[9,540],[10.4,555],[11.4,565],[12.8,580],[13.6,620],[15.2,740]]),z:kf(u,[[0,1.02],[1.4,.94],[2.1,.96],[2.7,1.2],[3.1,1.2],[4.6,.94],[5.6,.95],[6.5,.86],[7.3,.74],[9,.74],[10.4,.76],[11.4,.77],[12.8,.8],[13.6,.8],[15.2,.9]])};
 const pl=2.75,rise=lerp(u,.15,1.3),grow=lerp(u,6.75,7.5,0,1,back)*(1-lerp(u,13.3,14.1)),gB=1.1+.36*grow,bx=kf(u,[[0,-60],[1.3,70],[3.4,70],[4.5,150],[6.8,190],[10.2,190],[12.2,230]]),bw=(u<1.3||u>3.6&&u<4.5)?.45:0,lnB=.05+(u>1.6&&u<3?.06:0)+(u>10.2&&!done?lerp(u,10.2,12.4)*.1:0)-(u<1.3?.0:0);
 const kx=kf(u,[[3.7,330],[5.6,880]],lin),kw=u>3.7&&u<5.6?.75:0,kdir=u<3.6?1:kf(u,[[5.6,1],[5.8,-1]]),woke=lerp(u,pl,pl+.12),kh=hat(330,1,.99,.02,-24,-542);
 const grab=lerp(u,2.05,2.55),nailP:P=u<pl?[kh[0],kh[1]]:[0,0],handUp:P=u<pl?[bx+150+(kh[0]-34-bx-150)*grab,560+(kh[1]-96-560)*grab]:u<10.4?[bx+170*gB,G-gB*(640+Math.sin(u*3)*10)]:[0,0];
 /* she strikes, he simply grows out of reach */
 const px=kf(u,[[0,690],[3.0,700],[5.55,640],[5.75,680],[6.55,385],[7.0,520],[8.2,590],[13.2,590]]),dash=lerp(u,5.75,6.5,0,1,inQ),pdir=u<9.0?-1:kf(u,[[9.0,-1],[9.25,1]]),py=u<5.7?-20:kf(u,[[5.7,-20],[6.0,-90],[6.55,-40],[7.4,-60],[8.4,-120],[12.6,-90],[13.4,-10]]);
 const sneak=lerp(u,10.4,11.7),stab=lerp(u,12.45,d-.02,0,1,inQ),neck:P=[px-74,G+py-26-560],hB:P=u<10.4?handUp:[handUp0(bx,gB,u)[0]+(neck[0]-92-handUp0(bx,gB,u)[0])*sneak+stab*66,handUp0(bx,gB,u)[1]+(neck[1]-54-handUp0(bx,gB,u)[1])*sneak+stab*30];
 const has=u>=5.05&&u<6.6,kind=done?1:0,mine=u>=6.6;
 const fly=lerp(u,6.6,7.5,0,1,lin),fp:P=[400+fly*330,1010-Math.sin(fly*Math.PI)*330+fly*320];
 return <Scene t={t} cam={cam} tint={done?'#3a2c4a':'#5a0f1c'}>
  <DoneTeke t={t} x={-250} y={-90}/>
  <Spot t={t} kid={null}/>
  <Petals t={t} n={12} x0={300} o={done?1:.7}/>
  {/* the second brother: taller, colder, counting */}
  <g style={COOL}><Sav t={t+.9} x={bx} dir={1} g={gB*(.72+.28*rise)} stride={bw} lean={lnB+.24*(1-rise)} hip={505-120*(1-rise)} full={1.2} hF={u>1.5&&u<2.05?[bx+300,520+Math.sin(u*9)*20]:u<1.5?null:u<pl?handUp:done?(u<13.6?[neck[0]-60,neck[1]-60]:[bx+230,G-gB*430]):hB} oF={u>1.5&&u<2.05?.3:u<10.4&&u>pl?.1:done?.8:.1} aF={undefined} head={u<2?6:u>10?10:4} wh={u>8.0&&u<9.6?0:0}/></g>
  {u>=pl&&!done&&<g transform={`translate(${hB[0]+10},${hB[1]}) rotate(${u<10.4?8+Math.sin(u*4)*5:kf(u,[[10.4,8],[11.7,-62],[12.4,-66],[d,-82]])}) translate(0,72)`}><Nail glow={.8+.3*Math.sin(u*9)} s={1.05}/></g>}
  {/* the first brother: sweet until the nail is gone */}
  <Sav t={t} x={kx} dir={kdir} stride={kw} lean={u<pl?.02:kw?.16:.08} full={.12} closed={u<pl?1:undefined} wide={u>pl&&u<3.5?1:0} rec={u>pl&&u<3.4?.35:0} head={u<pl?6+Math.sin(u*3)*4:-2} hF={u<pl?[520,G-520+Math.sin(u*4)*12]:done?[kx-150,G-650]:null} oF={u<pl?.2:.8} wh={u>3.9&&u<5.2||u>8.9&&u<11.6?wind(u):0}/>
  {u<3.3&&<Sweet t={t} x={330} dir={1} g={.99} lean={.02} k={1} nail={u<pl} fl={1-lerp(u,pl,pl+.3)}/>}
  {u<pl?<Frangi x={538} y={G-548+Math.sin(u*4)*12} s={1.3} r={20}/>:u<4&&<g transform={`translate(${538+(u-pl)*40},${Math.min(G-10,G-548+(u-pl)*(u-pl)*1100)}) rotate(${(u-pl)*300})`} opacity={1-lerp(u,3.6,4)}><Frangi s={1.2} c="#a58f6a"/></g>}
  {/* counting nails */}
  {u>1.0&&u<2.1&&<Num x={kh[0]-70} y={kh[1]-150} s={lerp(u,1.0,1.15,0,1.1,back)}>1</Num>}{u>1.45&&u<2.1&&<Num x={775} y={510} s={lerp(u,1.45,1.6,0,1.1,back)}>2</Num>}
  <Burst u={u} at={pl} p={[kh[0],kh[1]-60]} d={.45}/>
  <Po t={t} x={px} y={py} dir={pdir} fly={dash*(1-lerp(u,6.5,6.9))} lean={dash*(1-lerp(u,6.5,6.9))*.3-(u>6.6&&u<8.2?.1:0)} hN={kind?[90,-310+Math.sin(u*3)*8]:u>4.7&&u<5.05?[-92,-668]:has?[150+dash*40,-430+dash*60]:mine&&u<8.8?[112,-390]:[130,-340]} hF={kind?[130,-330]:u>9.2?[90,-560]:mine&&u<8.8?[166,-410]:[170,-390]} nail={has?kf(u,[[5.05,-20],[5.7,-60],[6.5,-84]]):null} glow={1} nape={done?lerp(u,d-.02,d+.1,.6,1):0} head={kind?6+Math.sin(u*2)*4:mine&&u<8.8?-14:0} claw={.9} bloom={lerp(u,d,d+.5,0,1,back)*kind} face={{kind,pins:u<4.9?1:0,shock:(u>pl&&u<4.2)||(u>6.6&&u<8.8)?1:0,laugh:0,look:u>9?.8:.3}}/>
  {/* her last nail bounces off a boot and sticks in the road */}
  {u>=6.6&&<g transform={`translate(${fp[0]},${fp[1]}) rotate(${fly<1?fly*760:42+Math.sin(u*30)*Math.exp(-(u-7.5)*5)*12})`}><Nail s={.9}/></g>}<Burst u={u} at={6.6} p={[380,1010]} d={.4}/><Dust u={u} at={7.5} x={730} s={.6}/>
  {grow>0&&u<8.2&&[0,1,2,3].map(i=><path key={i} d={`M${bx-170+i*115},${760-lerp(u,6.8,8)*300} v${-150-i%2*60}`} stroke={i%2?'#fff':'#ff9326'} strokeWidth={13} strokeLinecap="round" opacity={(1-lerp(u,7.6,8.2))*.8}/>)}
  <Dust u={u} at={6.9} x={bx+40} s={1.4}/><Notes u={u} at={4.0} n={4} a={[kx+140,620]} b={[kx+360,520]}/><Notes u={u} at={8.9} n={9} a={[kx-190,560]} b={[px+60,380]} s0={.8} s1={.25} every={.29}/>
  {u>9.3&&u<12.4&&<Num x={px-30} y={G+py-850+Math.sin(u*8)*8} s={lerp(u,9.3,9.45,0,1.1,back)}>?</Num>}
  <PetalBurst u={u} at={d} p={[px,760]} n={36} r={480} d={1.3}/></Scene>};
/* where the second brother holds the stolen nail while he waits */
function handUp0(bx:number,g:number,u:number):P{return [bx+170*g,G-g*(640+Math.sin(u*3)*10)]}

/* ------------------------------------------------ end card: somebody has to pull that nail out */
export const End:React.FC<{u:number;ep:any}>=({u,ep})=>{const t=u+TE,cam:Cam={x:kf(u,[[0,500],[7,520]],lin),y:kf(u,[[0,862],[7,856]],lin),z:kf(u,[[0,.79],[7,.82]],lin)},c=lerp(u,3.0,3.25,0,1,back),st=t*7,hop=Math.abs(Math.sin(st))*16,near=lerp(u,2.0,2.8),px=560;
 return <><Scene t={t} cam={cam} tint="#3a1c3a"><Spot t={t} x={104} kid={{up:1,look:-1,happy:0,hN:[-66,-20+Math.sin(u*9)*10]}}/>
   <g style={COOL}><Sav t={t+.9} x={20} dir={1} g={1.06} lean={.04} full={1.1} wh={u>.4&&u<2.4?wind(u):0} hF={[215,G-600+Math.sin(u*4)*14]}/></g>
   <Sav t={t} x={210} dir={1} g={.94} lean={.06} full={.12} head={Math.sin(u*2)*4} wh={u>1.2&&u<3.4?wind(u+1):0} hF={[395,G-430+Math.sin(u*5)*16]}/>
   <Po t={t} x={px} y={-20} dir={1} hN={[90,-310]} hF={[172,-300+Math.sin(st)*6]} nape={1} bloom={1} head={6+Math.sin(u*2)*4} face={{kind:1,pins:0,look:.6}}/>
   {/* the traitor takes her by the hand and tries to leave */}
   <Tek t={t} two x={820} y={-hop} dir={-1} legs lean={-.1} hip={250} fN={[-34+Math.sin(st)*46,-Math.max(0,Math.cos(st))*40]} fF={[40-Math.sin(st)*46,-Math.max(0,-Math.cos(st))*40]} hN={[96+near*8,-250]} hF={[140,-232]} face={{mood:u<1.6?'scared':'happy'}} head={Math.sin(st)*4}/>
   {near>0&&<Num x={px-140} y={640+Math.sin(u*8)*6} s={near*.66}>PULL IT?</Num>}
   <Petals t={t} n={18}/><Notes u={u} at={.5} n={8} a={[190,520]} b={[420,430]} s0={.7} s1={.3}/></Scene>
  <At y={272} s={lerp(u,.2,.45,0,1,back)}><div style={{width:800,background:'#0b0b14e6',border:'7px solid #ffc53d',borderRadius:26,padding:'12px 26px'}}><div style={txt(44,'#ffc53d',0)}>Leaderboard</div><div style={{display:'grid',gridTemplateColumns:'1.25fr 1fr',gap:'8px 34px',marginTop:6}}>{ep.table.map(([f,n,v]:any)=><div key={f} style={{display:'flex',alignItems:'center',gap:12}}><Img src={staticFile(`flags/${f}.svg`)} style={{height:36,borderRadius:5}}/><span style={txt(42,'#fff',0)}>{n}</span><span style={{...txt(42,'#7dff9d',0),marginLeft:'auto'}}>{v} {v===1?'pt':'pts'}</span></div>)}</div></div></At>
  <Stamp t={u} at={1.7} out={99} y={1366} size={54} c="#b3122b" a="Revenge in part 2?"/>
  <At y={1466} s={c*(1+.025*Math.sin(u*8))}><div style={txt(80,'#fff',16)}>Comment <span style={{color:'#ff9326'}}>your country</span></div></At>
  <At y={1530} o={lerp(u,3.0,3.3)}><span style={txt(26,'#cdd3e2',5)}>Ep. 11 · random draw · seed {ep.seed}</span></At></>};
