"""Builds the sound bed for an episode: python3 scripts/sfx.py ep01  (all sounds are synthesised here, no samples)"""
import numpy as np,json,sys,wave
sr=48000;ep=json.load(open(f'episodes/{sys.argv[1]}/episode.json'));N=int(sr*ep['duration']);m=np.zeros(N);bed=np.zeros(N);g=np.random.default_rng(7)
T=lambda d:np.arange(int(sr*d))/sr
def put(x,t,v=1,to=None):
    to=m if to is None else to;i=int(t*sr);n=min(len(x),N-i)
    if n>0: to[i:i+n]+=x[:n]*v
def lp(x,f):
    X=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/sr);return np.fft.irfft(X/(1+(q/f)**4),len(x))
def hp(x,f): return x-lp(x,f)
noise=lambda d:g.standard_normal(int(sr*d))
click=lambda:hp(noise(.03),1500)*np.exp(-T(.03)*180)
def ding(f=1320): t=T(.9);return sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t*d) for k,a,d in[(1,.5,5),(2.01,.3,7),(3.9,.15,12)])
def thud(f=70,d=.5): t=T(d);return np.sin(2*np.pi*(f*t+28*(1-np.exp(-t*22))/22*2))*np.exp(-t*8)+lp(noise(d),500)*np.exp(-t*24)*.8
def whistle(far=False):
    a=[]
    for f0,f1,d in[(1175,1245,.42),(880,850,.55)]:
        t=T(d);f=np.linspace(f0,f1,len(t))*(1+.008*np.sin(2*np.pi*6*t));e=np.minimum(1,np.minimum(t/.05,(d-t)/.09));a.append((np.sin(2*np.pi*np.cumsum(f)/sr)+.06*lp(noise(d),4000))*e)
    x=np.concatenate(a);out=np.zeros(len(x)+sr)
    for k in range(1,7): i=int(k*.13*sr);out[i:i+len(x)]+=x*.42**k*(1.8 if far else 1)
    out[:len(x)]+=x*(.35 if far else 1);return lp(out,1800) if far else out
snip=lambda:np.concatenate([hp(noise(.07),3500)*np.linspace(.2,1,int(.07*sr)),hp(noise(.12),2500)*np.exp(-T(.12)*40)+np.sin(2*np.pi*3100*T(.12))*np.exp(-T(.12)*35)*.5])
def swoosh(d=.45): t=T(d);return lp(hp(noise(d),300),2500)*np.sin(np.pi*t/d)**2
S,F=ep['slot'],ep['fight']
for stop in(S['saviorLock'],S['worldStop']):
    t=0
    while t<stop: put(click(),t,.3);t+=.075+.16*max(0,1-(stop-t)/.55)
put(swoosh(.5),0,.6);put(thud(60,.5),.02,.6)
put(ding(),S['saviorLock'],.5);put(thud(80,.3),S['saviorLock'],.6);put(whistle(),S['saviorLock']+.12,.15);put(thud(70,.3),S['worldStop'],.5)
for i,t in enumerate(S['locks']): put(ding(660*2**(-i/12)),t,.42);put(thud(90,.25),t,.4)
for t in(S['stamp'],S['arena'],F['left']): put(thud(60,.6),t+.13,.85)
put(lp(hp(noise(.4),900),6000)*np.sign(np.sin(2*np.pi*38*T(.4)))*np.sin(np.pi*T(.4)/.4),S['end']-.2,.35)
put(whistle(True),F['enter']+.25,.1)
for k in np.arange(F['enter']+.2,7.7,.3): put(thud(115,.12),k,.24)
put(swoosh(.3),F['raise_'],.6);put(snip(),8.12,.3);put(swoosh(.22),F['snip']-.16,1.1)
put(snip(),F['snip'],.75);put(thud(75,.35),F['snip'],.7);put(snip(),F['snip']+.2,.5);put(snip(),F['snip']+.42,.35)
put(whistle(),F['whistle'],.42)
for k in(.08,.39,.7): put(thud(58,.3),F['step']+k,.55)
put(swoosh(.5),F['open']-.05,.7);put(thud(95,.2),F['open']+.42,.35)
put(swoosh(.45),F['gulp']-.02,1.2);put(np.sin(2*np.pi*np.cumsum(np.linspace(520,90,int(.4*sr)))/sr)*np.sin(np.pi*T(.4)/.4),F['gulp'],.22)
put(thud(46,.9),F['done'],1.2);put(thud(85,.2),F['done']+.45,.4);put(thud(95,.15),F['done']+.95,.25)
t=np.arange(N)/sr
wind=lp(noise(ep['duration']),420);wind/=abs(wind).max();bed+=wind*.10*(1+.5*np.sin(2*np.pi*.17*t))*(t>S['end'])
bed+=.10*np.sin(2*np.pi*55*t)*(1+.4*np.sin(2*np.pi*.5*t))+.05*np.sin(2*np.pi*82.4*t)+.035*np.sin(2*np.pi*58.3*t)
for k in np.arange(0,ep['duration'],.5): put(thud(52,.3),k,.2 if k%1 else .32,bed)
for k in np.arange(S['end'],ep['duration'],2): put(lp(np.sin(2*np.pi*(311 if int(k)%4<2 else 293.7)*T(1.8)),900)*np.sin(np.pi*T(1.8)/1.8)**2,k,.05,bed)
q=np.ones(N);a,b=int((F['gulp']-.5)*sr),int(F['gulp']*sr);f=int(.05*sr);q[a:b]=0;q[a-f:a]=np.linspace(1,0,f);q[b:b+f]=np.linspace(0,1,f)
x=(m+bed)*q;x=np.tanh(x*.95);x/=max(1,abs(x).max()/.9)
with wave.open(f'episodes/{sys.argv[1]}/sfx.wav','wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype('<i2').tobytes())
