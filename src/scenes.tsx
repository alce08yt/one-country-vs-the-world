import React from 'react';
import {Easing} from 'remotion';
import {K,kf,lerp,back,rnd,P} from './util';
import {blinkAt,txt,At,R} from './ui';
import {Silbon,Kuchi,Kid,OpenSackBack,OpenSackRim,Bone,SP} from './rigs';
import {Llorona,Krampus,Befana,CandySack,Broom} from './rigs2';
import {Backdrop,Front,Shrine,Defs,Layer,Cam} from './arena';
import {staticFile,Img} from 'remotion';
export const G=1330,lin=(x:number)=>x,inQ=Easing.in(Easing.quad);
export const Sh:React.FC<{x:number;w:number;o?:number}>=({x,w,o=.55})=><ellipse cx={x} cy={G+7} rx={w} ry={w*.17} fill="#04050a" opacity={o}/>;
const Scene:React.FC<{t:number;cam:Cam;children:any;tint?:string}>=({t,cam,children,tint='#1d2b52'})=><svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0}}><Defs/><Backdrop t={t} cam={cam}/><Layer cam={cam} d={1}>{children}</Layer><Front t={t} cam={cam}/><rect width={1080} height={1920} fill={tint} opacity={.14}/><rect width={1080} height={1920} fill="url(#vig)"/></svg>;
const KidSpot:React.FC<{t:number;up:number;happy?:number}>=({t,up,happy=0})=><g transform={`translate(888,${G+6})`}><g transform="translate(-88,-150)"><Kid t={t} up={up} happy={happy} blink={blinkAt(t,.8)}/></g><Shrine t={t}/></g>;

/* the savior in any pose; world coordinates for hands and sack */
type SavP={t:number;x:number;dir:number;g?:number;lean:number;hip?:number;stride?:number;feet?:[P,P];rec?:number;wh?:number;sack?:boolean;full?:number;kick?:number;hN?:P|null;hF?:P|null;oF?:number;aF?:number;head?:number;swing?:number;wide?:number;closed?:number;bright?:number;sh?:boolean};
export const Sav:React.FC<SavP>=q=>{const {t,x,dir}=q,g=q.g??.99,br=Math.sin(t*2.7),lean=q.lean+br*.014,st=q.stride??0,sp=t*10.1,rec=q.rec??0,wh=q.wh??0,sack=q.sack??true;const hip=(q.hip??505)+br*3-(st?Math.abs(Math.sin(sp))*26:0);
 const T=(a:number,b:number):P=>[a*Math.cos(lean)-b*Math.sin(lean),-hip+a*Math.sin(lean)+b*Math.cos(lean)],loc=(w:P):P=>[(w[0]-x)/g*(dir||1),(w[1]-G)/g],sh=T(-58,-268),f=(p:number,a:number):P=>[a+Math.sin(p)*150*st,-Math.max(0,Math.cos(p))*60*st];
 const p:SP={lean,hip,fN:q.feet?q.feet[0]:f(sp,-52-rec*40),fF:q.feet?q.feet[1]:f(sp+Math.PI,58+rec*10),sack:sack?1:0,full:q.full??1,kick:q.kick??Math.sin(t*9)*.25*Math.max(0,Math.sin(t*1.3)),swing:(q.swing??0)+Math.sin(t*2.1)*3+(st?Math.sin(sp*2)*9:0)-rec*12-lean*35,
  hN:q.hN?loc(q.hN):[sh[0]+62,sh[1]+6],hF:q.hF?loc(q.hF):[150+rec*60+wh*95+(st?Math.sin(sp)*90:0),-430-rec*330-(wh>.1?330:0)+Math.sin(t*2.3)*10],gripF:q.oF??.75,aF:q.aF??(rec>.4?-78:wh>.1?-50:undefined),gripN:.1,head:(q.head??0)+Math.sin(t*1.9)*1.8,
  face:{sway:Math.sin(t*2.4)*8+(st?-24:0)-rec*14,blink:q.closed??(rec>.3?0:blinkAt(t,1.1)),wide:Math.max(q.wide??0,rec),whistle:wh,cut:1},breath:br};
 return <g style={q.bright!==undefined&&q.bright<1?{filter:`brightness(${q.bright})`}:undefined}>{q.sh!==false&&<Sh x={x} w={150}/>}<g transform={`translate(${x},${G}) scale(${g*(Math.abs(dir)<.12?.12:dir)},${g})`}><Silbon {...p}/></g></g>};
export const sit=(a:number):[P,P]=>[[-52+a*150,0],[58+a*150,0]];

/* open sack that swallows whatever is handed in as children (drawn in world coordinates) */
export const Swallow:React.FC<{id:string;at:P;mir?:boolean;rot?:number;o:number;s?:number;children?:any}>=({id,at,mir=false,rot=0,o,s=1,children})=>{const m=mir?-1:1;return <g transform={`translate(${at[0]},${at[1]}) scale(${m*s},${s}) rotate(${rot})`}><OpenSackBack o={o}/><clipPath id={id}><path d="M0,-2500 H2500 V2500 H0Z"/><ellipse rx={76*o+4} ry={150*o+18}/></clipPath><g clipPath={`url(#${id})`}><g transform={`rotate(${-rot}) scale(${m/s},${1/s}) translate(${-at[0]},${-at[1]})`}>{children}</g></g><OpenSackRim o={o}/></g>};
export const Pull:React.FC<{from:P;to:P;k:number;spin:number;children:any}>=({from,to,k,spin,children})=><g transform={`translate(${from[0]+(to[0]-from[0])*k},${from[1]+(to[1]-from[1])*k}) rotate(${spin*k}) scale(${1-k*.45}) translate(${-from[0]},${-from[1]})`}>{children}</g>;
export const Suck:React.FC<{t:number;at:P;mir?:boolean;a0:number}>=({t,at,a0})=><>{Array.from({length:14},(_,i)=>{const a=a0-1.1+i*.17,p=(t*3.4+rnd(i))%1,r=560-p*430;return <path key={i} d={`M${at[0]+Math.cos(a)*r},${at[1]+Math.sin(a)*r} L${at[0]+Math.cos(a)*(r+90)},${at[1]+Math.sin(a)*(r+90)}`} stroke={i%3?'#fff':'#ff9326'} strokeWidth={9} strokeLinecap="round" opacity={.75*p}/>})}</>;
export const Rings:React.FC<{u:number;from:number;to:number;at:P;d:P;c:string;every?:number;big?:number}>=({u,from,to,at,d,c,every=.32,big=170})=><>{Array.from({length:Math.ceil((to-from)/every)},(_,i)=>{const a=(u-from-i*every)/1.1;if(a<0||a>1)return null;return <ellipse key={i} cx={at[0]+d[0]*a} cy={at[1]+d[1]*a} rx={24+a*big} ry={30+a*big*1.15} fill="none" stroke={c} strokeWidth={12*(1-a)+1} opacity={.8*(1-a)}/>})}</>;
export const Note:React.FC<{x:number;y:number;s:number;r?:number;i:number;o?:number}>=({x,y,s,r=0,i,o=1})=>{const c=i%2?'#ff9326':'#ffe07a',d=i%2?'M0,0 V-86 L52,-102 V-16':'M0,0 V-92 Q34,-80 30,-46';return <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`} opacity={o}><path d={d} fill="none" stroke={K} strokeWidth={24} strokeLinejoin="round" strokeLinecap="round"/><path d={d} fill="none" stroke={c} strokeWidth={11}/><ellipse cx={-14} cy={2} rx={21} ry={15} fill={c} stroke={K} strokeWidth={6}/>{i%2>0&&<ellipse cx={38} cy={-14} rx={21} ry={15} fill={c} stroke={K} strokeWidth={6}/>}</g>};
export const Burst:React.FC<{u:number;at:number;p:P;d?:number}>=({u,at,p,d=.36})=>{const k=(u-at)/d;if(k<0||k>1)return null;return <>{Array.from({length:12},(_,i)=>{const a=i*.5236,r=60+k*170;return <path key={i} d={`M${p[0]+Math.cos(a)*r},${p[1]+Math.sin(a)*r} L${p[0]+Math.cos(a)*(r+100*(1-k))},${p[1]+Math.sin(a)*(r+100*(1-k))}`} stroke={i%2?'#fff':'#ff9326'} strokeWidth={14*(1-k)+2} strokeLinecap="round"/>})}</>};
export const Num:React.FC<{x:number;y:number;s:number;c?:string;children:any}>=({x,y,s,c='#ffcf6b',children})=><text transform={`translate(${x},${y}) scale(${s})`} fontFamily="Anton" fontSize={70} fill={c} stroke={K} strokeWidth={12} paintOrder="stroke" textAnchor="middle">{children}</text>;
/* after every finisher: sack back on the shoulder, hand to the hat */
export const win=(u:number,d:number)=>({up:lerp(u,d,d+.45),tip:lerp(u,d+.5,d+.85,0,1,back),kick:Math.exp(-(u-d)*.9)*Math.sin((u-d)*15),sw:Math.exp(-(u-d)*2)*Math.sin(u*9)*12});

/* ------------------------------------------------ setup: four shadows, one kid, someone already waiting */
export const Setup:React.FC<{u:number}>=({u})=>{const t=u+7;const cam:Cam={x:kf(u,[[0,820],[1.0,805],[1.9,450],[3.5,430],[4.0,640],[4.9,650],[5.5,500],[6.6,490]]),y:kf(u,[[0,1190],[1.0,1180],[1.9,960],[3.5,970],[4.0,940],[4.9,560],[5.5,930],[6.6,920]]),z:kf(u,[[0,1.85],[1.0,1.66],[1.9,1.02],[3.5,1.12],[4.0,1.2],[4.9,1.62],[5.5,1.0],[6.6,1.06]])};
 const rise=lerp(u,3.75,4.6),eyes=lerp(u,3.55,3.7),rc=lerp(u,4.5,4.8)*70,fade=1-lerp(u,5.75,6.4);const cr=(a:number,b:number)=>kf(u,[[1.2,a-170],[3.6,b]],lin)-rc+Math.sin(u*5)*3;
 const dark=(o:number)=>({filter:`brightness(${.42+.3*lerp(u,4.0,4.6)})`,opacity:o});
 return <Scene t={t} cam={cam}>
  <g style={dark(fade)} transform={`translate(${cr(330,420)},${G-52}) scale(.74)`}><Llorona t={t} hN={[120,-400]} hF={[190,-440]}/></g>
  <g style={dark(fade)} transform={`translate(${cr(130,250)},${G-40}) scale(.86)`}><Krampus t={t} walk={u<3.6?.55:0} lean={.12} hN={[190,-420]} hF={[250,-470]} head={4} gN={.8}/></g>
  <g style={dark(fade)} transform={`translate(${cr(420,520)},${600+Math.sin(u*3)*26}) rotate(-6) scale(.72)`}><g transform="translate(150,-120) rotate(96)"><Broom/></g><Befana t={t} walk={0} fly lean={.3} hN={[110,-150]} hF={[150,-170]} head={2} sack/></g>
  <g style={dark(1)} transform={`translate(${cr(-40,85)},${G}) scale(.98)`}><Sh x={0} w={0}/><Kuchi lean={.1} hip={286} fN={[-34+Math.sin(u*8)*(u<3.6?50:0),0]} fF={[32-Math.sin(u*8)*(u<3.6?50:0),0]} hN={[80,-262]} hF={[100,-320]} blade={150} open={.4+.3*Math.sin(u*6)} sway={Math.sin(t*3)*9} head={-2} face={{mood:'mad',blink:blinkAt(t,.4)}} breath={Math.sin(t*2.7)}/></g>
  <Sav t={t} x={815-100*rise} dir={-1} lean={.34-.14*rise} hip={250+255*rise} feet={[[-52+(1-rise)*170,0],[58+(1-rise)*170,0]]} full={0} head={18*(1-rise)-4} closed={eyes<1?1-eyes:undefined} bright={.34+.66*rise}/>
  <KidSpot t={t} up={kf(u,[[0,.5],[.35,1],[3.9,.7],[4.9,1]])}/>
  {u>1.4&&u<4&&[0,1,2].map(i=><Num key={i} x={800+(i-1)*34} y={1065-i%2*16+Math.sin(u*20+i)*4} s={.62} c="#ff4350">!</Num>)}
  <Burst u={u} at={4.45} p={[640,470]}/></Scene>};

/* ------------------------------------------------ fight 2: La Llorona follows the counting */
export const Fight2:React.FC<{u:number}>=({u})=>{const t=u+24,d=9.0,W=win(u,d),done=u>=d;const cam:Cam={x:kf(u,[[0,330],[1.3,300],[2.2,560],[4.2,600],[5.0,620],[6.2,600],[7.4,470],[8.6,500],[9.1,540],[9.6,560],[11,540]]),y:kf(u,[[0,800],[1.3,760],[2.2,930],[4.2,980],[5.0,900],[6.2,860],[7.4,860],[8.6,980],[9.1,980],[9.6,900],[11,880]]),z:kf(u,[[0,1.35],[1.3,1.5],[2.2,1.08],[4.2,1.28],[5.0,1.36],[6.2,1.42],[7.4,1.1],[8.6,1.18],[9.1,1.28],[9.6,1.0],[11,1.08]])};
 const wt=kf(u,[[.3,0],[2.4,1],[4.6,1],[6.4,0]]),wy=1366-wt*190,lx=kf(u,[[0,110],[2.2,190],[5.6,205],[7.0,300],[8.5,392]]),hope=lerp(u,5.6,6.4),rec=lerp(u,2.0,2.25)-lerp(u,4.0,4.7),st=lerp(u,4.7,5.3)-lerp(u,d,d+.45),yk=lerp(u,8.55,d-.02,0,1,inQ),sackAt:P=[590,1140],so=lerp(u,5.0,5.35,.05,1,back)-(done?1:0),sackOn=u<5.0||done;
 const wave=(o:number,k:number)=>`M-500,${wy+o} ${Array.from({length:21},(_,i)=>`L${-460+i*100},${wy+o+Math.sin(u*3.2+i*k)*16-(i%2?16:0)}`).join(' ')} L1600,2200 H-500Z`;
 const n=Math.floor(kf(u,[[5.55,0],[8.3,6]],lin));
 const Ll=<g transform={`translate(${lx},${G})`}><Llorona t={t} blink={blinkAt(t,.2)} hN={hope>0?[90+hope*90,-450-hope*10]:[118,-508+Math.sin(u*9)*6]} hF={hope>0?[130+hope*110,-470]:[150,-486+Math.sin(u*9+1)*6]}/></g>;
 return <Scene t={t} cam={cam} tint="#12405e">
  <KidSpot t={t} up={kf(u,[[0,.3],[9.4,.5],[9.9,1.15]])} happy={lerp(u,9.2,9.6)}/>
  {wt>0&&<g opacity={.9}><path d={wave(-34,1.7)} fill="#27506f" stroke={K} strokeWidth={6}/></g>}
  <path d="M640,1340 L664,1262 L752,1232 L850,1262 L872,1340 L760,1360Z" fill="#4c5367" stroke={K} strokeWidth={8} opacity={lerp(u,4.2,4.6)}/><path d="M664,1262 L752,1232 L850,1262 L760,1290Z" fill="#8791a6" opacity={lerp(u,4.2,4.6)}/>
  <Sav t={t} x={724+rec*20} dir={-1} lean={.18-rec*.3+st*.32+(done?-.1:0)*W.up} hip={505-st*250+rec*-60} feet={st>.02?sit(st):undefined} rec={rec*.9} sack={sackOn} full={done?.9:.45} kick={done?W.kick:undefined} swing={done?W.sw:0} hN={sackOn?null:[610,1000]} hF={sackOn?(done&&W.tip>0?[724-(120*W.tip+10),G-420-W.tip*510]:null):[640-n%2*20,930+Math.sin(u*13)*34]} oF={done&&W.tip>.5?.1:.4} head={st*14}/>
  {/* water hands grab his legs */}
  {[0,1,2].map(i=>{const k=lerp(u,1.8+i*.12,2.3+i*.12)-lerp(u,4.2,4.7);if(k<=0)return null;const x=640+i*80;return <g key={i} transform={`translate(${x},${wy+60}) scale(1,${k})`}><path d={`M-30,60 C-40,-60 ${20+Math.sin(u*7+i)*14},-110 ${-6+Math.sin(u*6+i)*18},-200`} stroke={K} strokeWidth={48} fill="none" strokeLinecap="round"/><path d={`M-30,60 C-40,-60 ${20+Math.sin(u*7+i)*14},-110 ${-6+Math.sin(u*6+i)*18},-200`} stroke="#4f93bd" strokeWidth={34} fill="none" strokeLinecap="round"/><path d={`M${-6+Math.sin(u*6+i)*18},-200 l-26,-34 m26,34 l0,-44 m0,44 l28,-32`} stroke="#8fd0ee" strokeWidth={13} strokeLinecap="round"/></g>})}
  {sackOn&&!done&&yk<=0&&Ll}
  {!sackOn&&<><ellipse cx={sackAt[0]+120} cy={G+6} rx={170} ry={20} fill="#04050a" opacity={.5}/>{yk<=0&&Ll}<Swallow id="s2" at={sackAt} mir o={so} s={.92} rot={Math.sin(u*9)*1.5}>{yk>0&&<Pull from={[lx,G-330]} to={[sackAt[0]+80,sackAt[1]]} k={yk} spin={-62}>{Ll}</Pull>}</Swallow></>}
  <Rings u={u} from={.2} to={4.2} at={[lx+60,830]} d={[330,60]} c="#8fe2ff"/>
  {wt>0&&<g opacity={.86}><path d={wave(0,1.3)} fill="#3a7196" stroke={K} strokeWidth={6}/><path d={wave(40,2.1)} fill="#2c5a7c"/>{[0,1,2,3,4].map(i=><path key={i} d={`M${60+i*210+Math.sin(u*2+i)*30},${wy+36+i%2*46} h${70+i%3*20}`} stroke="#bfe9fa" strokeWidth={7} strokeLinecap="round"/>)}</g>}
  {/* counted bones */}
  {!done&&Array.from({length:n},(_,i)=>{const b=5.55+(i+1)*.458,k=lerp(u,b,b+.22,0,1,back),x=735-i*92,y=560+Math.abs(i-2.5)*16+Math.sin(u*4+i)*7;return <g key={i} opacity={1-lerp(u,8.4,8.8)}><g transform={`translate(${x},${y}) scale(${k})`}><Bone x={0} y={-10} r={18} l={62}/></g><Num x={x} y={y-44} s={k*(i===n-1?1.05:.8)}>{i+1}</Num></g>})}
  {u>8.3&&!done&&<Suck t={t} at={sackAt} a0={Math.PI}/>}</Scene>};

/* ------------------------------------------------ fight 3: Krampus cannot tell near from far */
export const Chain:React.FC<{pts:P[];n:number}>=({pts,n})=>{const [a,c,b]=pts;return <>{Array.from({length:n},(_,i)=>{const k=i/(n-1),x=(1-k)*(1-k)*a[0]+2*k*(1-k)*c[0]+k*k*b[0],y=(1-k)*(1-k)*a[1]+2*k*(1-k)*c[1]+k*k*b[1],r=Math.atan2(2*(1-k)*(c[1]-a[1])+2*k*(b[1]-c[1]),2*(1-k)*(c[0]-a[0])+2*k*(b[0]-c[0]))*57.3;return <g key={i} transform={`translate(${x},${y}) rotate(${r})`}><ellipse rx={23} ry={i%2?13:5} fill="none" stroke={K} strokeWidth={17}/><ellipse rx={23} ry={i%2?13:5} fill="none" stroke="#a3afbf" strokeWidth={8}/></g>})}</>};
export const Fight3:React.FC<{u:number}>=({u})=>{const t=u+35,d=8.75,W=win(u,d),done=u>=d;const cam:Cam={x:kf(u,[[0,260],[1.3,300],[2.2,470],[3.2,520],[4.2,560],[5.0,600],[6.2,420],[7.3,400],[8.2,440],[8.9,440],[9.4,420],[11,430]]),y:kf(u,[[0,820],[1.3,780],[2.2,820],[3.2,760],[4.2,620],[5.0,720],[6.2,900],[7.3,640],[8.2,730],[8.9,980],[9.4,900],[11,880]]),z:kf(u,[[0,1.25],[1.3,1.35],[2.2,1.05],[3.2,1.28],[4.2,1.6],[5.0,1.15],[6.2,1.04],[7.3,1.42],[8.2,1.0],[8.9,1.2],[9.4,1.0],[11,1.08]])};
 const kx=kf(u,[[0,-130],[1.4,180],[4.7,190],[6.1,500],[8.2,505]],lin),wk=u<1.4||(u>4.7&&u<6.1)?1:0,ks=kf(u,[[7.5,1],[7.7,-1]]),thrown=lerp(u,2.0,2.2,0,1,lin),bound=u>2.2&&u<4.95,pull=lerp(u,2.5,3.3)-lerp(u,4.95,5.0),sx=kf(u,[[2.2,704],[2.5,704],[3.3,560],[4.95,566],[6.15,190]],lin),str=u>5.0&&u<6.15,dir=kf(u,[[6.1,-1],[6.28,1]]),rec=lerp(u,2.18,2.32)-lerp(u,3.7,4.1),wh=(u>4.0&&u<5.0)?.65+.35*Math.sin(u*28):0;
 const spin=u*13,kh:P=u<2.0?[215+Math.cos(spin)*20,-790+Math.sin(spin)*16]:bound?[190-pull*70+Math.sin(u*22)*5,-520]:u<7.5?[170,-690]:[200,-560+Math.sin(u*40)*5];const hw:P=[kx+ks*kh[0]*.95,G+kh[1]*.95];
 const swing=lerp(u,7.55,8.05,0,1,back),drop=lerp(u,8.35,d-.02,0,1,inQ),sackAt:P=[kf(u,[[7.55,120],[8.05,505]]),kf(u,[[7.55,640],[8.05,400],[8.35,375],[d-.02,1150]],x=>x)],sackOn=u<7.55||done;
 const Kr=<g transform={`translate(${kx},${G}) scale(${.95*(Math.abs(ks)<.12?.12:ks)},${.95*(1-drop*.14)})`}><Krampus t={t} walk={wk} lean={kf(u,[[0,.1],[2.0,-.12],[2.2,.26],[3.4,-.1],[4.4,.06],[7.5,-.12]])} hN={kh} hF={u>7.5?[230,-600]:bound?[230-pull*70,-470]:[250,-430]} head={kf(u,[[4.0,0],[4.5,-16],[7.4,-14],[7.6,6]])+Math.sin(t*3)*2} blink={blinkAt(t,.3)} gN={u>5&&u<7.5?.9:.12}/></g>;
 return <Scene t={t} cam={cam} tint="#4a1a1a">
  <KidSpot t={t} up={kf(u,[[0,.6],[2.3,.1],[5.6,.6],[9.2,.6],[9.6,1.15]])} happy={lerp(u,9,9.4)}/>
  {u<5.1||u>=6.15?null:<Sav t={t} x={sx} dir={dir} stride={1} lean={.4} g={1.02} full={.9} wh={0}/>}
  <Sh x={kx} w={150} o={.55}/>{sackOn&&!done&&Kr}
  {u>=5.1&&u<6.15?null:<Sav t={t} x={sx} dir={u>=6.15?dir:-1} g={u>6?1.04:.99} lean={done?.12*(1-W.up)-.02:kf(u,[[2.2,.2],[2.35,-.08],[3.3,.16],[4.0,.2],[5.1,.3],[6.3,.12],[7.4,.34],[8.05,-.06],[8.6,.4]])} rec={rec*.8} wh={wh} wide={bound&&u<3.8?.7:0} sack={sackOn} full={done?1.3:.9} kick={done?W.kick:undefined} swing={done?W.sw:0}
    hN={sackOn?null:[sackAt[0]-80,sackAt[1]-70]} hF={!sackOn?[sackAt[0]+40,sackAt[1]-120]:bound?[sx-40,G-420]:done&&W.tip>0?[sx+120*W.tip+10,G-420-W.tip*560]:null} oF={done&&W.tip>.5?.1:undefined} head={kf(u,[[6.3,0],[7.3,14],[8.0,-10],[8.8,0]])}/>}
  {!sackOn&&<><Swallow id="s3" at={sackAt} rot={90} o={swing} s={1.16}>{Kr}</Swallow></>}
  {/* chain: whirl, throw, wrap, fall */}
  {u>.7&&u<2.0&&<Chain n={9} pts={[hw,[hw[0]+Math.cos(spin-.7)*120,hw[1]+Math.sin(spin-.7)*70],[hw[0]+Math.cos(spin)*210,hw[1]+Math.sin(spin)*110]]}/>}
  {u>=2.0&&u<4.95&&<Chain n={Math.round(5+12*thrown)} pts={[hw,[(hw[0]+sx)/2,820+60*(1-pull)],[hw[0]+(sx-70-hw[0])*thrown,G-560]]}/>}
  {u>2.2&&u<5.9&&[0,1,2].map(i=>{const f=lerp(u,4.95,5.35,0,1,inQ),cx=u<4.95?sx+10:576;return <g key={i} opacity={1-lerp(u,5.5,5.9)}><Chain n={11} pts={[[cx-92,G-(470+i*74)*(1-f)-f*i*12],[cx,G-(400+i*74)*(1-f)+30-f*i*12],[cx+92,G-(486+i*74)*(1-f)-f*i*12]]}/></g>})}
  <Rings u={u} from={.5} to={2.0} at={[hw[0]+40,hw[1]+60]} d={[260,90]} c="#ffb37a" every={.24}/><Burst u={u} at={2.18} p={[660,780]}/>
  {/* the whistle leaves his mouth and is heard far away */}
  {u>4.05&&u<7.4&&[0,1,2,3,4,5,6,7].map(i=>{const a=(u-4.05-i*.3)/1.5;if(a<0||a>1)return null;return <Note key={i} i={i} x={500+a*390} y={600-Math.sin(a*2.6)*150+a*150} s={.75*(1-a)+.16} r={Math.sin(a*9+i)*18} o={a>.85?(1-a)*6:1}/>})}
  {u>4.9&&u<7.5&&[0,1,2].map(i=><Num key={i} x={kx+70+Math.cos(u*3+i*2.1)*110} y={480+Math.sin(u*3+i*2.1)*20} s={.95}>?</Num>)}
  {wk>0&&[0,1,2].map(i=>{const a=(u*2.6+i*.33)%1;return <ellipse key={i} cx={kx-60-a*70} cy={G-a*30} rx={20+a*44} ry={12+a*20} fill="#8b8290" opacity={.4*(1-a)}/>})}</Scene>};

/* ------------------------------------------------ boss: sack against sack, coal against bone */
export const Fight4:React.FC<{u:number}>=({u})=>{const t=u+46,d=8.3,W=win(u,d),done=u>=d;const cam:Cam={x:kf(u,[[0,700],[1.1,420],[2.1,480],[2.6,480],[3.4,600],[4.3,560],[5.4,460],[6.6,470],[7.8,520],[8.4,560],[8.9,560],[10,540]]),y:kf(u,[[0,560],[1.1,860],[2.1,800],[2.6,800],[3.4,880],[4.3,960],[5.4,1090],[6.6,1050],[7.8,1000],[8.4,980],[8.9,900],[10,870]]),z:kf(u,[[0,1.25],[1.1,1.1],[2.1,1.3],[2.6,1.22],[3.4,1.3],[4.3,1.15],[5.4,1.5],[6.6,1.2],[7.8,1.12],[8.4,1.26],[8.9,1.0],[10,1.08]])};
 const fly=u<1.25,bp:P=[kf(u,[[0,1250],[.55,560],[1.0,120],[1.25,215],[6.5,215],[7.75,430],[7.95,450]],fly?lin:x=>x),kf(u,[[0,640],[.55,600],[1.0,930],[1.25,G]],lin)],bd=u<.95?-1:1,clash=lerp(u,1.7,2.12,0,1,Easing.in(Easing.cubic))-lerp(u,2.25,2.6),sw=u>1.65&&u<2.62;
 const rec=lerp(u,2.95,3.05)-lerp(u,4.0,4.3),st=lerp(u,4.0,4.4)-lerp(u,d,d+.45),sackAt:P=[640,1140],sackOn=(u<4.35||done)&&!sw,so=lerp(u,4.35,4.65,.05,1,back),yk=lerp(u,7.95,d-.02,0,1,inQ),sweep=u>6.45;
 const throwK=(i:number)=>(u-2.75-i*.2)/.38,arm=u>2.7&&u<4.0?Math.sin((u-2.75)*Math.PI*2/.2*1):0,cnt=(i:number)=>4.45+i*.34-(i*i)*.012;
 const tip=bp[0]+128;const item=(x:number)=>sweep?Math.max(x,tip+rnd(x)*50):x;
 const Be=<g transform={`translate(${bp[0]},${bp[1]}) scale(${bd*1.06},1.06) rotate(${fly?-8+u*6:0})`}>{fly&&<g transform="translate(-170,-128) rotate(-84)"><g transform="translate(0,0)"><Broom/></g></g>}<Befana t={t} walk={sweep&&yk<=0?1:0} fly={fly} lean={fly?.36:kf(u,[[1.25,.3],[1.65,-.05],[2.12,.3],[2.6,.02],[4.4,.2],[6.4,.3]])} hN={fly?[120,-160]:sw?[70+clash*70,-330-clash*50]:sweep?[86+Math.sin(u*16)*26,-196]:u<4.1?[80+arm*50,-300-Math.abs(arm)*60]:[120,-210+Math.sin(u*(9+u))*18]} hF={fly?[160,-170]:sw?[120+clash*50,-330-clash*40]:sweep?[120+Math.sin(u*16)*26,-150]:[110,-200]} head={u>4.3&&u<6.4?Math.sin(u*(7+u))*9+8:0} sack={!sw} broom={sweep?-22+Math.sin(u*16)*12:null} blink={blinkAt(t,.5)}/></g>;
 return <Scene t={t} cam={cam} tint="#3a1c52">
  <KidSpot t={t} up={kf(u,[[0,.8],[2.9,.2],[5,.7],[8.9,.7],[9.3,1.2]])} happy={lerp(u,8.6,9)}/>
  {!fly&&<Sh x={bp[0]} w={110} o={.55*(1-yk)}/>}
  <Sav t={t} x={742+rec*24} dir={-1} lean={(sw?.3*clash:0)+.14-rec*.22+st*.34-(done?.12*W.up:0)} hip={505-st*245-rec*40} feet={st>.02?sit(st):undefined} rec={rec*.8} sack={sackOn} full={done?1.7:1.3} kick={done?W.kick:undefined} swing={done?W.sw:0} hN={sw?[690-clash*130,560+clash*30]:sackOn?null:[660,1000]} hF={sw?[660-clash*130,620]:!sackOn?[600+Math.sin(u*(9+u))*24,1240]:done&&W.tip>0?[742-(120*W.tip+10),G-420-W.tip*510]:null} oF={done&&W.tip>.5?.1:.4} head={st*22}/>
  {/* the two sacks collide */}
  {sw&&<><g transform={`translate(${kf(u,[[1.65,130],[2.12,372],[2.62,130]])},${kf(u,[[1.65,900],[1.9,560],[2.12,640],[2.62,900]])}) rotate(${clash*-70}) scale(1.05)`}><CandySack/></g><g transform={`translate(${kf(u,[[1.65,800],[2.12,590],[2.62,800]])},${kf(u,[[1.65,520],[1.9,430],[2.12,640],[2.62,520]])}) rotate(${clash*70}) scale(1.05)`}><path d="M-60,-6 C-160,60 -160,200 -84,226 Q0,246 84,224 C160,196 150,60 58,-6Z" fill="#94703f" stroke={K} strokeWidth={10}/><path d="M-60,-6 C-160,60 -160,200 -84,226 Q-40,240 -20,236 C-90,170 -70,60 -20,-4Z" fill="#4c3726" opacity={.75}/><path d="M-70,-10 L-90,-52 L-40,-34 L0,-64 L42,-34 L88,-52 L66,-8Z" fill="#94703f" stroke={K} strokeWidth={8}/><path d="M-66,-6 H64" stroke="#e0c78f" strokeWidth={16} strokeLinecap="round"/><path d="M4,80 h64 v56 h-64Z" fill="#8e1f28" stroke={K} strokeWidth={6}/></g></>}
  <Burst u={u} at={2.12} p={[480,740]} d={.5}/>
  {yk<=0&&!done&&Be}
  {!sackOn&&!sw&&<><ellipse cx={760} cy={G+6} rx={170} ry={20} fill="#04050a" opacity={.5}/><Swallow id="s4" at={sackAt} mir o={so} s={.92} rot={Math.sin(u*9)*1.5}>{yk>0&&<Pull from={[bp[0],G-240]} to={[sackAt[0]+80,sackAt[1]]} k={yk} spin={70}>{Be}</Pull>}</Swallow></>}
  {/* coal flies, then waits on the ground to be counted */}
  {!done&&[0,1,2,3,4,5].map(i=>{const k=throwK(i),gx=330+i*46;if(k<0)return null;const hit=k>=1,f=lerp(u,2.75+i*.2+.38,2.75+i*.2+.8,0,1,lin);const x=hit?690+(gx-690)*f:290+k*400,y=hit?760+(1322-760)*f*f-Math.sin(f*Math.PI)*90:960-k*200-Math.sin(k*Math.PI)*150,X=item(x);if(sweep&&X>600)return null;return <path key={i} transform={`translate(${X},${y}) rotate(${(k<1?k:1+f)*300})`} d="M-24,4 L-16,-18 L6,-24 L25,-8 L20,16 L-4,23Z" fill="#2a2833" stroke={K} strokeWidth={7}/>})}
  {!done&&[0,1,2,3,4,5].map(i=>{const b=cnt(i);if(u<b)return null;const k=lerp(u,b,b+.18,0,1,back),x=item(330+i*46);return <g key={i}>{!(sweep&&x>600)&&<g transform={`translate(${x},${1290-(1-k)*120}) rotate(90) scale(.62)`}><Bone x={0} y={-20} r={0} l={56}/></g>}<Num x={330+i*46} y={1220-lerp(u,b,b+.7)*70} s={k*.95*(1-lerp(u,b+.45,b+.8))} c={i%2?'#d9b5ff':'#ffcf6b'}>{i+1}</Num></g>})}
  {sweep&&!done&&[0,1,2,3].map(i=>{const a=(u*3+i*.25)%1;return <ellipse key={i} cx={tip+20+a*80} cy={G-a*60} rx={16+a*40} ry={10+a*24} fill="#8b8290" opacity={.5*(1-a)}/>})}
  {[0,1,2,3,4,5].map(i=><Burst key={i} u={u} at={3.13+i*.2} p={[690,760+i%3*40]} d={.2}/>)}
  {u>7.7&&!done&&<Suck t={t} at={sackAt} a0={Math.PI}/>}</Scene>};

/* ------------------------------------------------ end card */
export const End:React.FC<{u:number}>=({u})=>{const t=u+56;const cam:Cam={x:kf(u,[[0,470],[7,520]],lin),y:kf(u,[[0,735],[7,715]],lin),z:kf(u,[[0,1.0],[7,1.08]],lin)};const k=Math.max(0,Math.sin(u*2.4))*Math.sin(u*19),c=lerp(u,2.4,2.65,0,1,back),p=lerp(u,.25,.5,0,1,back),v=R['el-silbon'];
 return <><Scene t={t} cam={cam}><KidSpot t={t} up={1.2} happy={1}/>
  <g transform={`translate(560,${G-6}) scale(${1.5+k*.04},${1.5-k*.04})`}><ellipse cy={6} rx={170} ry={20} fill="#04050a" opacity={.5}/><g transform={`translate(26,-236) rotate(${20+Math.sin(u*7)*9}) scale(.42)`}><g transform="rotate(180) translate(0,170)"><Broom/></g></g><path d={`M-40,-226 C-190,-190 ${-196-k*22},-40 -120,-6 Q0,18 120,-6 C${196+k*26},-40 170,-190 40,-226Z`} fill="#94703f" stroke={K} strokeWidth={9}/><path d={`M-40,-226 C-190,-190 ${-196-k*22},-40 -120,-6 Q-70,6 -40,6 C-140,-60 -110,-180 -10,-226Z`} fill="#4c3726" opacity={.75}/><path d="M-46,-222 L-70,-262 L-22,-244 L0,-272 L26,-244 L70,-262 L46,-222Z" fill="#94703f" stroke={K} strokeWidth={8}/><path d="M-46,-222 H46" stroke="#e0c78f" strokeWidth={15} strokeLinecap="round"/><path d="M20,-130 h56 v50 h-56Z" fill="#8e1f28" stroke={K} strokeWidth={6}/></g>
  <Sav t={t} x={270} dir={1} lean={.05} full={0} sack={false} hN={[440,960]} hF={u<3?[270+130,G-930]:[400,870+Math.sin(u*3)*10]} oF={.15} wh={u>3.4&&u<4.2?.8:0} head={u>3?10:-6}/>
  {u>4.3&&[0,1,2,3].map(i=>{const a=(u-4.3-i*.26)/1.2;return a<0||a>1?null:<Note key={i} i={i} x={590+a*60+Math.sin(a*8)*16} y={930-a*170} s={.42} o={a>.75?(1-a)*4:1}/>})}</Scene>
  <At y={330} s={p}><div style={{width:760,background:'#0b0b14e6',border:'7px solid #ffc53d',borderRadius:26,padding:'16px 30px'}}><div style={txt(50,'#ffc53d',0)}>Leaderboard</div><div style={{display:'flex',alignItems:'center',gap:20,marginTop:10}}><span style={txt(62,'#fff',0)}>1</span><Img src={staticFile(`flags/${v.flags[0]}.svg`)} style={{height:52,borderRadius:6}}/><span style={txt(62,'#fff',0)}>{v.country}</span><span style={{...txt(62,'#7dff9d',0),marginLeft:'auto'}}>+{Math.round(3*lerp(u,.6,1.0))} pts</span></div></div></At>
  <At y={1455} s={c*(1+.025*Math.sin(u*8))}><div style={txt(86,'#fff',16)}>Comment <span style={{color:'#ff9326'}}>your country</span></div><div style={{...txt(56,'#ffcf6b',11)}}>to boost its spawn</div></At>
  <At y={1562} o={lerp(u,.6,.9)}><span style={txt(27,'#cdd3e2',5)}>Ep. 01 · launch episode, scripted · random draws from ep. 02</span></At></>};
