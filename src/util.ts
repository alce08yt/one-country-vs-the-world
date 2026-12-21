import {Easing,interpolate} from 'remotion';
export const K='#0b0b14';
export const io=Easing.inOut(Easing.cubic);
/* keyframes: [[time,value],...] eased between each pair */
export const kf=(t:number,k:number[][],e:(x:number)=>number=io)=>{if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0])return k[i-1][1]+(k[i][1]-k[i-1][1])*e((t-k[i-1][0])/(k[i][0]-k[i-1][0]));return k[k.length-1][1]};
export const lerp=(t:number,a:number,b:number,x=0,y=1,e:(n:number)=>number=io)=>interpolate(t,[a,b],[x,y],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:e});
export const back=Easing.out(Easing.back(2));
export const mix=(a:string,b:string,k:number)=>{const p=(h:string,i:number)=>parseInt(h.slice(1+i*2,3+i*2),16);k=Math.max(0,Math.min(1,k));return '#'+[0,1,2].map(i=>Math.round(p(a,i)+(p(b,i)-p(a,i))*k).toString(16).padStart(2,'0')).join('')};
export const rnd=(s:number)=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
export type P=[number,number];
export const ik=(a:P,b:P,l1:number,l2:number,bend:number):[P,P]=>{let dx=b[0]-a[0],dy=b[1]-a[1];const D=Math.hypot(dx,dy)||1,d=Math.max(Math.abs(l1-l2)+14,Math.min(D,l1+l2-.5));dx/=D;dy/=D;const q=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-q*q))*bend;return [[a[0]+dx*q-dy*h,a[1]+dy*q+dx*h],[a[0]+dx*d,a[1]+dy*d]]};
