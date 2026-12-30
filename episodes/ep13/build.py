"""Writes episodes/ep13/episode.json. Line slots are fixed; voice timings, once measured, live in episodes/ep13/voice.json."""
import json,os
APPROVED=True
DR=json.load(open('episodes/ep13/draw.json'))
A=[11,21,31,41.2];END=56.4;DUR=63;W=[19.2,29.2,39.4,54.2];TEAR=2.55;B=A[3]+2.95
RP=[1.45,2.05,2.55,2.95,3.3];RQ=[8.55,8.88,9.13,9.33,9.5,9.64,9.76,9.87,9.96]  # the masks come off, same times as in src/ep13.tsx
# text, start, latest end, orange words
L=[("Who's hunting you tonight?",.12,1.7,['hunting']),("Skinwalker, for the USA!",1.8,3.6,['Skinwalker,','USA!']),("Against himself.",3.95,5.4,['himself.']),
("His desert. His rules.",6.1,7.8,['desert.','rules.']),("Out here, names burn.",8.4,10.2,['names','burn.']),
("Kitsune has a thousand tricks.",11.25,13.2,['thousand']),("Which kid is real?",13.5,14.8,['real?']),("Foxes fool eyes. Never mirrors.",15.2,17.4,['eyes.','mirrors.']),("Nice face. He'll keep it.",19.35,20.85,['keep']),
("When a Banshee screams, somebody dies.",21.2,23.8,['screams,','dies.']),("She never kills. She only warns.",24.1,26.1,['never','warns.']),("But he steals voices.",26.3,27.5,['voices.']),("Now it screams for her.",27.6,28.95,['her.']),
("Krampus brought chains.",31.2,32.8,['chains.']),("But he only takes naughty children.",33.1,35.3,['naughty']),("So Skinwalker wears a good one.",35.55,37.7,['wears','good']),("Naughty.",39.65,40.5,['Naughty.']),
("He wins! Comment your...",41.35,42.95,['wins!']),("That wasn't my voice.",43.0,44.4,["wasn't"]),("Something stole it.",44.55,45.75,['stole']),("Rip off the mask. Another mask.",45.9,48.0,['mask.']),("Only his true name burns him.",48.2,49.9,['true','name']),("But they share it.",50.0,51.2,['share']),("Say it, and both burn.",51.3,52.65,['both','burn.']),("Forever.",52.85,53.55,['Forever.']),("Who's the original?",54.7,56.0,['original?']),
("Porch or road?",56.9,58.4,['Porch','road?']),("Comment your country.",59.6,61.3,['country.'])]
vp='episodes/ep13/voice.json';V=json.load(open(vp)) if os.path.exists(vp) else None
TG={"Who's h":'ominous',"That wasn":'whispering'}
TAG={i:g for i,l in enumerate(L) for q,g in TG.items() if l[0].startswith(q)}
script=[]
for i,(t,a,b,k) in enumerate(L):
    ws=t.split();o=dict(text=t,tag=TAG.get(i,''),hidden=i>=len(L)-2 or t.startswith('He wins'))
    if V:
        src=V[i];d=src[-1][1]-src[0][0];sp=min(1.3,max(1,d/(b-a)));o['voice']=dict(a=max(0,src[0][0]-.05),b=src[-1][1]+.10,at=a,speed=round(sp,4));tm=[((s-src[0][0])/sp+a,(e-src[0][0])/sp+a) for s,e in src]
        if t.startswith('He wins'): o['voice'].update(b=round(src[0][0]+1.2*sp,3))  # the stolen voice stops when the fake end card freezes
        if d/sp>b-a+.05: print('TOO LONG',t,round(d/sp,2),round(b-a,2))
    else:
        n=[len(w)+2 for w in ws];d=min(b-a,sum(n)*.062);c=0;tm=[]
        for x in n: tm.append((a+d*c/sum(n),a+d*(c+x-.6)/sum(n)));c+=x
    o['words']=[dict(w=w,s=round(s,3),e=round(e,3),key=w in k) for w,(s,e) in zip(ws,tm)];script.append(o)
# test in progress (episodes 11 to 14): shorter slot and setup, see automation/learnings.md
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
x('sting',S['stamp']+.1,.5);x('glitch',S['stamp']+.3,.3);x('glitch',S['end']-.2,.35)
bell=lambda a,b,v=.16:[x('ding%d'%(i%2*3),a+i*.24,v) for i in range(int((b-a)/.24))]
flap=lambda a,b,v=.3:[x('sweep',a+i*.17,v) for i in range(int((b-a)/.17))]
# setup
u=5.9
for i in range(6): x('step',u+.1+i*.27,.4)
x('growl',u+.6,.35);x('chain',u+.9,.4);x('twang',u+1.2,.25);x('swoosh',u+2.05,.7);x('sting',u+2.2,.4);x('whisper',u+2.5,.7);x('swoosh',u+3.1,.6);x('fire',u+3.55,1.2);x('sizzle',u+3.65,.6);x('thud',u+3.6,.6)
# 1
x('whip',11-.14,.7);u=11
x('swoosh',u+.1,.6);x('chime',u+.5,.25)
for i in range(3): x('fire',u+1.1+i*.34,.7);x('swoosh',u+1.15+i*.34,.5);x('thud',u+1.57+i*.34,.6)
x('swoosh',u+2.4,.9);x('ding2',u+2.5,.4);x('ding0',u+2.95,.35);x('tok',u+4.58,1);x('ding1',u+4.62,.6);x('swoosh',u+4.7,.6);x('stamp',u+5.15,.5);x('chime',u+5.3,.4);x('sting',u+5.95,.6);x('swoosh',u+6.55,.9)
x('whisper',u+6.9,1);x('growl',u+6.9,.6);x('fire',u+7.2,1.2);x('sizzle',u+7.0,.9);x('swoosh',u+8.25,.6);x('tok',u+8.7,.8);x('ding3',u+8.7,.4)
# 2
x('whip',21-.14,.7);u=21
x('swoosh',u+.1,.7);x('sob',u+.4,.35);x('scream',u+1.5,1.0);x('glitch',u+1.7,.2)
for i in range(4): x('thud',u+1.6+i*.42,.4)
for i in range(3): x('tok',u+4.0+i*.35,.35)
x('slurp',u+5.2,.9);x('slurp',u+5.6,.9);x('gulp',u+6.05,.8);x('scream',u+6.33,.85);x('growl',u+6.33,.5)
x('whisper',u+7.0,.9);x('fire',u+7.3,1.2);x('sizzle',u+7.1,.9);x('swoosh',u+8.25,.6);x('tok',u+8.7,.8);x('ding3',u+8.7,.4)
# 3
x('whip',31-.14,.7);u=31
for i in range(4): x('big',u+.05+i*.28,.6);x('chain',u+.4+i*.32,.5);x('swoosh',u+.5+i*.3,.3)
x('whip',u+1.65,1);x('chain',u+1.88,.9);x('thud',u+1.9,.9);x('chain',u+2.4,.5);x('growl',u+2.3,.6);x('thud',u+3.0,.7);x('growl',u+3.9,.4);x('chain',u+4.0,.3)
x('swoosh',u+4.7,.8);x('chime',u+4.8,.6);x('swoosh',u+5.35,.6);x('stamp',u+6.0,.9);x('ding0',u+6.05,.5);x('chain',u+6.65,.9);x('thud',u+6.98,.8);x('rip',u+7.05,.8);x('sting',u+7.12,.5)
x('growl',u+7.2,.7);x('whisper',u+7.2,.8);x('fire',u+7.5,1.2);x('sizzle',u+7.4,.9);x('swoosh',u+8.45,.6);x('tok',u+8.9,.8);x('ding3',u+8.9,.4)
# boss: the fake end card, then the second one
x('whip',41.2-.14,.6);u=41.2
x('chime',u+.05,.6);x('stamp',u+.63,.7);x('stamp',u+.8,.35);x('glitch',u+1.35,.7);x('whisper',u+1.45,.8);x('rip',u+1.95,.6);x('crunch',u+1.97,.6);x('crunch',u+2.15,.4);x('rip',u+2.5,1);x('rip',u+2.6,.8);x('sting',u+2.6,.8);x('big',u+2.65,1);u=B
for i in range(4): x('step',u+.2+i*.2,.6)
x('growl',u+.3,.6)
for q in RP: x('rip',q+u,.8);x('thud',q+u,.6);x('swoosh',q+u-.2,.6)
x('swoosh',u+3.9,.5);x('whisper',u+4.4,.9);x('stamp',u+4.5,.5);x('growl',u+6.2,.9);x('whisper',u+6.2,.9);x('fire',u+6.72,1.4);x('sizzle',u+6.75,1);x('fire',u+7.3,1.1);x('thud',u+7.95,1);x('sizzle',u+8.05,.8)
for i,q in enumerate(RQ): x('rip',q+u,.6);x('thud',q+u,.5);x('ding%d'%(6-min(i,6)),q+u,.3)
x('glitch',u+9.1,.6);x('glitch',u+9.6,.8);x('tok',W[3]-.03,1.1);x('sting',W[3]+.05,.6);x('growl',W[3]+.6,.4)
for i in range(4): x('rip',W[3]+.7+i*.0,.12)
for w in W[:3]: x('gulp',w,.7);x('fire',w-.02,1);x('chime',w+.02,.35)
x('whip',END-.14,.7);x('chime',END+.4,.45);x('stamp',END+.73,.6)
for i in range(3): x('whisper',END+1.2+i*1.21,.45)
x('swoosh',DUR-.6,.7)
hits=[[S['saviorLock'],.6]]+[[l,.6] for l in S['locks']]+[[S['stamp']+.13,.9],[S['arena']+.13,.7],[9.5,1.0],[12.57,.6],[12.91,.6],[13.25,.7],[13.45,.5],[15.6,.5],[16.95,.6],[17.6,.6]]+[[21+a,.75] for a in(1.6,1.88,2.16,2.44,2.72,3.0,3.28)]+[[27.4,.8],[27.68,.7],[27.96,.6],[32.88,1.2],[34.0,.8],[35.75,.5],[37.0,.9],[37.98,.8],[38.1,.6],[41.88,.6],[43.15,.8],[43.75,1.5]]+[[round(B+q,3),.7] for q in RP]+[[B+6.75,1.2],[B+7.95,.8]]+[[round(B+q,3),.6] for q in RQ[:6]]+[[END+.73,.5]]+[[w,1.6] for w in W]+[[w+.66,.5] for w in W]
json.dump(dict(episode=13,scripted=False,seed=DR['seed'],boost=DR['boost'],savior=DR['savior'],nightmares=DR['nightmares'],events=DR['events'],twist=dict(DR['twist'],at=A[3],until=round(A[3]+TEAR+.45,3)),arena=dict(type="home",id="desert-road"),winProbability=DR['winProbability'],roll=DR['roll'],outcome=DR['result'],stamps=[["Mirror match","Skinwalker x2"]],arenaStamp=["Home turf","Desert road, USA"],points={"US":2},
 table=[["VE","Venezuela",17],["IT","Italy",4],["US","USA",3],["PH","Philippines",2],["AT GH JP","",1]],
 approved=APPROVED,duration=DUR,fights=A,end=END,wins=W,slot=S,hits=sorted(hits),quiet=[[w-.52,w-.03] for w in W]+[[42.6,42.68]],
 survival=[[S['end'],60],[9.6,64],[12.57,57],[13.5,50],[16.3,58],[W[0]+.15,70],[22.6,56],[23.6,47],[27.2,58],[W[1]+.15,72],[32.88,49],[34.0,36],[35.9,45],[37.1,54],[W[2]+.15,71],[44.2,40],[46.2,31],[47.1,24],[48.8,17],[50.95,6],[51.7,3],[52.4,9],[53.4,4],[W[3],50]],script=script,sfx=X),open('episodes/ep13/episode.json','w'),ensure_ascii=False,indent=1)
print('characters:',len('\n'.join((f"[{TAG[i]}] " if i in TAG else '')+l[0] for i,l in enumerate(L))))
for t,a,e,k in L:
    if len(t)/(e-a)>17: print('tight',t,round(len(t)/(e-a),1))
