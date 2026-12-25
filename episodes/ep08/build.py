"""Writes episodes/ep08/episode.json. Line slots are fixed; voice timings, once measured, live in episodes/ep08/voice.json."""
import json,os
APPROVED=True
DR=json.load(open('episodes/ep08/draw.json'))
A=[13,23.4,33,42.6];END=56.4;DUR=63;W=[21.6,31.3,40.9,54.2]
# text, start, latest end, orange words
L=[("Who's hunting you tonight?",.12,1.75,['hunting']),("El Silbón, for Venezuela!",2.05,4.2,['Silbón,','Venezuela!']),("Two Krampus. And himself.",4.75,6.5,['Two','himself.']),
("Christmas night.",7.5,8.8,['Christmas']),("Two Krampus? Somebody was naughty.",9.0,11.4,['naughty.']),("Guess who.",11.75,12.9,['who.']),
("Chupacabra smells goat.",13.2,15.0,['goat.']),("A comedian gave it that name.",15.25,17.1,['comedian']),("Silbón builds a bigger goat.",17.35,19.2,['bigger']),("Dinner is served.",19.95,21.4,['Dinner']),("Wrong goat.",22.05,23.2,['Wrong']),
("Krampus number one.",23.55,25.0,['one.']),("His night was December fifth.",25.35,27.15,['December','fifth.']),("Nobody ever brings him presents.",27.35,29.3,['presents.']),("Go on. Open it.",29.5,30.75,['Open']),("Merry Christmas.",31.75,32.9,['Merry']),
("Number two wants his brother.",33.15,34.9,['brother.']),("Bad ones go in the basket.",35.2,36.9,['basket.']),("His whistle sounds far away.",37.2,39.0,['far']),("So he's very close.",39.15,40.3,['close.']),("Family reunion.",41.35,42.4,['Family']),
("And now, himself.",42.75,44.3,['Himself.']),("Watch the bow.",44.65,45.9,['bow.']),("Legend says he counts bones at your door.",46.6,49.2,['counts','door.']),("Two of them keep losing count.",49.6,51.4,['losing']),("Start again.",51.8,52.9,['again.']),("They're still counting.",54.6,56.1,['still']),
("Who had the bow?",56.8,58.4,['bow?']),("Comment your country.",59.6,61.3,['country.'])]
vp='episodes/ep08/voice.json';V=json.load(open(vp)) if os.path.exists(vp) else None
TG={"Who's h":'ominous','Guess who':'whispering'}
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
x('chime',u+.3,.3);x('bleat',u+.7,.25)
for i in range(4): x('big',u+1.15+i*.26,.5);x('chain',u+1.2+i*.26,.25)
x('growl',u+2.0,.4);x('sting',u+2.5,.4);x('big',u+2.6,.6);x('big',u+2.9,.6);x('chain',u+2.7,.35);x('tok',u+3.8,.5);x('swoosh',u+4.0,.5);x('whistle',u+5.0,.75)
x('whip',13-.14,.7);u=13
x('swoosh',u+.05,.6);x('thud',u+.38,.9);x('growl',u+.7,.4);x('bleat',u+1.3,.4);x('click',u+2.12,.9);x('thud',u+2.12,.4);x('chime',u+2.25,.3);x('tok',u+3.0,.7);x('tok',u+3.16,.7);x('ding0',u+3.4,.4);x('click',u+4.0,.8)
for i in range(6): x('bone%d'%i,u+4.45+i*.25,.6);x('tok',u+4.45+i*.25,.35)
x('ding',u+5.7,.4);x('bleat',u+5.98,.9);x('bleat',u+6.45,.8);x('sting',u+6.35,.3);x('swoosh',u+6.95,.5);x('growl',u+7.2,.6);x('swoosh',u+7.75,1);x('pull',u+8.1,1);x('bleat',u+9.4,.5)
x('whip',23.4-.14,.7);u=23.4
for i in range(4): x('big',u+.1+i*.3,.6);x('chain',u+.15+i*.3,.3)
x('swoosh',u+1.5,1);x('crunch',u+1.68,1);x('thud',u+1.68,.6);x('sweep',u+2.1,.6);x('tok',u+2.3,.5);x('sting',u+2.4,.3);x('swoosh',u+3.8,.5);x('swoosh',u+4.4,.7);x('thud',u+4.75,.7);x('crunch',u+5.12,.4);x('chime',u+5.0,.6)
for i in range(4): x('ding%d'%(6-i),u+5.3+i*.25,.25)
x('sweep',u+6.3,.6);x('sweep',u+6.55,.6);x('stamp',u+6.88,.8);x('swoosh',u+6.95,.7);x('pull',u+7.36,1);x('ding',u+8.62,.5)
x('whip',33-.14,.7);u=33
for i in range(4): x('big',u+.1+i*.3,.9);x('chain',u+.15+i*.3,.35)
x('muffled',u+.8,.5);x('growl',u+1.2,.9);x('chain',u+1.45,.7);x('chain',u+1.7,.7);x('swoosh',u+2.05,.9);x('chain',u+2.25,1);x('thud',u+2.27,.7);x('swoosh',u+2.75,1);x('thud',u+3.4,1);x('crunch',u+3.42,.7);x('tok',u+3.8,.5);x('tok',u+4.0,.5)
x('far',u+4.35,1.2);x('swoosh',u+4.75,.3);x('far',u+5.2,.9);x('swoosh',u+5.55,.3);x('rip',u+6.2,.7);x('thud',u+6.42,1);x('sting',u+6.45,.4);x('swoosh',u+6.8,.8);x('pull',u+7.4,1)
x('whip',42.6-.14,.7);u=42.6
for i in range(4): x('step',u+.2+i*.36,.5)
x('whistle',u+.3,.6);x('sting',u+1.5,.5);x('chime',u+2.1,.5);x('swoosh',u+3.42,1)
for i in range(7): x(['thud','crunch','tok','bone3','thud','rip','tok'][i],u+3.72+i*.19,.7)
x('swoosh',u+4.2,.6);x('thud',u+5.35,.6)
for i in range(6): x('bone%d'%i,u+5.5+i*.28,.55)
x('sting',u+7.18,.5);x('tok',u+7.5,.5);x('stamp',u+8.35,.6)
for i in range(6): x('bone%d'%(6-i),u+8.35+i*.05,.5)
for i in range(3): x('bone%d'%i,u+8.65+i*.2,.45)
for i in range(36): x('bone%d'%(i%7),u+9.3+i*.115,.3)
x('swoosh',u+9.3,.6);x('swoosh',u+10.2,.6);x('snore',u+10.0,.25);x('swoosh',u+10.9,.7);x('glitch',u+11.6,.6);x('far',u+12.0,.4);x('swoosh',u+12.4,.5);x('glitch',u+12.8,.4)
for w in W[:2]: x('gulp',w,1.1)
for w in W[:3]: x('tok',w+.45,.4);x('chime',w+.02,.3)
x('whip',END-.14,.7);x('chime',END+.4,.5);x('stamp',END+.73,.6);x('whistle',END+3.6,.3);x('far',END+4.2,.4);x('bleat',END+2.4,.5)
x('swoosh',DUR-.6,.7)
hits=[[S['saviorLock'],.6]]+[[l,.6] for l in S['locks']]+[[S['stamp']+.13,.9],[S['arena']+.13,.7],[8.3,.4],[8.8,.4],[10.0,.6],[13.38,.9],[18.0,.3],[18.5,.3],[25.08,1.2],[28.15,.6],[30.28,.8],[33.4,.5],[33.7,.5],[34.2,.8],[35.25,.8],[36.4,1.2],[39.42,1.0],[46.32,1.2],[46.7,.8],[47.1,.8],[49.8,.6],[51.0,.9],[END+.73,.5]]+[[w,1.6] for w in W]+[[w+.66,.5] for w in W]
json.dump(dict(episode=8,scripted=False,seed=DR['seed'],boost=DR['boost'],savior=DR['savior'],nightmares=DR['nightmares'],events=DR['events'],twist=DR['twist'],arena=dict(type="home",id="venezuelan-plains"),winProbability=DR['winProbability'],roll=DR['roll'],outcome=DR['result'],stamps=[["Mirror match","+ two Krampus"]],arenaStamp=["Home turf","Venezuelan plains"],points={"VE":2},
 table=[["VE","Venezuela",11],["IT","Italy",4],["AT","Austria",1],["GH","Ghana",1],["JP","Japan",1],["US","USA",1]],
 approved=APPROVED,duration=DUR,fights=A,end=END,wins=W,slot=S,hits=sorted(hits),quiet=[[w-.52,w-.02] for w in W],
 survival=[[7.0,60],[10.0,49],[11.9,55],[15.0,44],[20.0,37],[W[0]+.15,51],[25.1,38],[28.3,44],[W[1]+.15,56],[34.2,42],[35.3,28],[36.4,14],[W[2]+.15,37],[44.1,24],[46.4,12],[49.8,7],[51.0,4],[W[3],50]],script=script,sfx=X),open('episodes/ep08/episode.json','w'),ensure_ascii=False,indent=1)
print('characters:',len('\n'.join((f"[{TAG[i]}] " if i in TAG else '')+l[0] for i,l in enumerate(L))))
for t,a,e,k in L:
    if len(t)/(e-a)>17: print('tight',t,round(len(t)/(e-a),1))
