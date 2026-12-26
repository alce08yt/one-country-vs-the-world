"""Writes episodes/ep10/episode.json. Line slots are fixed; voice timings, once measured, live in episodes/ep10/voice.json."""
import json,os
APPROVED=True
DR=json.load(open('episodes/ep10/draw.json'))
A=[13,22.6,31.6,39.6];END=56.4;DUR=63;W=[20.8,29.8,37.8,54.2]
# text, start, latest end, orange words
L=[("Who's hunting you tonight?",.12,1.75,['hunting']),("El Silbón, for Venezuela!",2.0,3.95,['Silbón,','Venezuela!']),("Two Krampus. And...",4.15,5.3,['Krampus.']),("Five?!",7.1,7.75,['Five?!']),
("Four nightmares on his road.",8.6,10.3,['Four']),("So who's the fifth shadow?",10.75,12.5,['fifth']),
("Nine tails. One borrowed face.",13.2,15.2,['Nine','borrowed']),("Korea's fox spirit wants to be human.",15.35,17.75,['human.']),("She needs a hundred harmless days.",17.9,20.1,['hundred']),("Start counting.",21.2,22.35,['counting.']),
("The Skinwalker becomes the kid.",22.85,24.7,['kid.']),("Which one is real?",24.95,26.1,['real?']),("Legend says he counts bones.",26.3,28.1,['bones.']),("He never miscounts.",30.05,31.35,['never']),
("Krampus one. Chained to something.",31.85,33.9,['Chained']),("His name comes from claw.",34.1,35.6,['claw.']),("So he reaches in.",35.8,36.9,['reaches']),("Something reached back.",38.0,39.4,['back.']),
("The fifth card.",40.35,41.3,['fifth']),("Mothman appears before disasters.",41.5,43.45,['disasters.']),("But he's still a moth.",43.7,45.1,['moth.']),("And the disaster?",46.35,47.4,['disaster?']),
("Krampus two. Much bigger.",48.0,49.7,['bigger.']),("He wants his brother back.",49.9,51.5,['brother']),("So Silbón lets go.",51.65,52.9,['go.']),("Family-size sack.",54.65,56.0,['Family-size']),
("Five, in one sack.",56.8,58.2,['Five,']),("Comment your country.",59.6,61.3,['country.'])]
vp='episodes/ep10/voice.json';V=json.load(open(vp)) if os.path.exists(vp) else None
TG={"Who's h":'ominous','Five?!':'shocked'}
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
S=dict(saviorLock=2.0,worldStop=3.2,locks=[3.4,3.62,3.84,4.06],stamp=4.3,arena=7.75,end=8.4)
BK=5.3;IN=40.6;OUT=45.95  # the machine breaks; Mothman arrives; Mothman is in the sack
X=[]  # sound, time, volume
x=lambda n,t,v=1:X.append([n,round(t,3),v])
x('swoosh',0,.6);x('thud',.02,.6)
for stop in(S['saviorLock'],S['worldStop']):
    t=0
    while t<stop: x('click',t,.28);t+=.075+.16*max(0,1-(stop-t)/.55)
x('ding',S['saviorLock'],.5);x('thud',S['saviorLock'],.5);x('whistle',S['saviorLock']+.15,.14);x('thud',S['worldStop'],.5)
for i,t in enumerate(S['locks']): x('ding%d'%i,t,.42);x('tok',t,.4)
for t in[S['stamp'],S['arena']]+[w+.53 for w in W]: x('stamp',t+.13,.85)
x('sting',S['stamp']+.1,.5)
# slot break: jam, crack, blast, claws, card
for i in range(5): x('click',BK+i*.09,.8);x('chain',BK+i*.1,.3)
x('rip',BK+.15,.7);x('big',BK+.55,1.4);x('crunch',BK+.55,1);x('glitch',BK+.5,.7);x('growl',BK+.75,.9);x('swoosh',BK+1.25,.8);x('thud',BK+1.6,.9);x('stamp',BK+1.78,.9);x('sting',BK+1.8,.6)
x('glitch',S['end']-.2,.35);u=8.4
for i in range(6): x('step',u+.4+i*.32,.5)
for i,n in enumerate([1.15,1.42,1.69,1.96]): x('bone%d'%i,u+n,.7)
x('chain',u+.8,.4);x('chain',u+1.6,.4);x('sting',u+2.75,.6);x('swoosh',u+3.1,.7);x('thud',u+3.5,.7);x('chain',u+3.2,.5);x('whistle',u+3.7,.35)
x('whip',13-.14,.7);u=13
x('swoosh',u+.1,.4);x('chime',u+.5,.3);x('swoosh',u+1.0,.8);x('growl',u+1.15,.5);x('swoosh',u+2.4,.8);x('thud',u+2.66,.7);x('slurp',u+2.8,.7);x('slurp',u+3.3,.7);x('slurp',u+3.75,.6);x('growl',u+3.0,.4)
x('sweep',u+4.4,.7);x('ding',u+4.6,.4);x('chime',u+5.0,.5);x('swoosh',u+5.65,.5);x('ding2',u+6.18,.5);x('swoosh',u+6.3,.5);x('pull',u+7.25,1);x('bone0',u+8.2,.8);x('ding0',u+8.25,.4)
x('whip',22.6-.14,.7);u=22.6
for i in range(4): x('step',u+.1+i*.25,.5)
x('glitch',u+1.0,.7);x('whisper',u+1.2,.6);x('tok',u+1.7,.5);x('tok',u+1.82,.5);x('growl',u+2.5,.8);x('sting',u+2.6,.5);x('swoosh',u+3.4,.4);x('ding3',u+3.75,.4)
for i in range(7): x('bone%d'%(i%7),u+4.0+i*.1,.5)
for i in range(5): x('bone%d'%(i+2),u+4.7+i*.1,.8)
x('rip',u+5.35,.7);x('glitch',u+5.6,.7);x('growl',u+5.8,.6);x('swoosh',u+5.8,.5);x('pull',u+6.65,1);x('ding',u+7.6,.4)
x('whip',31.6-.14,.7);u=31.6
for i in range(4): x('step',u+.1+i*.28,.7);x('chain',u+.15+i*.28,.45)
x('growl',u+1.1,.6);x('swoosh',u+1.65,.9);x('thud',u+1.86,1.1);x('sting',u+1.9,.4);x('thud',u+2.9,.6);x('tok',u+3.05,.5);x('bone3',u+3.6,.4);x('bone5',u+3.8,.4);x('far',u+3.95,.5)
x('swoosh',u+4.0,.4);x('growl',u+4.75,1);x('thud',u+4.8,.9);x('roar',u+4.9,.8);x('chain',u+5.0,.7);x('chain',u+5.3,.7);x('pull',u+5.45,1);x('chain',u+6.8,.5);x('chain',u+7.3,.6);x('sting',u+7.0,.35)
u=39.6
x('big',u+.02,.9);x('whisper',u+.35,.9);x('swoosh',u+1.0,1);x('swoosh',u+1.3,.8);x('stamp',u+1.73,.8);x('sting',u+1.5,.5)
for i in range(7): x('sweep',u+1.7+i*.3,.35)
x('whisper',u+2.1,.8);x('growl',u+2.6,.5);x('whisper',u+3.0,.8)
x('ding',u+4.05,.6);x('chime',u+4.1,.7)
for i in range(9): x('sweep',u+4.4+i*.15,.55)
x('swoosh',u+4.8,.6);x('swoosh',u+5.4,.7);x('tok',u+5.95,.6);x('pull',u+5.8,1);x('gulp',u+6.35,1.1);x('stamp',u+6.58,.8);x('chime',u+6.4,.3)
x('chain',u+6.6,.8);x('chain',u+6.95,.9);x('chain',u+7.25,1)
for q in(7.72,8.05,8.4): x('big',u+q,1.3)
x('roar',u+8.5,1.5);x('stamp',u+8.88,.9);x('chain',u+9.2,.6);x('chain',u+9.7,1)
for i in range(4): x('chain',u+9.9+i*.6,.7);x('growl',u+9.95+i*.6,.5);x('sweep',u+10.1+i*.6,.7)
x('twang',u+12.3,1);x('swoosh',u+12.35,1.1);x('thud',u+12.98,1.3);x('big',u+13.0,1);x('growl',u+13.1,.7);x('pull',u+13.75,1.2)
for w in W[:3]: x('gulp',w,1.1);x('tok',w+.45,.4);x('chime',w+.02,.3)
x('burp',W[3]+.6,.9);x('gulp',W[3],1.3);x('chime',W[3]+.02,.4)
x('whip',END-.14,.7);x('chime',END+.4,.5);x('stamp',END+.73,.6);x('whistle',END+3.6,.3)
for i in range(7): x('tok',END+.9+i*.8,.25);x('ding3',END+.92+i*.8,.12)
x('swoosh',DUR-.6,.7)
u=39.6
hits=[[S['saviorLock'],.6]]+[[l,.6] for l in S['locks']]+[[S['stamp']+.13,.9],[BK+.55,1.8],[BK+1.15,.8],[BK+1.8,.8],[S['arena']+.13,.7],[11.9,.5],[14.05,.5],[15.66,.8],[23.75,.6],[25.4,.5],[28.0,.5],[33.46,1.2],[36.4,.8],[u+1.5,.7],[u+4.05,.6],[u+6.35,1.3],[u+7.0,.4],[u+7.72,.8],[u+8.05,1.0],[u+8.4,1.3],[u+9.8,.7],[u+10.4,.5],[u+11.4,.5],[u+12.3,.9],[u+12.98,1.4],[END+.73,.5]]+[[w,1.6] for w in W]+[[w+.66,.5] for w in W]
json.dump(dict(episode=10,scripted=False,seed=DR['seed'],boost=DR['boost'],savior=DR['savior'],nightmares=DR['nightmares'],events=DR['events'],twist={**DR['twist'],'at':BK,'enter':IN,'out':OUT},arena=dict(type="home",id="venezuela-plains"),winProbability=DR['winProbability'],roll=DR['roll'],outcome=DR['result'],stamps=[["Double spawn","Krampus x2"]],arenaStamp=["Home turf","Venezuelan plains"],points={"VE":3},
 table=[["VE","Venezuela",16],["IT","Italy",4],["AT","Austria",1],["GH","Ghana",1],["JP","Japan",1],["US","USA",1]],
 approved=APPROVED,duration=DUR,fights=A,end=END,wins=W,slot=S,hits=sorted(hits),quiet=[[BK+.4,BK+.53],[39.5,39.85]]+[[w-.52,w-.02] for w in W]+[[OUT-.4,OUT-.02]],
 survival=[[S['end'],60],[8.75,48],[9.65,43],[12.0,50],[15.7,37],[18.1,45],[W[0]+.15,58],[25.4,46],[27.5,52],[W[1]+.15,64],[33.5,47],[36.5,55],[W[2]+.15,66],[40.0,38],[42.2,24],[43.8,36],[OUT+.15,48],[48.1,19],[49.7,11],[51.0,4],[52.0,9],[52.7,41],[W[3]+.1,100]],script=script,sfx=X),open('episodes/ep10/episode.json','w'),ensure_ascii=False,indent=1)
print('characters:',len('\n'.join((f"[{TAG[i]}] " if i in TAG else '')+l[0] for i,l in enumerate(L))))
for t,a,e,k in L:
    if len(t)/(e-a)>17: print('tight',t,round(len(t)/(e-a),1))
