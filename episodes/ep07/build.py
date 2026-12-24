"""Writes episodes/ep07/episode.json. Line slots are fixed; voice timings, once measured, live in episodes/ep07/voice.json."""
import json,os
APPROVED=True
DR=json.load(open('episodes/ep07/draw.json'))
A=[13,23.4,33,42.6];END=56.4;DUR=63;W=[21.6,31.3,40.9,54.2]
# text, start, latest end, orange words
L=[("Who's hunting you tonight?",.12,1.75,['hunting']),("El Silbón, for Venezuela!",2.05,4.2,['Silbón,','Venezuela!']),("Against two more of him.",4.75,6.5,['two']),
("One whistle. That's him.",7.7,9.7,['One']),("Then a second. A third.",10.0,11.75,['second.','third.']),("Even the dog hides.",11.85,12.95,['dog']),
("Anansi owns every story.",13.2,15.1,['Anansi','story.']),("He once tricked hornets: hide, it's raining!",15.35,18.3,['hornets:','raining!']),("Shaken bones sound like rain.",18.5,20.5,['bones','rain.']),("Stay dry.",22.05,23.2,['dry.']),
("Baba Yaga's house has chicken legs.",23.55,25.7,['chicken','legs.']),("Sort her poppy seeds, or be dinner.",25.85,28.2,['poppy','dinner.']),("But Silbón loves counting.",28.3,30.0,['counting.']),("Now count his bones.",30.05,31.2,['bones.']),("Homework done.",31.75,32.9,['Homework']),
("Silbón number two.",33.2,34.8,['two.']),("Grandpa once set dogs on him.",35.2,37.2,['dogs']),("So both of them panic.",37.45,39.0,['both','panic.']),("But dogs love bones.",39.15,40.5,['bones.']),("Good boy.",41.35,42.35,['Good']),
("Silbón number three.",42.8,44.4,['three.']),("The dog is busy.",44.65,46.0,['busy.']),("You can't bag yourself.",46.5,48.1,["can't"]),("He tries anyway.",48.5,49.9,['tries']),("Inside: the same road.",50.9,52.5,['same']),("And the same sack.",52.65,53.95,['sack.']),("There is no bottom.",54.6,56.1,['no']),
("Which one is real?",56.8,58.4,['real?']),("Comment your country.",59.6,61.3,['country.'])]
vp='episodes/ep07/voice.json';V=json.load(open(vp)) if os.path.exists(vp) else None
TG={"Who's h":'ominous','Then a second':'whispering'}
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
x('whisper',u+.2,.3)
x('swoosh',u+1.0,.4);x('whistle',u+1.6,.8);x('sting',u+3.0,.3);x('far',u+3.05,.95);x('far',u+4.0,.95);x('sting',u+3.95,.3);x('step',u+5.1,.3);x('step',u+5.25,.3)
x('whip',13-.14,.7);u=13
x('swoosh',u+.1,.6);x('thud',u+.72,.9)
for i in range(5): x('step',u+.9+i*.2,.2)
x('twang',u+1.2,.3);x('twang',u+1.6,.3);x('swoosh',u+2.0,.9);x('twang',u+2.4,.8);x('thud',u+2.5,.7);x('twang',u+3.3,.3);x('chime',u+2.4,.2);x('water',u+2.6,.35)
for i in range(12): x('bone%d'%(i*5%7),u+4.9+i*.07,.35)
x('twang',u+5.65,.6)
for i in range(30): x('bone%d'%(i*3%7),u+5.75+i*.045,.3)
x('water',u+5.6,.45);x('swoosh',u+7.0,.6);x('tok',u+7.35,.6)
for i in range(8): x('step',u+7.25+i*.11,.3)
x('pull',u+8.12,1)
x('whip',23.4-.14,.7);u=23.4
for i in range(6): x('big',u+.15+i*.38,.5)
x('swoosh',u+.3,.8);x('thud',u+1.42,1);x('growl',u+1.5,.4);x('sweep',u+2.5,.9);x('sweep',u+2.7,.8);x('sweep',u+2.95,.7);x('sting',u+3.4,.4);x('swoosh',u+3.8,.4)
for i in range(22): x('bone%d'%(i%7),u+4.4+i*.082,.32);x('tok',u+4.4+i*.082,.16)
x('chime',u+6.2,.6);x('stamp',u+6.22,.5);x('swoosh',u+6.35,.6);x('tok',u+6.65,.6)
for i in range(3): x('bone%d'%i,u+6.8+i*.2,.6)
x('pull',u+7.48,1);x('snore',u+8.6,.2)
x('whip',33-.14,.7);u=33
for i in range(4): x('step',u+.1+i*.33,.5)
x('whistle',u+.3,.6);x('sting',u+1.5,.4);x('swoosh',u+2.0,.35);x('swoosh',u+2.75,.9);x('thud',u+3.25,.6)
bark=lambda t,v=1:(x('growl',t,.7*v),x('tok',t+.03,1.0*v),x('crunch',t+.02,.35*v))
for i in range(5): bark(u+3.38+i*.483)
x('twang',u+3.4,.6)
for i in range(12): x('bone%d'%(i%2),u+3.5+i*.18,.2)
x('ding1',u+6.1,.5);x('chime',u+6.2,.25);x('swoosh',u+6.85,.9);x('tok',u+7.4,1);x('swoosh',u+7.45,.8)
for i in range(6): x('step',u+7.6+i*.13,.5)
bark(u+7.95);bark(u+8.5,.6);bark(u+8.9,.45);bark(u+9.3,.3);x('whistle',u+8.7,.12)
x('whip',42.6-.14,.7);u=42.6
for i in range(4): x('step',u+.2+i*.38,.5)
x('sting',u+1.5,.6);x('swoosh',u+2.0,.4)
x('whistle',u+3.7,.7);x('far',u+4.1,.6)
for i in range(3): x('ding%d'%(i*2),u+4.4+i*.4,.3)
x('big',u+5.2,.8);x('swoosh',u+6.05,.7);x('thud',u+6.4,.8);x('swoosh',u+6.75,1);x('pull',u+7.0,.8);x('gulp',u+7.95,1)
for i,q in enumerate((8.7,9.75,10.75)): x('swoosh',u+q,1);x('far',u+q+.15,.35);x('gulp',u+q+.55,.6)
for i in range(2): x('pull',u+11.7+i*1.05,.6);x('glitch',u+11.62+i*1.05,.5);x('gulp',u+12.4+i*1.0,.5)
for w in W[:2]: x('gulp',w,1.1)
for w in W[:3]: x('tok',w+.45,.4);x('chime',w+.02,.3)
x('whip',END-.14,.7);x('chime',END+.4,.5);x('stamp',END+.73,.6);x('whistle',END+3.6,.3);x('far',END+4.2,.4);bark(END+2.4,.5);bark(END+2.7,.4)
x('swoosh',DUR-.6,.7)
hits=[[S['saviorLock'],.6]]+[[l,.6] for l in S['locks']]+[[S['stamp']+.13,.9],[S['arena']+.13,.7],[10.05,.5],[10.95,.5],[13.72,.8],[15.5,.8],[24.82,1.0],[29.62,.6],[36.25,.7],[36.4,.6],[40.4,.8],[47.8,.6],[49.0,.5],[50.5,.9],[END+.73,.5]]+[[w,1.6] for w in W]+[[w+.66,.5] for w in W]
json.dump(dict(episode=7,scripted=False,seed=DR['seed'],boost=DR['boost'],savior=DR['savior'],nightmares=DR['nightmares'],events=DR['events'],twist=DR['twist'],arena=dict(type="home",id="venezuelan-plains"),winProbability=DR['winProbability'],roll=DR['roll'],outcome=DR['result'],stamps=[["Mirror match x2","Three Silbóns"]],arenaStamp=["Home turf","Venezuelan plains"],points={"VE":2},
 table=[["VE","Venezuela",9],["IT","Italy",4],["AT","Austria",1],["GH","Ghana",1],["JP","Japan",1],["US","USA",1]],
 approved=APPROVED,duration=DUR,fights=A,end=END,wins=W,slot=S,hits=sorted(hits),quiet=[[w-.52,w-.02] for w in W],
 survival=[[7.0,60],[10.05,50],[10.95,41],[15.45,29],[W[0]+.15,47],[24.8,38],[26.6,27],[W[1]+.15,46],[34.0,33],[36.4,19],[W[2]+.15,37],[44.0,22],[45.2,12],[47.8,6],[50.55,31],[51.9,9],[53.2,4],[W[3],50]],script=script,sfx=X),open('episodes/ep07/episode.json','w'),ensure_ascii=False,indent=1)
print('characters:',len('\n'.join((f"[{TAG[i]}] " if i in TAG else '')+l[0] for i,l in enumerate(L))))
for t,a,e,k in L:
    if len(t)/(e-a)>17: print('tight',t,round(len(t)/(e-a),1))
