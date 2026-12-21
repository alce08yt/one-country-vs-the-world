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
def draw(R,seed,boost=None):
    w=weights(R,boost); g=random.Random(seed); T={r['id']:r['tier'] for r in R}; ids=list(w); ws=[float(w[i]) for i in ids]
    pick=lambda:g.choices(ids,ws)[0]
    s=pick(); n=[pick() for _ in range(4)]; c=Counter(n)
    home=g.random()<.7; host=None if home else g.choice(n)
    order=sorted(n,key=lambda i:(i==s,c[i]>1,'DCBAS'.index(T[i]))); boss=order[-1]
    p=(65 if home else 45)-10*sum(v-1 for v in c.values())-(15 if T[boss] in 'SA' else 0)+(10 if T[s]=='S' else 0)
    roll=g.random()*100
    country={r['id']:r['country'] for r in R}
    ev=[{2:'DOUBLE_SPAWN',3:'TRIPLE_SPAWN',4:'QUADRUPLE_SPAWN'}[v] for v in c.values() if v>1]
    if s in n: ev.append('MIRROR_MATCH')
    if any(i!=s and country[i]==country[s] for i in n): ev.append('HOME_INVASION')
    al=set(n)|{s}
    if {'krampus','befana'}<=al or {'la-llorona','la-lechuza'}<=al: ev.append('FAMILY_SPAWN')
    return dict(seed=seed,boost=boost,savior=s,nightmares=order,events=ev,arena='home' if home else host,winProbability=max(0,p),roll=round(roll,2),result='draw' if s in n else 'win' if roll<p else 'loss')
if __name__=='__main__':
    R=json.load(open('roster/roster.json'))
    if len(sys.argv)<3: sys.exit(__doc__)
    if int(sys.argv[1])<2: sys.exit('Episode 1 is scripted')
    print(json.dumps(draw(R,f'EP{int(sys.argv[1]):02d}-{sys.argv[2]}',sys.argv[3] if len(sys.argv)>3 else None),indent=1))
