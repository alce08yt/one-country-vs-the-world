import React from 'react';
import {K,mix,rnd} from './util';
/* low-poly mesh: jittered grid cut into triangles, one flat colour each */
export const mesh=(x0:number,x1:number,nx:number,y0:number,y1:number,ny:number,jit:number,seed:number,col:(x:number,y:number,r:number)=>string|null,edge?:(x:number)=>number)=>{
 const P=(i:number,j:number):[number,number]=>{const n=seed+i*31+j*977;let x=x0+(x1-x0)*i/nx+(i%nx?(rnd(n)-.5)*jit*(x1-x0)/nx:0),y=y0+(y1-y0)*Math.pow(j/ny,1.25)+(j%ny?(rnd(n+5)-.5)*jit*(y1-y0)/ny:0);if(j===0&&edge)y=edge(x);return [x,y]};
 const out:JSX.Element[]=[];for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=P(i,j),b=P(i+1,j),c=P(i+1,j+1),d=P(i,j+1);const f=rnd(seed+i*7+j*13)>.5;(f?[[a,b,c],[a,c,d]]:[[a,b,d],[b,c,d]]).forEach((t,k)=>{const x=(t[0][0]+t[1][0]+t[2][0])/3,y=(t[0][1]+t[1][1]+t[2][1])/3,q=col(x,y,rnd(seed+i*53+j*17+k*3));if(q)out.push(<path key={`${i}-${j}-${k}`} d={`M${t.map(p=>p.map(v=>v.toFixed(0)).join(',')).join(' L')}Z`} fill={q} stroke={q} strokeWidth={1.5}/>)})}return out};
export const O={stroke:K,strokeWidth:7,strokeLinejoin:'round' as const,strokeLinecap:'round' as const};
const MX=560,MY=520;
const SKY=mesh(-300,1400,12,-250,1250,13,.75,3,(x,y,r)=>{const d=Math.hypot(x-MX,y-MY);return mix(mix(mix('#0c1122','#33425f',(y+100)/1200),'#8f97a6',Math.max(0,1-d/620)*.62),'#05070f',r*.2)});
/* tepui: Venezuelan table mountains */
export const tepui=(pts:number[][],c:string,h:string,s:number)=>{const e=(x:number)=>{for(let i=1;i<pts.length;i++)if(x<=pts[i][0]){const a=pts[i-1],b=pts[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return pts[pts.length-1][1]};return mesh(pts[0][0],pts[pts.length-1][0],26,900,1260,5,.7,s,(x,y,r)=>mix(mix(c,h,r*.75),'#5d6c86',Math.max(0,(y-1060)/320)),e)};
const FAR=tepui([[-300,1010],[-40,990],[10,800],[250,785],[300,985],[430,1040],[520,1020],[570,900],[700,890],[760,1010],[850,1000],[905,745],[1190,730],[1250,980],[1400,1000]],'#232d45','#3b4966',11);
const road=(y:number)=>540+Math.sin((y-1120)/300)*-110+(y-1120)*.05, rw=(y:number)=>34+(y-1120)*.62;
const GROUND=mesh(-420,1520,24,1120,2100,16,.8,29,(x,y,r)=>{const d=Math.abs(x-road(y))/rw(y);const lit=Math.max(0,1-Math.hypot((x-905),(y-1330)*1.6)/330),moon=Math.max(0,1-Math.abs(x-560)/620)*Math.max(0,1-(y-1120)/640);let c=d<1?mix('#4a4048','#695a5a',r):d<1.25?mix('#3a3a40','#4a4644',r):mix('#1d2b33','#30434a',r);c=mix(c,'#8b93a4',moon*.26);c=mix(c,'#d8752a',lit*.62);return mix(c,'#07080f',Math.max(0,(y-1380)/560)*.72)},x=>1128+Math.sin(x/120)*9);
const Palm:React.FC<{x:number;y:number;s:number;c:string;h:string;w:number}>=({x,y,s,c,h,w})=><g transform={`translate(${x},${y}) scale(${s})`}><path d="M-13,0 C-4,-110 -20,-220 0,-330 L15,-328 C0,-220 20,-110 18,0Z" fill={c} stroke={K} strokeWidth={5}/><g transform={`translate(6,-328) rotate(${w})`}>{Array.from({length:11},(_,i)=>{const a=-200+i*22,l=120+rnd(i+x)*34;return <g key={i} transform={`rotate(${a+w*(i%3-1)})`}><path d={`M0,0 Q${l*.5},-34 ${l},14 L${l*.82},14 L${l*.78},26 L${l*.62},12 L${l*.55},26 L${l*.4},8 L${l*.32},20Z`} fill={i%2?c:h} stroke={K} strokeWidth={4} strokeLinejoin="round"/></g>})}</g></g>;
export const Cloud:React.FC<{x:number;y:number;s:number;o:number}>=({x,y,s,o})=><g transform={`translate(${x},${y}) scale(${s})`} opacity={o}><path d="M-300,20 L-200,-16 L-120,-10 L-60,-42 L40,-30 L110,-48 L210,-12 L330,12 L180,34 L-140,38Z" fill="#141a2c"/><path d="M-200,-16 L-120,-10 L-60,-42 L40,-30 L110,-48 L210,-12 L60,2 L-90,6Z" fill="#56617a"/></g>;
export const Tuft:React.FC<{x:number;y:number;s:number;c:string;h:string;w:number}>=({x,y,s,c,h,w})=><g transform={`translate(${x},${y}) scale(${s})`}>{[-38,-22,-8,6,20,36].map((a,i)=><path key={i} d={`M${i*7-20},0 Q${i*7-22+a*.4},-40 ${i*7-18+a+w*(1+i*.2)},${-64-rnd(i+x)*34} Q${i*7-10+a*.4},-34 ${i*7-10},0Z`} fill={i%2?c:h}/>)}</g>;

export type Cam={x:number;y:number;z:number};
export const Layer:React.FC<{cam:Cam;d:number;children:any}>=({cam,d,children})=><g transform={`translate(540,960) scale(${1+(cam.z-1)*(d<1?d:1+(d-1)*1.6)}) translate(${-(540+(cam.x-540)*d)},${-(960+(cam.y-960)*d)})`}>{children}</g>;
export const Defs=()=><defs>
 <radialGradient id="halo"><stop offset="0" stopColor="#ffe9bd" stopOpacity=".6"/><stop offset=".45" stopColor="#d8c9b4" stopOpacity=".2"/><stop offset="1" stopColor="#d8c9b4" stopOpacity="0"/></radialGradient>
 <radialGradient id="moon" cx=".4" cy=".36"><stop offset="0" stopColor="#fff6dd"/><stop offset=".75" stopColor="#ecd9ae"/><stop offset="1" stopColor="#c9ae86"/></radialGradient>
 <radialGradient id="lamp"><stop offset="0" stopColor="#ffb04a" stopOpacity=".85"/><stop offset=".35" stopColor="#ff7a22" stopOpacity=".34"/><stop offset="1" stopColor="#ff5a10" stopOpacity="0"/></radialGradient>
 <radialGradient id="vig" cx=".5" cy=".46" r=".78"><stop offset=".42" stopColor="#04050c" stopOpacity="0"/><stop offset="1" stopColor="#04050c" stopOpacity=".88"/></radialGradient>
 <linearGradient id="mist" x1="0" x2="1"><stop offset="0" stopColor="#a9b4c8" stopOpacity="0"/><stop offset=".5" stopColor="#a9b4c8" stopOpacity=".34"/><stop offset="1" stopColor="#a9b4c8" stopOpacity="0"/></linearGradient></defs>;

/* moon = how far the moon has travelled from its usual place (time lapse) */
export const Backdrop=React.memo<{t:number;cam:Cam;moon?:[number,number]}>(({t,cam,moon=[0,0]})=>{const w=Math.sin(t*1.3)*4,fl=.86+.09*Math.sin(t*11)+.05*Math.sin(t*23);return <>
 <Layer cam={cam} d={.22}><g>{SKY}</g>{Array.from({length:44},(_,i)=><circle key={i} cx={-200+rnd(i)*1500} cy={-120+rnd(i+90)*820} r={1.5+rnd(i+7)*2.6} fill="#e6ecfa" opacity={.3+.4*Math.abs(Math.sin(t*1.4+i))}/>)}
  <g transform={`translate(${moon[0]},${moon[1]})`}><circle cx={MX} cy={MY} r={520} fill="url(#halo)"/><circle cx={MX} cy={MY} r={232} fill="url(#moon)"/>{[[-80,-70,46],[60,-110,28],[90,40,56],[-40,80,36],[-130,30,22],[10,-20,18]].map(([x,y,r],i)=><g key={i}><circle cx={MX+x} cy={MY+y} r={r} fill="#c7ad84" opacity={.55}/><path d={`M${MX+x-r},${MY+y} a${r},${r} 0 0 1 ${r*1.7},${-r*.7}`} stroke="#a78d69" strokeWidth={5} fill="none" opacity={.6}/></g>)}
  </g><Cloud x={380+t*9} y={640} s={1.15} o={.8}/><Cloud x={850-t*7} y={395} s={.8} o={.72}/><Cloud x={60+t*6} y={300} s={.7} o={.6}/></Layer>
 <Layer cam={cam} d={.42}><rect x={-600} y={1180} width={2400} height={900} fill="#36435a"/>{FAR}<ellipse cx={500+Math.sin(t*.4)*60} cy={1090} rx={1000} ry={58} fill="url(#mist)"/></Layer>
 <Layer cam={cam} d={.74}><path d="M-600,1168 L-200,1150 L200,1160 L700,1146 L1200,1158 L1700,1150 V2300 H-600Z" fill="#26313c"/><path d="M-600,1210 L100,1180 L500,1200 L1000,1178 L1700,1200 V2300 H-600Z" fill="#1f2932"/>
  <Palm x={20} y={1170} s={1.12} c="#141d2c" h="#22303f" w={w}/><Palm x={-110} y={1180} s={.9} c="#18222f" h="#263644" w={-w}/><Palm x={410} y={1150} s={.5} c="#26334a" h="#324159" w={w}/><Palm x={480} y={1148} s={.38} c="#2b3950" h="#374861" w={-w}/>
  {/* abandoned roadside house */}
  <g transform="translate(870,1165)"><circle cx={-30} cy={-120} r={270} fill="url(#lamp)" opacity={fl*.75}/>
   <path d="M-190,0 V-196 L-60,-232 L190,-190 V6Z" fill="#4b4350" {...O}/><path d="M-60,-232 L190,-190 V6 L-60,4Z" fill="#332e3e" {...O}/><path d="M-176,-150 l40,-8 v26 l-40,6Z M-168,-60 l60,-6 v20 l-60,4Z M30,-170 l70,10 v18 l-70,-8Z M96,-50 l70,2 v22 l-70,0Z" fill="#5f5561"/>
   <path d="M-236,-178 L-120,-322 L70,-352 L236,-172 L190,-164 L176,-190 L150,-180 L60,-200 L-50,-222 L-196,-168Z" fill="#6b3a34" {...O}/><path d="M-120,-322 L70,-352 L236,-172 L190,-164 L150,-180 L-50,-222Z" fill="#472730"/><path d="M-40,-300 L30,-310 L48,-268 L0,-250 L-30,-262Z" fill="#17121c" {...O} strokeWidth={5}/><path d="M-20,-304 L-6,-252 M14,-308 L24,-258" stroke="#6b3a34" strokeWidth={9}/><path d="M100,-312 l50,58 M70,-250 l70,18 M-170,-206 l40,-60 M-120,-214 l30,-60" stroke="#8a5044" strokeWidth={5}/>
   <path d="M-148,-118 h74 v66 h-74Z" fill="#ffab3d" {...O}/><path d="M-148,-118 h74 v66 h-74Z" fill="#fff0b0" opacity={fl*.45}/><path d="M-111,-118 v66 M-148,-86 h74" stroke={K} strokeWidth={6}/><path d="M-156,-128 l-24,8 l2,72 l22,-4Z" fill="#5d3b33" {...O} strokeWidth={5}/>
   <path d="M-20,4 V-124 L50,-116 V6Z" fill="#17121c" {...O}/><path d="M50,-116 L88,-138 V20 L50,6Z" fill="#6f4a3a" {...O} strokeWidth={5}/><path d="M60,-90 l18,-9 M60,-40 l18,-4" stroke={K} strokeWidth={4}/>
   <g transform={`translate(8,-150) rotate(${Math.sin(t*2)*9})`}><path d="M0,-22 V0" stroke={K} strokeWidth={5}/><circle cy={18} r={78} fill="url(#lamp)" opacity={fl}/><path d="M-12,0 h24 l5,30 h-34Z" fill="#ffcf6a" {...O} strokeWidth={5}/></g></g>
  {/* dead tree */}
  <path d="M232,1172 C250,1080 226,1010 206,960 L150,900 L160,890 L212,936 L196,850 L210,846 L236,940 L300,872 L312,880 L252,974 C270,1050 268,1110 288,1172Z" fill="#1a1c29" stroke={K} strokeWidth={5}/><path d="M150,900 L118,892 M196,850 L176,812 M300,872 L338,858 M306,878 L322,838" stroke="#1a1c29" strokeWidth={8} strokeLinecap="round"/>
  <ellipse cx={620-Math.sin(t*.5)*80} cy={1150} rx={820} ry={38} fill="url(#mist)"/></Layer>
 <Layer cam={cam} d={1}>{GROUND}
  <path d="M470,1200 Q440,1300 380,1420 Q330,1560 340,1800 M640,1200 Q650,1330 640,1440 Q640,1620 700,1820" stroke="#2a2329" strokeWidth={16} fill="none" opacity={.55} strokeLinecap="round"/>
  <path d="M560,1398 L640,1384 L730,1396 L742,1420 L640,1436 L566,1424Z" fill="#5f728f" {...O} strokeWidth={5}/><path d={`M600,1408 h${54+Math.sin(t*3)*8} M640,1420 h40`} stroke="#d9dfea" strokeWidth={5} strokeLinecap="round"/>
  {[[60,1230,1],[140,1200,.8],[300,1186,.6],[980,1220,1],[40,1420,1.3],[1010,1450,1.4],[210,1500,1.1]].map(([x,y,s],i)=><Tuft key={i} x={x} y={y} s={s} c="#28413f" h="#3c5a52" w={Math.sin(t*1.8+i)*7}/>)}
  {[[180,1440,1],[450,1240,.5],[700,1200,.45],[90,1330,.8]].map(([x,y,s],i)=><g key={i} transform={`translate(${x},${y}) scale(${s})`}><path d="M-50,10 L-38,-24 L0,-42 L40,-26 L54,10 L0,20Z" fill="#4c5367" {...O}/><path d="M-38,-24 L0,-42 L40,-26 L4,-14Z" fill="#8791a6"/></g>)}
  <g stroke={K} strokeWidth={5}>{[-60,40].map((x,i)=><path key={x} d={`M${x},1290 L${x+6-i*18},1140 L${x+22-i*18},1138 L${x+22},1290Z`} fill="#3b2f35"/>)}<path d="M-120,1180 L70,1196 L70,1212 L-120,1196Z M-110,1236 L64,1228 L64,1244 L-110,1252Z" fill="#4a3a3e"/></g></Layer></>});

/* roadside shrine the kid hides behind */
export const Shrine:React.FC<{t:number}>=({t})=>{const f=1+.12*Math.sin(t*17)+.08*Math.sin(t*29);return <g>
 <circle cy={-70} r={250} fill="url(#lamp)" opacity={.75+.12*Math.sin(t*13)}/><path d="M-78,6 L-70,-30 H74 L84,8Z" fill="#5b5f72" {...O}/>
 <path d="M-60,-30 V-150 L0,-204 L62,-150 V-30Z" fill="#7d8296" {...O}/><path d="M20,-30 V-186 L62,-150 V-30Z" fill="#4c5064"/><path d="M-76,-146 L0,-218 L80,-146 L66,-132 L0,-190 L-62,-132Z" fill="#8e4a3a" {...O}/>
 <path d="M-34,-34 V-108 Q0,-148 36,-108 V-34Z" fill="#2a1410" {...O}/><path d="M-26,-36 V-104 Q0,-134 28,-104 V-36Z" fill="#e0701f" opacity={.6}/>
 {[[-12,34],[14,24]].map(([x,h],i)=><g key={i}><path d={`M${x},-36 v${-h}`} stroke="#f3e6c8" strokeWidth={13}/><path transform={`translate(${x},${-38-h}) scale(${f*(1-i*.15)})`} d="M0,0 Q-11,-12 0,-32 Q11,-12 0,0Z" fill="#fff2ae" stroke="#ff9a2e" strokeWidth={4}/></g>)}
 <path d="M0,-216 V-270 M-20,-248 H20" stroke={K} strokeWidth={18}/><path d="M0,-216 V-270 M-20,-248 H20" stroke="#8a8fa3" strokeWidth={8}/>
 {[-62,-44,60].map((x,i)=><g key={i} transform={`translate(${x},${-22-i%2*6})`}>{[0,72,144,216,288].map(a=><circle key={a} cx={Math.cos(a/57.3)*9} cy={Math.sin(a/57.3)*9} r={7} fill={i%2?'#ffc53d':'#e0374c'} stroke={K} strokeWidth={3}/>)}<circle r={5} fill="#fff"/></g>)}</g>};

export const Front=React.memo<{t:number;cam:Cam}>(({t,cam})=><Layer cam={cam} d={1.32}>
 <g opacity={.97}>{[[-70,1720,3.4],[120,1800,3],[980,1790,3.4],[1130,1700,3.2],[800,1860,2.4],[330,1880,2.3]].map(([x,y,s],i)=><Tuft key={i} x={x} y={y} s={s} c="#080c14" h="#101824" w={Math.sin(t*1.5+i*2)*6}/>)}
 <path d="M1040,1840 L1052,1330 L1100,1322 L1116,1840Z" fill="#0c0f18"/><path d="M1000,1440 L1180,1400 V1430 L1000,1472Z" fill="#0c0f18"/></g>
 {Array.from({length:22},(_,i)=>{const p=(rnd(i)+t*(.05+rnd(i+3)*.07))%1,x=1250-p*1500+Math.sin(t*1.7+i)*50,y=300+rnd(i+20)*1250+p*200+Math.sin(t*2.2+i*2)*30;return i%3?<path key={i} transform={`translate(${x},${y}) rotate(${t*130+i*70}) scale(${.6+rnd(i+8)*.7})`} d="M-16,0 Q0,-13 18,0 Q0,11 -16,0Z" fill={i%2?'#8a4a2a':'#5b4636'}/>:<circle key={i} cx={x} cy={y} r={4+rnd(i)*3} fill="#ffb84d" opacity={.4+.5*Math.abs(Math.sin(t*3+i))}/>})}</Layer>);
