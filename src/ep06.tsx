import React from 'react';
import {Easing,Img,staticFile} from 'remotion';
import {K,kf,lerp,back,rnd,P} from './util';
import {blinkAt,txt,At,Stamp} from './ui';
import {Llorona} from './rigs2';
import {Sav,sit,Swallow,Pull,Suck,Rings,Note,Burst,Num,win,Sh,G} from './scenes';
import {Jiangshi,Cuco,Cover,Talisman,HopSack,JSN} from './cast6';
import {Kid5} from './cast5';
import {Scene6,Spot6} from './arena6';
import {Cam} from './arena';
const lin=(x:number)=>x,inQ=Easing.in(Easing.quad),outQ=Easing.out(Easing.quad),JS=1.08;
/* ------------------------------------------------ helpers */
type H=[number,number,number,number]; // start, end, landing x, height
export const hop=(u:number,x0:number,L:H[])=>{let x=x0;for(const [a,b,x1,h] of L){if(u<a)return {x,y:0,air:0,sq:Math.max(0,1-(a-u)/.12)};if(u<b){const k=(u-a)/(b-a);return {x:x+(x1-x)*k,y:-h*4*k*(1-k),air:Math.sin(Math.PI*k),sq:0}}x=x1;if(u<b+.2){const n=L.find(q=>q[0]>=b);if(!n||u<n[0]-.12)return {x,y:0,air:0,sq:1-(u-b)/.2}}}return {x,y:0,air:0,sq:0}};
type JQ=React.ComponentProps<typeof Jiangshi>&{x:number;y?:number;dir?:number;s?:number;sh?:boolean};
const J:React.FC<JQ>=({x,y=0,dir=-1,s=JS,sh=true,...p})=><>{sh&&<Sh x={x} w={120*(1+y/900)} o={.55*(1+y/700)}/>}<g transform={`translate(${x},${G+y}) scale(${(Math.abs(dir)<.12?.12:dir)*s},${s})`}><Jiangshi {...p}/></g></>;
/* world position of the paper in the near hand */
const tip=(x:number,y:number,dir:number,a:number,l=236):P=>[x+dir*JS*(JSN[0]+Math.cos(a/57.3)*l),G+y+JS*(JSN[1]+Math.sin(a/57.3)*l)];
const Dust:React.FC<{u:number;at:number;x:number}>=({u,at,x})=>{const p=(u-at)/.45;return p<0||p>1?null:<>{[-1,1].map(q=>[0,1,2].map(i=><ellipse key={q+'-'+i} cx={x+q*(50+i*22+p*(80+i*40))} cy={G+4-p*26-i*4} rx={18+p*36} ry={11+p*18} fill="#b9cbc2" opacity={.55*(1-p)}/>))}</>};
const Wave:React.FC<{u:number;at:number;x:number;c:string}>=({u,at,x,c})=>{const p=(u-at)/.8;return p<0||p>1?null:<>{[0,.25].map(d=>{const q=Math.max(0,p-d);return <ellipse key={d} cx={x} cy={G+8} rx={90+q*420} ry={12+q*54} fill="none" stroke={c} strokeWidth={13*(1-p)+1} opacity={.8*(1-p)}/>})}</>};
const Zs:React.FC<{t:number;x:number;y:number;s?:number}>=({t,x,y,s=1})=><>{[0,1,2].map(i=>{const p=(t*.55+i*.33)%1;return <text key={i} transform={`translate(${x+p*70*s+Math.sin(p*7+i)*10},${y-p*130*s}) scale(${(.45+p*.6)*s}) rotate(${Math.sin(p*6)*12})`} fontFamily="Anton" fontSize={64} fill="#d9f0ff" stroke={K} strokeWidth={11} paintOrder="stroke" opacity={p>.8?(1-p)*5:1}>Z</text>})}</>;
/* the ones already asleep wait by the temple steps */
const DoneCuco:React.FC<{t:number;x?:number}>=({t,x=130})=><g transform={`translate(${x},1212) scale(.62) rotate(${Math.sin(t*1.7)*1.2})`}><ellipse cy={4} rx={130} ry={18} fill="#04121a" opacity={.5}/><g style={{filter:'saturate(.65) brightness(.86)'}}><Cuco t={3} lean={.12} hN={[96,-250]} hF={[150,-270]} head={14} face={{sleepy:1,yawn:.25+.2*Math.sin(t*1.7)}} paper pt={t}/></g><Zs t={t} x={110} y={-600} s={1.3}/></g>;
const LL_PAPER:[number,number]=[24,-634];
const DoneLlorona:React.FC<{t:number;x?:number}>=({t,x=330})=><g transform={`translate(${x},1216) scale(.6) rotate(${Math.sin(t*1.4+1)*1})`}><ellipse cy={4} rx={120} ry={16} fill="#04121a" opacity={.5}/><g style={{filter:'saturate(.5) brightness(.84)'}}><Llorona t={2} hN={[90,-300]} hF={[140,-330]} blink={1}/></g><g transform={`translate(${LL_PAPER[0]},${LL_PAPER[1]})`}><Talisman t={t} fl={.6}/></g></g>;
/* a paper on El Silbon's forehead; x,dir,g,lean as given to Sav */
const face=(x:number,dir:number,g:number,lean:number,hip=505,px=78,py=-428):P=>{const c=Math.cos(lean),s=Math.sin(lean);return [x+dir*g*(px*c-py*s),G+g*(-hip+px*s+py*c)]};
const SilPaper:React.FC<{t:number;p:P;r?:number;s?:number}>=({t,p,r=0,s=1.05})=><g transform={`translate(${p[0]},${p[1]}) rotate(${r}) scale(${s})`}><Talisman t={t} fl={.6}/></g>;
/* what Jiangshi smells: breath, glowing green, from a mouth to his nose */
const Breath:React.FC<{t:number;a:P;b:P;o:number}>=({t,a,b,o})=>{if(o<=0)return null;const pt=(k:number,j:number):P=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k+Math.sin(k*9-t*6+j)*(34*Math.sin(k*Math.PI)+6)+(j-1)*16];return <g opacity={o}>{[0,1,2].map(j=><path key={j} d={'M'+Array.from({length:25},(_,i)=>pt(i/24,j).map(v=>v.toFixed(1)).join(',')).join(' L')} fill="none" stroke={j===1?'#e6fff3':'#6dffbf'} strokeWidth={j===1?9:20} strokeLinecap="round" opacity={j===1?.85:.35}/>)}{Array.from({length:9},(_,i)=>{const k=(t*.8+i/9)%1,p=pt(k,1);return <circle key={i} cx={p[0]} cy={p[1]+Math.sin(i*3)*18} r={9*Math.sin(k*Math.PI)+3} fill="#c9ffe4"/>})}</g>};
const Notes:React.FC<{u:number;at:number;n:number;a:P;b:P;s0?:number;s1?:number;every?:number}>=({u,at,n,a,b,s0=.75,s1=.75,every=.26})=><>{Array.from({length:n},(_,i)=>{const k=(u-at-i*every)/1.2;return k<0||k>1?null:<Note key={i} i={i} x={a[0]+(b[0]-a[0])*k} y={a[1]+(b[1]-a[1])*k+Math.sin(k*8+i)*28} s={s0+(s1-s0)*k} r={Math.sin(k*9+i)*18} o={k>.8?(1-k)*5:1}/>})}</>;
const wind=(u:number)=>.65+.35*Math.sin(u*28);

/* ------------------------------------------------ setup: somebody sleeps standing up, a kid needs him awake */
export const Setup:React.FC<{u:number}>=({u})=>{const t=u+7,cam:Cam={x:kf(u,[[0,640],[.7,630],[1.5,400],[2.3,400],[2.9,690],[4.1,700],[5.0,690],[5.5,500],[6.1,490]]),y:kf(u,[[0,1000],[.7,980],[1.5,960],[2.3,950],[2.9,900],[4.1,890],[5.0,890],[5.5,920],[6.1,910]]),z:kf(u,[[0,1.5],[.7,1.42],[1.5,1.05],[2.3,1.1],[2.9,1.5],[4.1,1.62],[5.0,1.55],[5.5,1.0],[6.1,1.05]])};
 const cr=(a:number,b:number)=>kf(u,[[.7,a-190],[2.4,b]],lin)+Math.sin(u*4+a)*3-lerp(u,5.0,5.3)*46,wk=u>.7&&u<2.4?1:0,dk={filter:'brightness(.5)'},off=u>3.72,awake=lerp(u,3.95,4.08),turn=kf(u,[[5.0,1],[5.16,-1]]),j=hop(u,600,[[5.0,5.34,715,90]]),up=lerp(u,2.45,2.8,0,1,back)-lerp(u,4.9,5.1);
 const pull=lerp(u,3.3,3.75,0,1,inQ),pp:P=off?[kf(u,[[3.72,700],[4.1,752],[5.0,760]]),kf(u,[[3.72,850],[4.0,958],[4.5,985]])]:[0,0],ky=-272-up*166,sniff=lerp(u,4.2,4.35)*(1-lerp(u,4.9,5.0));
 return <Scene6 t={t} cam={cam}>
  <g style={dk} transform={`translate(${cr(340,390)},${G-40}) scale(.84)`}><Llorona t={t} hN={[118,-420+Math.sin(u*3)*10]} hF={[190,-450]} blink={blinkAt(t,.3)}/></g>
  <Sav t={t} x={cr(70,150)} dir={1} g={.76} stride={wk*.5} lean={.12} full={.6} bright={.42}/><Sav t={t+.7} x={cr(-70,0)} dir={1} g={.8} stride={wk*.5} lean={.12} full={.8} bright={.32}/>
  <g style={{filter:'brightness(.75)'}} transform={`translate(${cr(180,230)},${G}) scale(.9)`}><Cuco t={t} lean={.14} hN={[190,-330+Math.sin(u*5)*14]} hF={[240,-390]} head={-4} face={{blink:blinkAt(t,.4)}}/></g>
  <Spot6 t={t} kx={22-up*110} ky={ky} kid={{up:up>.5?1:kf(u,[[0,.5],[.35,1]]),brave:u>2.7&&u<3.95?1:0,hN:u>2.75&&u<4.0?[kf(u,[[2.75,-52],[3.2,-86],[3.72,-86],[3.95,-50]]),kf(u,[[2.75,70],[3.2,20],[3.72,40],[3.95,70]])]:undefined,puff:u>4.1?1:0,look:-1}}/>
  <J t={off?t:t*.3} x={j.x} y={j.y} dir={turn} air={j.air} sq={j.sq} aN={kf(u,[[4.95,64],[5.2,-6]])} aF={kf(u,[[4.95,62],[5.22,-10]])} lean={sniff*3+(off?0:Math.sin(u*2)*.8)+pull*2*(off?0:1)} head={sniff*(6+Math.sin(u*14)*3)} face={{open:off?awake*1.2-lerp(u,4.2,4.5)*.2:0,paper:off?0:1,push:pull*46,sniff:sniff*(.5+.5*Math.sin(u*14)),glow:lerp(u,5.1,5.3)*.8,look:.4}}/>
  {off&&u<5.1&&<g transform={`translate(${pp[0]},${pp[1]}) rotate(${kf(u,[[3.72,-20],[4.5,30]])}) scale(.92)`}><Talisman t={t*2}/></g>}
  <Burst u={u} at={3.72} p={[690,830]}/>{u>4.02&&u<4.35&&<Num x={560} y={600} s={lerp(u,4.02,4.12,0,1.2,back)} c="#6dffbf">!</Num>}
  {sniff>.3&&[0,1,2].map(i=><path key={i} d={`M${716+i*9},${832+i*22} q14,-10 26,0 t26,0`} stroke="#d9fff0" strokeWidth={6} fill="none" strokeLinecap="round" opacity={.4+.5*Math.sin(u*14+i)}/>)}
  <Dust u={u} at={5.34} x={715}/><Wave u={u} at={5.34} x={715} c="#bff5df"/></Scene6>};

/* ------------------------------------------------ fight 1: three hops, four bells, one lullaby */
const H1=[4.6,5.12,5.64];
export const F1:React.FC<{u:number}>=({u})=>{const t=u+13,d=8.6,done=u>=d,cam:Cam={x:kf(u,[[0,300],[1.4,330],[2.3,560],[3.4,520],[4.3,480],[6.2,500],[7.2,430],[8.4,470],[9.1,480],[10.4,500]]),y:kf(u,[[0,900],[1.4,850],[2.3,880],[3.4,880],[4.3,850],[6.2,850],[7.2,820],[8.4,860],[9.1,880],[10.4,880]]),z:kf(u,[[0,1.2],[1.4,1.32],[2.3,1.08],[3.4,1.14],[4.3,1.0],[6.2,1.05],[7.2,1.3],[8.4,1.14],[9.1,1.0],[10.4,1.07]])};
 const rise=lerp(u,0,.8,.04,1,back),sl=lerp(u,5.0,7.0),cx=kf(u,[[2.6,225],[4.4,285],[4.8,285],[7.6,275]]),yw=lerp(u,6.25,6.6)-lerp(u,7.2,7.5),cov=u>2.28&&u<6.5,fly=lerp(u,1.95,2.28,0,1,lin),slip=lerp(u,H1[2]+.3,H1[2]+.62,0,1,inQ);
 const j=hop(u,745,[...H1.map(h=>[h,h+.34,745,70+20] as H),[7.55,7.95,582,110],[8.95,9.35,730,80]]),ring=H1.reduce((a,h)=>u>h+.34?Math.max(a,Math.exp(-(u-h-.34)*1.5)):a,0),slapA=kf(u,[[8.0,-4],[8.3,-50],[d-.02,-27],[d+.35,-20],[9.2,-2]]),tp=tip(j.x,j.y,-1,slapA);
 const cl=(done?.1:.06)+sl*.05+(u>2.6&&u<4.7?.05:0),wob=sl*Math.sin(u*2.4)*.05;
 return <Scene6 t={t} cam={cam} tint="#2a2360" ring={ring}>
  <Spot6 t={t} kid={{up:kf(u,[[0,.7],[2.6,.9],[3.4,.35],[5,.6],[9,.7],[9.4,1.1]]),happy:lerp(u,9.1,9.4),puff:u<9&&u>4.6?1:0,hF:u>9.4?[70,8+Math.sin(u*14)*8]:undefined}}/>
  <Sh x={cx} w={150}/><g transform={`translate(${cx},${G}) scale(1,${Math.min(1.06,rise)})`}><g style={done?{filter:'saturate(.65) brightness(.88)'}:undefined}><Cuco t={done?21.6:t} lean={cl+(done?0:wob)} head={(u<4.8?-6:0)+sl*16+(done?0:Math.sin(u*2.4)*5*sl)} blanket={u<1.95} hN={u<1.6?[150,-300+Math.sin(u*5)*16]:u<2.3?[kf(u,[[1.6,150],[1.85,-60],[2.05,230]]),kf(u,[[1.6,-300],[1.85,-520],[2.05,-470]])]:u<4.8?[190+Math.sin(u*6)*16,-330+Math.cos(u*6)*14]:[kf(u,[[4.8,190],[6.2,110]]),kf(u,[[4.8,-330],[6.2,-200]])]} hF={u<4.8?[250,-400+Math.sin(u*5+1)*20]:[kf(u,[[4.8,250],[6.2,170]]),kf(u,[[4.8,-400],[6.2,-240]])]} face={{sleepy:done?1:sl*.86,yawn:done?.35:Math.max(0,yw),blink:u<4.8?blinkAt(t,.4):0,grin:1-sl*.9,look:.4}} paper={done} pt={t}/></g></g>
  {/* the bed-time blanket flies */}
  <J t={t} x={j.x} y={j.y} dir={-1} air={j.air} sq={j.sq} aN={slapA} aF={kf(u,[[7.2,-6],[7.6,42],[8.9,42],[9.2,-6]])+Math.sin(u*2)*2} hold={u>7.0&&!done} lean={u>2.28&&u<2.5?(u-2.28)*-18:0} head={u<2?Math.sin(u*2)*3:0} face={{open:cov&&slip<.4?1:1-blinkAt(t,.9),glow:cov?0:.5+.4*Math.sin(u*5),look:.3,jaw:u>8.2&&u<9?.5:0}}/>
  {u>1.9&&u<=2.28&&<g transform={`translate(${cx+230+(745-cx-250)*fly},${G-560-Math.sin(fly*Math.PI)*140-fly*120}) rotate(${-120+fly*120}) scale(${.6+fly*.35})`}><Cover t={t*3}/></g>}
  {u>2.28&&u<9&&<g transform={`translate(${j.x-slip*105-4},${G+j.y*(1-slip)-712+slip*640}) scale(${-1.02*(1+slip*.2)},${1.02}) rotate(${slip*-20})`}><Cover t={u<4.7?t:t*2} k={1-slip*.78}/></g>}
  <Burst u={u} at={2.28} p={[720,760]}/>
  {/* every hop is a beat, every beat rings the bells */}
  {[...H1,7.61].map((h,i)=><Dust key={i} u={u} at={i<3?h+.34:7.95} x={i<3?745:582}/>)}{H1.map((h,i)=><g key={h}><Wave u={u} at={h+.34} x={745} c="#ffe07a"/>{[0,1,2].map(k=>{const p=(u-h-.36-k*.12)/1.7;return p<0||p>1?null:<Note key={k} i={i+k} x={[70,800,250][k]+Math.sin(p*5+k)*24+(cx-[70,800,250][k])*p*.7} y={[830,840,600][k]-Math.sin(p*3)*40} s={.62} r={Math.sin(p*8)*14} o={p>.75?(1-p)*4:1}/>})}</g>)}
  {sl>.55&&<Zs t={t} x={cx+110} y={G-620} s={.95}/>}
  <Burst u={u} at={d} p={tp} d={.5}/></Scene6>};

/* ------------------------------------------------ fight 2: you cannot drown somebody who stopped breathing long ago */
const Fish:React.FC<{x:number;y:number;t:number;c:string;s?:number;m?:number}>=({x,y,t,c,s=1,m=1})=><g transform={`translate(${x},${y}) scale(${s*m},${s})`}><path d={`M-34,0 L${-74},${-24+Math.sin(t*12)*10} L-62,0 L${-74},${24+Math.sin(t*12)*10}Z`} fill={c} stroke={K} strokeWidth={6} strokeLinejoin="round"/><path d="M-40,0 Q-6,-38 44,0 Q-6,36 -40,0Z" fill={c} stroke={K} strokeWidth={6}/><circle cx={22} cy={-6} r={6} fill="#fff" stroke={K} strokeWidth={3}/><path d="M-6,-16 Q4,0 -6,16" stroke={K} strokeWidth={4} fill="none"/></g>;
export const F2:React.FC<{u:number}>=({u})=>{const t=u+23.4,d=7.9,done=u>=d,cam:Cam={x:kf(u,[[0,260],[1.0,300],[1.8,480],[2.6,520],[3.8,520],[4.6,520],[6.6,480],[7.2,420],[8.4,440],[9.6,480]]),y:kf(u,[[0,840],[1.0,820],[1.8,850],[2.6,900],[3.8,880],[4.6,880],[6.6,860],[7.2,840],[8.4,870],[9.6,880]]),z:kf(u,[[0,1.2],[1.0,1.26],[1.8,1.0],[2.6,1.1],[3.8,1.12],[4.6,1.0],[6.6,1.02],[7.2,1.2],[8.4,1.08],[9.6,1.03]])};
 const wy=kf(u,[[.2,1430],[1.3,1010],[2.0,560],[4.5,560],[5.5,1010],[6.7,1430]]),L2:H[]=[[4.65,5.15,665,150],[5.35,5.85,585,130],[6.05,6.55,505,110],[7.48,8.32,505,150],[8.62,9.0,640,80]],j=hop(u,745,L2),on=lerp(u,3.3,4.2),grab=u>4.15&&u<6.85,slip=lerp(u,6.75,7.05,0,1,inQ);
 const aN=kf(u,[[6.7,-4],[7.1,-4],[7.45,-52],[d-.02,-24],[d+.4,-18],[8.8,-3]]),aF=grab?-4:kf(u,[[7.0,-8],[7.4,44],[8.5,44],[8.9,-8]])+Math.sin(u*2)*2;
 const hx=j.x-296,lx=u<3.3?kf(u,[[0,150],[1.2,190]]):u<4.15?190+(hx-20-190)*on:grab?hx-20:kf(u,[[6.85,hx-20],[7.2,250]]),ly=u<4.15?-40*on-(u>1.6?30*Math.sin(u*2):0)*(1-on):grab?-46+j.y:-46*(1-slip),dz=u>6.95&&!done?Math.sin(u*7)*6:0,wr:P=[j.x-JS*204,G+j.y-JS*372],yo=done?Math.sin(29.3*2.2)*12:0;
 const lh=(dx:number):P=>[wr[0]+dx-lx,wr[1]-(G+ly)-20];
 const wave=(o:number,k:number)=>`M-900,${wy+o} ${Array.from({length:29},(_,i)=>`L${-860+i*100},${wy+o+Math.sin(u*3.2+i*k)*18-(i%2?16:0)}`).join(' ')} L2000,2600 H-900Z`,wet=wy<1420;
 const tp=tip(j.x,j.y,-1,aN);
 return <Scene6 t={t} cam={cam} tint="#0f4a62" mid={<><DoneCuco t={t}/><g transform="translate(610,474) scale(.62)"><Kid5 t={t} blink={blinkAt(t,.6)} up={1} happy={u>4.8?1:0} puff={u>1.6&&u<4.6?1:0} hF={u>8.2?[70,4+Math.sin(u*14)*10]:undefined}/></g></>}>
  <Spot6 t={t} hide/>{wet&&<path d={wave(-34,1.7)} fill="#1f5a70" stroke={K} strokeWidth={6} opacity={.4}/>}
  <J t={wy<700?t*.6:t} x={j.x} y={j.y} dir={-1} air={j.air} sq={j.sq} aN={aN} aF={aF} hold={u>7.05&&!done} lean={grab?Math.sin(u*9)*1.2:0} sh={!wet} head={u>2.4&&u<3.6?Math.sin(u*2.2)*8:0} face={{open:u>2.3&&u<4?.62-.62*blinkAt(t,.2):1-blinkAt(t,.9),look:u>2.4&&u<3.6?Math.sin(u*2.2):.4,glow:u>4.5?.6:0,jaw:u>7.5&&u<8.4?.5:0}}/>
  <g transform={`translate(${lx},${G+ly}) rotate(${(grab?Math.sin(u*8)*5+j.air*9:0)+dz} 0 -330)`}><g style={done?{filter:'saturate(.5) brightness(.86)'}:undefined}><Llorona t={done?29.3:grab?t*2:t} blink={done?1:u>6.9?.5:blinkAt(t,.2)} hN={grab||(u>3.9&&u<=4.15)?lh(0):done?[100,-300]:u>6.85?[110,-300+Math.sin(u*9)*20]:u>3.3?[210,-430]:[118,-508+Math.sin(u*9)*6]} hF={grab||(u>3.9&&u<=4.15)?lh(44):done?[150,-330]:u>6.85?[150,-330+Math.sin(u*8)*20]:u>3.3?[240,-410]:[150,-486+Math.sin(u*9+1)*6]}/></g>{done&&<g transform={`translate(${LL_PAPER[0]},${LL_PAPER[1]+Math.sin(29.3*2.2)*12})`}><Talisman t={t} fl={.6}/></g>}</g>
  <Rings u={u} from={.1} to={2.6} at={[lx+60,760]} d={[330,80]} c="#8fe2ff"/>
  {u>2.4&&u<4.4&&<><Fish t={t} x={1150-(u-2.4)*430} y={880+Math.sin(u*4)*18} c="#ff9326" m={-1} s={.95}/><Fish t={t+1} x={1290-(u-2.4)*430} y={990+Math.sin(u*4+1)*18} c="#ffcf6b" m={-1} s={.75}/><Fish t={t+2} x={-40+(u-2.4)*300} y={1160} c="#d8526a" s={.7}/></>}
  {wet&&<g><path d={wave(0,1.3)} fill="#2f7f97" stroke={K} strokeWidth={6} opacity={.36}/><path d={wave(44,2.1)} fill="#1d5a74" opacity={.24}/>{Array.from({length:12},(_,i)=><path key={i} d={`M${-300+i*160+Math.sin(u*2+i)*30},${wy+44+i%3*60} h${70+i%3*24}`} stroke="#d2f6ff" strokeWidth={7} strokeLinecap="round" opacity={.7}/>)}</g>}
  {/* no bubbles come up */}
  {u>2.5&&u<4.1&&[0,1].map(i=><Num key={i} x={lx+120+i*62} y={690+Math.sin(u*9+i)*12} s={lerp(u,2.5,2.65,0,1,back)*(1-lerp(u,3.9,4.1))} c="#8fe2ff">?</Num>)}
  {L2.slice(0,3).map(h=><React.Fragment key={h[1]}><Dust u={u} at={h[1]} x={h[2]}/>{u>h[1]&&u<h[1]+.8&&Array.from({length:12},(_,i)=>{const p=(u-h[1])/.8,q=i%2?1:-1;return <path key={i} d="M0,-22 q-13,22 0,30 q13,-8 0,-30Z" transform={`translate(${h[2]+q*(50+rnd(i)*80+p*230)},${G-20-Math.sin(p*Math.PI)*(120+rnd(i+6)*170)}) scale(${.8+rnd(i)*.7})`} fill="#8fd0ee" stroke={K} strokeWidth={4} opacity={1-p*.6}/>})}</React.Fragment>)}
  {u>6.95&&!done&&[0,1,2].map(i=><Num key={i} x={lx+20+Math.cos(u*5+i*2.1)*90} y={640+Math.sin(u*5+i*2.1)*20} s={.6} c="#ffe9a8">*</Num>)}
  <Burst u={u} at={d} p={tp} d={.5}/></Scene6>};

/* ------------------------------------------------ fight 3: the whistle sounds far, the breath does not lie */
const Bag:React.FC<{x:number;y:number;r:number}>=({x,y,r})=><g transform={`translate(${x},${y}) rotate(${r}) scale(1.15)`}><path d="M-60,-6 C-160,60 -160,200 -84,226 Q0,246 84,224 C160,196 150,60 58,-6Z" fill="#94703f" stroke={K} strokeWidth={10}/><path d="M-60,-6 C-160,60 -160,200 -84,226 Q-40,240 -20,236 C-90,170 -70,60 -20,-4Z" fill="#4c3726" opacity={.75}/><path d="M-70,-10 L-90,-52 L-40,-34 L0,-64 L42,-34 L88,-52 L66,-8Z" fill="#94703f" stroke={K} strokeWidth={8} strokeLinejoin="round"/><path d="M-66,-6 H64" stroke="#e0c78f" strokeWidth={16} strokeLinecap="round"/><path d="M4,80 h64 v56 h-64Z" fill="#8e1f28" stroke={K} strokeWidth={6}/><path d="M-4,92 l16,2 M-4,124 l16,0 M60,90 l16,-2" stroke="#e0c78f" strokeWidth={5}/></g>;
const HIT=2.3,FRZ=41.2;
/* the first Silbon, asleep on his feet: same drawing in fights 3 and 4 */
const Frozen:React.FC<{t:number;x:number;dir?:number;paper?:boolean;k?:number;tp?:P}>=({t,x,paper=true})=><><g style={{filter:'saturate(.5) brightness(.84)'}}><Sav t={FRZ} x={x} dir={1} lean={-.1} full={.7} wh={.8} closed={1} hF={[x+215,G-640]} head={-4}/></g>{paper&&<SilPaper t={t} p={face(x,1,.99,-.1)} r={-6}/>}</>;
export const F3:React.FC<{u:number}>=({u})=>{const t=u+33,d=7.9,done=u>=d,cam:Cam={x:kf(u,[[0,300],[1.0,330],[1.9,520],[2.4,520],[3.0,590],[4.2,560],[4.9,480],[6.6,450],[7.6,430],[8.6,450],[9.6,470]]),y:kf(u,[[0,720],[1.0,700],[1.9,740],[2.4,840],[3.0,880],[4.2,870],[4.9,840],[6.6,820],[7.6,740],[8.6,820],[9.6,840]]),z:kf(u,[[0,1.2],[1.0,1.26],[1.9,1.0],[2.4,1.03],[3.0,1.1],[4.2,1.06],[4.9,1.0],[6.6,1.0],[7.6,1.06],[8.6,1.0],[9.6,1.05]])};
 const j=hop(u,690,[[4.45,4.95,690,240],[5.35,5.75,620,110],[5.95,6.35,560,110],[7.42,8.36,440,372],[8.62,9.05,650,90]]),sink=lerp(u,HIT,HIT+.09,0,1,lin)*(1-lerp(u,4.4,4.55)),turn=kf(u,[[.9,-1],[1.05,1],[4.45,1],[4.7,-1]]),smell=lerp(u,2.9,3.3)-lerp(u,7.6,7.9);
 const sx=kf(u,[[.2,120],[1.2,170],[1.9,330],[4.6,330],[5.4,250],[6.4,180]]),str=(u>1.2&&u<1.9)||(u>4.7&&u<6.3)?.7:0,sw=u>1.72&&u<2.8,sk=lerp(u,1.95,HIT,0,1,inQ),wh=u<1.75?(u>.15?wind(u):0):u>2.85&&u<7.7?wind(u):0,scare=lerp(u,4.9,5.2);
 const aN=kf(u,[[6.6,-3],[7.35,-52],[d-.03,-36],[d+.4,-24],[8.9,-3]]),tp=tip(j.x,j.y,-1,aN),lean=u<1.9?.1:sw?-.12+sk*.42:kf(u,[[2.8,.26],[4.4,.16],[5.2,-.1]]),mouth:P=face(sx,1,.99,lean,505,104,-303),nose:P=[j.x+turn*JS*66,G+j.y+sink*330-JS*482],bag:P=[kf(u,[[1.72,60],[1.98,360],[HIT,668],[2.8,330]]),kf(u,[[1.72,560],[1.98,330],[HIT,560],[2.8,760]])];
 return <Scene6 t={t} cam={cam} tint={smell>.3?'#0f6a4a':'#0f3a4a'} mid={<><DoneCuco t={t}/><DoneLlorona t={t}/></>}>
  <rect x={-900} y={-600} width={3000} height={3400} fill="#04251c" opacity={.38*smell}/>
  <Spot6 t={t} kid={{up:kf(u,[[0,.7],[1.8,.9],[2.3,.2],[3.2,.75],[8.4,.8],[8.8,1.1]]),puff:u<8.4?1:0,happy:lerp(u,8.5,8.8),look:-1}}/>
  {done?<Frozen t={t} x={180}/>:<><Sav t={t} x={sx} dir={1} stride={str} lean={lean} full={.7} sack={!sw} wh={wh} wide={scare*.8} head={u<1.6?-6:sw?sk*10:0} hN={sw?[bag[0]-60,bag[1]+6]:null} hF={sw?[bag[0]-20,bag[1]+16]:scare>.5?[sx+225,G-640+Math.sin(u*30)*6]:null} oF={sw?.1:.8}/>{sw&&<Bag x={bag[0]} y={bag[1]} r={kf(u,[[1.72,150],[1.98,190],[HIT,330],[2.8,360]])}/>}</>}
  {/* hammered into the courtyard like a nail */}
  {u>HIT&&u<5&&<><ellipse cx={690} cy={G+6} rx={150} ry={26} fill="#04121a" stroke={K} strokeWidth={8}/>{[0,1,2,3,4,5].map(i=>{const a=i*1.05+.3;return <path key={i} d={`M${690+Math.cos(a)*140},${G+6+Math.sin(a)*24} l${Math.cos(a)*70},${Math.sin(a)*22} l${Math.cos(a+.6)*46},${Math.sin(a+.6)*16}`} stroke={K} strokeWidth={8} fill="none" strokeLinejoin="round"/>})}</>}
  <clipPath id="hole"><path d={sink>.02?`M-900,-900 H2100 V${G+6} H842 A152,26 0 0 1 538,${G+6} H-900Z`:'M-900,-900 H2100 V3000 H-900Z'}/></clipPath><g clipPath="url(#hole)"><J t={t} x={j.x} y={j.y+sink*330} dir={turn} air={j.air} sq={u>HIT&&u<HIT+.2?.8:j.sq} sh={sink<.02} aN={aN} aF={sink>0?-10:kf(u,[[6.9,-6],[7.3,46],[8.5,46],[8.9,-6]])+Math.sin(u*2)*2} hold={u>7.0&&!done} head={u<2&&u>1?Math.sin(u*3)*5-6:sink>.5?Math.sin(u*10)*4*smell-5:0} face={{open:u>HIT&&u<2.8?.3:1.1-blinkAt(t,.9)*(smell>.3?0:1),glow:Math.max(0,smell),sniff:smell>.2&&u<5?.5+.5*Math.sin(u*12):0,look:sink>.5?-.8:.4,jaw:u>7.4&&u<8.4?.6:0}}/></g>
  {u>HIT&&u<3.3&&Array.from({length:12},(_,i)=>{const p=(u-HIT)/1.0,a=-.4-rnd(i)*2.4,v=260+rnd(i+4)*300;return p>1?null:<path key={i} transform={`translate(${690+Math.cos(a)*v*p},${G+Math.sin(a)*v*p+560*p*p}) rotate(${p*500+i*40})`} d="M-22,-8 L8,-20 L24,6 L-6,18Z" fill={i%2?'#6d8a90':'#425c64'} stroke={K} strokeWidth={6}/>})}
  <Burst u={u} at={HIT} p={[690,700]} d={.45}/>{u>HIT+.1&&u<3.3&&[0,1,2].map(i=><Num key={i} x={690+Math.cos(u*6+i*2.1)*100} y={840+Math.sin(u*6+i*2.1)*22} s={.6} c="#ffe9a8">*</Num>)}
  {/* it sounds as if it came from the hills */}
  <Notes u={u} at={.2} n={5} a={[mouth[0]+30,mouth[1]]} b={[930,470]} s0={.8} s1={.2} every={.24}/>
  <Breath t={u} a={[mouth[0]+16,mouth[1]]} b={nose} o={Math.max(0,smell)}/>{u>2.85&&<Notes u={u} at={5.2} n={7} a={[mouth[0]+20,mouth[1]-30]} b={[mouth[0]+180,mouth[1]-210]} s0={.6} s1={.4} every={.32}/>}
  {u>4.5&&u<5.2&&<Num x={690} y={G+j.y-790} s={lerp(u,4.5,4.65,0,1.3,back)} c="#6dffbf">!</Num>}{[[4.95,690],[5.75,620],[6.35,560],[8.36,440]].map(([a,x])=><Dust key={a} u={u} at={a} x={x}/>)}
  <Burst u={u} at={d} p={tp} d={.5}/></Scene6>};

/* ------------------------------------------------ boss: the second one knows both tricks. Hold your breath. Peel the paper. */
export const F4:React.FC<{u:number}>=({u})=>{const t=u+42.6,d=11.6,W=win(u,d),done=u>=d,cam:Cam={x:kf(u,[[0,300],[1.6,330],[2.4,440],[3.8,480],[4.8,560],[6.0,520],[6.7,330],[7.6,320],[8.4,440],[9.6,470],[11,490],[12.2,450],[13.8,450]]),y:kf(u,[[0,820],[1.6,800],[2.4,720],[3.8,740],[4.8,860],[6.0,850],[6.7,700],[7.6,760],[8.4,840],[9.6,850],[11,900],[12.2,840],[13.8,830]]),z:kf(u,[[0,1.06],[1.6,1.1],[2.4,1.3],[3.8,1.34],[4.8,1.06],[6.0,1.06],[6.7,1.34],[7.6,1.24],[8.4,1.0],[9.6,1.0],[11,1.08],[12.2,1.0],[13.8,1.05]])};
 /* one: asleep, then whistling. two: silent */
 const PX=155,free=u>7.0,O1=kf(u,[[7.7,PX],[8.4,70]]),wk1=u>7.75&&u<8.4?.5:0,w1=u>8.45&&u<11.4?wind(u):0;
 const X2=kf(u,[[.2,-260],[1.9,410],[5.6,410],[6.3,440],[7.7,440],[8.3,285]]),str=(u>.2&&u<1.9)||(u>7.75&&u<8.3)?.55:0,d2=kf(u,[[6.1,1],[6.3,-1],[7.75,-1],[7.95,1]]),hush=lerp(u,1.7,2.1)-lerp(u,6.1,6.3),lb=lerp(u,2.5,2.8)-lerp(u,4.2,4.6),reach=lerp(u,6.35,6.7)-lerp(u,7.45,7.7),st=lerp(u,8.35,8.75)-lerp(u,d,d+.45),open=u>8.5&&!done,so=lerp(u,8.5,8.8,.05,1,back),sackAt:P=[478,1140];
 const g2=1.03,ln2=.06-lb*.16+hush*.03+st*.24-(done?.1*W.up:0),mth:P=face(X2,d2,g2,ln2,505,112,-318),pf=face(PX,1,.99,-.1),peel=lerp(u,6.95,7.5),pp:P=[pf[0]+peel*40,pf[1]+90+peel*190],hand2:P=reach>0?(u<6.95?[X2-120+(pf[0]+10-X2+120)*reach,G-560+(pf[1]+130-G+560)*reach]:[pp[0]+6,pp[1]+30]):[0,0];
 /* savior: sniffs, looks the wrong way, then trusts the whistle */
 const jp:H[]=[[4.5,4.85,745,80],[5.3,5.65,765,80],[8.85,9.15,765,60],[9.35,9.7,735,90],[9.95,10.3,712,90]],j=hop(u,745,jp),turn=kf(u,[[4.5,-1],[4.68,1],[8.85,1],[9.0,-1]]),dive=lerp(u,10.75,d-.03,0,1,inQ),crouch=lerp(u,10.45,10.75),sn=u>2.3&&u<4.5||u>4.9&&u<6.4?1:0,sm=lerp(u,8.6,9.0),m1:P=face(O1,1,.99,.04,505,104,-303);
 const Jn=(sh:boolean)=><J t={t} x={j.x} y={j.y} dir={turn} air={Math.max(j.air,dive)} sq={dive>0?0:Math.max(j.sq,crouch)} sh={sh} aN={sm>.5?-16+Math.sin(u*9)*4:sn?-4+Math.sin(u*6)*16:-3} aF={sm>.5?-24+Math.sin(u*9+1)*4:sn?-10+Math.sin(u*6+2)*16:-8} head={sn?Math.sin(u*11)*7:0} face={{open:1.05-blinkAt(t,.9),sniff:sn?.5+.5*Math.sin(u*12):0,glow:sm,look:sn?Math.sin(u*3.2):.4,jaw:sm*.6}}/>;
 return <Scene6 t={t} cam={cam} tint={sm>.4&&!done?'#0f6a4a':'#4a1a2a'} mid={<><DoneCuco t={t} x={250}/><DoneLlorona t={t} x={600}/></>}>
  <rect x={-900} y={-600} width={3000} height={3400} fill="#04251c" opacity={.34*sm*(done?0:1)}/>
  <Spot6 t={t} kid={{up:kf(u,[[0,.8],[4.4,.8],[4.7,1],[6.4,.8],[8.6,1.05],[11,.9],[11.8,.45]]),puff:u<8.2?1:0,look:-1,hF:u>8.6&&u<11.4?[40+Math.sin(u*16)*30,-14]:undefined}}/>
  {free?<Sav t={t} x={O1} dir={1} stride={wk1} lean={done?-.02:.04} full={.7} wh={w1} wide={u<7.7?1:0} head={done?-6+Math.sin(u*10)*3:u<7.6?Math.sin(u*24)*3:-3} hF={done&&W.tip>0?[O1+110*W.tip+10,G-420-W.tip*510]:null} oF={done&&W.tip>.5?.1:.7}/>:<Frozen t={t} x={PX} paper={u<6.95}/>}
  {!done&&dive<=0&&Jn(true)}
  <Sav t={t} x={X2} dir={d2} g={g2} stride={str} lean={ln2} hip={505-st*250} feet={st>.02?sit(st):undefined} sack={!open} full={done?1.4:.8} kick={done?W.kick*1.4+Math.sin(u*16)*.5:undefined} swing={done?W.sw:0} wide={hush>.4?.35:0} head={hush>.4?(u>2.5&&u<4.4?Math.sin(u*5)*4:0):st*10} hN={open?[400,1000]:null} hF={open?[430,1235]:hush>.05?[X2+d2*150+(mth[0]-X2-d2*150)*hush,G-430+(mth[1]-G+430)*hush]:reach>0?hand2:done&&W.tip>0?[X2+120*W.tip+10,G-420-W.tip*510]:null} oF={hush>.4||reach>.4?.12:done&&W.tip>.5?.1:.7}/>
  {/* cheeks full of air, not one sound */}
  {hush>.6&&<g transform={`translate(${mth[0]-d2*52},${mth[1]-10})`}><circle r={25+Math.sin(u*7)*2.5} fill="#a99775" stroke={K} strokeWidth={7}/><path d="M-9,-10 q9,-8 18,-2" stroke="#e8dcb8" strokeWidth={5} fill="none" strokeLinecap="round"/></g>}
  {u>=6.95&&u<8.2&&<g transform={`translate(${kf(u,[[6.95,pf[0]],[7.5,pf[0]+40],[8.2,pf[0]+110]])},${u<7.5?pp[1]-90:pp[1]-90+Math.pow((u-7.5)/.7,2)*760}) rotate(${-6+peel*30+Math.max(0,u-7.5)*90})`} opacity={1-lerp(u,8.0,8.2)}><Talisman t={t*2.2}/></g>}<Burst u={u} at={6.97} p={[pf[0]+20,pf[1]+60]}/>
  {open&&<><ellipse cx={sackAt[0]-120} cy={G+6} rx={170} ry={20} fill="#04050a" opacity={.5}/><Swallow id="q4" at={sackAt} o={so} s={.95} rot={Math.sin(u*9)*1.5}>{dive>0&&<g transform={`translate(0,${-Math.sin(dive*Math.PI)*170})`}><Pull from={[j.x,G-330]} to={[sackAt[0]-90,sackAt[1]]} k={dive} spin={-74}>{Jn(false)}</Pull></g>}</Swallow></>}
  {sn>0&&[0,1].map(i=><Num key={i} x={j.x-30+i*66} y={G-800+Math.sin(u*9+i)*12} s={1}>?</Num>)}
  <Breath t={u} a={[m1[0]+14,m1[1]]} b={[j.x-JS*66,G+j.y-JS*482]} o={sm*(1-lerp(u,10.6,10.9))}/><Notes u={u} at={8.5} n={8} a={[m1[0]+20,m1[1]-20]} b={[m1[0]+330,m1[1]-150]} s0={.7} s1={.6} every={.3}/>
  {jp.map(h=><Dust key={h[1]} u={u} at={h[1]} x={h[2]}/>)}{u>10.5&&!done&&<Suck t={t} at={sackAt} a0={0}/>}
  {/* somebody inside is still hopping */}
  {done&&u>12.3&&[0,1].map(i=>{const p=((u-12.3)*1.5+i*.5)%1;return <path key={i} d={`M${X2-190-p*30},${880+i*70} l${-40-p*20},${-10+i*20}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={1-p}/>})}</Scene6>};

/* ------------------------------------------------ end card: the sack leaves on its own two feet */
export const End:React.FC<{u:number;ep:any}>=({u,ep})=>{const t=u+56.4,cam:Cam={x:kf(u,[[0,500],[7,520]],lin),y:kf(u,[[0,862],[7,856]],lin),z:kf(u,[[0,.79],[7,.82]],lin)},c=lerp(u,3.0,3.25,0,1,back),L=Array.from({length:12},(_,i)=>[.25+i*.55,.62+i*.55,500+Math.min(i+1,7)*21,i<7?100:60] as H),j=hop(u,500,L),lk=u<1.2?0:1;
 return <><Scene6 t={t} cam={cam} tint="#4a1a2a" mid={<><DoneCuco t={t} x={330}/><DoneLlorona t={t} x={560}/></>}><rect x={-600} y={2080} width={2300} height={500} fill="#06151b"/>
   <Spot6 t={t} kx={-10} ky={-430} kid={{up:1,happy:1,hF:[66,2+Math.sin(u*13)*12],look:-1}}/>
   <Sav t={t} x={40} dir={1} lean={.05+lk*.08} full={0} sack={false} wide={lk*.7} head={lk*6} wh={0} hF={[210,G-560+Math.sin(u*4)*14]}/><Sav t={t+.6} x={225} dir={1} g={1.03} lean={.05+lk*.12} full={0} sack={false} wide={lk*.9} head={lk*8} hN={[330,1000]} hF={[400+lk*20,G-450+Math.sin(u*5)*18]} oF={1}/>
   <Sh x={j.x} w={130*(1+j.y/700)}/><g transform={`translate(${j.x},${G+j.y})`}><HopSack t={t} air={j.air} sq={j.sq}/></g>{L.map(h=><Dust key={h[1]} u={u} at={h[1]} x={h[2]}/>)}</Scene6>
  <At y={272} s={lerp(u,.2,.45,0,1,back)}><div style={{width:800,background:'#0b0b14e6',border:'7px solid #ffc53d',borderRadius:26,padding:'12px 26px'}}><div style={txt(44,'#ffc53d',0)}>Leaderboard</div><div style={{display:'grid',gridTemplateColumns:'1.25fr 1fr',gap:'8px 34px',marginTop:6}}>{ep.table.map(([f,n,v]:any,i:number)=><div key={f} style={{display:'flex',alignItems:'center',gap:12}}><Img src={staticFile(`flags/${f}.svg`)} style={{height:36,borderRadius:5}}/><span style={txt(42,'#fff',0)}>{n}</span><span style={{...txt(42,'#7dff9d',0),marginLeft:'auto'}}>{v} {v===1?'pt':'pts'}</span></div>)}</div></div></At>
  <Stamp t={u} at={1.7} out={99} y={1366} size={54} c="#b3122b" a="Revenge in part 2?"/>
  <At y={1466} s={c*(1+.025*Math.sin(u*8))}><div style={txt(80,'#fff',16)}>Comment <span style={{color:'#ff9326'}}>your country</span></div></At>
  <At y={1530} o={lerp(u,3.0,3.3)}><span style={txt(26,'#cdd3e2',5)}>Ep. 06 · random draw · seed {ep.seed}</span></At></>};
