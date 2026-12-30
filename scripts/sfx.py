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
def sweepdown(): return np.concatenate([swoosh(.45)*1.2+0*T(.45)])+np.pad(np.sin(2*np.pi*np.cumsum(np.linspace(520,90,int(.4*sr)))/sr)*np.sin(np.pi*T(.4)/.4)*.22,(0,int(.45*sr)-int(.4*sr)))
def chain():
    o=np.zeros(int(.4*sr))
    for k in range(7):
        i=int(g.uniform(0,.22)*sr);d=T(.12);q=np.sin(2*np.pi*g.uniform(1900,4200)*d)*np.exp(-d*45)+hp(noise(.12),3000)*np.exp(-d*90)*.6;o[i:i+len(q)]+=q*g.uniform(.4,1)
    return o
def sob(): t=T(.9);f=np.linspace(620,430,len(t))*(1+.03*np.sin(2*np.pi*7*t));return np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*t/.9)**1.5*(.7+.3*np.sin(2*np.pi*7*t))
def bone(i): t=T(.16);return np.sin(2*np.pi*620*2**(i*2/12)*t)*np.exp(-t*38)+hp(noise(.16),1200)*np.exp(-t*90)*.5
def chime(): return sum(np.pad(ding(f)*.5,(int(k*.09*sr),int((3-k)*.09*sr))) for k,f in enumerate((784,988,1175,1568)))
def sting(): t=T(1.1);return sum(np.sign(np.sin(2*np.pi*f*t)) for f in(98,103.8,146.8))*np.exp(-t*3.2)*.22+thud(44,1.1)
lib={'swoosh':swoosh,'thud':lambda:thud(75,.35),'click':click,'ding':ding,'whistle':whistle,'far':lambda:whistle(True),'muffled':lambda:lp(whistle(),700)*2,'tok':lambda:thud(90,.25),'stamp':lambda:thud(60,.6),'step':lambda:thud(115,.12),'big':lambda:thud(54,.4),
 'glitch':lambda:lp(hp(noise(.4),900),6000)*np.sign(np.sin(2*np.pi*38*T(.4)))*np.sin(np.pi*T(.4)/.4),'sting':sting,'snip':snip,'pull':sweepdown,'gulp':lambda:thud(46,.9),'whip':lambda:swoosh(.3),'sob':sob,'chain':chain,'chime':chime,
 'water':lambda:lp(noise(2.4),900)*np.sin(np.pi*T(2.4)/2.4)**2*2.2,'splash':lambda:lp(hp(noise(.8),500),5000)*np.exp(-T(.8)*6)*1.6,'sweep':lambda:lp(hp(noise(.2),1500),7000)*np.sin(np.pi*T(.2)/.2)}
def growl(d=.9): t=T(d);return lp(np.sign(np.sin(2*np.pi*np.cumsum(62+16*np.sin(2*np.pi*3*t)+g.standard_normal(len(t))*18)/sr)),420)*np.sin(np.pi*t/d)*1.3
def burp(): t=T(1.0);return lp(np.sign(np.sin(2*np.pi*np.cumsum(np.interp(t,[0,.2,1],[70,120,58])*(1+.12*np.sin(2*np.pi*23*t)))/sr)),900)*np.minimum(1,t/.03)*np.exp(-t*1.6)*1.2
def snore(): t=T(1.1);return lp(noise(1.1),700)*np.sin(np.pi*t/1.1)**2*(.55+.45*np.sign(np.sin(2*np.pi*27*t)))*1.8
def whisper(): t=T(1.1);return hp(lp(noise(1.1),2600),500)*(.5+.5*np.sin(2*np.pi*5*t))**2*np.sin(np.pi*t/1.1)*1.3
def train():
    t=T(2.6);e=np.sin(np.pi*np.minimum(1,t/2.6))**.7;c=np.zeros(len(t))
    for k in np.arange(.1,2.4,.17): i=int(k*sr);q=thud(82,.13);c[i:i+len(q)]+=q
    return (lp(noise(2.6),650)*2.2+c*.7)*e
def horn(): t=T(1.0);return sum(np.sign(np.sin(2*np.pi*f*t)) for f in(311,370))*.16*np.minimum(1,np.minimum(t/.05,(1.0-t)/.3))
lib.update(train=train,horn=lambda:lp(horn(),1500),growl=growl,burp=burp,snore=snore,whisper=whisper,crunch=lambda:hp(noise(.22),900)*np.exp(-T(.22)*18)*(.5+.5*np.sign(np.sin(2*np.pi*44*T(.22)))),twang=lambda:np.sin(2*np.pi*(330*T(.5)+6*np.sin(2*np.pi*9*T(.5))))*np.exp(-T(.5)*8),rip=lambda:hp(noise(.5),1800)*(.4+.6*np.sign(np.sin(2*np.pi*58*T(.5))))*np.exp(-T(.5)*4))
def bleat(): t=T(.7);return lp(np.sign(np.sin(2*np.pi*np.cumsum(430+26*np.sin(2*np.pi*11*t)-60*t)/sr)),1900)*(.55+.45*np.sin(2*np.pi*11*t))*np.minimum(1,np.minimum(t/.04,(.7-t)/.2))*.6
def slurp(): t=T(.5);return hp(lp(noise(.5),np.float64(2600)),700)*(.5+.5*np.sign(np.sin(2*np.pi*np.cumsum(18+60*t)/sr)))*np.sin(np.pi*t/.5)*1.5
def rewind(): t=T(1.3);return (np.sin(2*np.pi*np.cumsum(900+700*np.sin(2*np.pi*9*t)+500*t)/sr)*.35+hp(noise(1.3),2500)*.25)*(.6+.4*np.sign(np.sin(2*np.pi*22*t)))*np.minimum(1,np.minimum(t/.05,(1.3-t)/.1))
lib.update(bleat=bleat,slurp=slurp,rewind=rewind)
def roar(): t=T(1.3);return (lp(np.sign(np.sin(2*np.pi*np.cumsum(np.interp(t,[0,.25,1.3],[70,118,54])*(1+.1*np.sin(2*np.pi*31*t)))/sr)),1300)*.8+lp(noise(1.3),1400)*1.2)*np.minimum(1,t/.08)*np.minimum(1,(1.3-t)/.4)
def shutter(): t=T(.5);return np.pad(click(),(0,len(t)-int(.03*sr)))*1.4+np.pad(hp(noise(.09),2000)*np.exp(-T(.09)*50),(int(.06*sr),len(t)-int(.06*sr)-int(.09*sr)))+np.sin(2*np.pi*np.cumsum(np.linspace(2400,5200,len(t)))/sr)*np.exp(-t*7)*.12
def bark(): t=T(.26);return lp(np.sign(np.sin(2*np.pi*np.cumsum(np.interp(t,[0,.06,.26],[190,330,130]))/sr)),1500)*np.minimum(1,t/.015)*np.exp(-t*9)+lp(noise(.26),2200)*np.exp(-t*20)*.8
lib.update(roar=roar,shutter=shutter,bark=bark,sizzle=lambda:hp(noise(1.2),3000)*(.6+.4*np.sin(2*np.pi*23*T(1.2)))*np.sin(np.pi*T(1.2)/1.2)*.8,fire=lambda:lp(noise(.8),1200)*np.sin(np.pi*T(.8)/.8)*1.2)
def scream(): t=T(1.9);f=np.interp(t,[0,.25,1.3,1.9],[520,1180,1240,640])*(1+.035*np.sin(2*np.pi*8*t));return (lp(np.sign(np.sin(2*np.pi*np.cumsum(f)/sr)),2600)*.4+np.sin(2*np.pi*np.cumsum(f*1.5)/sr)*.25+hp(noise(1.9),2500)*.12)*np.minimum(1,np.minimum(t/.12,(1.9-t)/.5))
lib.update(scream=scream)
for i in range(7): lib['bone%d'%i]=lambda i=i:bone(i);lib['ding%d'%i]=lambda i=i:ding(660*2**(-i/12))
for n,t,v in ep['sfx']: put(lib[n](),t,v)
t=np.arange(N)/sr;D=ep['duration'];st=ep['slot']['end']
wind=lp(noise(D),420);wind=np.resize(wind/abs(wind).max(),N);bed+=wind*.10*(1+.5*np.sin(2*np.pi*.17*t))*(t>st)
heat=np.interp(t,[0,st,13,24,35,46,54,57,D],[.8,.5,.7,.8,1,1.25,1.3,.6,.8])
bed+=heat*(.10*np.sin(2*np.pi*55*t)*(1+.4*np.sin(2*np.pi*.5*t))+.05*np.sin(2*np.pi*82.4*t)+.035*np.sin(2*np.pi*58.3*t))
for k in np.arange(0,D,.5): put(thud(52,.3),k,(.2 if k%1 else .32)*np.interp(k,t,heat),bed)
for k in np.arange(st,D-1,2): put(lp(np.sin(2*np.pi*(311 if int(k)%4<2 else 293.7)*T(1.8)),900)*np.sin(np.pi*T(1.8)/1.8)**2,k,.05,bed)
q=np.ones(N);f=int(.05*sr)
for a,b in ep['quiet']: a,b=int(a*sr),int(b*sr);q[a:b]=.12;q[a-f:a]=np.linspace(1,.12,f);q[b:b+f]=np.linspace(.12,1,f)
x=(m+bed)*q;x=np.tanh(x*.95);x/=max(1,abs(x).max()/.9)
with wave.open(f'episodes/{sys.argv[1]}/sfx.wav','wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype('<i2').tobytes())
