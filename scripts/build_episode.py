import json
# (words with source time) -> placed on the timeline with a per-line offset
L=[(0.0,"El Silbón, for Venezuela! Against four nightmares.",[(.08,.32),(.4,1.12),(1.28,1.44),(1.52,2.56),(2.8,3.92),(4.12,4.32),(4.48,5.36)],["Silbón,","Venezuela!","nightmares."]),
(.31,"Kuchisake-Onna raises her scissors.",[(5.92,7.04),(7.2,7.6),(7.68,7.76),(7.92,8.48)],["scissors."]),
(.02,"Am I pretty?",[(9.04,9.2),(9.28,9.44),(9.6,10.08)],["pretty?"]),
(-.08,"Never answer her directly.",[(10.56,10.88),(10.96,11.36),(11.44,11.52),(11.6,12.44)],["Never"]),
(.55,"He whistled.",[(12.72,12.88),(13.04,13.84)],["whistled."]),
(1.1,"The sack answered.",[(14.16,14.32),(14.4,14.72),(14.88,15.7)],["sack"])]
script=[]
for off,t,w,k in L:
    ws=t.split(); assert len(ws)==len(w)
    script.append(dict(text=t,offset=off,src=[max(0,w[0][0]-.06),w[-1][1]+.12],words=[dict(w=a,s=round(b[0]+off,3),e=round(b[1]+off,3),key=a in k) for a,b in zip(ws,w)]))
ep=dict(episode=1,scripted=True,seed=None,savior="el-silbon",nightmares=["kuchisake-onna","la-llorona","krampus","befana"],events=["FAMILY_SPAWN"],
 arena=dict(type="home",id="venezuelan-plains"),duration=17.5,hook="Who's hunting you tonight?",
 slot=dict(saviorLock=1.25,worldStop=2.7,locks=[2.95,3.4,3.85,4.3],stamp=4.8,arena=5.42,end=6.1),
 fight=dict(enter=6.2,raise_=7.75,snip=8.55,whistle=12.05,step=13.0,open=14.0,gulp=15.0,done=15.42,left=15.95),
 survival=[[6.1,60],[6.7,52],[7.6,44],[8.55,35],[15.6,50]],script=script)
json.dump(ep,open('episodes/ep01/episode.json','w'),ensure_ascii=False,indent=1)
