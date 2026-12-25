"""Writes episodes/ep09/episode.json. Line slots are fixed; voice timings, once measured, live in episodes/ep09/voice.json."""
import json,os
APPROVED=True
DR=json.load(open('episodes/ep09/draw.json'))
A=[13,23.4,33,42.6];END=56.4;DUR=63;W=[21.6,31.3,40.9,54.2]
# text, start, latest end, orange words
L=[("Who's hunting you tonight?",.12,1.75,['hunting']),("El Silbón, for Venezuela!",2.05,4.2,['Silbón,','Venezuela!']),("Against himself. Again.",4.75,6.5,['himself.']),
("A campsite. Bigfoot's forest.",7.45,9.5,["Bigfoot's"]),("Not his land. Not his rules.",9.7,11.5,['Not']),("He brought snacks.",11.65,13.0,['snacks.']),
("Anansi wants his sack.",13.25,14.9,['sack.']),("He once trapped a fairy with a sticky doll.",15.15,17.75,['fairy','sticky']),("Marshmallows are sticky.",17.9,19.45,['sticky']),("Slap. Stuck.",19.6,20.9,['Stuck.']),("His own trick.",21.95,23.15,['own']),
("Bigfoot blows out the lights.",23.55,25.3,['lights.']),("His famous film is from 1967.",25.5,27.6,['1967.']),("Always blurry.",27.8,28.85,['blurry.']),("Say cheese.",28.95,29.85,['cheese.']),("Finally in focus.",31.75,33.0,['focus.']),
("The Aswang becomes a black dog.",33.3,35.3,['black','dog.']),("Silbón is terrified of dogs.",35.45,37.1,['terrified']),("He might lose.",37.2,38.4,['lose.']),("But Aswangs can't stand salt.",38.6,40.3,['salt.']),("Bad dog.",41.35,42.4,['Bad']),
("That whistle sounds far away.",42.75,44.5,['far']),("So he's right behind you.",44.75,46.3,['behind']),("They both know the rule.",47.0,48.6,['both']),("So they both turn around.",51.4,53.0,['turn']),("And around. And around.",54.5,56.1,['around.']),
("Only one is in the photo.",56.8,58.5,['one']),("Comment your country.",59.6,61.3,['country.'])]
vp='episodes/ep09/voice.json';V=json.load(open(vp)) if os.path.exists(vp) else None
TG={"Who's h":'ominous','Say cheese':'whispering'}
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
x('step',u+.9,.5);x('step',u+1.5,.6);x('swoosh',u+1.2,.4);x('growl',u+1.9,.4);x('fire',u+2.6,.5);x('sting',u+3.05,.4);x('fire',u+3.5,.4);x('fire',u+4.3,.4);x('bone2',u+4.6,.3);x('fire',u+5.1,.4)
x('whip',13-.14,.7);u=13
x('swoosh',u+.05,.6);x('thud',u+.7,.7);x('twang',u+1.2,.7);x('tok',u+1.45,.5);x('sweep',u+1.7,.5);x('sweep',u+2.05,.5);x('chime',u+2.2,.25);x('tok',u+2.65,.6);x('swoosh',u+2.85,.8);x('twang',u+2.95,.7);x('tok',u+3.4,.5);x('fire',u+3.7,.6);x('fire',u+4.2,.6)
x('swoosh',u+4.8,.5);x('thud',u+5.2,.7);x('ding0',u+5.5,.3);x('crunch',u+6.7,.5);x('thud',u+6.7,.6);x('crunch',u+7.07,.5);x('thud',u+7.07,.6);x('twang',u+7.3,.5);x('twang',u+7.7,.5);x('swoosh',u+7.2,.5);x('pull',u+8.1,1)
x('whip',23.4-.14,.7);u=23.4
for i in range(3): x('big',u+.1+i*.28,.8)
x('roar',u+.9,1.4);x('swoosh',u+1.2,.8);x('swoosh',u+1.45,.6)
x('step',u+2.1,.6);x('step',u+2.5,.7);x('step',u+2.8,.8);x('growl',u+2.3,.5);x('swoosh',u+4.05,.9);x('step',u+3.7,.7);x('step',u+5.0,.6);x('step',u+5.4,.7);x('growl',u+5.2,.6)
for f in (3.0,4.3,6.3): x('shutter',u+f,1.1)
x('tok',u+3.4,.5);x('tok',u+4.7,.5);x('fire',u+6.6,.8);x('chime',u+6.8,.5);x('swoosh',u+6.95,.5);x('pull',u+7.4,1)
x('whip',33-.14,.7);u=33
for i in range(4): x('step',u+.1+i*.28,.5)
x('growl',u+1.0,.6);x('sting',u+1.7,.5);x('swoosh',u+1.7,.8)
for i in range(4): x('bark',u+2.05+i*.57,1)
x('growl',u+3.7,.8);x('bark',u+4.1,1.2);x('bark',u+4.35,1.2);x('swoosh',u+4.05,.8);x('tok',u+4.95,.7);x('slurp',u+5.35,.8);x('thud',u+5.52,.8);x('sizzle',u+5.55,1);x('sizzle',u+6.1,.8);x('swoosh',u+6.5,.8);x('swoosh',u+6.95,.5);x('pull',u+7.4,1)
x('whip',42.6-.14,.7);u=42.6
x('far',u+.25,1);x('sting',u+1.6,.6);x('whistle',u+2.1,.6);x('whistle',u+2.7,.5)
q=4.0
while q<8.8: x('step',u+q,.4);q+=.42-.03*(q-4)
x('sting',u+9.05,.5);x('far',u+9.1,.7);x('swoosh',u+9.6,.6);q=9.8
while q<13.6: x('step',u+q,.4);q+=max(.11,.34-.06*(q-9.8))
x('fire',u+5,.5);x('fire',u+7,.6);x('fire',u+10,.7);x('fire',u+11,.8);x('fire',u+12.4,.8);x('shutter',u+12.05,1);x('glitch',u+11.6,.6);x('glitch',u+12.8,.4);x('swoosh',u+10.6,.6);x('swoosh',u+11.3,.6);x('swoosh',u+12.6,.7)
for w in W[:2]: x('gulp',w,1.1)
for w in W[:3]: x('tok',w+.45,.4);x('chime',w+.02,.3)
x('whip',END-.14,.7);x('chime',END+.4,.5);x('stamp',END+.73,.6);x('whistle',END+3.6,.3);x('far',END+4.2,.4);x('fire',END+1.6,.4)
x('swoosh',DUR-.6,.7)
hits=[[S['saviorLock'],.6]]+[[l,.6] for l in S['locks']]+[[S['stamp']+.13,.9],[S['arena']+.13,.7],[10.05,.5],[13.72,.6],[18.2,.6],[19.7,.6],[20.07,.6],[23.5,.6],[23.8,.6],[24.4,1.2],[27.7,.9],[29.7,.6],[34.75,.7],[37.35,.9],[38.52,1.0],[39.55,.6],[44.2,.7],[51.65,.7],[54.65,.6],[END+.73,.5]]+[[w,1.6] for w in W]+[[w+.66,.5] for w in W]
json.dump(dict(episode=9,scripted=False,seed=DR['seed'],boost=DR['boost'],savior=DR['savior'],nightmares=DR['nightmares'],events=DR['events'],twist={**DR['twist'],'at':24.9,'until':30.3},arena=dict(type="random",id="bigfoot-pine-forest"),winProbability=DR['winProbability'],roll=DR['roll'],outcome=DR['result'],stamps=[["Mirror match","Silbón vs Silbón"]],arenaStamp=["Random arena","Bigfoot's forest"],points={"VE":2},
 table=[["VE","Venezuela",13],["IT","Italy",4],["AT","Austria",1],["GH","Ghana",1],["JP","Japan",1],["US","USA",1]],
 approved=APPROVED,duration=DUR,fights=A,end=END,wins=W,slot=S,hits=sorted(hits),quiet=[[24.98,25.4]]+[[w-.52,w-.02] for w in W],
 survival=[[7.0,35],[10.1,41],[14.5,35],[19.7,39],[W[0]+.15,50],[24.4,37],[27.7,29],[W[1]+.15,45],[34.8,27],[35.6,19],[37.1,11],[38.6,20],[W[2]+.15,35],[44.2,21],[47.4,13],[51.65,6],[53.0,3],[W[3],50]],script=script,sfx=X),open('episodes/ep09/episode.json','w'),ensure_ascii=False,indent=1)
print('characters:',len('\n'.join((f"[{TAG[i]}] " if i in TAG else '')+l[0] for i,l in enumerate(L))))
for t,a,e,k in L:
    if len(t)/(e-a)>17: print('tight',t,round(len(t)/(e-a),1))
