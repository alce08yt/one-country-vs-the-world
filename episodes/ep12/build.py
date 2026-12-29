"""Writes episodes/ep12/episode.json. Line slots are fixed; voice timings, once measured, live in episodes/ep12/voice.json."""
import json,os
APPROVED=True
DR=json.load(open('episodes/ep12/draw.json'))
A=[11,21,31,41.2];END=56.4;DUR=63;W=[19.2,29.2,39.4,54.2]
# text, start, latest end, orange words
L=[("Who's hunting you tonight?",.12,1.7,['hunting']),("Aswang, for the Philippines!",1.8,3.6,['Aswang,','Philippines!']),("Wait. Aswang again?",3.95,5.6,['again?']),
("Not his land. Not his rules.",6.1,7.9,['land.','rules.']),("Every train here goes to dawn.",8.2,10.2,['train','dawn.']),
("Anansi owns every story.",11.3,13.0,['every']),("Except this one.",13.4,14.7,['Except']),("The ending? It's on the train.",15.6,17.7,['ending?','train.']),("To be continued.",19.5,20.7,['continued.']),
("Her station. Her speed.",21.1,22.6,['speed.']),("On the ground, nobody beats Teke Teke.",23.0,25.3,['ground,']),("But an aswang's tongue slips through roofs.",25.55,28.1,['tongue','roofs.']),("Window seat.",29.5,30.5,['Window']),
("Skinwalkers steal faces.",31.2,32.9,['steal','faces.']),("Which Aswang is real?",33.3,34.8,['real?']),("In aswang eyes, you're upside down.",35.1,37.4,['eyes,','upside','down.']),("Right side up? Fake.",37.55,38.85,['Fake.']),("Nice try.",39.6,40.6,['try.']),
("Then someone gets off.",41.6,43.0,['off.']),("Upside down. He's real.",43.2,44.8,['real.']),("Same wings. Same tongue.",45.0,46.9,['wings.','tongue.']),("And dawn burns them both.",47.2,48.9,['dawn','both.']),("Throw him in, he walks right out.",49.4,51.5,['in,','out.']),("Forever.",52.5,53.4,['Forever.']),("Who's the original?",54.7,56.0,['original?']),
("Train or platform?",56.9,58.4,['Train','platform?']),("Comment your country.",59.6,61.3,['country.'])]
vp='episodes/ep12/voice.json';V=json.load(open(vp)) if os.path.exists(vp) else None
TG={"Who's h":'ominous','Forever':'whispering'}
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
for i in range(5): x('step',u+.1+i*.3,.4);x('tok',u+.05+i*.26,.3)
flap(u,u+1.3);x('growl',u+.6,.3);x('thud',u+1.35,.9)
for i in range(6): x('click',u+2.35+i*.1,.8)
x('ding',u+2.95,.4);bell(u+2.95,u+5);x('horn',u+3.3,.7);x('train',u+3.5,1.1)
# 1
x('whip',11-.14,.7);u=11
x('swoosh',u+.2,.6);x('thud',u+.72,.8)
for i in range(3): x('swoosh',u+1.15+i*.28,.6);x('twang',u+1.35+i*.28,.6)
x('whisper',u+2.5,.8);x('whisper',u+3.3,.7);x('ding2',u+2.95,.4);x('ding0',u+3.1,.4)
for i in range(3): x('sweep',u+3.9+i*.14,.6)
bell(u+3.95,u+5);x('horn',u+3.75,.5);x('train',u+3.85,.8);x('sizzle',u+4.6,.35);x('chime',u+5.15,.35);x('swoosh',u+5.2,.4)
for i in range(5): x('tok',u+5.9+i*.1,.4)
x('swoosh',u+6.5,.9);x('thud',u+7.05,.7);x('tok',u+8.17,1);x('horn',u+8.7,.35);x('train',u+8.6,.8)
# 2
x('whip',21-.14,.7);u=21
for a in(.0,.7,1.35): x('swoosh',u+a,1.1);[x('tok',u+a+i*.07,.4) for i in range(5)]
x('snip',u+1.72,1);x('swoosh',u+1.75,.8);flap(u+1.8,u+2.7,.45);x('thud',u+2.75,.7)
for i in range(3): x('swoosh',u+2.55+i*.6,.7)
for i in range(16): x('tok',u+2.55+i*.11,.32)
x('growl',u+4.4,.4);x('slurp',u+4.8,.7);x('slurp',u+5.2,.6);x('snip',u+5.62,.3);x('twang',u+5.64,.7);bell(u+4.35,u+5.5);x('train',u+4.35,.7);x('sizzle',u+5.1,.3)
x('swoosh',u+6.0,.7);x('pull',u+7.0,.8);x('thud',u+7.65,.8);x('tok',u+8.17,1);x('horn',u+8.95,.3);x('train',u+8.85,.7)
# 3
x('whip',31-.14,.7);u=31
for i in range(4): x('step',u+.1+i*.28,.5)
x('growl',u+.5,.6);x('rip',u+1.15,.5);x('swoosh',u+1.5,.9);x('sting',u+1.6,.5);flap(u+1.7,u+2.3)
x('swoosh',u+2.35,1);x('swoosh',u+3.0,1);x('ding1',u+2.4,.4);x('slurp',u+3.55,.6);x('snip',u+3.76,.7);x('thud',u+3.76,1)
x('swoosh',u+4.1,.6);x('chime',u+4.3,.35);x('stamp',u+5.6,.6);x('swoosh',u+6.35,.6);x('stamp',u+6.78,.8);x('glitch',u+6.75,.4);bell(u+6.2,u+7.3);x('train',u+6.3,.7)
x('swoosh',u+7.2,.9);x('slurp',u+7.42,.6);x('twang',u+7.58,.7);x('pull',u+7.7,.8);x('tok',u+8.37,1);x('horn',u+8.9,.3);x('train',u+8.8,.7)
# boss
x('whip',41.2-.14,.7);u=41.2
x('train',u-.1,.6);x('sizzle',u+.3,.35);x('chime',u+.85,.3);x('sting',u+1.2,.8)
for i in range(4): x('step',u+1.3+i*.2,.6)
x('swoosh',u+1.95,.6);x('stamp',u+2.55,.6);x('stamp',u+2.75,.6);flap(u+3.4,u+4.3,.6);x('growl',u+3.4,.7);x('slurp',u+4.3,.8);x('snip',u+4.6,.6);x('twang',u+4.62,.9)
for i in range(4): x('twang',u+5.0+i*.7,.3)
x('chime',u+5.5,.4);x('fire',u+5.8,.8);x('sizzle',u+5.9,1);x('sizzle',u+6.9,.9);x('fire',u+6.8,.7)
for i,(a,b) in enumerate(zip([8.1,9.7,10.9,11.75,12.3,12.72],[9.7,10.9,11.75,12.3,12.72,13.0])):
    q=b-a;x('slurp',u+a,.5);x('swoosh',u+a+q*.16,.8);x('thud',u+a+q*.44,.8);x('ding%d'%(5-i),u+a+q*.5,.4)
    if i<4: [x('step',u+a+q*(.6+.1*j),.45) for j in range(4)]
x('glitch',u+11.7,.6);x('glitch',u+12.5,.8);x('tok',W[3]-.03,1.1);x('sting',W[3]+.05,.6);x('horn',W[3]+.5,.5)
for i in range(4): x('twang',W[3]+.4+i*.5,.4)
for w in W[:3]: x('gulp',w,.7);x('chime',w+.02,.35)
x('whip',END-.14,.7);x('chime',END+.4,.45);x('stamp',END+.73,.6);bell(END+1.6,END+5.8,.07)
for i in range(6): x('twang',END+.9+i*.8,.16)
x('swoosh',DUR-.6,.7)
hits=[[S['saviorLock'],.6]]+[[l,.6] for l in S['locks']]+[[S['stamp']+.13,.9],[S['arena']+.13,.7],[7.25,.6],[9.6,.9],[11.72,.7],[12.35,.5],[12.63,.5],[12.91,.5],[22.75,1.1],[23.75,.6],[26.64,.6],[32.55,.8],[34.76,1.2],[37.78,.7],[38.58,.7],[42.0,.8],[43.75,.5],[43.95,.5],[45.8,1.1],[47.0,.7]]+[[41.2+a,.8] for a in(8.8,10.23,11.27,12.0,12.5)]+[[END+.73,.5]]+[[w,1.6] for w in W]+[[w+.66,.5] for w in W]
json.dump(dict(episode=12,scripted=False,seed=DR['seed'],boost=DR['boost'],savior=DR['savior'],nightmares=DR['nightmares'],events=DR['events'],twist=DR['twist'],arena=dict(type="random",id="teke-teke-station"),winProbability=DR['winProbability'],roll=DR['roll'],outcome=DR['result'],stamps=[["Mirror match","Aswang vs Aswang"]],arenaStamp=["Random arena","Teke Teke's station"],points={"PH":2},
 table=[["VE","Venezuela",17],["IT","Italy",4],["PH","Philippines",2],["AT GH JP US","",1]],
 approved=APPROVED,duration=DUR,fights=A,end=END,wins=W,slot=S,hits=sorted(hits),quiet=[[w-.52,w-.03] for w in W],
 survival=[[S['end'],35],[9.2,41],[12.4,36],[14.6,42],[17.6,48],[W[0]+.15,58],[22.75,44],[24.4,50],[26.9,57],[W[1]+.15,66],[32.6,51],[34.8,33],[37.0,41],[W[2]+.15,56],[42.4,38],[43.9,29],[45.8,20],[47.2,11],[48.4,6],[51.0,4],[52.6,2],[W[3],50]],script=script,sfx=X),open('episodes/ep12/episode.json','w'),ensure_ascii=False,indent=1)
print('characters:',len('\n'.join((f"[{TAG[i]}] " if i in TAG else '')+l[0] for i,l in enumerate(L))))
for t,a,e,k in L:
    if len(t)/(e-a)>17: print('tight',t,round(len(t)/(e-a),1))
