"""Writes episodes/ep02/episode.json. Line slots are fixed; voice timings, once measured, live in episodes/ep02/voice.json."""
import json,os
APPROVED=False
DR=json.load(open('episodes/ep02/draw.json'))
A=[14,24,34.5,45];END=56;DUR=63;W=[22.3,32.7,43.0,52.7];SPIT=54.0;SWAP=5.6
# text, start, latest end, orange words
L=[("Who's hunting you tonight?",.12,1.75,['hunting']),("The Skinwalker, for America!",1.95,3.95,['Skinwalker,']),("Four nightmares.",4.2,5.45,['nightmares.']),
("The Wendigo steals his place!",6.3,8.2,['steals']),("The hunted is now the hunter.",8.95,10.9,['hunter.']),("Not his land. Not his rules.",11.4,13.6,['land.','rules.']),
("Anansi spins a web of words.",14.2,16.2,['web']),("He owns every story ever told.",16.5,18.6,['every','story']),("Then he heard a new one.",18.95,20.7,['new']),("It ended in one gulp.",22.4,23.85,['gulp.']),
("The Skinwalker wants revenge.",24.25,26.2,['revenge.']),("It steals voices, then bodies.",26.4,28.5,['voices,','bodies.']),("But a copy is never hungry.",29.1,31.0,['never']),("Recognized. Swallowed.",32.8,34.35,['Swallowed.']),
("Kuchisake-Onna slashes first.",34.65,36.7,['slashes']),("Am I pretty?",37.0,38.1,['pretty?']),("Yes or no, you lose.",38.3,39.8,['lose.']),("So he stole her question.",40.0,41.8,['question.']),("Nobody ever asked her.",43.15,44.8,['Nobody']),
("El Silbón.",45.2,46.1,['Silbón.']),("His sack holds his father's bones.",46.4,48.6,["father's"]),("Every bone makes him bigger.",48.8,51.0,['bigger.']),("And sleepier.",51.15,52.15,['sleepier.']),("Everybody out!",54.25,55.6,['out!']),
("The nightmares win.",56.3,57.7,['win.']),("Comment your country.",59.6,61.4,['country.'])]
vp='episodes/ep02/voice.json';V=json.load(open(vp)) if os.path.exists(vp) else None
TAG={0:'ominous',3:'shocked',15:'whispering',19:'dramatic',23:'excited'}
script=[]
for i,(t,a,b,k) in enumerate(L):
    ws=t.split();o=dict(text=t,tag=TAG.get(i,''),hidden=i==len(L)-1)
    if V:
        src=V[i];d=src[-1][1]-src[0][0];sp=min(1.3,max(1,d/(b-a)));o['voice']=dict(a=max(0,src[0][0]-.05),b=src[-1][1]+.10,at=a,speed=round(sp,4));tm=[((s-src[0][0])/sp+a,(e-src[0][0])/sp+a) for s,e in src]
    else:
        n=[len(w)+2 for w in ws];d=min(b-a,sum(n)*.062);c=0;tm=[]
        for x in n: tm.append((a+d*c/sum(n),a+d*(c+x-.6)/sum(n)));c+=x
    o['words']=[dict(w=w,s=round(s,3),e=round(e,3),key=w in k) for w,(s,e) in zip(ws,tm)];script.append(o)
S=dict(saviorLock=2.1,worldStop=4.0,locks=[4.35,4.65,4.95,5.25],stamp=99,arena=7.75,end=8.5,savior=DR['twist']['oldSavior'],nightmares=[DR['savior'] if n==DR['twist']['oldSavior'] else n for n in DR['nightmares']])
X=[]  # sound, time, volume
x=lambda n,t,v=1:X.append([n,round(t,3),v])
x('swoosh',0,.6);x('thud',.02,.6)
for stop in(S['saviorLock'],S['worldStop']):
    t=0
    while t<stop: x('click',t,.28);t+=.075+.16*max(0,1-(stop-t)/.55)
x('ding',S['saviorLock'],.5);x('thud',S['saviorLock'],.5);x('whisper',S['saviorLock']+.15,.3);x('thud',S['worldStop'],.5)
for i,t in enumerate(S['locks']): x('ding%d'%i,t,.42);x('tok',t,.4)
x('growl',SWAP+.1,.8);x('swoosh',SWAP+.45,1);x('big',SWAP+.78,1.2);x('rip',SWAP+.8,.9);x('glitch',SWAP+.95,.5);x('stamp',SWAP+1.48,1)
for t in[S['arena']]+[w+.53 for w in W]: x('stamp',t+.13,.85)
x('glitch',S['end']-.2,.35);u=8.5
for i in range(8): x('step',u+1+i*.28,.18+.02*i)
x('growl',u+2.7,.5);x('crunch',u+3.8,1);x('crunch',u+4.1,.7);x('crunch',u+4.4,.6);x('crunch',u+4.7,.5);x('sting',u+3.75,.4)
x('whip',14-.14,.7);u=14
x('swoosh',u+.1,.6);x('twang',u+.8,.5)
for i in range(4): x('twang',u+1.0+i*.35,.45);x('whip',u+1.05+i*.35,.4)
for i in range(5): x('tok',u+1.9+i*.3,.4)
x('sting',u+3.4,.35);x('whisper',u+4.9,.7);x('sob',u+5.2,.3);x('whisper',u+5.9,.5)
for i in range(6): x('step',u+5.6+i*.33,.25)
x('pull',u+7.8,1)
x('whip',24-.14,.7);u=24
x('swoosh',u+.1,.9);x('big',u+.9,.8);x('growl',u+.95,.6)
for i in range(3): x('whisper',u+1.8+i*.65,.55)
x('glitch',u+3.8,.6);x('swoosh',u+3.85,.9);x('sting',u+4.0,.5);x('growl',u+5.4,.9);x('growl',u+6.0,.7);x('glitch',u+6.75,.6);x('swoosh',u+6.85,.8);x('sob',u+7.2,.3);x('pull',u+8.2,1)
x('whip',34.5-.14,.7);u=34.5
for i in range(4): x('step',u+.15+i*.3,.24)
x('swoosh',u+1.55,1.1);x('snip',u+1.72,.75);x('thud',u+1.74,.7);x('snip',u+1.95,.5);x('tok',u+2.9,.5);x('snip',u+3.1,.3)
x('tok',u+3.75,.5);x('stamp',u+4.2,.4);x('stamp',u+4.45,.4);x('whisper',u+5.35,.6);x('sob',u+5.6,.2);x('snip',u+6.6,.25);x('pull',u+8.0,1);x('snore',u+9.2,.3)
x('whip',45-.14,.7);u=45
for i in range(4): x('big',u+.1+i*.31,.5)
x('whistle',u+1.35,.4)
for i in range(7): x('swoosh',u+2.6+i*.44,.3);x('bone%d'%i,u+3.04+i*.44,.6);x('crunch',u+3.06+i*.44,.45)
x('growl',u+6.2,.4);x('snore',u+7.95,.6)
x('burp',u+9.0,1.3);x('swoosh',u+9.05,.8)
for i in range(3): x('thud',u+9.75+i*.12,.7)
for w in W: x('gulp',w,1.15);x('tok',w+.45,.4)
x('thud',W[3],1)
x('whip',56-.14,.7);x('chime',56.4,.5);x('stamp',58.03,.8);x('stamp',59.75,.45);x('whistle',60.9,.3)
for t in(57.2,58.8,60.4): x('step',t,.3)
x('swoosh',DUR-.6,.7)
hits=[[S['saviorLock'],.6]]+[[l,.6] for l in S['locks']]+[[SWAP+.8,1.5],[SWAP+1.48,.8],[S['arena']+.13,.7],[12.3,.9],[15.95,.6],[24.9,1.1],[28.0,1.1],[30.95,1],[36.22,1.4],[SPIT,1.6],[58.03,.7]]+[[48.04+i*.44,.45] for i in range(7)]+[[w,1.6] for w in W]+[[w+.66,.5] for w in W]
json.dump(dict(episode=2,scripted=False,seed=DR['seed'],boost=DR['boost'],savior=DR['savior'],nightmares=DR['nightmares'],events=DR['events'],twist={**DR['twist'],'at':SWAP},arena=dict(type="random",id="skinwalker-desert-road"),winProbability=DR['winProbability'],roll=DR['roll'],outcome=DR['result'],stamps=[],arenaStamp=["Random arena","Desert road, USA"],points={"GH":1,"US":1,"JP":1,"VE":1},
 table=[["VE","Venezuela",4],["GH","Ghana",1],["JP","Japan",1],["US","USA",1]],
 approved=APPROVED,duration=DUR,fights=A,end=END,wins=W,spit=SPIT,slot=S,hits=sorted(hits),quiet=[[SWAP-.12,SWAP+.3]]+[[w-.52,w-.02] for w in W],
 survival=[[8.5,35],[16.6,28],[W[0]+.15,44],[28.0,31],[W[1]+.15,46],[36.22,18],[38.6,14],[W[2]+.15,33],[46.4,18],[48.9,9],[50.6,4],[W[3]+.15,1]],script=script,sfx=X),open('episodes/ep02/episode.json','w'),ensure_ascii=False,indent=1)
print('characters:',len('\n'.join((f"[{TAG[i]}] " if i in TAG else '')+l[0] for i,l in enumerate(L))))
for t,a,b,k in L:
    if len(t)/(b-a)>17: print('tight',t,round(len(t)/(b-a),1))
