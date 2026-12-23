"""python3 tests/vault/build.py -> test.json (captions, voice segments, sounds) for the 20 second format test"""
import json,sys
D='tests/vault/voice/'
def words(f):
    a=json.load(open(D+f+'.json'));w=[];cur='';tag=False
    for c,s,e in zip(a['characters']+[' '],a['character_start_times_seconds']+[0],a['character_end_times_seconds']+[0]):
        if c=='[': tag=True
        if tag: tag=c!=']';continue
        if c.isspace():
            if cur: w.append((cur,t0,t1))
            cur=''
        else:
            if not cur: t0=s
            cur+=c;t1=e
    return w
# take, first word, last word, start in the video, longest it may last, caption blocks [(words, text, red word)]
SEG=[('test_take2',0,2,.2,2.15,[]),('test_take2',3,6,2.55,1.6,[]),
('test_take3',7,8,4.4,1.3,[]),('test_take3',9,9,5.8,1.05,[]),
('test_take3',12,18,7.2,2.35,[(2,'Grandma lays','') ,(2,'a whip','whip'),(3,'across the door','')]),
('funny_take3',0,2,9.62,1.42,[(3,'Every single night','')]),('funny_take3',3,6,11.08,1.9,[(1,'Mateo',''),(3,'finds it funny','funny')]),
('test_take3',24,25,13.1,.88,[(2,'The rule','rule')]),('test_take3',26,30,14.08,1.85,[(3,'If the whistle',''),(2,'sounds far','far')]),('test_take3',31,33,16.08,1.1,[(3,'he is near','near')]),
('test_take3',34,38,17.42,2.4,[(3,'Tonight it sounds',''),(2,'very far','far')])]
caps=[];segs=[]
for f,a,b,at,mx,cb in SEG:
    w=words(f)[a:b+1];d=w[-1][2]-w[0][1];sp=max(1,d/mx);segs.append(dict(file=f,a=round(max(0,w[0][1]-.05),3),b=round(w[-1][2]+.1,3),at=at,speed=round(sp,3)));i=0
    print(f"{at:5.2f}-{at+d/sp:5.2f} x{sp:.2f}",' '.join(x[0] for x in w))
    for n,t,k in cb: caps.append(dict(s=round(at+(w[i][1]-w[0][1])/sp,3),e=round(at+(w[i+n-1][2]-w[0][1])/sp,3),text=t,key=k));i+=n
    if a==0 and f=='test_take2': esc=round(at+(w[2][1]-w[0][1])/sp,3)
json.dump(dict(marks=dict(escaped=esc),caps=caps,segments=segs),open('tests/vault/test.json','w'),indent=1);print('escaped at',esc)
