"""Writes episodes/ep04/episode.json. Line slots are fixed; voice timings, once measured, live in episodes/ep04/voice.json."""
import json,os
APPROVED=True
DR=json.load(open('episodes/ep04/draw.json'))
A=[13,23.4,33,42.6];END=56.4;DUR=63;W=[21.6,31.3,40.9,54.2];TEAR=2.55;B=A[3]+2.95
# text, start, latest end, orange words
L=[("Who's hunting you tonight?",.12,1.75,['hunting']),("Befana, for Italy!",2.05,3.9,['Befana,','Italy!']),("Krampus is family.",4.75,6.4,['family.']),
("Not her land. Not her rules.",7.3,9.4,['land.','rules.']),("She only came to sweep.",10.7,12.6,['sweep.']),
("Teke, teke, teke.",13.15,14.75,['Teke,','teke,','teke.']),("That sound is her hands.",14.95,16.6,['hands.']),("She can't climb. Befana flies.",16.9,19.1,['climb.','flies.']),("In Italy, Befana brings stockings.",19.35,21.4,['stockings.']),("Finally. Legs.",21.9,23.36,['Legs.']),
("Am I pretty?",24.3,25.3,['pretty?']),("Say yes, she cuts. Say no, she cuts.",25.45,28.05,['yes,','no,']),("Befana says: so-so.",28.15,30.1,['so-so.']),("Rude. But it works.",31.6,32.95,['Rude.']),
("Cousin Krampus brought chains.",33.4,35.3,['chains.']),("December fifth is his night.",35.5,37.2,['December','fifth']),("But he hates bright light.",37.4,39.1,['bright','light.']),("Happy holidays, cousin.",41.35,42.75,['cousin.']),
("Befana wins! Comment...",42.85,44.3,['wins!']),("Wait. Who's whistling?",44.4,45.9,['whistling?']),("In episode one, he beat her.",46.0,47.8,['beat']),("Now his sack wants her.",47.9,49.45,['sack']),("But he must count every bone.",49.5,51.2,['count','every']),("So she keeps sweeping.",51.35,52.6,['sweeping.']),("Coal in the mouth.",52.75,53.75,['Coal']),("No more whistle.",54.6,55.8,['whistle.']),
("Comment your country.",59.1,60.9,['country.'])]
vp='episodes/ep04/voice.json';V=json.load(open(vp)) if os.path.exists(vp) else None
TG={'Who\'s h':'ominous','Am I':'whispering','Wait.':'whispering','No more':'excited'}
TAG={i:g for i,l in enumerate(L) for q,g in TG.items() if l[0].startswith(q)}
script=[]
for i,(t,a,b,k) in enumerate(L):
    ws=t.split();o=dict(text=t,tag=TAG.get(i,''),hidden=i==len(L)-1 or t.startswith('Befana wins'))
    if V:
        src=V[i];d=src[-1][1]-src[0][0];sp=min(1.3,max(1,d/(b-a)));o['voice']=dict(a=max(0,src[0][0]-.05),b=src[-1][1]+.10,at=a,speed=round(sp,4));tm=[((s-src[0][0])/sp+a,(e-src[0][0])/sp+a) for s,e in src]
        if t.startswith('Befana wins'): o['voice'].update(b=round(src[0][0]+1.13*sp,3))  # the record stops mid-word when the fake end card freezes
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
x('ding',S['saviorLock'],.5);x('thud',S['saviorLock'],.5);x('chime',S['saviorLock']+.1,.3);x('thud',S['worldStop'],.5)
for i,t in enumerate(S['locks']): x('ding%d'%i,t,.42);x('tok',t,.4)
for t in[S['stamp'],S['arena']]+[w+.53 for w in W]: x('stamp',t+.13,.85)
x('glitch',S['end']-.2,.35);u=7
for i in range(8): x('step',u+.8+i*.26,.18+.02*i)
for i in range(6): x('ding%d'%(i%2*3),u+1.1+i*.35,.12)
for i in range(4): x('tok',u+1.3+i*.3,.3)
x('growl',u+2.2,.35);x('big',u+3.05,.9);x('splash',u+3.05,.7);x('sting',u+3.05,.3)
for i in range(8): x('sweep',u+4.0+i*.24,.45)
x('whip',13-.14,.7);u=13
for i in range(6): x('tok',u+.2+i*.23,.7);x('step',u+.31+i*.23,.5)
x('growl',u+1.7,.35);x('swoosh',u+2.7,1);x('snip',u+2.97,.9);x('thud',u+3.0,.8);x('crunch',u+3.05,.6);x('splash',u+3.05,.5);x('swoosh',u+2.75,.8);x('tok',u+3.7,.5)
for i in range(5): x('step',u+3.9+i*.4,.4);x('swoosh',u+3.55+i*.4,.18)
x('swoosh',u+6.2,.6);x('thud',u+6.95,.7);x('chime',u+7.05,.5);x('ding2',u+7.6,.2);x('ding0',u+7.8,.2)
for i in range(8): x('step',u+9.3+i*.224-.1,.35)
x('chime',u+8.7,.6)
x('whip',23.4-.14,.7);u=23.4
for i in range(4): x('step',u+.1+i*.28,.24)
x('snip',u+.8,.35);x('swoosh',u+2.75,.8);x('snip',u+3.0,.9);x('rip',u+3.02,.4);x('swoosh',u+3.75,.8);x('snip',u+4.0,.9);x('rip',u+4.02,.4)
x('gulp',u+4.65,.35);x('twang',u+4.75,.35);x('ding4',u+5.3,.25);x('ding6',u+5.6,.25);x('ding4',u+5.9,.25)
x('swoosh',u+6.1,.5);x('water',u+6.2,.4);x('pull',u+7.4,1);x('snip',u+8.3,.4);x('tok',u+8.35,.7)
x('whip',33-.14,.7);u=33
for i in range(4): x('big',u+.05+i*.3,.6)
for i in range(4): x('chain',u+.5+i*.35,.5);x('swoosh',u+.6+i*.33,.3)
x('whip',u+1.85,1);x('chain',u+2.05,.9);x('thud',u+2.07,.9);x('chain',u+2.7,.5);x('growl',u+2.4,.6)
for i in range(13): x('ding%d'%(i%2*2),u+3.3+i*.35,.3 if i<4 else .17)
x('tok',u+4.0,.5);x('horn',u+4.75,.5);x('train',u+5.05,1.0);x('growl',u+5.15,.7);x('chain',u+5.45,.8)
x('swoosh',u+6.0,.5);x('pull',u+7.4,1);x('ding5',u+8.35,.4)
x('whip',42.6-.14,.6);u=42.6
x('chime',u+.05,.6);x('stamp',u+.68,.6);x('stamp',u+.8,.35);x('glitch',u+1.35,.6);x('far',u+1.42,.75)
x('rip',u+1.95,.6);x('crunch',u+1.97,.6);x('crunch',u+2.15,.4);x('rip',u+2.5,1);x('rip',u+2.6,.8);x('sting',u+2.6,.8);x('big',u+2.65,1);u=B
x('growl',u+.2,.6);x('whistle',u+.95,1.0);x('swoosh',u+1.1,.8);x('water',u+1.0,.5)
x('water',u+2.3,.9);x('swoosh',u+2.4,.7);x('growl',u+2.5,.4)
for i in range(4): x('sweep',u+2.5+i*.25,.4)
x('thud',u+3.7,.9)
for i in range(6): x('bone%d'%i,u+3.8+i*.07,.6)
for i in range(3): x('bone%d'%(i+1),u+4.35+i*.2,.6)
for s,c in((5.05,(5.65,5.87)),(5.95,(6.5,6.72,6.94))):
    for i in range(3): x('sweep',u+s+i*.16,.7);x('bone%d'%(5-i),u+s+.1+i*.1,.4)
    for i,q in enumerate(c): x('bone%d'%(i+1),u+q,.6)
x('swoosh',u+7.0,.9);x('gulp',u+7.41,.6);x('tok',u+7.41,1);x('muffled',u+7.5,.0);x('swoosh',u+7.6,.5);x('pull',u+8.1,1);x('muffled',u+9.5,.45)
for w in W: x('gulp',w,1.1);x('tok',w+.45,.4)
x('whip',END-.14,.7);x('chime',END+.4,.5);x('stamp',END+2.6,.45);x('muffled',END+2.1,.35)
for i in range(7): x('sweep',END+.5+i*.8,.22)
x('swoosh',DUR-.6,.7)
b=lambda h:round(B+h,3)
hits=[[S['saviorLock'],.6]]+[[l,.6] for l in S['locks']]+[[S['stamp']+.13,.7],[S['arena']+.13,.7],[10.05,1.1],[16.0,1.2],[19.95,.5],[26.4,.8],[27.4,.8],[35.05,1.2],[38.4,.6],[38.8,.6],[39.2,.6],[43.28,.6],[42.6+1.95,.8],[42.6+TEAR,1.5],[b(1.0),.8],[b(1.45),.6],[b(3.7),1.1],[b(7.41),1.0],[END+2.6,.4]]+[[w,1.6] for w in W]+[[w+.66,.5] for w in W]
json.dump(dict(episode=4,scripted=False,seed=DR['seed'],boost=DR['boost'],savior=DR['savior'],nightmares=DR['nightmares'],events=DR['events'],twist=dict(DR['twist'],at=A[3],until=round(A[3]+TEAR+.45,3)),arena=dict(type="random",id="japanese-snow-station"),winProbability=DR['winProbability'],roll=DR['roll'],outcome=DR['result'],stamps=[["Family spawn","Krampus vs Befana"]],arenaStamp=["Random arena","Japanese station"],points={"IT":3},
 table=[["IT","Italy",4],["VE","Venezuela",4],["AT","Austria",1],["GH","Ghana",1],["JP","Japan",1],["US","USA",1]],
 approved=APPROVED,duration=DUR,fights=A,end=END,wins=W,slot=S,hits=sorted(hits),quiet=[[w-.52,w-.02] for w in W]+[[43.98,44.06]],
 survival=[[7.0,35],[16.0,27],[W[0]+.15,46],[24.5,40],[27.5,31],[W[1]+.15,49],[35.05,25],[W[2]+.15,41],[42.9,41],[46.0,19],[47.0,11],[48.2,4],[b(3.7),9],[W[3]+.15,88]],script=script,sfx=X),open('episodes/ep04/episode.json','w'),ensure_ascii=False,indent=1)
print('characters:',len('\n'.join((f"[{TAG[i]}] " if i in TAG else '')+l[0] for i,l in enumerate(L))))
for t,a,e,k in L:
    if len(t)/(e-a)>17: print('tight',t,round(len(t)/(e-a),1))
