"""Writes episodes/ep03/episode.json. Line slots are fixed; voice timings, once measured, live in episodes/ep03/voice.json."""
import json,os
APPROVED=False
DR=json.load(open('episodes/ep03/draw.json'))
A=[13,24,35,45.5];END=56;DUR=63;W=[22.0,32.9,43.3,53.4];BACK=51.0
# text, start, latest end, orange words
L=[("Who's hunting you tonight?",.12,1.75,['hunting']),("The Aswang, for the Philippines!",2.05,4.2,['Aswang,','Philippines!']),("The Christmas family is here.",4.75,6.65,['Christmas','family']),
("Home turf. His village.",7.4,9.1,['His']),("But salt burns an Aswang.",10.6,12.8,['salt','burns']),
("Befana dives. No chimney.",13.3,15.2,['chimney.']),("Legend says she sweeps every floor.",15.9,18.1,['sweeps','every']),("So he spills the salt.",18.35,19.9,['salt.']),("Swept into sunrise.",22.2,23.6,['sunrise.']),
("The Skinwalker steals a mother's voice.",24.25,26.6,["mother's"]),("The Aswang answers: tik, tik.",27.0,28.8,['tik,','tik.']),("Loud means he's far.",28.95,30.2,['far.']),("Faint means he's above you.",30.45,32.1,['above']),("Tongue first.",33.6,34.7,['Tongue']),
("Kuchisake-Onna asks. Am I pretty?",35.2,37.3,['pretty?']),("Don't answer. Throw candy.",37.9,39.6,['candy.']),("In Japan, hard candy saves lives.",39.9,42.1,['candy','saves']),("Befana's candy.",43.5,45.2,["Befana's"]),
("Krampus.",45.8,46.6,['Krampus.']),("He finds the stingray whip.",47.1,48.75,['stingray']),("The one whip an Aswang fears.",49.0,50.85,['fears.']),("And Befana kept the salt.",51.4,53.1,['kept','salt.']),("Family first.",54.0,55.2,['Family']),
("The nightmares win.",56.3,57.7,['win.']),("Comment your country.",59.6,61.4,['country.'])]
vp='episodes/ep03/voice.json';V=json.load(open(vp)) if os.path.exists(vp) else None
TAG={0:'ominous',9:'whispering',12:'whispering',18:'dramatic',21:'excited'}
script=[]
for i,(t,a,b,k) in enumerate(L):
    ws=t.split();o=dict(text=t,tag=TAG.get(i,''),hidden=i==len(L)-1)
    if V:
        src=V[i];d=src[-1][1]-src[0][0];sp=min(1.3,max(1,d/(b-a)));o['voice']=dict(a=max(0,src[0][0]-.05),b=src[-1][1]+.10,at=a,speed=round(sp,4));tm=[((s-src[0][0])/sp+a,(e-src[0][0])/sp+a) for s,e in src]
        if d/sp>b-a+.25: print('TOO LONG',t,round(d/sp,2),round(b-a,2))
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
x('ding',S['saviorLock'],.5);x('thud',S['saviorLock'],.5);x('growl',S['saviorLock']+.1,.3);x('thud',S['worldStop'],.5)
for i,t in enumerate(S['locks']): x('ding%d'%i,t,.42);x('tok',t,.4)
for t in[S['stamp'],S['arena']]+[w+.53 for w in W]: x('stamp',t+.13,.85)
x('glitch',S['end']-.2,.35);u=7
for i in range(8): x('step',u+.9+i*.27,.18+.02*i)
for i in range(6): x('swoosh',u+1.2+i*.26,.22)
x('big',u+2.75,.9);x('growl',u+2.85,.8);x('splash',u+4.0,.3);x('sting',u+4.0,.4);x('growl',u+4.1,.4)
x('whip',13-.14,.7);u=13
x('swoosh',u+.05,1);x('swoosh',u+.65,.7);x('tok',u+1.2,.3);x('swoosh',u+1.7,.5);x('thud',u+2.05,1)
for i in range(4): x('swoosh',u+2.3+i*.27,.35);x('thud',u+2.66+i*.27,.6)
for i in range(6): x('sweep',u+3.75+i*.2,.5)
x('swoosh',u+5.1,.6);x('tok',u+5.34,.9);x('thud',u+5.72,.9);x('splash',u+5.55,.6);x('growl',u+5.65,.8);x('water',u+5.6,.25)
for i in range(11): x('sweep',u+6.15+i*.19,.5)
for i in range(6): x('bone%d'%i,u+7.0+i*.28,.35)
x('growl',u+7.7,.4);x('whip',u+8.2,1);x('thud',u+8.4,.7);x('pull',u+8.5,1)
x('whip',24-.14,.7);u=24
for i in range(4): x('step',u+.15+i*.3,.24)
for i in range(3): x('whisper',u+.9+i*.6,.5)
x('growl',u+1.9,.3);x('big',u+2.75,.7)
for i in range(6): x('swoosh',u+2.8+i*.2,.3*(1-i*.12))
for tt,v in((3.0,1),(3.45,1),(3.95,.9),(4.5,.55),(5.1,.32),(5.65,.18),(6.2,.1)): x('tok',u+tt,.9*v);x('bone5',u+tt,.7*v);x('tok',u+tt+.11,.9*v);x('bone5',u+tt+.11,.7*v)
x('sting',u+6.9,.45);x('whip',u+7.55,1);x('thud',u+7.8,.7);x('sob',u+7.9,.3);x('pull',u+8.4,1);x('big',u+9.3,.5)
x('whip',35-.14,.7);u=35
for i in range(4): x('step',u+.1+i*.28,.24)
x('snip',u+.7,.35);x('swoosh',u+2.3,1.1);x('snip',u+2.5,.75);x('thud',u+2.52,.7);x('snip',u+2.75,.5);x('growl',u+2.6,.5)
for i in range(6): x('swoosh',u+3.35+i*.2,.35);x('bone%d'%i,u+3.85+i*.2,.45)
x('chime',u+4.2,.3)
for i in range(5): x('ding%d'%(5-i),u+5.0+i*.36,.22)
x('whip',u+7.3,1);x('thud',u+7.5,.7);x('pull',u+7.8,1)
x('whip',45.5-.14,.7);u=45.5
for i in range(4): x('big',u+.05+i*.3,.6)
x('chain',u+.3,.5);x('chain',u+.7,.5);x('growl',u+.3,.6);x('whip',u+1.2,1);x('thud',u+1.42,.8);x('growl',u+1.8,.7);x('rip',u+2.3,.4);x('sting',u+2.6,.5)
for h in(3.55,4.55,5.35): x('swoosh',u+h-.35,1);x('snip',u+h,.6);x('big',u+h,1);x('growl',u+h+.08,.45)
x('swoosh',u+5.5,1);x('water',u+6.1,1);x('splash',u+6.2,.6);x('splash',u+6.9,.5);x('growl',u+6.5,.5);x('sting',u+7.0,.3)
for i in range(7): x('swoosh',u+8.2+i*.2,.3)
for i in range(4): x('growl',u+8.5+i*.4,.35)
for w in W: x('gulp',w,1.1);x('tok',w+.45,.4)
x('whip',56-.14,.7);x('chime',56.4,.5);x('stamp',58.03,.8);x('stamp',59.75,.45);x('snip',61.2,.2)
for i in range(7): x('sweep',56.6+i*.7,.3)
x('swoosh',DUR-.6,.7)
hits=[[S['saviorLock'],.6]]+[[l,.6] for l in S['locks']]+[[S['stamp']+.13,.7],[S['arena']+.13,.7],[9.75,1.1],[15.05,.8],[18.72,.6],[21.4,.7],[26.75,.6],[31.8,.7],[37.5,1.3],[42.5,.7],[46.92,.8],[58.03,.7]]+[[13+2.66+i*.27,.45] for i in range(4)]+[[45.5+h,1.4] for h in(3.55,4.55,5.35)]+[[w,1.6] for w in W]+[[w+.66,.5] for w in W]
json.dump(dict(episode=3,scripted=False,seed=DR['seed'],boost=DR['boost'],savior=DR['savior'],nightmares=DR['nightmares'],events=DR['events'],twist=DR['twist'],arena=dict(type="home",id="philippine-stilt-village"),winProbability=DR['winProbability'],roll=DR['roll'],outcome=DR['result'],stamps=[["Family spawn","The Christmas family"]],arenaStamp=["Home turf","Philippine village"],points={"IT":1,"AT":1},
 table=[["VE","Venezuela",4],["AT","Austria",1],["GH","Ghana",1],["IT","Italy",1],["JP","Japan",1],["US","USA",1]],
 approved=APPROVED,duration=DUR,fights=A,end=END,wins=W,spit=BACK,back=[0],slot=S,hits=sorted(hits),quiet=[[w-.52,w-.02] for w in W],
 survival=[[7.0,60],[8.6,52],[11.0,45],[15.7,38],[W[0]+.15,54],[25.5,44],[W[1]+.15,58],[37.5,35],[W[2]+.15,50],[46.92,34],[49.05,18],[50.05,11],[51.7,6],[W[3]+.15,1]],script=script,sfx=X),open('episodes/ep03/episode.json','w'),ensure_ascii=False,indent=1)
print('characters:',len('\n'.join((f"[{TAG[i]}] " if i in TAG else '')+l[0] for i,l in enumerate(L))))
for t,a,b,k in L:
    if len(t)/(b-a)>17: print('tight',t,round(len(t)/(b-a),1))
