"""python3 tests/vault/mix.py -> renders/vault_test.mp4. Voice pieces are only cut, levelled and gently sped up: no effects on the voice."""
import json,subprocess,sys,types
import numpy as np
src=open('scripts/sfx.py').read();cut=src.index("for n,t,v in ep['sfx']");D=20
fake=types.SimpleNamespace(load=lambda f:dict(duration=D,sfx=[],quiet=[],slot=dict(end=7)))
ns={'json':fake};exec(src[:cut].replace('import numpy as np,json,sys,wave','import numpy as np,wave').replace("open(f'episodes/{sys.argv[1]}/episode.json')","None"),ns)
lib,T,lp,hp,noise,sr=(ns[k] for k in('lib','T','lp','hp','noise','sr'));N=sr*D;m=np.zeros(N);t=np.arange(N)/sr;C=json.load(open('tests/vault/test.json'));esc=C['marks']['escaped']
def put(x,at,v=1):
    i=int(at*sr);n=min(len(x),N-i);m[i:i+n]+=x[:n]*v
S=lambda n,at,v=1:put(lib[n](),at,v)
# vault: scanner hum rising, servo ticks, glass, alarm
d=T(esc+.05);put(np.sin(2*np.pi*np.cumsum(np.linspace(180,620,len(d)))/sr)*.16*np.minimum(1,d*12)+lp(noise(esc+.05),900)[:len(d)]*.10,0)
for k in range(9): S('click',k*.14,.35)
S('ding0',.02,.25);S('big',esc,1.1);S('stamp',esc,.7);S('splash',esc,.7)
for k in range(12): put(hp(noise(.12),3500)*np.exp(-T(.12)*40),esc+.03+k*.05,.30*np.exp(-k*.2))
for k in range(5):
    q=T(.30);put(np.sign(np.sin(2*np.pi*(622 if k%2 else 466)*q))*np.minimum(1,np.minimum(q/.02,(.3-q)/.05))*.085,esc+.25+k*.52)
for k in range(8): S('step',2.55+k*.15,.35)
S('swoosh',2.4,.6);S('sting',4.3,.7);S('far',5.75,.35);S('stamp',5.27,.4);S('stamp',5.7,.4)
# home: crickets, wood, leather, laughter stays in the picture only
cr=np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*21*t)>0)*(np.sin(2*np.pi*1.4*t)>-.1);m+=lp(cr,6000)*.014*np.interp(t,[6.9,7.3,16,16.5,20],[0,1,1,.15,0])
S('swoosh',6.95,.4)
for k,a in enumerate((7.5,7.9,8.3)): S('sweep',a,.3)
S('thud',8.75,.4);S('tok',10.2,.3);S('stamp',13.04,.45)
S('far',14.0,.75);S('sting',16.0,.35);S('step',16.25,.8);S('step',16.8,1.0)
S('far',17.5,.4);S('growl',18.5,.25);S('whistle',19.0,.16)
bed=.075*np.sin(2*np.pi*55*t)*(1+.4*np.sin(2*np.pi*.5*t))+.03*np.sin(2*np.pi*58.3*t)+.03*np.sin(2*np.pi*82.4*t);w=lp(noise(D),420);bed+=w/abs(w).max()*.07;bed*=np.interp(t,[0,7,7.4,13,16,20],[1,1,.55,.7,1.3,1.5])
bed*=1-np.interp(t,[15.55,15.6,15.95,16.0],[0,.9,.9,0]);m+=bed
vo=np.zeros(N)
for s in C['segments']:
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f"tests/vault/voice/{s['file']}.mp3",'-af',f"atrim={s['a']}:{s['b']},asetpts=PTS-STARTPTS,atempo={s['speed']}",'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float).copy()
    a=abs(x);loud=np.sqrt(np.mean(x[a>.03*a.max()]**2));x*=.17/loud;x=np.tanh(x*1.1)/1.1;f=int(.015*sr);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);i=int((s['at']-.05/s['speed'])*sr);n=min(len(x),N-i);vo[i:i+n]+=x[:n]
env=lp(abs(vo),6);duck=1-.62*np.clip(env/.05,0,1);x=vo*1.25+m*.62*duck;x[-int(.05*sr):]*=np.linspace(1,0,int(.05*sr));x=np.tanh(x)
import wave
with wave.open('renders/vault.wav','wb') as f: f.setnchannels(1);f.setsampwidth(2);f.setframerate(sr);f.writeframes((x/abs(x).max()*.9*32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg','-y','-v','error','-i','renders/vault_silent.mp4','-i','renders/vault.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-shortest','-movflags','+faststart','renders/vault_test.mp4'],check=True)
