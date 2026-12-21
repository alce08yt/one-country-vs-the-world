import React from 'react';
const K='#0a0c14';
const Palm:React.FC<{x:number;y:number;s:number;c:string;sway:number}>=({x,y,s,c,sway})=><g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-9,0 L-5,-300 H7 L13,0Z" fill={c}/><g transform={`translate(0,-300) rotate(${sway})`}>{[0,1,2,3,4,5,6,7].map(i=><path key={i} transform={`rotate(${-105+i*30})`} d="M0,0 L-20,-70 L0,-138 L20,-70Z" fill={c}/>)}</g></g>;
export const Plains:React.FC<{t:number;pan:number}>=({t,pan})=><g>
  <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1230"/><stop offset=".6" stopColor="#25407a"/><stop offset="1" stopColor="#5d82b4"/></linearGradient>
  <radialGradient id="halo"><stop offset="0" stopColor="#fff2c4" stopOpacity=".55"/><stop offset="1" stopColor="#fff2c4" stopOpacity="0"/></radialGradient></defs>
  <rect width={1080} height={1920} fill="url(#sky)"/>
  {Array.from({length:46},(_,i)=><circle key={i} cx={(i*397)%1080} cy={(i*233)%820} r={1.5+(i%3)} fill="#dfe9ff" opacity={.45+.35*Math.sin(t*2+i)}/>)}
  <circle cx={500} cy={560} r={430} fill="url(#halo)"/><circle cx={500} cy={560} r={205} fill="#fff1c9"/>
  <path d="M400,450 l54,-20 l30,40 l-40,34Z M560,610 l60,-14 l14,46 l-52,18Z M430,660 l34,-6 l10,28 l-34,8Z" fill="#ead7a0"/>
  <g transform={`translate(${-pan*12},0)`}><path d="M-60,1120 L120,980 L270,1060 L430,950 L620,1070 L800,970 L1160,1110 V1300 H-60Z" fill="#1d3262"/><path d="M120,980 L270,1060 L180,1200 L60,1130Z M430,950 L620,1070 L460,1180Z M800,970 L1160,1110 L900,1180Z" fill="#27417a"/></g>
  <g transform={`translate(${-pan*26},0)`}><Palm x={60} y={1190} s={1.05} c="#101d3e" sway={Math.sin(t)*3}/><Palm x={190} y={1170} s={.7} c="#152650" sway={Math.sin(t+1)*3}/><Palm x={1010} y={1180} s={.9} c="#101d3e" sway={Math.sin(t+2)*3}/>
   <g transform="translate(-82,284) scale(.755)"><path d="M690,1200 V1030 L790,945 L905,1030 V1200Z" fill="#2b3050" stroke={K} strokeWidth={9}/><path d="M660,1040 L790,925 L935,1040 L912,1056 L790,962 L682,1058Z" fill="#59324a" stroke={K} strokeWidth={8}/>
   <rect x={742} y={1062} width={92} height={78} fill="#ffb73a" stroke={K} strokeWidth={8}/><rect x={742} y={1062} width={92} height={78} fill="#fff" opacity={.12+.08*Math.sin(t*9)}/>
   <path d={`M760,1138 v-26 q28,-44 56,0 v26Z`} fill="#171527" transform={`translate(0,${6+Math.sin(t*5)*4})`}/><circle cx={779} cy={1116+Math.sin(t*5)*4} r={5} fill="#fff"/><circle cx={798} cy={1116+Math.sin(t*5)*4} r={5} fill="#fff"/>
   <path d="M740,1101 H836 M788,1062 V1140" stroke={K} strokeWidth={5} opacity={.55}/></g></g>
  <path d="M0,1180 L260,1150 L560,1172 L1080,1146 V1920 H0Z" fill="#1c3a3c"/><path d="M0,1180 L260,1150 L330,1300 L0,1430Z M1080,1146 V1500 L760,1300 L820,1160Z" fill="#244a48"/>
  <path d="M430,1168 L570,1166 L1000,1920 H-20Z" fill="#4c4a5e"/><path d="M430,1168 L496,1168 L300,1920 H-20Z" fill="#403e52"/>
  {[0,1,2,3].map(i=>{const y=1210+i*i*62+i*50;return <path key={i} d={`M${494-i*2},${y} h${10+i*8} l${i*4},${28+i*20} h${-18-i*14}Z`} fill="#d7b24b"/>})}
  {Array.from({length:26},(_,i)=>{const l=i%2,x=l?800+(i*61)%300:-20+(i*47)%250,y=1230+(i*97)%640;return <path key={i} transform={`translate(${x},${y}) skewX(${Math.sin(t*1.6+i)*7})`} d="M0,0 L-10,-52 L8,-14 L20,-74 L28,-12 L46,-46 L40,0Z" fill={i%3?'#2f6152':'#16302f'}/>})}
  {Array.from({length:14},(_,i)=><circle key={i} cx={((i*173)+t*22*(1+i%3))%1080} cy={1000+(i*71)%500+Math.sin(t*1.5+i)*26} r={5} fill="#e8ff8a" opacity={.35+.45*Math.sin(t*3+i*2)}/>)}
</g>;
