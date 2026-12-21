import React from 'react';
import {Easing} from 'remotion';
import {K,kf,lerp,back,rnd,P} from './util';
import {blinkAt} from './ui';
import {Silbon,Kuchi,Kid,OpenSackBack,OpenSackRim,SP,KP} from './rigs';
import {Backdrop,Front,Shrine,Defs,Layer,Cam} from './arena';
/* ------------------------------------------------ fight 1 */
export const Fight:React.FC<{t:number;f:any}>=({t,f})=>{
 const cam:Cam={x:kf(t,[[6.1,815],[6.9,800],[7.6,480],[8.05,370],[8.42,470],[8.7,560],[10.3,585],[11.8,525],[12.2,560],[12.95,545],[13.85,455],[14.9,420],[15.4,385],[15.95,430],[17.5,410]]),
  y:kf(t,[[6.1,1190],[6.9,1175],[7.6,950],[8.05,850],[8.42,800],[8.7,650],[10.3,640],[11.8,760],[12.2,560],[12.95,600],[13.85,900],[14.9,930],[15.4,950],[15.95,900],[17.5,880]]),
  z:kf(t,[[6.1,1.85],[6.9,1.7],[7.6,1.03],[8.05,1.42],[8.42,1.2],[8.7,1.5],[10.3,1.62],[11.8,1.18],[12.2,1.5],[12.95,1.34],[13.85,1.06],[14.9,1.16],[15.4,1.26],[15.95,1.0],[17.5,1.09]])};
 const breath=Math.sin(t*2.7),G=1330;
 /* nightmare */
 const walkK=lerp(t,f.enter,7.7,0,1,x=>x)<1&&t<7.7, back1=(t>13.15&&t<14.05)||(t>14.35&&t<14.9);
 const kx=kf(t,[[6.2,-170],[7.7,215],[8.4,235],[8.56,400],[10.8,408],[11.7,338],[12.5,345],[13.15,350],[14.05,560],[14.9,628],[15.0,622]],x=>x),ksx=kf(t,[[14.12,1],[14.3,-1]]);
 const ph=t*10.5,st=walkK?1:back1?.75:0,foot=(p:number,x:number):P=>st?[x+Math.sin(p)*64*st,-Math.max(0,Math.cos(p))*36*st]:[x,0];
 const up=lerp(t,f.raise_,f.raise_+.25),jab=lerp(t,8.42,8.56,0,1,Easing.in(Easing.quad)),low=lerp(t,12.3,12.8),scared=t>14.12;
 const kn:KP={lean:kf(t,[[7.7,.1],[8.0,-.16],[8.42,-.2],[8.56,.17],[11.9,.13],[12.6,-.05],[14.2,-.08],[14.5,-.26]])+breath*.012,hip:286+breath*3-(walkK?Math.abs(Math.sin(ph))*9:0)-jab*(1-low)*16,
  fN:foot(ph,-34-jab*(1-low)*46),fF:foot(ph+Math.PI,32+jab*(1-low)*46),
  hN:scared?[100+Math.sin(t*40)*4,-470]:[kf(t,[[7.75,78],[8.0,30],[8.42,8],[8.56,118],[10.7,120],[11.6,122],[12.3,118],[12.8,88]]),kf(t,[[7.75,-262],[8.0,-590],[8.42,-600],[8.56,-590],[10.7,-586],[11.6,-452],[12.3,-430],[12.8,-268]])+Math.sin(t*3)*5],
  hF:scared?[140,-540+Math.sin(t*37)*5]:[kf(t,[[8.0,90],[8.42,150],[12.3,140],[12.7,96]]),kf(t,[[8.0,-300],[8.42,-420],[12.3,-400],[12.7,-520]])],
  blade:kf(t,[[7.75,150],[8.0,-28],[8.42,-46],[8.56,15],[10.7,14],[11.6,24],[12.3,30],[12.8,158]])+Math.sin(t*5)*2,open:t>8.5&&t<9.05?Math.abs(Math.sin((t-8.5)*17)):.35+.3*Math.sin(t*4.2),
  sway:Math.sin(t*2.9)*9-(t<7.7?16:0)-jab*(1-lerp(t,8.6,9.1))*34+(back1?26:0),head:kf(t,[[8.4,-4],[8.56,-10],[11.9,-12],[12.5,13],[13.3,-9],[14.1,12],[14.3,-6]])+Math.sin(t*2.2)*2,
  face:{blink:blinkAt(t,.4),mood:scared?'scared':t>12.25?'confused':'mad',look:t>12.25&&!scared?Math.sin(t*6.5):0},scissors:!scared,breath};
 const yank=lerp(t,f.gulp,f.done-.02,0,1,Easing.in(Easing.quad));
 /* savior */
 const sx0=kf(t,[[13.0,704],[13.92,176]],x=>x),stride=t>13&&t<13.92,sp=(t-13)*Math.PI*2/.62;const dir=kf(t,[[13.88,-1],[14.02,1]]);
 const grow=kf(t,[[10.4,.9],[11.6,.99]])-0;const rec=lerp(t,8.5,8.62,0,1,Easing.out(Easing.quad))-lerp(t,9.5,10.6),wh=t>f.whistle&&t<f.whistle+1.02?.65+.35*Math.sin(t*28):0,whA=lerp(t,11.75,12.0)-lerp(t,13.0,13.2);
 const cr=lerp(t,13.92,14.2)-lerp(t,15.45,15.85),vic=lerp(t,15.95,16.25,0,1,back),hoist=t>=f.done+.02,sackOn=t<13.98||hoist;
 const lean=kf(t,[[6.1,.2],[8.5,.26],[8.62,-.1],[9.4,-.06],[10.7,.33],[11.9,.4],[12.05,.24],[12.9,.3],[13.15,.42],[13.9,.4],[14.2,.5],[14.92,.42],[15.12,.2],[15.45,.12],[15.9,-.05],[16.4,.02]])+breath*.014;
 const hip=505-cr*150+breath*3-(stride?Math.abs(Math.sin(sp))*26:0);
 const T=(x:number,y:number):P=>[x*Math.cos(lean)-y*Math.sin(lean),-hip+x*Math.sin(lean)+y*Math.cos(lean)];
 const sf=(p:number,x:number):P=>stride?[x+Math.sin(p)*150,-Math.max(0,Math.cos(p))*60]:[x,0];
 const sack:P=[kf(t,[[13.98,150],[14.25,400],[14.95,400],[15.1,360],[15.42,340]]),kf(t,[[13.98,820],[14.25,1118],[14.95,1118],[15.1,1130],[15.42,1120]])],so=lerp(t,14.0,14.32,.05,1,back)-lerp(t,15.34,15.42)*.8,sro=kf(t,[[14.0,-60],[14.3,0],[14.9,-5],[15.15,7]])+Math.sin(t*9)*1.6;
 const loc=(w:P):P=>[(w[0]-sx0)/grow*dir,(w[1]-G)/grow];const shx=T(-58,-268);
 const sil:SP={lean,hip,fN:sf(sp,-52-rec*40-cr*50),fF:sf(sp+Math.PI,58+cr*60+rec*10),sack:sackOn?1:0,full:hoist?1:0,kick:hoist?Math.exp(-(t-15.42)*.9)*Math.sin((t-15.42)*15):0,swing:Math.sin(t*2.1)*3+(stride?Math.sin(sp*2)*9:0)-rec*12-lean*35+(hoist?Math.exp(-(t-15.42)*2)*Math.sin(t*9)*12:0),
  hN:sackOn?[shx[0]+62,shx[1]+6]:loc([sack[0]+8,sack[1]-152*so]),
  hF:!sackOn?loc([sack[0]-26,sack[1]+60]):hoist?[T(150,-440)[0]*vic+120*(1-vic),T(150,-470)[1]*vic-420*(1-vic)]:[150+rec*60+whA*95+(stride?Math.sin(sp)*90:0),-430-rec*330-whA*330+(stride?0:Math.sin(t*2.3)*10)],
  gripF:!sackOn||vic>.5?.1:.75,aF:rec>.4?-78:whA>.5?-50:undefined,gripN:.1,head:kf(t,[[8.5,6],[8.62,-16],[9.5,-12],[10.7,16],[12.05,4],[13.2,2],[14.2,-8],[15.4,-4],[16.1,-10],[16.6,2]])+Math.sin(t*1.9)*1.8,
  face:{sway:Math.sin(t*2.4)*8+(stride?-24:0)-rec*14,blink:rec>.3?0:blinkAt(t,1.1),wide:Math.max(0,rec),whistle:wh,cut:t>8.6?1:0,look:0},breath};
 const Sil=<><ellipse cx={sx0} cy={G+6} rx={150-Math.abs(dir)*10} ry={24} fill="#04050a" opacity={.55}/><ellipse cx={sx0+130*1} cy={G+22} rx={210} ry={17} fill="#04050a" opacity={.25}/><g transform={`translate(${sx0},${G}) scale(${grow*(Math.abs(dir)<.12?.12:dir)},${grow})`}><Silbon {...sil}/></g></>;
 const mid=1.0,kc:P=[kx+(sack[0]-60-kx)*yank,G-300+(sack[1]+10-G+300)*yank];
 const Ku=<>{t<f.gulp+.1&&<ellipse cx={kx} cy={G+8} rx={104} ry={18} fill="#04050a" opacity={.55*(1-yank)}/>}<g transform={`translate(${kc[0]},${kc[1]}) rotate(${yank*78+(scared?Math.sin(t*44)*1.2:0)}) scale(${mid*(1-yank*.42)*(1+Math.sin(yank*Math.PI)*.28)},${mid*(1-yank*.55)}) translate(0,300) scale(${Math.abs(ksx)<.12?.12:ksx},1)`}><Kuchi {...kn}/></g></>;
 const showK=t<f.done;const headS:P=[sx0+dir*grow*(T(16,-316)[0]+70),G+grow*(T(16,-316)[1]-24)];
 return <svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0}}><Defs/><clipPath id="mouth"><path d={`M${sack[0]},0 H1500 V1920 H${sack[0]}Z`}/><ellipse cx={sack[0]} cy={sack[1]} rx={76} ry={164}/></clipPath>
  <Backdrop t={t} cam={cam}/>
  <Layer cam={cam} d={1}>
   <g transform={`translate(888,${G+6})`}><g transform="translate(-88,-150)"><ellipse cx={0} cy={126} rx={70} ry={12} fill="#04050a" opacity={.5}/><Kid t={t} up={kf(t,[[6.1,.55],[6.45,1],[8.45,1],[8.6,.1],[10.4,.6],[15.5,.6],[16.2,1.25]])} happy={lerp(t,15.7,16)} blink={blinkAt(t,.8)}/></g><Shrine t={t}/></g>
   {t<13.05||t>=13.9?null:Sil}
   {showK&&yank<=0&&Ku}
   {t<13.05||t>=13.9?Sil:null}
   {!sackOn&&<g><ellipse cx={sack[0]-130} cy={G+4} rx={180} ry={22} fill="#04050a" opacity={.5}/><g transform={`translate(${sack[0]},${sack[1]}) rotate(${sro}) scale(${1+yank*.1*Math.sin(t*50)})`}><OpenSackBack o={so}/></g></g>}
   {showK&&yank>0&&<g clipPath="url(#mouth)">{Ku}</g>}
   {!sackOn&&<g transform={`translate(${sack[0]},${sack[1]}) rotate(${sro})`}><OpenSackRim o={so}/></g>}
   {/* scissors dropped when she panics */}
   {scared&&<g transform={`translate(${640-lerp(t,14.12,14.5)*50},${kf(t,[[14.12,1060],[14.42,1322],[14.52,1296],[14.62,1324]],x=>x)}) rotate(${kf(t,[[14.12,150],[14.42,470],[14.6,452]],x=>x)}) scale(.85)`}><path d="M-6,20 L-34,-150 L-22,-154 L6,16Z M6,20 L34,-150 L22,-154 L-6,16Z" fill="#c9d5de" stroke={K} strokeWidth={6}/><circle cx={-16} cy={46} r={22} fill="none" stroke="#c8193a" strokeWidth={11}/><circle cx={18} cy={46} r={22} fill="none" stroke="#c8193a" strokeWidth={11}/></g>}
   {/* piece of brim cut off */}
   {t>8.58&&t<10&&<path transform={`translate(${560-(t-8.58)*90},${500+Math.pow(t-8.58,2)*620-(t-8.58)*120}) rotate(${(t-8.58)*420})`} d="M-26,-8 L20,-14 L30,2 L-10,14Z" fill="#c69a45" stroke={K} strokeWidth={6}/>}
   {t>8.52&&t<8.9&&Array.from({length:11},(_,i)=>{const a=i*.571+.2,p=(t-8.52)/.38,r=80+p*150;return <path key={i} d={`M${575+Math.cos(a)*r},${545+Math.sin(a)*r} L${575+Math.cos(a)*(r+90*(1-p))},${545+Math.sin(a)*(r+90*(1-p))}`} stroke={i%2?'#fff':'#ff9326'} strokeWidth={13*(1-p)+2} strokeLinecap="round"/>})}
   {/* whistle: rings and notes travel from his mouth to her */}
   {t>f.whistle&&t<f.whistle+2.2&&<g>{[0,1,2,3,4].map(i=>{const a=t-f.whistle-i*.2;if(a<0||a>.95)return null;return <ellipse key={i} cx={500-a*150} cy={558+a*170} rx={30+a*150} ry={44+a*190} transform={`rotate(-40 ${500-a*150} ${558+a*170})`} fill="none" stroke="#ffe3a0" strokeWidth={10*(1-a)+1} opacity={.85*(1-a)}/>})}
    {[0,1,2,3,4,5].map(i=>{const a=(t-f.whistle-i*.19)/1.25;if(a<0||a>1)return null;const c=i%2?'#ff9326':'#ffe07a';return <g key={i} transform={`translate(${478-a*(150+i*16)},${570+a*170-Math.sin(a*8+i)*44}) rotate(${Math.sin(a*9+i)*20}) scale(${.55+a*.5})`} opacity={a>.8?(1-a)*5:1}><path d={i%2?'M0,0 V-86 L52,-102 V-16':'M0,0 V-92 Q34,-80 30,-46'} fill="none" stroke={K} strokeWidth={24} strokeLinejoin="round" strokeLinecap="round"/><path d={i%2?'M0,0 V-86 L52,-102 V-16':'M0,0 V-92 Q34,-80 30,-46'} fill="none" stroke={c} strokeWidth={11}/><ellipse cx={-14} cy={2} rx={21} ry={15} fill={c} stroke={K} strokeWidth={6}/>{i%2>0&&<ellipse cx={38} cy={-14} rx={21} ry={15} fill={c} stroke={K} strokeWidth={6}/>}</g>})}</g>}
   {/* confusion */}
   {t>12.55&&t<14.12&&[0,1,2].map(i=><text key={i} x={kx+20+Math.cos(t*3+i*2.1)*120} y={650+Math.sin(t*3+i*2.1)*26} fontFamily="Anton" fontSize={74} fill="#ffcf6b" stroke={K} strokeWidth={12} paintOrder="stroke" textAnchor="middle" transform={`rotate(${Math.sin(t*4+i)*14} ${kx} 650)`}>?</text>)}
   {/* dust from his strides */}
   {stride&&[0,1,2].map(i=>{const a=((t-13)*3.2+i*.33)%1;return <ellipse key={i} cx={sx0+60+a*90+i*20} cy={G-a*34} rx={20+a*44} ry={12+a*22} fill="#8b8290" opacity={.4*(1-a)}/>})}
   {t>14.75&&t<f.done&&Array.from({length:16},(_,i)=>{const a=-1.25+i*.166,p=(t*3.4+rnd(i))%1,r=560-p*430;return <path key={i} d={`M${sack[0]+Math.cos(a)*r},${sack[1]+Math.sin(a)*r} L${sack[0]+Math.cos(a)*(r+90)},${sack[1]+Math.sin(a)*(r+90)}`} stroke={i%3?'#fff':'#ff9326'} strokeWidth={9} strokeLinecap="round" opacity={.75*p}/>})}
   {hoist&&t<16.2&&Array.from({length:9},(_,i)=>{const a=-.3-i*.32,p=(t-15.44)/.76,r=120+p*280;return <path key={i} transform={`translate(${330+Math.cos(a)*r},${1080+Math.sin(a)*r+p*p*160}) rotate(${p*400+i*50})`} d="M-14,0 L0,-12 L15,2 L2,12Z" fill={i%2?'#ece1c6':'#94703f'} stroke={K} strokeWidth={4} opacity={1-p}/>})}
  </Layer><Front t={t} cam={cam}/><rect width={1080} height={1920} fill="#1d2b52" opacity={.14}/><rect width={1080} height={1920} fill="url(#vig)"/></svg>};

