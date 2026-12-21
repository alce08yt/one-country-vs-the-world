import json
# (words with source time) -> placed on the timeline with a per-line offset
L=[(0.0,"El Silbón, for Venezuela! Against four nightmares.",[(.08,.32),(.4,1.12),(1.28,1.44),(1.52,2.56),(2.8,3.92),(4.12,4.32),(4.48,5.36)],["Silbón,","Venezuela!","nightmares."]),
(-.19,"Kuchisake-Onna raises her scissors.",[(5.92,7.04),(7.2,7.6),(7.68,7.76),(7.92,8.48)],["scissors."]),
(-.45,"Am I pretty?",[(9.04,9.2),(9.28,9.44),(9.6,10.08)],["pretty?"]),
(-.63,"Never answer her directly.",[(10.56,10.88),(10.96,11.36),(11.44,11.52),(11.6,12.44)],["Never"]),
(.11,"He whistled.",[(12.72,12.88),(13.04,13.84)],["whistled."]),
(.63,"The sack answered.",[(14.16,14.32),(14.4,14.72),(14.88,15.7)],["sack"])]
script=[]
for off,t,w,k in L:
    ws=t.split(); assert len(ws)==len(w)
    script.append(dict(text=t,offset=off,src=[max(0,w[0][0]-.06),w[-1][1]+.12],words=[dict(w=a,s=round(b[0]+off,3),e=round(b[1]+off,3),key=a in k) for a,b in zip(ws,w)]))
ep=dict(episode=1,scripted=True,seed=None,savior="el-silbon",nightmares=["kuchisake-onna","la-llorona","krampus","befana"],events=["FAMILY_SPAWN"],
 arena=dict(type="home",id="venezuelan-plains"),duration=17,
 slot=dict(saviorLock=.55,worldStart=2.35,locks=[2.85,3.25,3.65,4.05],stamp=4.3,arena=4.85,end=5.45),
 fight=dict(enter=5.5,snip=7.6,ask=8.55,whistle=11.75,open=13.1,gulp=14.5,left=15.3),
 survival=[[0,60],[2.85,55],[3.25,45],[3.65,35],[4.05,20],[14.9,30]],script=script)
json.dump(ep,open('episodes/ep01/episode.json','w'),ensure_ascii=False,indent=1)
