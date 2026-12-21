"""Writes episodes/ep01/episode.json. Line slots are fixed; voice timings, once measured, live in episodes/ep01/voice.json."""
import json,os
APPROVED=True
A=[13.4,24,35,46];END=56;DUR=63;SH=6.6;W=[15.42+SH,33.0,43.75,54.3]
# text, start, latest end, orange words
L=[("Who's hunting you tonight?",.12,1.75,['hunting']),("El Silbón, for Venezuela!",1.95,4.2,['Silbón,','Venezuela!']),("Against four nightmares.",4.4,6.7,['nightmares.']),
("Christmas monsters came early.",7.7,9.9,['Christmas']),("They picked the wrong road.",10.7,12.9,['wrong']),
("Kuchisake-Onna raises her scissors.",13.45,15.4,['scissors.']),("Am I pretty?",15.72,17.0,['pretty?']),("Never answer her directly.",17.1,19.0,['Never']),("He whistled.",19.85,21.1,['whistled.']),("The sack answered.",22.0,23.7,['sack']),
("La Llorona cries by the river to drown him.",24.15,27.3,['Llorona','drown']),("She follows any voice that sounds like family.",27.6,30.6,['voice','family.']),("He counted his bones.",30.8,32.3,['bones.']),("She came running home.",33.1,34.8,['home.']),
("Krampus rattles his chains.",35.15,37.0,['Krampus']),("This time, he might lose.",37.3,39.0,['lose.']),("If the whistle sounds far away, he is already behind you.",39.2,42.9,['far','behind']),("Krampus never learned that.",43.8,45.8,['never']),
("La Befana.",46.1,47.0,['Befana.']),("Sack against sack.",47.1,48.4,['against']),("She knows he's been naughty.",48.5,50.08,['naughty.']),("Two sacks.",50.15,50.9,['Two']),("One brings gifts.",51.05,52.1,['gifts.']),("One brings bones.",52.27,53.3,['bones.']),("She must sweep every house.",53.53,54.9,['sweep']),("She swept herself in.",55.03,56.1,['herself']),
("Venezuela, three points!",56.3,58.1,['Venezuela,']),("Comment your country to boost its spawn.",58.6,61.8,['country'])]
vp='episodes/ep01/voice.json';V=json.load(open(vp)) if os.path.exists(vp) else None
TAG={0:'ominous',1:'dramatic',3:'mischievous',5:'ominous',7:'whispering',8:'mischievous',10:'ominous',11:'whispering',12:'mischievous',14:'dramatic',16:'whispering',17:'mischievous',18:'dramatic',21:'ominous',24:'mischievous',26:'excited'}
script=[]
for i,(t,a,b,k) in enumerate(L):
    ws=t.split();o=dict(text=t,tag=TAG.get(i,''),hidden=i==len(L)-1)
    if V:
        src=V[i];d=src[-1][1]-src[0][0];sp=min(1.3,max(1,d/(b-a)));o['voice']=dict(a=max(0,src[0][0]-.05),b=src[-1][1]+.10,at=a,speed=round(sp,4));tm=[((s-src[0][0])/sp+a,(e-src[0][0])/sp+a) for s,e in src]
    else:
        n=[len(w)+2 for w in ws];d=min(b-a,sum(n)*.062);c=0;tm=[]
        for x in n: tm.append((a+d*c/sum(n),a+d*(c+x-.6)/sum(n)));c+=x
    o['words']=[dict(w=w,s=round(s,3),e=round(e,3),key=w in k) for w,(s,e) in zip(ws,tm)];script.append(o)
S=dict(saviorLock=2.1,worldStop=4.0,locks=[4.35,4.7,5.05,5.4],stamp=5.75,arena=6.28,end=6.9)
F=dict(enter=6.2,raise_=7.75,snip=8.55,whistle=12.05,step=13.0,open=14.0,gulp=15.0,done=15.42,left=15.95)
X=[]  # sound, time, volume
x=lambda n,t,v=1:X.append([n,round(t,3),v])
x('swoosh',0,.6);x('thud',.02,.6)
for stop in(S['saviorLock'],S['worldStop']):
    t=0
    while t<stop: x('click',t,.28);t+=.075+.16*max(0,1-(stop-t)/.55)
x('ding',S['saviorLock'],.5);x('thud',S['saviorLock'],.5);x('whistle',S['saviorLock']+.15,.14);x('thud',S['worldStop'],.5)
for i,t in enumerate(S['locks']): x('ding%d'%i,t,.42);x('tok',t,.4)
for t in[S['stamp'],S['arena']]+[w+.53 for w in W]: x('stamp',t+.13,.85)
x('glitch',S['end']-.2,.35);x('far',7.2,.1)
for i in range(8): x('step',8.2+i*.3,.18+.02*i)
x('sting',11.4,.6);x('stamp',11.35,.7);x('whistle',12.0,.2)
f=lambda n,k,v=1,d=0:x(n,F[k]+SH+d,v)
for i in range(4): x('step',13.6+i*.3,.24)
f('swoosh','raise_',.6);f('snip','snip',.3,-.43);f('swoosh','snip',1.1,-.16);f('snip','snip',.75);f('thud','snip',.7);f('snip','snip',.5,.2);f('snip','snip',.35,.42);f('whistle','whistle',.42)
for d in(.08,.39,.7): f('big','step',.55,d)
f('swoosh','open',.7,-.05);f('tok','open',.35,.42);f('pull','gulp',1)
x('whip',24-.14,.7);u=24
for i in range(4): x('sob',u+.3+i*1.0,.4)
x('water',u+.5,.8);x('splash',u+2.0,.8);x('thud',u+2.05,.6);x('water',u+3.6,.5);x('tok',u+5.1,.6)
for i in range(6): x('bone%d'%i,u+5.55+(i+1)*.458,.6)
x('pull',u+8.55,1)
x('whip',35-.14,.7);u=35
for i in range(4): x('big',u+.2+i*.42,.6)
for i in range(9): x('chain',u+.5+i*.17,.4)
x('swoosh',u+2.0,1);x('chain',u+2.2,.9);x('thud',u+2.22,1);x('chain',u+2.6,.6);x('chain',u+3.0,.6);x('sting',u+2.4,.4);x('far',u+4.05,.5)
x('chain',u+5.0,.8);x('chain',u+5.3,.6)
for i in range(4): x('big',u+5.2+i*.3,.4)
x('far',u+6.6,.2);x('sting',u+7.5,.5);x('swoosh',u+7.6,.9);x('pull',u+8.35,1)
x('whip',46-.14,.7);u=46
x('swoosh',u+.1,1);x('swoosh',u+.7,.9);x('thud',u+1.25,.5);x('swoosh',u+1.85,1);x('big',u+2.12,1.3);x('stamp',u+2.12,.8)
for i in range(6): x('swoosh',u+2.75+i*.2,.35);x('thud',u+3.13+i*.2,.6)
for i in range(6): x('bone%d'%i,u+4.45+i*.34-i*i*.012,.6)
for i in range(6): x('sweep',u+6.5+i*.25,.6)
x('pull',u+7.95,1)
for w in W: x('gulp',w,1.15);x('tok',w+.45,.4)
x('whip',56-.14,.7);x('chime',56.4,.6);x('chime',56.95,.5);x('stamp',58.5,.5);x('whistle',59.4,.3);x('muffled',60.4,.5)
for t in(58,58.9,60.6): x('tok',t,.25)
x('swoosh',DUR-.6,.7)
hits=[[S['saviorLock'],.6]]+[[l,.6] for l in S['locks']]+[[S['stamp']+.13,.7],[S['arena']+.13,.7],[11.4,.9],[F['snip']+SH,1.3],[19.9,.4],[20.2,.4],[26.05,.8],[35.25,.6],[35.67,.6],[36.1,.6],[36.5,.6],[37.2,1.4],[48.12,1.6]]+[[49.13+i*.2,.5] for i in range(6)]+[[w,1.6] for w in W]+[[w+.66,.5] for w in W]
json.dump(dict(episode=1,scripted=True,seed=None,savior="el-silbon",nightmares=["kuchisake-onna","la-llorona","krampus","befana"],events=["FAMILY_SPAWN"],arena=dict(type="home",id="venezuelan-plains"),outcome="win",stamps=[["Family spawn","The Christmas family is here"]],arenaStamp=["Home turf","Venezuelan plains"],points={"VE":3},
 approved=APPROVED,duration=DUR,shift1=SH,fights=A,end=END,wins=W,slot=S,fight=F,hits=sorted(hits),quiet=[[w-.52,w-.02] for w in W],
 survival=[[6.9,60],[8.8,52],[9.9,44],[F['snip']+SH,35],[W[0]+.15,50],[26.05,38],[W[1]+.15,55],[37.2,15],[W[2]+.15,32],[48.12,20],[49.6,4],[W[3]+.15,24]],script=script,sfx=X),open('episodes/ep01/episode.json','w'),ensure_ascii=False,indent=1)
