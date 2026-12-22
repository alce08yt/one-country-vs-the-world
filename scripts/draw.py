"""Seeded draw, from episode 2 on: python3 scripts/draw.py <episode> <YYYY-MM-DD> [boosted country]"""
import json,random,sys
from collections import Counter
from fractions import Fraction as F
def weights(R,boost=None):
    w={r['id']:F(r['spawn']) for r in R}
    if boost and boost!='Venezuela':
        b=[r for r in R if boost.lower() in r['country'].lower()]
        assert b,'country not in roster'
        ids={r['id'] for r in b}; pool=[r for r in R if r['tier'] in 'BCD' and r['id'] not in ids]
        bt=sum(r['spawn'] for r in b); pt=sum(r['spawn'] for r in pool)
        for r in b: w[r['id']]+=F(5*r['spawn'],bt)
        for r in pool: w[r['id']]-=F(5*r['spawn'],pt)
    assert sum(w.values())==100; return w
# surprise events (BIBLE section 17): drawn with their own generator, so the main draw stays what it is
TWISTS=[(None,50),('SLOT_BREAK',14),('ROLE_SWAP',6),('BLACKOUT',6),('BETRAYAL',6),('KID_STRIKES_BACK',6),('ARENA_SHIFT',6),('FAKE_ENDING',6)]
def twist(R,seed,boost,savior,n):
    g=random.Random(seed+'|twist');k=g.choices([t for t,_ in TWISTS],[w for _,w in TWISTS])[0];i=g.randrange(4);w=weights(R,boost);x=g.choices(list(w),[float(v) for v in w.values()])[0]
    if k is None: return None
    if k=='ROLE_SWAP' and savior in n: k='BLACKOUT'  # a mirror match has nothing to swap
    d={'type':k,'fight':i+1}
    if k=='SLOT_BREAK': d={'type':k,'intruder':x,'enters':['before the boss','during fight 2','during fight 3'][i%3]}
    if k=='ROLE_SWAP': d={'type':k,'newSavior':n[i],'oldSavior':savior}
    if k=='ARENA_SHIFT': d={'type':k,'after_fight':g.choice([1,2,3])}
    if k in('KID_STRIKES_BACK','BLACKOUT','BETRAYAL'): d['fight']=g.choice([2,3,4])
    if k=='FAKE_ENDING': d={'type':k,'after_fight':3}
    return d
def draw(R,seed,boost=None):
    w=weights(R,boost); g=random.Random(seed); T={r['id']:r['tier'] for r in R}; ids=list(w); ws=[float(w[i]) for i in ids]
    pick=lambda:g.choices(ids,ws)[0]
    s=pick(); n=[pick() for _ in range(4)]; c=Counter(n)
    tw=twist(R,seed,boost,s,n)
    if tw and tw['type']=='ROLE_SWAP': i=n.index(tw['newSavior']);n[i]=s;s=tw['newSavior'];c=Counter(n)
    home=g.random()<.7; host=None if home else g.choice(n)
    order=sorted(n,key=lambda i:(i==s,c[i]>1,'DCBAS'.index(T[i]))); boss=order[-1]
    p=(65 if home else 45)-10*sum(v-1 for v in c.values())-(15 if T[boss] in 'SA' else 0)+(10 if T[s]=='S' else 0)
    if tw and tw['type']=='SLOT_BREAK': p-=10
    if tw and tw['type']=='ARENA_SHIFT': tw['to']=g.choice([i for i in n]) if home else s
    roll=g.random()*100
    country={r['id']:r['country'] for r in R}
    ev=[{2:'DOUBLE_SPAWN',3:'TRIPLE_SPAWN',4:'QUADRUPLE_SPAWN'}[v] for v in c.values() if v>1]
    if s in n: ev.append('MIRROR_MATCH')
    if any(i!=s and country[i]==country[s] for i in n): ev.append('HOME_INVASION')
    al=set(n)|{s}
    if {'krampus','befana'}<=al or {'la-llorona','la-lechuza'}<=al: ev.append('FAMILY_SPAWN')
    return dict(seed=seed,boost=boost,savior=s,nightmares=order,events=ev,twist=tw,arena='home' if home else host,winProbability=max(0,p),roll=round(roll,2),result='draw' if s in n else 'win' if roll<p else 'loss')
if __name__=='__main__':
    R=json.load(open('roster/roster.json'))
    if len(sys.argv)<3: sys.exit(__doc__)
    if int(sys.argv[1])<2: sys.exit('Episode 1 is scripted')
    print(json.dumps(draw(R,f'EP{int(sys.argv[1]):02d}-{sys.argv[2]}',sys.argv[3] if len(sys.argv)>3 else None),indent=1))
