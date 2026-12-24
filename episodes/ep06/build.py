"""Writes episodes/ep06/episode.json. Line slots are fixed; voice timings, once measured, live in episodes/ep06/voice.json."""
import json,os
APPROVED=False
DR=json.load(open('episodes/ep06/draw.json'))
A=[13,23.4,33,42.6];END=56.4;DUR=63;W=[21.6,31.3,40.9,54.2]
# text, start, latest end, orange words
L=[("Who's hunting you tonight?",.12,1.75,['hunting']),("Jiangshi, for China!",2.05,4.0,['Jiangshi,','China!']),("Two Silbóns. Bad luck.",4.75,6.5,['Two']),
("Someone sleeps standing up.",7.5,9.4,['sleeps']),("Peel the paper. He wakes.",9.75,11.5,['paper.']),("Now hold your breath.",11.6,12.85,['breath.']),
("El Cuco takes kids who won't sleep.",13.2,15.4,['Cuco','sleep.']),("Spain put him in a lullaby.",15.6,17.4,['lullaby.']),("Hop. Hop. Hop.",17.75,19.6,['Hop.']),("Sweet dreams.",22.1,23.2,['dreams.']),
("La Llorona cries you into water.",23.6,25.5,['water.']),("But the dead can't drown.",25.8,27.6,['dead']),("Legend says priests hopped them home.",27.8,30.3,["priests",'home.']),("Free ride over.",31.8,32.9,['ride']),
("Silbón one. He sounds far away.",33.15,35.2,['far']),("But a whistle is breath.",35.7,37.3,['breath.']),("And Jiangshi hunts breath.",37.6,39.4,['hunts','breath.']),("Found you.",41.4,42.4,['Found']),
("Silbón two never whistles.",42.9,44.8,['two','never']),("He holds his breath.",45.1,46.7,['breath.']),("Jiangshi smells nothing.",47.1,48.8,['nothing.']),("And off comes the paper.",49.1,50.7,['paper.']),("One whistles. One opens the sack.",51.05,53.4,['whistles.','sack.']),("Two is worse than one.",54.45,56.2,['Two']),
("The nightmares win.",56.8,58.2,['win.']),("Comment your country.",59.6,61.3,['country.'])]
vp='episodes/ep06/voice.json';V=json.load(open(vp)) if os.path.exists(vp) else None
TG={"Who's h":'ominous','Now hold':'whispering','He holds':'whispering'}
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
x('ding',S['saviorLock'],.5);x('thud',S['saviorLock'],.5);x('thud',S['worldStop'],.5)
for i,t in enumerate(S['locks']): x('ding%d'%i,t,.42);x('tok',t,.4)
for t in[S['stamp'],S['arena']]+[w+.53 for w in W]: x('stamp',t+.13,.85)
x('sting',S['stamp']+.1,.4);x('whistle',S['stamp']+.3,.12);x('glitch',S['end']-.2,.35);u=7
hop=lambda t,v=1:(x('swoosh',t-.3,.25*v),x('big',t,.95*v),x('tok',t+.02,.4*v))
for i in range(7): x('step',u+.8+i*.24,.2)
x('growl',u+1.3,.35);x('sob',u+1.7,.2);x('snore',u+.2,.2);x('swoosh',u+2.5,.3);x('tok',u+2.8,.3);x('rip',u+3.6,.7);x('sting',u+3.95,.45);x('whisper',u+4.25,.5);x('whisper',u+4.7,.35);hop(u+5.34)
x('whip',13-.14,.7);u=13
x('growl',u+.05,.6);x('whisper',u+.6,.5);x('swoosh',u+1.75,.8);x('swoosh',u+2.0,.9);x('thud',u+2.28,.9);x('growl',u+2.9,.4)
for i,h in enumerate((5.09,5.74,6.39)):
    hop(u+h,1.1)
    for k in range(3): x('ding%d'%[(4,2,0),(5,4,2),(6,4,1)][i][k],u+h+.03+k*.13,.4)
x('swoosh',u+6.45,.4);x('growl',u+6.4,.25);x('snore',u+7.0,.35);hop(u+7.95,.8);x('swoosh',u+8.25,.8);x('tok',u+8.58,.9);x('snore',u+9.2,.4)
x('whip',23.4-.14,.7);u=23.4
for i in range(2): x('sob',u+.1+i*.95,.45)
x('water',u+.3,1);x('splash',u+1.6,1);x('gulp',u+2.1,.8);x('water',u+2.4,.4)
for i in range(3): x('tok',u+2.6+i*.4,.12)
x('sob',u+3.5,.3);x('swoosh',u+4.0,.4)
for h in(5.15,5.85,6.55): hop(u+h);x('splash',u+h,.7)
x('water',u+5.0,.6);x('sob',u+5.5,.35);x('sob',u+6.2,.3);x('thud',u+7.05,.5);x('swoosh',u+7.55,.8);x('tok',u+7.88,.9);hop(u+8.32,.6)
x('whip',33-.14,.7);u=33
x('far',u+.2,1.0);x('far',u+1.15,.5)
for i in range(3): x('step',u+1.25+i*.22,.35)
x('swoosh',u+1.85,1);x('big',u+2.3,1.4);x('crunch',u+2.32,1);x('thud',u+2.3,1)
for i in range(4): x('bone%d'%i,u+2.6+i*.12,.3)
x('whistle',u+2.9,.35);x('whisper',u+3.1,.7);x('whisper',u+3.9,.6);x('sting',u+4.45,.4);x('crunch',u+4.45,.7);hop(u+4.95,1.2);x('whistle',u+5.1,.45);hop(u+5.75);hop(u+6.35);x('whistle',u+6.4,.4);x('swoosh',u+7.45,1);x('tok',u+7.88,1);hop(u+8.36,.9)
x('whip',42.6-.14,.7);u=42.6
for i in range(5): x('step',u+.3+i*.33,.32)
x('sting',u+1.6,.45);x('gulp',u+2.0,.35)
for i in range(3): x('whisper',u+2.5+i*.75,.55)
hop(u+4.85,.7);x('whisper',u+5.0,.4);hop(u+5.65,.7);x('rip',u+6.95,.9);x('sting',u+7.05,.5);x('step',u+7.8,.35);x('step',u+8.1,.35);x('swoosh',u+8.5,.5);x('whistle',u+8.5,.9);x('whisper',u+8.8,.4);hop(u+9.15,.7);hop(u+9.7);x('whistle',u+9.75,.7);hop(u+10.3);x('swoosh',u+10.75,1);x('pull',u+10.8,1)
for i in range(4): x('big',u+12.4+i*.36,.35)
for w in W[:3]: x('chime',w+.02,.35)
for w in W: x('tok',w+.45,.4)
x('gulp',W[3],1.1);x('gulp',W[0],.6);x('gulp',W[1],.6);x('gulp',W[2],.7)
x('whip',END-.14,.7);x('chime',END+.4,.4);x('stamp',END+1.83,.7)
for i in range(11): x('big',END+.62+i*.55,.5);x('bone%d'%(i%3),END+.64+i*.55,.2)
x('swoosh',DUR-.6,.7)
hits=[[S['saviorLock'],.6]]+[[l,.6] for l in S['locks']]+[[S['stamp']+.13,.9],[S['arena']+.13,.7],[10.72,.6],[12.34,.8],[15.28,.7],[18.09,.7],[18.74,.7],[19.39,.7],[28.55,.7],[29.25,.6],[29.95,.6],[33+2.3,1.6],[37.95,.9],[38.75,.5],[39.35,.5],[49.55,.7],[52.3,.5],[52.9,.5],[END+1.83,.6]]+[[w,1.6] for w in W]+[[w+.66,.5] for w in W]
json.dump(dict(episode=6,scripted=False,seed=DR['seed'],boost=DR['boost'],savior=DR['savior'],nightmares=DR['nightmares'],events=DR['events'],twist=DR['twist'],arena=dict(type="home",id="chinese-bamboo-temple"),winProbability=DR['winProbability'],roll=DR['roll'],outcome=DR['result'],stamps=[["Double spawn","Two El Silbóns"]],arenaStamp=["Home turf","Old Chinese temple"],points={"VE":1},
 table=[["VE","Venezuela",7],["IT","Italy",4],["AT","Austria",1],["GH","Ghana",1],["JP","Japan",1],["US","USA",1]],
 approved=APPROVED,duration=DUR,fights=A,end=END,wins=W,spit=42.6+7.0,back=[2],slot=S,hits=sorted(hits),quiet=[[w-.52,w-.1] for w in W],
 survival=[[7.0,60],[9.3,48],[10.95,56],[15.28,44],[W[0]+.15,57],[25.4,46],[W[1]+.15,56],[35.3,34],[37.6,42],[W[2]+.15,53],[44.6,37],[46.6,25],[49.65,14],[51.5,8],[53.4,4],[W[3]+.15,1]],script=script,sfx=X),open('episodes/ep06/episode.json','w'),ensure_ascii=False,indent=1)
print('characters:',len('\n'.join((f"[{TAG[i]}] " if i in TAG else '')+l[0] for i,l in enumerate(L))))
for t,a,e,k in L:
    if len(t)/(e-a)>17: print('tight',t,round(len(t)/(e-a),1))
