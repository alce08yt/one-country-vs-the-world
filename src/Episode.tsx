import React from 'react';
import {AbsoluteFill,useCurrentFrame,useVideoConfig,staticFile,Img,Easing,delayRender,continueRender} from 'remotion';
import roster from '../roster/roster.json';
import {K,kf,lerp,back,rnd,P} from './util';
import {BUSTS,TINT} from './busts';
import {Silbon,Kuchi,Kid,OpenSackBack,OpenSackRim,SP,KP} from './rigs';
import {Backdrop,Front,Shrine,Defs,Layer,Cam} from './arena';
const CX=500;
const R:Record<string,any>=Object.fromEntries((roster as any[]).map(r=>[r.id,r]));
const RAR:Record<string,string>={S:'#ffc53d',A:'#a457ff',B:'#3d8bff',C:'#3fcf6a',D:'#9aa3b5'};
const fontWait=delayRender('font');
if(typeof document!=='undefined'){const f=new FontFace('Anton',`url(${staticFile('fonts/Anton-Regular.ttf')})`);f.load().then(()=>{(document as any).fonts.add(f);continueRender(fontWait)});}
const txt=(size:number,color='#fff',stroke=size*.16):React.CSSProperties=>({fontFamily:'Anton',fontSize:size,color,lineHeight:1.08,textTransform:'uppercase',WebkitTextStroke:`${stroke}px ${K}`,paintOrder:'stroke fill',letterSpacing:.5});
const At:React.FC<any>=({x=CX,y,s=1,r=0,o=1,children,z})=><div style={{position:'absolute',left:x,top:y,transform:`translate(-50%,-50%) scale(${s}) rotate(${r}deg)`,opacity:o,zIndex:z,whiteSpace:'nowrap',textAlign:'center'}}>{children}</div>;
const blinkAt=(t:number,ph:number)=>{const p=(t+ph)%2.3;return p<.14?Math.sin(p/.14*Math.PI):0};

/* ------------------------------------------------ cards and slot machine */
const Card=React.memo<{id:string;w:number;frame:string;glow:number;dim:number;t:number}>(({id,w,frame,glow,dim,t})=>{const l=R[id],H=BUSTS[id],k=w/220,h=w*1.42,T=TINT[id];
 return <div style={{width:w,height:h,boxSizing:'border-box',borderRadius:16*k,background:RAR[l.tier],padding:5*k,border:`${4*k}px solid ${K}`,boxShadow:`0 0 0 ${5*k}px ${frame},0 0 ${46*k*glow}px ${12*k*glow}px ${frame}`,filter:dim?`brightness(${1-dim*.72}) saturate(${1-dim*.7})`:undefined}}>
  <div style={{position:'relative',width:'100%',height:'100%',borderRadius:9*k,overflow:'hidden',background:`linear-gradient(${T[0]},${T[1]} 70%)`}}>
   <svg viewBox="-160 -215 320 452" preserveAspectRatio="xMidYMin slice" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}><circle cx={118} cy={-172} r={26} fill="#fff1c9"/>{[0,1,2,3].map(i=><path key={i} d={`M${-160+i*70},240 L${-70+i*90},-215 L${-40+i*90},-215 L${-110+i*70},240Z`} fill="#fff" opacity={.05}/>)}<g transform={`translate(${id==='el-silbon'?14:0},${-22+Math.sin(t*3)*3}) scale(${id==='el-silbon'?.72:.88})`}><H sway={Math.sin(t*2.6)*7} blink={blinkAt(t,w)} mood="mad"/></g></svg>
   <div style={{position:'absolute',left:0,right:0,bottom:0,height:'34%',background:'linear-gradient(transparent,#07080f 26%)'}}/>
   <div style={{position:'absolute',left:0,right:0,bottom:5*k,textAlign:'center',whiteSpace:'nowrap'}}><div style={txt((l.name.length>12?31:38)*k,'#fff',5*k)}>{l.name}</div><div style={txt(15.5*k,'#ffcf6b',0)}>{l.epithet}</div>
    <div style={{display:'flex',justifyContent:'center',alignItems:'center',gap:5*k,marginTop:3*k}}>{l.flags.map((f:string)=><Img key={f} src={staticFile(`flags/${f}.svg`)} style={{height:19*k,borderRadius:2*k}}/>)}<span style={txt((l.country.length>10?17:22)*k,'#fff',0)}>{l.country.replace(/ \(.*\)/,'')}</span></div></div></div></div>});
const Reel:React.FC<{t:number;stop:number;speed:number;y:number;w:number;gap:number;target:string[];first:number;pool:string[];color:string;children?:any;lit:(i:number)=>number}>=({t,stop,speed,y,w,gap,target,first,pool,color,lit})=>{const st=w+gap,D=.55,h=w*1.42;
 // constant speed, then a short overshooting stop with the target cards in the window
 const off=t<stop-D?-(stop-D-t)*speed-speed*D*.42:-speed*D*.42*(1-Easing.out(Easing.back(1.15))((Math.min(t,stop)-stop+D)/D));const v=t<stop-D?1:t<stop?1-(t-stop+D)/D:0;const base=Math.floor(-off/st);const els=[];
 for(let i=base-3;i<base+8;i++){const x=first+i*st+off;if(x<-w||x>1080+w)continue;const ti=i>=0&&i<target.length,id=ti?target[i]:pool[((i%pool.length)+pool.length*50)%pool.length];const L=ti&&t>=stop?lit(i):0;els.push([L,<div key={i} style={{position:'absolute',left:x,top:y,transform:`translate(-50%,-50%) scale(${1+Math.max(0,L-1)})`,zIndex:Math.round(L*10)}}><Card id={id} w={w} frame={L>0?color:'#3a3f55'} glow={L>0?.75+.25*Math.sin(t*14):0} dim={v>.05?.12:L>0?0:1} t={t}/></div>])}
 return <><div style={{position:'absolute',left:0,right:0,top:y-h/2-34,height:h+68,background:'linear-gradient(#07080f,#1b1d2c 18%,#1b1d2c 82%,#07080f)',borderTop:`8px solid ${K}`,borderBottom:`8px solid ${K}`,boxShadow:`0 0 0 7px #b8832c,0 0 0 13px ${K}`}}/><div style={{position:'absolute',inset:0,filter:v>.12?`url(#mb${v>.6?2:1})`:undefined}}>{els.map(e=>e[1])}</div></>};
const Curtain:React.FC<{t:number}>=({t})=><svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0}}><defs><filter id="mb1" x="-5%" width="110%"><feGaussianBlur stdDeviation="9 0"/></filter><filter id="mb2" x="-5%" width="110%"><feGaussianBlur stdDeviation="22 0"/></filter><linearGradient id="fold" x1="0" x2="1"><stop offset="0" stopColor="#3d0610"/><stop offset=".45" stopColor="#a3172d"/><stop offset=".62" stopColor="#7c0f20"/><stop offset="1" stopColor="#35050d"/></linearGradient><radialGradient id="v2" cy=".4" r=".75"><stop offset=".3" stopColor="#000" stopOpacity="0"/><stop offset="1" stopColor="#000" stopOpacity=".8"/></radialGradient><radialGradient id="spot"><stop offset="0" stopColor="#ffd9a0" stopOpacity=".34"/><stop offset="1" stopColor="#ffd9a0" stopOpacity="0"/></radialGradient></defs>
 {Array.from({length:13},(_,i)=><path key={i} d={`M${i*92-50},0 Q${i*92-50+Math.sin(t*2+i)*14},960 ${i*92-50+Math.sin(t*1.5+i)*8},1920 h94 Q${i*92+44+Math.sin(t*2+i+1)*14},960 ${i*92+44},0Z`} fill="url(#fold)"/>)}
 <ellipse cx={500+Math.sin(t*1.7)*150} cy={300} rx={620} ry={420} fill="url(#spot)"/><rect width={1080} height={1920} fill="url(#v2)"/>
 {[0,1876].map(y=><g key={y}><rect y={y} width={1080} height={44} fill="#e8b13a"/>{Array.from({length:20},(_,i)=><path key={i} d={`M${((i*66+t*70)%1320)-120},${y} h33 l-32,44 h-33Z`} fill={K}/>)}</g>)}
 {Array.from({length:22},(_,i)=>[24,1056].map(x=>{const on=(i+Math.floor(t*9))%3===0;return <g key={i+'-'+x}>{on&&<circle cx={x} cy={92+i*82} r={26} fill="#ffcf6a" opacity={.3}/>}<circle cx={x} cy={92+i*82} r={11} fill={on?'#fff6cf':'#8f561a'} stroke={K} strokeWidth={4}/></g>}))}</svg>;
const Stamp:React.FC<{t:number;at:number;out:number;y:number;size:number;c:string;a:string;b?:string;r?:number;x?:number}>=({t,at,out,y,size,c,a,b,r=-3,x=CX})=>t<at||t>=out?null:<At x={x} y={y} s={lerp(t,at,at+.15,2.2,1,Easing.in(Easing.quad))*(1+.015*Math.sin(t*16))} r={r} o={lerp(t,at,at+.06)} z={50}><div style={{background:c,border:`7px solid ${K}`,boxShadow:'0 0 0 5px #fff',padding:'6px 24px',display:'flex',gap:20,alignItems:'center'}}><span style={txt(size,'#fff',0)}>{a}</span>{b&&<span style={txt(size*.52,'#ffe3a0',0)}>{b}</span>}</div></At>;
const Slot:React.FC<{t:number;ep:any}>=({t,ep})=>{const S=ep.slot;const pool=['krampus','la-llorona','befana','kuchisake-onna','el-silbon'];const push=1+.035*lerp(t,0,S.end,0,1,x=>x),n=S.locks.filter((l:number)=>t>=l).length;
 const pop=(at:number)=>1+.34*Math.sin(Math.PI*Math.min(1,Math.max(0,(t-at)/.5)));
 return <><Curtain t={t}/><AbsoluteFill style={{transform:`scale(${push})`,transformOrigin:'500px 800px'}}>
  <At y={222} s={1+.02*Math.sin(t*7)} r={-1.5}><div style={txt(128,'#fff',20)}>Who's hunting</div><div style={{...txt(152,'#ff9326',22),marginTop:-6}}><span style={{color:'#ff4350'}}>you</span> tonight?</div></At>
  <Reel t={t} stop={S.worldStop} speed={2300} y={630} w={208} gap={18} first={161} target={ep.nightmares} pool={pool} color="#ff2b3d" lit={i=>t>=S.locks[i]?pop(S.locks[i]):0}/>
  <Reel t={t} stop={S.saviorLock} speed={2600} y={1176} w={208} gap={18} first={CX} target={[ep.savior]} pool={pool.slice(0,4)} color="#ffc53d" lit={()=>1.2+.22*Math.sin(Math.PI*Math.min(1,Math.max(0,(t-S.saviorLock)/.6)))}/>
  <At y={413} z={40}><span style={txt(32,'#ff7a80')}>4 nightmares</span></At><At y={956} z={40}><span style={txt(32,'#ffcf6b')}>1 savior</span></At>
  <Stamp t={t} at={S.stamp} out={S.arena-.03} y={886} size={52} c="#b3122b" a="Family spawn" b="The Christmas family is here"/><Stamp t={t} at={S.arena} out={99} y={886} size={52} c="#1f7a48" a="Home turf" b="Venezuelan plains" r={2}/>
 </AbsoluteFill></>};

/* ------------------------------------------------ fight 1 */
const Fight:React.FC<{t:number;f:any}>=({t,f})=>{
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

/* ------------------------------------------------ interface */
const Hud:React.FC<{t:number;ep:any}>=({t,ep})=>{const pts=ep.survival,on=ep.slot.end+.3;if(t<on)return null;let i=pts.findIndex((p:number[])=>p[0]>t);i=(i<0?pts.length:i)-1;const p=pts[i],q=pts[i-1]??p,v=Math.round(lerp(t,p[0],p[0]+.35,q[1],p[1])),up=p[1]>q[1],hot=t-p[0]<.6&&i>0,col=v>=50?'#3fcf6a':v>=25?'#ffb52e':'#ff4038',won=t>=ep.fight.done+.15;
 return <div style={{position:'absolute',left:92,top:96-lerp(t,on,on+.25,1,0,back)*300,width:760}}><div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',height:66}}><span style={txt(38)}>Survival chance</span><span style={{...txt(66,hot?(up?'#7dff9d':'#ff6b62'):'#fff'),transform:`scale(${hot?1.15:1})`,transformOrigin:'right bottom'}}>{v}%</span></div>
  <div style={{height:30,marginTop:8,background:K,borderRadius:16,border:`6px solid ${K}`,overflow:'hidden'}}><div style={{width:`${v}%`,height:'100%',borderRadius:10,background:`linear-gradient(#fff6,transparent),${col}`}}/></div>
  <div style={{display:'flex',alignItems:'center',gap:12,marginTop:12}}>{ep.nightmares.map((n:string,k:number)=>{const B=BUSTS[n],x=k===0&&won;return <div key={k} style={{width:70,height:70,borderRadius:35,overflow:'hidden',border:`5px solid ${x?'#59607a':'#ff2b3d'}`,background:TINT[n][0],position:'relative',transform:`scale(${k===0&&!won?1.08+.04*Math.sin(t*6):1})`}}><svg viewBox="-125 -150 250 250" style={{width:'100%',height:'100%',filter:x?'grayscale(1) brightness(.45)':undefined}}><B/></svg>{x&&<svg viewBox="0 0 70 70" style={{position:'absolute',left:-5,top:-5,width:70,height:70}}><path d="M16,16 L54,54 M54,16 L16,54" stroke="#ff2b3d" strokeWidth={11} strokeLinecap="round"/></svg>}</div>})}<span style={{...txt(26,'#cdd3e2',5),marginLeft:'auto'}}>EP. {String(ep.episode).padStart(2,'0')}</span></div></div>};
const Captions:React.FC<{t:number;script:any[]}>=({t,script})=>{const ch:any[][]=[];script.forEach(l=>{let c:any[]=[];l.words.forEach((w:any)=>{c.push(w);const n=c.map(x=>x.w).join(' ').length;if(c.length>=3||n>10||/[,!.?]$/.test(w.w)){ch.push(c);c=[]}});if(c.length)ch.push(c)});
 const i=ch.findIndex((c,k)=>t>=c[0].s-.03&&t<Math.min(ch[k+1]?.[0].s-.03||1e9,c[c.length-1].e+.3));if(i<0)return null;const c=ch[i];
 return <At y={1444} s={lerp(t,c[0].s-.03,c[0].s+.1,.8,1,back)}><div style={{display:'flex',gap:22}}>{c.map((w,k)=><span key={k} style={{...txt(Math.min(98,1560/Math.max(1,c.map(x=>x.w).join(' ').length)),w.key?'#ff9326':'#fff',18),visibility:t>=w.s-.03?'visible':'hidden'}}>{w.w}</span>)}</div></At>};

export const Episode:React.FC<{ep:any}>=({ep})=>{const fr=useCurrentFrame(),{fps}=useVideoConfig(),t=fr/fps,S=ep.slot,F=ep.fight;
 const hits=[[S.saviorLock,.6],...S.locks.map((l:number)=>[l,.6]),[S.stamp+.13,.7],[S.arena+.13,.7],[F.snip,1.3],[13.3,.4],[13.6,.4],[F.done,1.6],[F.left+.13,.5]];const sh=hits.reduce((a:number,[h,k]:any)=>t>=h&&t<h+.28?Math.max(a,k*(1-(t-h)/.28)):a,0);
 const shake=`translate(${Math.sin(fr*2.7)*17*sh}px,${Math.cos(fr*3.3)*17*sh}px) scale(${1+.045*sh})`;const slot=t<S.end,g=Math.max(0,1-Math.abs(t-S.end)/.2);
 const scene=slot?<Slot t={t} ep={ep}/>:<Fight t={t} f={F}/>;const ch=(id:string,dx:number)=><AbsoluteFill style={{filter:`url(#${id})`,mixBlendMode:'screen',transform:`translateX(${dx}px) skewX(${Math.sin(fr*5)*2*g}deg)`}}>{scene}</AbsoluteFill>;
 return <AbsoluteFill style={{background:'#000',overflow:'hidden'}}><svg width={0} height={0} style={{position:'absolute'}}>{[['cr','1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0'],['cg','0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0'],['cb','0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0']].map(([id,v])=><filter key={id} id={id} colorInterpolationFilters="sRGB"><feColorMatrix values={v}/></filter>)}</svg>
  <AbsoluteFill style={{transform:shake}}>{g>0?<>{ch('cr',-70*g*Math.cos(fr))}{ch('cg',0)}{ch('cb',70*g*Math.cos(fr))}{[0,1,2,3,4].map(i=><div key={i} style={{position:'absolute',left:0,right:0,top:`${rnd(fr+i*9)*95}%`,height:14+rnd(fr+i)*80,background:['#ff2b3d','#19e6ff','#fff'][i%3],opacity:.35*g,mixBlendMode:'screen'}}/>)}</>:scene}</AbsoluteFill>
  <Hud t={t} ep={ep}/><Stamp t={t} at={F.left} out={99} x={660} y={322} size={50} c="#b3122b" a="Nightmares left: 3"/>
  {g===0&&<Captions t={t} script={ep.script}/>}
  {t>=F.done-.02&&t<F.done+.2&&<AbsoluteFill style={{background:'#fff',opacity:Math.max(0,1-(t-F.done)/.2)}}/>}
 </AbsoluteFill>};
