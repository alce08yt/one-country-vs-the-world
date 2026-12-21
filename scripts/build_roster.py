import re,json,glob,unicodedata,sys
src=sys.argv[1]
out=[]
for l in open(src,encoding='utf8'):
    if not l.startswith('|'): continue
    c=[x.strip() for x in l.strip().strip('|').split('|')]
    if len(c)!=8 or '%' not in c[2]: continue
    name=c[0].strip('*'); 
    ri=[ord(x)-0x1F1E6 for x in c[1] if 0x1F1E6<=ord(x)<=0x1F1FF]
    iso=[chr(65+ri[i])+chr(65+ri[i+1]) for i in range(0,len(ri),2)]
    country=re.sub('[\U0001F000-\U0001FFFF]','',c[1]).strip()
    if name=='Aswang': iso=['PH']  # the bible has a typo in this flag
    s=int(re.search(r'(\d+)%',c[2])[1])
    slug=re.sub('[^a-z]+','-',unicodedata.normalize('NFKD',name).encode('ascii','ignore').decode().lower()).strip('-')
    out.append(dict(id=slug,name=name,country=country,flags=iso,spawn=s,tier='S' if s>=25 else 'A' if s>=6 else 'B' if s>=3 else 'C' if s==2 else 'D',
      epithet=c[3],power=c[4],weakness=c[5],arena=c[6],finisher=c[7]))
assert len(out)==30 and sum(x['spawn'] for x in out)==100,(len(out),sum(x['spawn'] for x in out))
json.dump(out,open('roster/roster.json','w'),ensure_ascii=False,indent=1)
print(len(out),[x['id'] for x in out][:9],{f for x in out for f in x['flags']})
