"""Writes episodes/ep11/episode.json. Line slots are fixed; voice timings, once measured, live in episodes/ep11/voice.json."""
import json,os
APPROVED=True
DR=json.load(open('episodes/ep11/draw.json'))
A=[11,21,31,41.2];END=56.4;DUR=63;W=[19.2,29.2,39.4,54.2]
# text, start, latest end, orange words
L=[("Who's hunting you tonight?",.12,1.7,['hunting']),("Pontianak, for Malaysia!",1.8,3.55,['Pontianak,','Malaysia!']),("Double trouble. Twice.",3.95,5.6,['Twice.']),
("Not her land. Not her rules.",6.1,7.9,['land.','rules.']),("Three nails. Four nightmares.",8.4,10.5,['Three','Four']),
("Teke Teke cuts people in half.",11.2,13.1,['half.']),("Legend hides Pontianaks in banana trees.",13.4,15.9,['banana']),("Half Girls can't climb.",16.1,17.6,["can't"]),("One nail. One nice ghost.",19.3,20.85,['nice']),
("Half Girl two. Even faster.",21.1,22.7,['two.','faster.']),("She's hunting for her lost legs.",22.85,24.6,['lost','legs.']),("Guess who carries bones.",24.75,26.15,['bones.']),("Best breakup ever.",29.35,30.7,['breakup']),
("Silbón sounds far when he's close.",31.15,33.2,['far','close.']),("Her laugh does the same.",33.5,35.0,['laugh']),("Loud means far. Soft means run.",35.3,37.5,['Loud','Soft','run.']),("Aww. He's sweet.",39.55,40.9,['sweet.']),
("Silbón two can count.",41.5,43.1,['count.']),("Pull the nail, the monster's back.",43.7,45.8,['nail,']),("One nail each.",46.2,47.3,['each.']),("But Silbón grows.",48.0,49.3,['grows.']),("In her legend, nails tame Pontianaks.",49.7,52.2,['tame']),("He read it.",52.45,53.4,['read']),("So polite now.",54.5,55.8,['polite']),
("The nightmares win.",56.8,58.2,['win.']),("Comment your country.",59.6,61.3,['country.'])]
vp='episodes/ep11/voice.json';V=json.load(open(vp)) if os.path.exists(vp) else None
TG={"Who's h":'ominous','He read':'whispering'}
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
# hypothesis under test from this episode on: shorter slot and setup (fight 1 at 0:11 instead of 0:13), see automation/learnings.md
S=dict(saviorLock=1.8,worldStop=3.0,locks=[3.15,3.35,3.55,3.75],stamp=4.0,arena=4.9,end=5.9)
X=[]  # sound, time, volume
x=lambda n,t,v=1:X.append([n,round(t,3),v])
x('swoosh',0,.6);x('thud',.02,.6)
for stop in(S['saviorLock'],S['worldStop']):
    t=0
    while t<stop: x('click',t,.28);t+=.075+.16*max(0,1-(stop-t)/.55)
x('ding',S['saviorLock'],.5);x('thud',S['saviorLock'],.5);x('chime',S['saviorLock']+.1,.25);x('thud',S['worldStop'],.5)
for i,t in enumerate(S['locks']): x('ding%d'%i,t,.42);x('tok',t,.4)
for t in[S['stamp'],S['arena']]+[w+.53 for w in W]: x('stamp',t+.13,.85)
x('sting',S['stamp']+.1,.5);x('whistle',S['stamp']+.3,.12);x('glitch',S['end']-.2,.35)
u=5.9
for i in range(5): x('step',u+.1+i*.3,.4)
for i in range(8): x('tok',u+.05+i*.19,.22)
x('whistle',u+.15,.4);x('growl',u+.8,.3);x('swoosh',u+1.3,.7);x('chime',u+2.0,.4)
for i in range(3): x('ding%d'%(4-i*2),u+2.62+i*.24,.6)
for i in range(4): x('bone%d'%i,u+4.05+i*.1,.6)
x('sting',u+4.3,.3)
laugh=lambda t,v=.5,n=4:[x('ding%d'%(i%2*2+1),t+i*.13,.16*v*2) or x('sob',t+i*.17,.32*v) for i in range(n)]
x('whip',11-.14,.7);u=11
for i in range(6): x('tok',u+.05+i*.14,.45)
x('snip',u+1.5,.7);x('growl',u+1.2,.5);x('swoosh',u+1.85,1);x('swoosh',u+2.0,.7);x('thud',u+2.36,1.3);x('crunch',u+2.38,.8);x('sweep',u+2.5,.5)
laugh(u+2.9);laugh(u+4.1);laugh(u+5.7)
for a in(3.25,4.8):
    for i in range(4): x('crunch',u+a+i*.17,.4)
x('sweep',u+4.1,.8);x('sweep',u+4.25,.7);x('thud',u+4.5,.8);x('sweep',u+5.7,.8);x('sweep',u+5.85,.7);x('thud',u+6.15,.9);x('tok',u+6.2,.9);x('ding',u+5.75,.4);x('swoosh',u+6.6,.8);x('swoosh',u+7.8,.4);x('tok',u+8.18,1);x('chime',u+8.6,.4);x('chime',u+9.4,.25)
x('whip',21-.14,.7);u=21
for a in(.0,.7,1.35): x('swoosh',u+a,1.1);[x('tok',u+a+i*.07,.4) for i in range(5)]
x('snip',u+1.8,1);x('rip',u+1.84,.6);x('growl',u+2.6,.5);x('growl',u+3.3,.4);x('bone2',u+3.95,.7);x('bone4',u+4.2,1);x('tok',u+4.2,.7);x('whisper',u+4.4,.4);x('ding2',u+4.6,.4)
x('rip',u+5.3,.9);x('sting',u+5.32,.8);x('glitch',u+5.35,.6);x('stamp',u+5.42,.9);x('swoosh',u+5.95,.9);x('gulp',u+6.25,.8);x('growl',u+6.3,.8)
for i in range(12): x('bone%d'%(i%7),u+6.3+i*.13,.6)
for i in range(4): x('rip',u+6.4+i*.24,.35)
x('pull',u+7.2,.7);x('swoosh',u+7.3,.9);x('bone0',u+8.2,1);x('bone4',u+8.24,1)
for i in range(5): x('bone%d'%(i%2*3),u+8.65+i*.22,.55)
x('whip',31-.14,.7);u=31
x('far',u+.1,1);x('far',u+1.0,.6)
for i in range(4): x('step',u+.15+i*.38,.35)
x('swoosh',u+2.0,.6);x('swoosh',u+2.4,1);x('chime',u+2.45,.35);laugh(u+2.95,1.1,5);laugh(u+3.6,1.0,5);x('whistle',u+3.3,.25);x('whisper',u+4.55,.6)
for a in(4.85,5.35,5.85): laugh(u+a,.35,2)
x('big',u+5.4,.5);x('big',u+5.9,.6);x('sting',u+6.1,.7);x('big',u+6.5,.6);x('big',u+7.0,.6);x('ding1',u+7.15,.5);x('swoosh',u+7.6,.4);x('tok',u+8.38,1);x('chime',u+8.7,.45);x('whistle',u+9.0,.2);x('swoosh',u+8.7,.5)
x('whip',41.2-.14,.7);u=41.2
for i in range(3): x('big',u+.2+i*.42,.8)
x('growl',u+.4,.5);x('bone1',u+1.0,.8);x('bone3',u+1.45,.8);x('swoosh',u+2.1,.5);x('pull',u+2.6,.5);x('ding',u+2.75,.7);x('twang',u+2.75,.8);x('sting',u+2.85,.7);x('growl',u+3.0,.9)
for i in range(6): x('step',u+3.7+i*.31,.45)
x('whistle',u+4.0,.7);x('ding1',u+5.05,.6);x('chime',u+5.1,.3);x('swoosh',u+5.8,1.1);x('thud',u+6.6,1.1);x('ding0',u+6.6,.9);x('roar',u+6.8,.8);x('crunch',u+6.95,.8);x('crunch',u+7.2,.7);x('tok',u+7.5,.9);x('twang',u+7.52,.5)
x('far',u+8.9,1);x('far',u+10.1,.8);x('whisper',u+10.4,.6);x('whisper',u+11.3,.6);x('big',u+11.5,.8);x('big',u+12.0,.9);x('swoosh',u+12.5,.5)
x('tok',W[3]-.01,1.1);x('sting',W[3]+.05,.6);x('chime',W[3]+.4,.6);x('whistle',W[3]+1.2,.3)
for w in W: x('gulp',w,.7);x('chime',w+.02,.35)
x('whip',END-.14,.7);x('chime',END+.4,.45);x('whistle',END+.5,.5);x('whistle',END+1.4,.3);x('stamp',END+1.83,.7)
for i in range(13): x('bone%d'%(i%2*3),END+.3+i*.449,.22)
x('swoosh',DUR-.6,.7)
hits=[[S['saviorLock'],.6]]+[[l,.6] for l in S['locks']]+[[S['stamp']+.13,.9],[S['arena']+.13,.7],[13.36,1.4],[15.5,.6],[17.15,.7],[22.84,1.1],[25.2,.4],[26.35,1.4],[28.3,.9],[33.42,.7],[37.1,.6],[43.95,1.2],[47.8,1.2],[48.1,1.0],[END+1.83,.6]]+[[w,1.6] for w in W]+[[w+.66,.5] for w in W]
json.dump(dict(episode=11,scripted=False,seed=DR['seed'],boost=DR['boost'],savior=DR['savior'],nightmares=DR['nightmares'],events=DR['events'],twist={**DR['twist'],'at':26.3},arena=dict(type="random",id="venezuela-plains"),winProbability=DR['winProbability'],roll=DR['roll'],outcome=DR['result'],stamps=[["Double spawn","Two pairs"]],arenaStamp=["Random arena","Venezuelan plains"],points={"VE":1},
 table=[["VE","Venezuela",17],["IT","Italy",4],["AT","Austria",1],["GH","Ghana",1],["JP","Japan",1],["US","USA",1]],
 approved=APPROVED,duration=DUR,fights=A,end=END,wins=W,spit=41.2+2.75,back=[2],slot=S,hits=sorted(hits),quiet=[[26.12,26.29]]+[[w-.52,w-.03] for w in W],
 survival=[[S['end'],35],[9.0,44],[11.9,36],[13.4,40],[17.2,47],[W[0]+.15,58],[22.84,41],[24.0,35],[26.5,49],[W[1]+.15,63],[32.6,47],[33.5,54],[37.2,60],[W[2]+.15,72],[42.4,55],[44.0,33],[46.4,40],[47.8,24],[49.0,15],[51.6,8],[53.2,4],[W[3]+.15,1]],script=script,sfx=X),open('episodes/ep11/episode.json','w'),ensure_ascii=False,indent=1)
print('characters:',len('\n'.join((f"[{TAG[i]}] " if i in TAG else '')+l[0] for i,l in enumerate(L))))
for t,a,e,k in L:
    if len(t)/(e-a)>17: print('tight',t,round(len(t)/(e-a),1))
