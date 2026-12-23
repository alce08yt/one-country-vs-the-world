"""Writes episodes/ep05/episode.json. Line slots are fixed; voice timings, once measured, live in episodes/ep05/voice.json."""
import json,os
APPROVED=False
DR=json.load(open('episodes/ep05/draw.json'))
A=[13,23.4,33,42.6];END=56.4;DUR=63;W=[21.6,31.3,40.9,54.2];CUT=23.4+5.4;CD=.95
# text, start, latest end, orange words
L=[("Who's hunting you tonight?",.12,1.75,['hunting']),("El Silbón, for Venezuela!",2.05,4.2,['Silbón,','Venezuela!']),("Against... himself?",4.75,6.3,['himself?']),
("His road. His whistle.",7.6,9.7,['road.','whistle.']),("Something whistles back.",10.6,12.5,['back.']),
("Chupacabra drinks goats dry.",13.15,15.1,['goats']),("Puerto Rico met it in the nineties.",15.3,17.6,['Puerto','Rico']),("But Silbón is only bones.",17.75,19.4,['bones.']),("So he offers a bigger meal.",19.5,21.35,['bigger','meal.']),("All you can eat.",21.95,23.3,['eat.']),
("Skinwalkers steal voices.",23.6,25.4,['voices.']),("Tonight, his father's.",25.6,27.1,["father's."]),("He carries his father's bones.",27.15,28.75,['bones.']),("Ash breaks the spell.",29.2,31.0,['Ash']),("Nice throw, kid.",31.75,32.95,['kid.']),
("La Llorona brings the river.",33.2,35.0,['river.']),("Only his hat floats.",35.5,37.1,['hat']),("Legend says he grows",37.5,38.95,['grows']),("taller than the trees.",39.0,40.35,['taller','trees.']),("Catch of the day.",41.35,42.5,['Catch']),
("That whistle again.",42.8,44.2,['whistle']),("Same hat. Same sack.",44.7,46.3,['hat.','sack.']),("If it sounds far, he's close.",46.45,48.4,['far,','close.']),("Nobody can bag himself.",50.2,51.9,['himself.']),("Rewind.",52.1,53.0,['Rewind.']),("Nobody wins. Nobody stops.",54.3,56.2,['wins.','stops.']),
("Who is the original?",56.9,58.4,['original?']),("Comment your country.",59.6,61.3,['country.'])]
vp='episodes/ep05/voice.json';V=json.load(open(vp)) if os.path.exists(vp) else None
TG={"Who's h":'ominous','Something':'whispering','Only his':'whispering'}
TAG={i:g for i,l in enumerate(L) for q,g in TG.items() if l[0].startswith(q)}
script=[]
for i,(t,a,b,k) in enumerate(L):
    ws=t.split();o=dict(text=t,tag=TAG.get(i,''),hidden=i>=len(L)-2)
    if V:
        src=V[i];d=src[-1][1]-src[0][0];sp=min(1.3,max(1,d/(b-a)));o['voice']=dict(a=max(0,src[0][0]-.05),b=src[-1][1]+.10,at=a,speed=round(sp,4));tm=[((s-src[0][0])/sp+a,(e-src[0][0])/sp+a) for s,e in src]
        if d/sp>b-a+.05: print('TOO LONG',t,round(d/sp,2),round(b-a,2))
    else:
        n=[len(w)+2 for w in ws];d=min(b-a,sum(n)*.062);c=0;tm=[]
        for x in n: tm.append((a+d*c/sum(n),a+d*(c+x-.6)/sum(n)));c+=x
    o['words']=[dict(w=w,s=round(s,3),e=round(e,3),key=w in k) for w,(s,e) in zip(ws,tm)];script.append(o)
S=dict(saviorLock=2.1,worldStop=3.6,locks=[3.8,4.05,4.3,4.55],stamp=4.85,arena=6.0,end=7.0)
X=[]  # sound, time, volume
x=lambda n,t,v=1:X.append([n,round(t,3),v])
x('swoosh',0,.6);x('thud',.02,.6)
for stop in(S['saviorLock'],S['worldStop']):
    t=0
    while t<stop: x('click',t,.28);t+=.075+.16*max(0,1-(stop-t)/.55)
x('ding',S['saviorLock'],.5);x('thud',S['saviorLock'],.5);x('whistle',S['saviorLock']+.15,.14);x('thud',S['worldStop'],.5)
for i,t in enumerate(S['locks']): x('ding%d'%i,t,.42);x('tok',t,.4)
for t in[S['stamp'],S['arena']]+[w+.53 for w in W]: x('stamp',t+.13,.85)
x('sting',S['stamp']+.1,.5);x('glitch',S['stamp'],.4);x('glitch',S['end']-.2,.35);u=7
x('bleat',u+.25,.35);x('growl',u+1.0,.35)
for i in range(6): x('step',u+.9+i*.25,.2)
for i in range(3): x('big',u+1.6+i*.3,.4)
x('whistle',u+2.55,.75);x('sting',u+3.5,.25);x('far',u+3.6,.9);x('growl',u+5.0,.35)
x('whip',13-.14,.7);u=13
x('swoosh',u+.05,.6);x('thud',u+.42,1);x('bleat',u+.6,.55);x('growl',u+1.0,.5);x('swoosh',u+1.95,1);x('bleat',u+2.05,.35);x('crunch',u+2.45,.9);x('thud',u+2.45,.7)
for i in range(5): x('slurp',u+2.75+i*.39,.5)
x('burp',u+4.75,.3);x('thud',u+5.1,.8);x('whisper',u+5.0,.4);x('swoosh',u+5.5,.6);x('tok',u+5.85,.6)
for i in range(4): x('bone%d'%(i%3),u+5.95+i*.4,.4)
for i in range(4): x('step',u+6.65+i*.24,.25)
x('growl',u+7.3,.3);x('pull',u+8.1,1);x('bleat',u+9.3,.35)
x('whip',23.4-.14,.7);u=23.4
for i in range(4): x('step',u+.1+i*.24,.3)
x('swoosh',u+1.4,.6);x('tok',u+1.8,.5);x('whisper',u+2.0,.8);x('whisper',u+2.8,.6)
for i in range(9): x('bone%d'%(i%2),u+3.0+i*.26,.22)
x('growl',u+4.3,.6);x('swoosh',u+5.2,.4)
x('swoosh',CUT+.02,1);x('stamp',CUT+.14,1);x('chime',CUT+.2,.45);x('swoosh',CUT+CD-.12,.7)
v=u+CD;x('swoosh',v+5.62,1);x('splash',v+5.95,.8);x('crunch',v+5.97,.9);x('thud',v+5.95,.9);x('growl',v+6.1,.6);x('tok',v+6.4,.5);x('pull',v+6.53,1);x('chime',v+7.3,.3)
x('whip',33-.14,.7);u=33
for i in range(2): x('sob',u+.2+i*1.0,.45)
x('water',u+.4,.9);x('splash',u+1.75,1.3);x('thud',u+1.77,1);x('gulp',u+2.3,.9);x('water',u+2.4,.35)
for i in range(3): x('tok',u+2.9+i*.45,.25-.05*i)
x('sob',u+3.6,.3);x('sting',u+5.05,.5);x('water',u+5.0,1);x('splash',u+5.2,1);x('big',u+5.6,1);x('big',u+6.0,1.1);x('tok',u+6.3,.9);x('sob',u+6.5,.4);x('swoosh',u+6.4,.7);x('pull',u+7.4,1);x('water',u+8.0,.5);x('splash',u+8.2,.3)
x('whip',42.6-.14,.7);u=42.6
x('far',u+.05,.8)
for i in range(4): x('step',u+.2+i*.35,.5)
x('sting',u+1.75,.6);x('swoosh',u+2.2,.4);x('tok',u+2.5,.4);x('whistle',u+3.8,.8);x('far',u+4.5,.6)
for i in range(3): x('ding%d'%(i*2),u+4.5+i*.4,.3)
x('whip',u+5.4,.6);x('whip',u+6.0,.6);x('swoosh',u+6.45,1);x('big',u+6.9,1.3);x('stamp',u+6.9,.8);x('swoosh',u+7.7,.7);x('tok',u+8.05,.6);x('water',u+7.6,.0)
for i in range(6): x('bone%d'%i,u+8.05+i*.22,.5)
x('glitch',u+9.4,.6);x('rewind',u+9.45,.8);x('glitch',u+10.65,.5);x('swoosh',u+11.1,1)
for i in range(3): x('big',u+11.6+i*.8,1.0-.15*i);x('glitch',u+11.62+i*.8,.5);x('swoosh',u+12.0+i*.8,.4)
for w in W[:3]: x('gulp',w,1.1);x('tok',w+.45,.4)
x('whip',END-.14,.7);x('chime',END+.4,.5);x('stamp',END+.73,.6);x('whistle',END+3.4,.3);x('far',END+4.1,.4)
x('swoosh',DUR-.6,.7)
hits=[[S['saviorLock'],.6]]+[[l,.6] for l in S['locks']]+[[S['stamp']+.13,.9],[S['arena']+.13,.7],[10.6,.5],[13.42,1],[15.45,1.0],[18.1,.6],[CUT+.1,1.0],[23.4+CD+5.95,1.2],[34.75,1.3],[38.3,.7],[38.7,.7],[39.1,.7],[39.3,.6],[49.5,1.6],[55.0,.9],[55.8,.8],[END+.73,.5]]+[[w,1.6] for w in W]+[[w+.66,.5] for w in W]
json.dump(dict(episode=5,scripted=False,seed=DR['seed'],boost=DR['boost'],savior=DR['savior'],nightmares=DR['nightmares'],events=DR['events'],twist=dict(DR['twist'],at=CUT,until=CUT+CD),arena=dict(type="home",id="venezuelan-plains"),winProbability=DR['winProbability'],roll=DR['roll'],outcome=DR['result'],stamps=[["Mirror match","Silbón vs Silbón"]],arenaStamp=["Home turf","Venezuelan plains"],points={"VE":2},
 table=[["VE","Venezuela",6],["IT","Italy",4],["AT","Austria",1],["GH","Ghana",1],["JP","Japan",1],["US","USA",1]],
 approved=APPROVED,duration=DUR,fights=A,end=END,wins=W,slot=S,hits=sorted(hits),quiet=[[w-.52,w-.02] for w in W]+[[CUT-.4,CUT-.02]],
 survival=[[7.0,60],[10.6,48],[15.45,37],[W[0]+.15,55],[26.4,42],[28.0,31],[W[1]+.15,50],[34.8,27],[35.6,14],[W[2]+.15,36],[44.4,22],[47.0,13],[49.5,5],[W[3],50]],script=script,sfx=X),open('episodes/ep05/episode.json','w'),ensure_ascii=False,indent=1)
print('characters:',len('\n'.join((f"[{TAG[i]}] " if i in TAG else '')+l[0] for i,l in enumerate(L))))
for t,a,e,k in L:
    if len(t)/(e-a)>17: print('tight',t,round(len(t)/(e-a),1))
