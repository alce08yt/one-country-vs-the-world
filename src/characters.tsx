import React from 'react';
const K='#0a0c14';
const S={stroke:K,strokeWidth:9,strokeLinejoin:'round' as const,strokeLinecap:'round' as const};

/* ---------- heads (shared by cards and full bodies) : centred on 0,0 ---------- */
export const SilbonHead:React.FC<{whistle?:number}>=({whistle=0})=><g>
  <path d="M-62,-20 L-54,78 L-22,122 L22,122 L54,78 L62,-20Z" fill="#8f7a5c" {...S}/>
  <path d="M-62,-20 L-54,78 L-22,122 L-6,122 L-20,40 L-12,-20Z" fill="#5f5140"/>
  <path d="M-60,-22 H60 V20 Q0,44 -60,20Z" fill="#1c1a22"/>
  <ellipse cx={-25} cy={14} rx={13} ry={10} fill="#ffc53d"/><ellipse cx={27} cy={14} rx={13} ry={10} fill="#ffc53d"/>
  <circle cx={-23} cy={15} r={4} fill={K}/><circle cx={29} cy={15} r={4} fill={K}/>
  <path d="M2,28 L-8,58 L10,60" fill="none" {...S} strokeWidth={7}/>
  <path d="M-44,62 L-30,72 M46,62 L32,72" {...S} strokeWidth={6}/>
  <ellipse cx={2} cy={88} rx={12+whistle*3} ry={8+whistle*8} fill={K} stroke="#b98a63" strokeWidth={7}/>
  <path d="M-160,-22 Q0,-66 160,-22 Q150,8 0,-4 Q-150,8 -160,-22Z" fill="#c99a3f" {...S}/>
  <path d="M-72,-34 L-54,-120 Q0,-146 54,-120 L72,-34 Q0,-54 -72,-34Z" fill="#e0b552" {...S}/>
  <path d="M-70,-44 L-65,-66 Q0,-86 65,-66 L70,-44 Q0,-62 -70,-44Z" fill="#7a1f26"/>
  <path d="M-130,-22 L-90,-34 M90,-34 L128,-22 M-30,-112 L-34,-90 M22,-116 L24,-92" stroke="#8f6a24" strokeWidth={5} strokeLinecap="round"/>
</g>;

export const KuchisakeHead:React.FC<{confused?:number}>=({confused=0})=><g>
  <path d="M-88,-40 Q-96,-130 0,-134 Q96,-130 88,-40 L112,210 L62,186 L40,226 L-40,226 L-66,188 L-112,210Z" fill="#15131f" {...S}/>
  <path d="M-58,-44 L-54,46 L0,96 L54,46 L58,-44Z" fill="#f3e3dc" {...S}/>
  <path d="M-58,-44 L-54,46 L0,96 L-8,20 L-20,-44Z" fill="#d6bfc4"/>
  <ellipse cx={-26} cy={-6} rx={16} ry={7+confused*9} fill="#fff" stroke={K} strokeWidth={5}/><ellipse cx={26} cy={-6} rx={16} ry={7+confused*9} fill="#fff" stroke={K} strokeWidth={5}/>
  <circle cx={-26+confused*6} cy={-6} r={6} fill="#c3122f"/><circle cx={26+confused*6} cy={-6} r={6} fill="#c3122f"/>
  <path d={`M-46,${-26-confused*6} L-12,${-18-confused*14} M46,${-26-confused*14} L12,${-18}`} {...S} strokeWidth={6}/>
  <path d="M-55,22 Q0,8 55,22 L50,52 L0,92 L-50,52Z" fill="#eef4f8" {...S} strokeWidth={7}/>
  <path d="M-40,44 Q0,70 40,44" fill="none" stroke="#c3122f" strokeWidth={6} strokeLinecap="round"/>
  <path d="M-28,44 v11 M-10,50 v12 M10,50 v12 M28,44 v11" stroke="#c3122f" strokeWidth={4}/>
  <path d="M-66,-30 Q-60,-100 0,-104 Q60,-100 66,-30 L44,-62 L22,-34 L0,-64 L-22,-34 L-44,-62Z" fill="#15131f"/>
  <path d="M-60,-86 Q-30,-116 6,-116" stroke="#3a3658" strokeWidth={9} fill="none" strokeLinecap="round"/>
</g>;

export const LloronaHead=()=><g>
  <path d="M-104,210 L-92,-40 Q-80,-146 0,-150 Q80,-146 92,-40 L104,210 L50,180 L0,214 L-52,180Z" fill="#dfeaf2" {...S}/>
  <path d="M-66,150 L-62,-40 Q-40,-104 0,-106 Q40,-104 62,-40 L66,150 L0,176Z" fill="#26344d"/>
  <path d="M-50,-40 L-44,56 L0,98 L44,56 L50,-40 Q0,-86 -50,-40Z" fill="#a9c4d4" {...S}/>
  <path d="M-38,-8 Q-24,-26 -8,-4 Q-24,16 -38,-8Z M38,-8 Q24,-26 8,-4 Q24,16 38,-8Z" fill={K}/>
  <circle cx={-23} cy={-6} r={5} fill="#7fe3ff"/><circle cx={23} cy={-6} r={5} fill="#7fe3ff"/>
  <path d="M-24,12 L-28,76 M24,12 L28,76" stroke="#53c8f5" strokeWidth={10} strokeLinecap="round"/>
  <path d="M-42,-28 L-14,-40 M42,-28 L14,-40" {...S} strokeWidth={6}/>
  <ellipse cx={0} cy={56} rx={12} ry={19} fill={K}/>
  <path d="M-86,-30 Q-70,-126 -10,-134" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round"/>
</g>;

export const KrampusHead=()=><g>
  <path d="M-52,-66 Q-140,-90 -126,-190 Q-92,-128 -18,-104Z M52,-66 Q140,-90 126,-190 Q92,-128 18,-104Z" fill="#b9a68a" {...S}/>
  <path d="M-112,-126 l26,-10 M-98,-104 l24,-14 M112,-126 l-26,-10 M98,-104 l-24,-14" stroke="#75654c" strokeWidth={6}/>
  <path d="M-84,-60 L-112,-6 L-90,10 L-116,72 L-84,76 L-86,140 L-46,122 L0,170 L46,122 L86,140 L84,76 L116,72 L90,10 L112,-6 L84,-60 Q0,-128 -84,-60Z" fill="#3a2422" {...S}/>
  <path d="M-54,-34 L-50,44 L-20,84 L20,84 L50,44 L54,-34 Q0,-70 -54,-34Z" fill="#8c3128" {...S}/>
  <path d="M-46,-22 L-10,0 L-40,8Z M46,-22 L10,0 L40,8Z" fill="#ffe35c" stroke={K} strokeWidth={5}/>
  <path d="M-12,10 L-18,34 H18 L12,10Z" fill="#5d1c18"/>
  <path d="M-38,42 Q0,58 38,42 L26,70 H-26Z" fill={K}/><path d="M-28,47 l7,14 l7,-12Z M28,47 l-7,14 l-7,-12Z" fill="#fff"/>
  <path d="M-10,58 Q-4,128 26,138 Q38,112 12,58Z" fill="#e2304a" {...S} strokeWidth={6}/>
</g>;

export const BefanaHead=()=><g>
  <path d="M-92,70 Q-108,-128 0,-134 Q108,-128 92,70 L118,150 L36,122 L0,150 L-36,122 L-118,150Z" fill="#5b2c83" {...S}/>
  {[[-60,-60],[-20,-104],[34,-98],[70,-40],[-76,0],[78,30]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={8} fill="#ffc53d"/>)}
  <path d="M-60,-30 Q-62,-76 0,-80 Q62,-76 60,-30 L50,50 L14,102 L-18,100 L-50,50Z" fill="#d9a987" {...S}/>
  <path d="M-58,-40 Q-20,-84 0,-46 Q24,-84 58,-40 L46,-64 Q0,-88 -46,-64Z" fill="#d9dbe3"/>
  <ellipse cx={-24} cy={-14} rx={13} ry={10} fill="#fff" stroke={K} strokeWidth={5}/><ellipse cx={28} cy={-14} rx={13} ry={10} fill="#fff" stroke={K} strokeWidth={5}/>
  <circle cx={-21} cy={-13} r={5} fill={K}/><circle cx={25} cy={-13} r={5} fill={K}/>
  <path d="M-42,-38 L-10,-30 M46,-38 L12,-30" {...S} strokeWidth={6}/>
  <path d="M0,-14 Q-52,34 -20,46 Q10,48 12,24Z" fill="#c78e69" {...S} strokeWidth={7}/><circle cx={-22} cy={28} r={6} fill="#7c4b33"/>
  <path d="M-22,66 Q10,84 36,56" fill="none" {...S} strokeWidth={7}/><path d="M2,70 v11 h10 v-13Z" fill="#fff" stroke={K} strokeWidth={3}/>
</g>;

export const HEADS:Record<string,React.FC<any>>={'el-silbon':SilbonHead,'kuchisake-onna':KuchisakeHead,'la-llorona':LloronaHead,krampus:KrampusHead,befana:BefanaHead};
export const TINT:Record<string,string>={'el-silbon':'#26406b','kuchisake-onna':'#7c1530','la-llorona':'#1f5b7c',krampus:'#4b2a1a',befana:'#8a5a1c'};

/* ---------- full bodies : feet at 0,0 ---------- */
export const Silbon:React.FC<{whistle:number;arm:number;bob:number}>=({whistle,arm,bob})=><g>
  <path d="M-40,-330 L-58,-170 L-46,-16 L-14,-16 L-20,-170 L0,-320Z" fill="#33405c" {...S}/>
  <path d="M40,-330 L52,-170 L40,-16 L74,-16 L86,-176 L58,-330Z" fill="#33405c" {...S}/>
  <path d="M-84,0 L-46,-24 L-8,-20 L-8,0Z M22,0 L40,-22 L76,-22 L98,0Z" fill="#5b3a26" {...S}/>
  <g transform={`translate(0,${bob})`}>
    <g transform={`rotate(${8+arm*10} 74 -590)`}><path d="M60,-606 L128,-560 L150,-400 L136,-262 L108,-266 L112,-396 L80,-510Z" fill="#a9926c" {...S}/>
      <path d="M106,-268 l-8,44 l14,10 l4,-26 l6,34 l14,-4 l0,-32 l10,22 l10,-10 l-14,-42Z" fill="#8f7a5c" {...S} strokeWidth={6}/></g>
    <path d="M-90,-612 L-34,-640 L34,-640 L92,-612 L76,-460 L84,-300 L52,-322 L28,-286 L0,-318 L-30,-284 L-54,-320 L-84,-296 L-74,-460Z" fill="#d8c394" {...S}/>
    <path d="M-90,-612 L-34,-640 L-10,-630 L-34,-460 L-30,-284 L-54,-320 L-84,-296 L-74,-460Z" fill="#a9926c"/>
    <path d="M-76,-404 H77 L78,-376 H-77Z" fill="#7a1f26" {...S} strokeWidth={6}/>
    <path d="M0,-630 V-470 M-10,-590 h20 M-10,-550 h20" stroke="#7b6844" strokeWidth={6}/>
    <path d="M-22,-660 H22 V-622 L0,-604 L-22,-622Z" fill="#8f7a5c" {...S}/>
    <g transform={`rotate(${arm*58} -72 -596)`}><path d="M-60,-608 L-126,-560 L-146,-404 L-130,-270 L-104,-274 L-108,-398 L-78,-510Z" fill="#c4ad80" {...S}/>
      <path d="M-130,-272 l-10,40 l12,8 l8,-24 l2,34 l14,0 l4,-34 l10,20 l8,-10 l-16,-36Z" fill="#8f7a5c" {...S} strokeWidth={6}/></g>
    <g transform="translate(0,-752) scale(1.02)"><SilbonHead whistle={whistle}/></g>
  </g></g>;

const Scissors:React.FC<{open:number}>=({open})=><g>
  {[-1,1].map(d=><g key={d} transform={`rotate(${d*open*24})`}>
    <path d={`M${-7*d},24 L${-13*d},-150 L${8*d},-166 L${10*d},24Z`} fill={d>0?'#eef4f8':'#b7c5d2'} {...S} strokeWidth={7}/>
    <ellipse cx={d*21} cy={60} rx={21} ry={32} fill="none" stroke={K} strokeWidth={24}/><ellipse cx={d*21} cy={60} rx={21} ry={32} fill="none" stroke="#d81e3f" strokeWidth={11}/></g>)}
  <circle r={9} fill="#ffc53d" stroke={K} strokeWidth={5}/></g>;

export const Kuchisake:React.FC<{snip:number;raise:number;confused:number;bob:number}>=({snip,raise,confused,bob})=><g>
  <path d="M-34,-130 L-30,-12 H-6 L-8,-130Z M8,-130 L10,-12 H34 L36,-130Z" fill="#d6bfc4" {...S}/>
  <path d="M-44,0 q4,-24 40,-20 V0Z M4,0 V-20 q36,-4 42,20Z" fill={K} {...S}/>
  <g transform={`translate(0,${bob})`}>
    <path d="M-66,-436 L-20,-460 H20 L68,-436 L78,-300 L122,-104 L64,-120 L30,-92 L-28,-92 L-64,-120 L-122,-104 L-78,-300Z" fill="#c3122f" {...S}/>
    <path d="M-66,-436 L-20,-460 L-4,-300 L-28,-92 L-64,-120 L-122,-104 L-78,-300Z" fill="#8c0d25"/>
    <path d="M-79,-302 H79 L82,-274 H-83Z" fill="#3b0713"/><rect x={-16} y={-306} width={32} height={36} fill="#ffc53d" stroke={K} strokeWidth={5}/>
    <path d="M-66,-432 L-112,-330 L-96,-228 L-66,-234 L-76,-326 L-52,-392Z" fill="#a40f29" {...S}/>
    <g transform={`rotate(${-raise*92} 62 -424)`}><path d="M54,-438 L104,-334 L100,-226 L70,-228 L68,-326 L42,-392Z" fill="#dd2342" {...S}/>
      <circle cx={85} cy={-214} r={18} fill="#f3e3dc" {...S} strokeWidth={6}/>
      <g transform={`translate(88,-220) rotate(${180-raise*80}) scale(1.15)`}><Scissors open={snip}/></g></g>
    <path d="M-34,-470 L0,-428 L34,-470 L44,-442 L0,-404 L-44,-442Z" fill="#8c0d25" {...S} strokeWidth={6}/>
    <g transform={`translate(0,-548) rotate(${confused*12})`}><KuchisakeHead confused={confused}/></g>
  </g></g>;

/* sack: back layer (mouth) + front layer, base at 0,0 */
export const SackBack=()=><g><ellipse cx={0} cy={-300} rx={172} ry={66} fill="#0d0708" {...S} strokeWidth={12}/>
  {[-104,-50,8,66,112].map((x,i)=><g key={i} transform={`translate(${x},${-316+Math.abs(x)/7}) rotate(${x/5})`}><path d="M-8,40 V-20 M8,40 V-20" stroke="#efe6cf" strokeWidth={15}/><circle cx={-9} cy={-26} r={14} fill="#efe6cf"/><circle cx={9} cy={-26} r={14} fill="#efe6cf"/></g>)}</g>;
export const SackFront=()=><g>
  <path d="M-174,-300 Q-120,-232 0,-234 Q120,-232 174,-300 Q250,-150 196,-34 Q150,12 0,10 Q-150,12 -196,-34 Q-250,-150 -174,-300Z" fill="#9a7444" {...S} strokeWidth={12}/>
  <path d="M-174,-300 Q-120,-232 -40,-236 Q-96,-120 -60,8 Q-160,6 -196,-34 Q-250,-150 -174,-300Z" fill="#6d5030"/>
  <path d="M-172,-284 Q-116,-214 0,-216 Q116,-214 172,-284" fill="none" stroke="#e6cf9a" strokeWidth={13} strokeDasharray="20 13"/>
  <path d="M46,-160 h86 v72 h-86Z" fill="#7a1f26" {...S} strokeWidth={6}/><path d="M36,-150 l20,6 M36,-104 l20,0 M122,-154 l20,-4 M122,-100 l20,4" stroke="#e6cf9a" strokeWidth={6}/>
  <path d="M-70,-120 L-16,-66 M-20,-122 L-66,-64" stroke="#efe6cf" strokeWidth={13} strokeLinecap="round"/>
</g>;
export const SackClosed=()=><g><path d="M-60,-300 L-96,-352 L-30,-330 L0,-366 L30,-330 L96,-352 L60,-300Z" fill="#9a7444" {...S} strokeWidth={12}/>
  <path d="M-62,-300 Q-250,-210 -200,-36 Q-150,12 0,10 Q150,12 200,-36 Q250,-210 62,-300Z" fill="#9a7444" {...S} strokeWidth={12}/>
  <path d="M-62,-300 Q-250,-210 -200,-36 Q-160,6 -60,8 Q-110,-140 -14,-300Z" fill="#6d5030"/>
  <path d="M-66,-302 H66" stroke="#e6cf9a" strokeWidth={20} strokeLinecap="round"/>
  <path d="M46,-160 h86 v72 h-86Z" fill="#7a1f26" {...S} strokeWidth={6}/><path d="M-70,-120 L-16,-66 M-20,-122 L-66,-64" stroke="#efe6cf" strokeWidth={13} strokeLinecap="round"/></g>;
