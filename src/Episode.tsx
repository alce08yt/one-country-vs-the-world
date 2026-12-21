import React from 'react';
import {AbsoluteFill,useCurrentFrame,useVideoConfig,interpolate,spring,staticFile,Img,Easing,delayRender,continueRender} from 'remotion';
import roster from '../roster/roster.json';
import {HEADS,TINT,Silbon,Kuchisake,SackBack,SackFront,SackClosed} from './characters';
import {Plains} from './arena';
const CX=500; // horizontal centre, shifted left of the TikTok buttons
const R:Record<string,any>=Object.fromEntries((roster as any[]).map(r=>[r.id,r]));
const RAR:Record<string,string>={S:'#ffc53d',A:'#a457ff',B:'#3d8bff',C:'#3fcf6a',D:'#9aa3b5'};
const fontWait=delayRender('font');
if(typeof document!=='undefined'){const f=new FontFace('Anton',`url(${staticFile('fonts/Anton-Regular.ttf')})`);f.load().then(()=>{(document as any).fonts.add(f);continueRender(fontWait)});}
const cl={extrapolateLeft:'clamp' as const,extrapolateRight:'clamp' as const};
const lerp=(t:number,a:number,b:number,x=0,y=1,e=Easing.inOut(Easing.cubic))=>interpolate(t,[a,b],[x,y],{...cl,easing:e});
const txt=(size:number,color='#fff',stroke=size*.16):React.CSSProperties=>({fontFamily:'Anton',fontSize:size,color,lineHeight:1.08,textTransform:'uppercase',WebkitTextStroke:`${stroke}px #0a0c14`,paintOrder:'stroke fill',letterSpacing:.5});
const At:React.FC<any>=({x=CX,y,s=1,r=0,o=1,children,z})=><div style={{position:'absolute',left:x,top:y,transform:`translate(-50%,-50%) scale(${s}) rotate(${r}deg)`,opacity:o,zIndex:z,whiteSpace:'nowrap',textAlign:'center'}}>{children}</div>;

const Card:React.FC<{id:string;w:number;frame:string;glow:number}>=({id,w,frame,glow})=>{const l=R[id],H=HEADS[id],h=w*1.38,k=w/400;const nm=l.name as string;
 return <div style={{width:w,height:h,borderRadius:26*k,background:RAR[l.tier],padding:9*k,boxSizing:'border-box',border:`${7*k}px solid #0a0c14`,boxShadow:`0 0 0 ${7*k}px ${frame},0 0 ${70*glow*k}px ${20*glow*k}px ${frame}`}}>
  <div style={{position:'relative',width:'100%',height:'100%',borderRadius:14*k,overflow:'hidden',background:`radial-gradient(circle at 50% 35%,${TINT[id]??'#333'} 0%,#0d1020 95%)`}}>
   <svg viewBox="0 0 368 520" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}><circle cx={314} cy={54} r={30} fill="#fff1c9"/>{H&&<g transform="translate(184,186) scale(1.02)"><H/></g>}<path d="M0,318 H368 V520 H0Z" fill="#0a0c14" opacity={.9}/></svg>
   <div style={{position:'absolute',left:0,right:0,top:'61.5%',textAlign:'center'}}>
    <div style={{...txt((nm.length>12?50:60)*k,'#fff',0)}}>{nm}</div>
    <div style={{...txt(27*k,'#ffcf6b',0),letterSpacing:.5}}>{l.epithet}</div>
    <div style={{display:'flex',justifyContent:'center',alignItems:'center',gap:9*k,marginTop:10*k}}>{l.flags.map((f:string)=><Img key={f} src={staticFile(`flags/${f}.svg`)} style={{height:36*k,borderRadius:4*k}}/>)}<span style={txt((l.country.length>10?28:37)*k,'#fff',0)}>{l.country.replace(/ \(.*\)/,'')}</span></div>
   </div></div></div>};

const Reel:React.FC<{t:number;start:number;lock:number;id:string;w:number;frame:string;pool:string[]}>=({t,start,lock,id,w,frame,pool})=>{const {fps}=useVideoConfig();
 const h=w*1.38; if(t>=lock){const s=spring({frame:(t-lock)*fps,fps,config:{damping:9,stiffness:190}});return <div style={{transform:`scale(${.86+.14*s})`}}><Card id={id} w={w} frame={frame} glow={Math.max(.35,1-(t-lock)*2)}/></div>}
 const p=(t-start)*7.5,i=Math.floor(p),f=p-i,n=pool.length;
 return <div style={{width:w,height:h,overflow:'hidden',borderRadius:w*.065,background:'#0d1020',boxShadow:`0 0 0 ${w*.018}px #59607a`,position:'relative'}}>{t>=start?[0,1].map(j=><div key={j} style={{position:'absolute',top:(f-j)*h,filter:`blur(${w*.012}px)`,transform:'scaleY(1.05)'}}><Card id={pool[(i+j+n*9)%n]} w={w} frame={frame} glow={0}/></div>):<At x={w/2} y={h/2}><span style={txt(w*.5,'#59607a',0)}>?</span></At>}</div>};

const Curtain:React.FC<{t:number}>=({t})=><svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0}}><rect width={1080} height={1920} fill="#5e0a17"/>
 {Array.from({length:14},(_,i)=><path key={i} d={`M${i*84-20},0 Q${i*84+Math.sin(t*2+i)*8},960 ${i*84-20},1920 h40 Q${i*84+46+Math.sin(t*2+i)*8},960 ${i*84+20},0Z`} fill={i%2?'#8d1226':'#75101f'}/>)}
 <radialGradient id="v" cy=".42"><stop offset=".35" stopColor="#000" stopOpacity="0"/><stop offset="1" stopColor="#000" stopOpacity=".72"/></radialGradient><rect width={1080} height={1920} fill="url(#v)"/>
 {[0,1884].map(y=><g key={y}><rect y={y} width={1080} height={36} fill="#ffc53d"/>{Array.from({length:20},(_,i)=><path key={i} d={`M${((i*66+t*60)%1320)-120},${y} h32 l-30,36 h-32Z`} fill="#0a0c14"/>)}</g>)}
 {Array.from({length:22},(_,i)=>[24,1056].map(x=><circle key={i+'-'+x} cx={x} cy={90+i*82} r={11} fill={(i+Math.floor(t*8))%2?'#fff3b8':'#a8671a'}/>))}</svg>;

const Stamp:React.FC<{t:number;at:number;y:number;size:number;c:string;lines:string[];r?:number;out?:number}>=({t,at,y,size,c,lines,r=-6,out=99})=>t<at||t>out?null:<At y={y} s={lerp(t,at,at+.16,2.6,1,Easing.in(Easing.quad))} r={r} o={lerp(t,at,at+.08)}><div style={{background:c,border:'10px solid #0a0c14',boxShadow:'0 0 0 8px #fff',padding:'14px 34px'}}>{lines.map((l,i)=><div key={i} style={txt(i?size*.5:size,'#fff',0)}>{l}</div>)}</div></At>;

const Survival:React.FC<{t:number;pts:number[][];y:number}>=({t,pts,y})=>{let i=pts.findIndex(p=>p[0]>t);i=(i<0?pts.length:i)-1;if(i<0)return null;const p=pts[i],q=pts[i-1]??p;const v=Math.round(lerp(t,p[0],p[0]+.3,q[1],p[1]));const up=p[1]>q[1],hot=t-p[0]<.55&&i>0;const col=v>=50?'#3fcf6a':v>=25?'#ffc53d':'#ff4038';
 return <At y={y} s={hot?1.07:1}><div style={{width:760,display:'flex',alignItems:'center',gap:18}}><span style={txt(36)}>Survival chance</span><div style={{flex:1,height:36,background:'#0a0c14',borderRadius:18,border:'6px solid #0a0c14',overflow:'hidden'}}><div style={{width:`${v}%`,height:'100%',borderRadius:12,background:col}}/></div><span style={{...txt(62,hot?(up?'#7dff9d':'#ff6b62'):'#fff'),width:128,textAlign:'right'}}>{v}%</span></div></At>};

const Captions:React.FC<{t:number;script:any[]}>=({t,script})=>{const ch:any[][]=[];script.forEach(l=>{let c:any[]=[];l.words.forEach((w:any)=>{c.push(w);const n=c.map(x=>x.w).join(' ').length;if(c.length>=3||n>10||/[,!.?]$/.test(w.w)){ch.push(c);c=[]}});if(c.length)ch.push(c)});
 const i=ch.findIndex((c,k)=>t>=c[0].s-.03&&t<Math.min(ch[k+1]?.[0].s-.03||1e9,c[c.length-1].e+.35));if(i<0)return null;const c=ch[i];
 return <At y={1440} s={lerp(t,c[0].s-.03,c[0].s+.1,.8,1,Easing.out(Easing.back(2)))}><div style={{display:'flex',gap:22}}>{c.map((w,k)=><span key={k} style={{...txt(Math.min(98,1560/Math.max(1,c.map(x=>x.w).join(' ').length)),w.key?'#ff9326':'#fff',18),opacity:t>=w.s-.03?1:.0}}>{w.w}</span>)}</div></At>};

const Bubble:React.FC<{t:number;a:number;b:number;x:number;y:number;children:any;c?:string}>=({t,a,b,x,y,children,c='#fff'})=>t<a||t>b?null:<At x={x} y={y} s={lerp(t,a,a+.16,.3,1,Easing.out(Easing.back(2)))}><div style={{background:c,border:'10px solid #0a0c14',borderRadius:44,padding:'14px 36px',position:'relative'}}><span style={{...txt(66,'#0a0c14',0)}}>{children}</span><svg width={70} height={56} style={{position:'absolute',left:46,bottom:-50}}><path d="M6,0 L16,48 L62,0" fill={c} stroke="#0a0c14" strokeWidth={10}/></svg></div></At>;

const Fight:React.FC<{t:number;f:any}>=({t,f})=>{
 const inX=lerp(t,f.enter,f.enter+1,-260,300,Easing.out(Easing.cubic)),walk=t<f.enter+1?Math.abs(Math.sin(t*13))*-22:Math.sin(t*3)*5;
 const lunge=lerp(t,f.snip-.12,f.snip+.05)-lerp(t,f.snip+.5,f.snip+.9), raise=lerp(t,f.enter+.9,f.snip-.2);
 const whistle=t>f.whistle&&t<f.whistle+1.05?.6+.4*Math.sin(t*30):0, arm=lerp(t,f.whistle-.3,f.whistle)-lerp(t,f.whistle+1.3,f.whistle+1.7);
 const conf=lerp(t,f.whistle+.35,f.whistle+.7), sackUp=lerp(t,f.open,f.open+.55,0,1,Easing.out(Easing.back(1.6)));
 const suck=lerp(t,f.gulp,f.gulp+.32,0,1,Easing.in(Easing.quad)), done=t>f.gulp+.32;
 const wob=done?Math.exp(-(t-f.gulp-.32)*1.1)*Math.sin((t-f.gulp)*17):0;
 const cam=1+.05*lerp(t,f.enter,f.ask)+.05*lerp(t,f.gulp-.45,f.gulp)-.06*lerp(t,f.gulp+.1,f.gulp+.5);
 const snip=Math.abs(Math.sin((t-f.enter)*(t>f.snip-.1&&t<f.snip+.5?20:4)))*(1-conf*.6);
 const kx=inX+lunge*95,ky=1330;
 return <svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0}}><g transform={`translate(${CX},960) scale(${cam}) translate(${-CX},-960)`}>
  <Plains t={t} pan={lerp(t,f.enter,f.gulp)}/>
  <ellipse cx={742} cy={1338} rx={125} ry={22} fill="#000" opacity={.4}/><g transform="translate(742,1335) scale(.86)"><Silbon whistle={whistle} arm={arm} bob={Math.sin(t*2.4)*5}/></g>
  {t<f.open&&<g transform="translate(872,1345) scale(.42)"><SackClosed/></g>}
  {t>f.open&&!done&&<g transform={`translate(300,1390) scale(${1.05*sackUp})`}><SackBack/></g>}
  {!done&&<g><ellipse cx={kx} cy={ky+4} rx={110} ry={20} fill="#000" opacity={.4*(1-suck)}/>
   <g transform={`translate(${kx},${ky+walk+suck*30}) rotate(${lunge*7+suck*34}) scale(${1.13*(1-suck*.82)})`}><Kuchisake snip={snip} raise={raise-lunge*.25-conf*.75} confused={conf} bob={Math.sin(t*4)*4}/></g></g>}
  {t>f.open&&!done&&<g transform={`translate(300,1390) scale(${1.05*sackUp})`}><SackFront/></g>}
  {done&&<g transform={`translate(300,1390) scale(${1.05*(1+wob*.13)},${1.05*(1-wob*.13)}) rotate(${wob*5})`}><SackClosed/></g>}
  {t>f.snip&&t<f.snip+.4&&Array.from({length:9},(_,i)=><path key={i} d={`M${600+Math.cos(i*.7)*70},${880+Math.sin(i*.7)*70} L${600+Math.cos(i*.7)*(150+240*(t-f.snip))},${880+Math.sin(i*.7)*(150+240*(t-f.snip))}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={1-(t-f.snip)*2.4}/>)}
  {t>f.whistle&&t<f.whistle+2.1&&[0,1,2,3,4].map(i=>{const a=t-f.whistle-i*.2;if(a<0||a>1.3)return null;return <g key={i} transform={`translate(${690-a*330},${735-Math.sin(a*4+i)*46-a*30}) rotate(${Math.sin(a*6)*16}) scale(${.8+a*.4})`} opacity={1-lerp(a,.9,1.3)}><path d="M0,0 V-86 L52,-102 V-16" fill="none" stroke="#0a0c14" strokeWidth={24} strokeLinejoin="round"/><path d="M0,0 V-86 L52,-102 V-16" fill="none" stroke={i%2?'#ff9326':'#ffe07a'} strokeWidth={11}/><ellipse cx={-14} cy={2} rx={20} ry={15} fill={i%2?'#ff9326':'#ffe07a'} stroke="#0a0c14" strokeWidth={6}/><ellipse cx={38} cy={-14} rx={20} ry={15} fill={i%2?'#ff9326':'#ffe07a'} stroke="#0a0c14" strokeWidth={6}/></g>})}
  {suck>0&&!done&&Array.from({length:14},(_,i)=><path key={i} d={`M${300+Math.cos(i*.45)*(420-suck*200)},${1080+Math.sin(i*.45)*(420-suck*200)} L${300+Math.cos(i*.45)*(280-suck*180)},${1080+Math.sin(i*.45)*(280-suck*180)}`} stroke="#ffe07a" strokeWidth={13} strokeLinecap="round"/>)}
 </g></svg>};

export const Episode:React.FC<{ep:any}>=({ep})=>{const fr=useCurrentFrame(),{fps}=useVideoConfig(),t=fr/fps,S=ep.slot,F=ep.fight;
 const pool=['krampus','la-llorona','befana','el-silbon','kuchisake-onna'];
 const hits=[S.saviorLock,...S.locks,S.stamp+.16,S.arena+.16,F.snip,F.gulp+.32,F.left+.16];const sh=hits.reduce((a:number,h:number)=>t>=h&&t<h+.25?Math.max(a,1-(t-h)*4):a,0);
 const shake=`translate(${Math.sin(fr*2.7)*15*sh}px,${Math.cos(fr*3.3)*15*sh}px)`;
 const g=t>S.end-.18&&t<S.end+.16, slot=t<S.end, up=lerp(t,S.worldStart-.35,S.worldStart);
 const scene=slot?<><Curtain t={t}/>
   <At y={232}><span style={txt(84,up<.5?'#ffc53d':'#ff4350')}>{up<.5?'Country wheel':'World wheel'}</span></At>
   {up<1&&<At y={860-up*40} s={1-up*.45} o={1-up}><Reel t={t} start={-1} lock={S.saviorLock} id={ep.savior} w={650} frame="#ffc53d" pool={pool}/></At>}
   {up>0&&ep.nightmares.map((n:string,i:number)=><At key={i} x={CX+(i%2?203:-203)} y={(i<2?588:1126)+(1-up)*900}><Reel t={t} start={S.worldStart-.3} lock={S.locks[i]} id={n} w={358} frame="#ff2b3d" pool={[...pool.slice(i+1),...pool.slice(0,i+1)]}/></At>)}
   <Stamp t={t} at={S.stamp} out={S.arena} y={322} size={92} c="#b3122b" lines={['Family spawn','The Christmas family is here']}/>
   <Stamp t={t} at={S.arena} y={322} size={100} c="#1f8a4c" lines={['Home turf','Venezuelan plains']} r={4}/>
  </>:<Fight t={t} f={F}/>;
 return <AbsoluteFill style={{background:'#000',overflow:'hidden'}}><AbsoluteFill style={{transform:shake}}>{scene}
   {g&&<><AbsoluteFill style={{background:'#f03',mixBlendMode:'screen',transform:`translateX(${Math.sin(fr*9)*60}px)`,opacity:.4,clipPath:`inset(${(fr*37)%60}% 0 ${(fr*53)%35}% 0)`}}/><AbsoluteFill style={{background:'#0ff',mixBlendMode:'screen',transform:`translateX(${Math.cos(fr*7)*60}px)`,opacity:.4,clipPath:`inset(${(fr*61)%50}% 0 ${(fr*29)%45}% 0)`}}/></>}
  </AbsoluteFill>
  <Survival t={t} pts={ep.survival} y={150}/>
  <At x={150} y={98}><span style={{...txt(27,'#fff',5),opacity:.85}}>EP. {String(ep.episode).padStart(2,'0')}</span></At>
  {!slot&&t<F.left&&<At y={222}><span style={txt(34,'#ffcf6b')}>Nightmares left: 4</span></At>}
  {!slot&&<><Bubble t={t} a={F.ask} b={F.whistle-.1} x={400} y={560}>Am I pretty?</Bubble><Bubble t={t} a={F.whistle+.55} b={F.gulp} x={400} y={560}>Yes?... No?</Bubble></>}
  <Stamp t={t} at={F.left} y={560} size={106} c="#b3122b" lines={['Nightmares left: 3']}/>
  <Captions t={t} script={ep.script}/>
  {t>=F.gulp+.3&&t<F.gulp+.5&&<AbsoluteFill style={{background:'#fff',opacity:1-(t-F.gulp-.3)*5}}/>}
 </AbsoluteFill>};
