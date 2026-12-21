import React from 'react';
import {Easing,delayRender,continueRender,staticFile} from 'remotion';
import roster from '../roster/roster.json';
import {K,lerp} from './util';
export const CX=500;
export const R:Record<string,any>=Object.fromEntries((roster as any[]).map(r=>[r.id,r]));
export const RAR:Record<string,string>={S:'#ffc53d',A:'#a457ff',B:'#3d8bff',C:'#3fcf6a',D:'#9aa3b5'};
const fontWait=delayRender('font');
if(typeof document!=='undefined'){const f=new FontFace('Anton',`url(${staticFile('fonts/Anton-Regular.ttf')})`);f.load().then(()=>{(document as any).fonts.add(f);continueRender(fontWait)});}
export const txt=(size:number,color='#fff',stroke=size*.16):React.CSSProperties=>({fontFamily:'Anton',fontSize:size,color,lineHeight:1.08,textTransform:'uppercase',WebkitTextStroke:`${stroke}px ${K}`,paintOrder:'stroke fill',letterSpacing:.5});
export const At:React.FC<any>=({x=CX,y,s=1,r=0,o=1,children,z})=><div style={{position:'absolute',left:x,top:y,transform:`translate(-50%,-50%) scale(${s}) rotate(${r}deg)`,opacity:o,zIndex:z,whiteSpace:'nowrap',textAlign:'center'}}>{children}</div>;
export const blinkAt=(t:number,ph:number)=>{const p=(t+ph)%2.3;return p<.14?Math.sin(p/.14*Math.PI):0};

export const Stamp:React.FC<{t:number;at:number;out:number;y:number;size:number;c:string;a:string;b?:string;r?:number;x?:number}>=({t,at,out,y,size,c,a,b,r=-3,x=CX})=>t<at||t>=out?null:<At x={x} y={y} s={lerp(t,at,at+.15,2.2,1,Easing.in(Easing.quad))*(1+.015*Math.sin(t*16))} r={r} o={lerp(t,at,at+.06)} z={50}><div style={{background:c,border:`7px solid ${K}`,boxShadow:'0 0 0 5px #fff',padding:'6px 24px',display:'flex',gap:20,alignItems:'center'}}><span style={txt(size,'#fff',0)}>{a}</span>{b&&<span style={txt(size*.52,'#ffe3a0',0)}>{b}</span>}</div></At>;
