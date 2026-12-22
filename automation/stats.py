"""Reads the numbers of every published episode from Buffer into automation/stats.json (latest values + one snapshot per run)."""
import datetime as dt,json,sys
from pathlib import Path
from publish import gql,P
S=Path('automation/stats.json')
def main():
    old=json.load(open(S)) if S.exists() else {};now=dt.datetime.now(dt.timezone.utc)
    for ep,v in json.load(open(P)).items():
        p=gql('query($i:PostInput!){post(input:$i){status sentAt externalLink metricsUpdatedAt metrics{type value unit}}}',{'i':{'id':v['post']}})['post']
        if p['status']!='sent': continue
        if not p['metricsUpdatedAt'] or p['metricsUpdatedAt']<p['sentAt']: print(ep,'no fresh numbers from Buffer yet'); old.pop(ep,None) if not old.get(ep,{}).get('snapshots') else 0; continue
        m={x['type']:x['value'] for x in p['metrics'] or []};e=old.setdefault(ep,{'snapshots':[]})
        h=round((now-dt.datetime.fromisoformat(p['sentAt'].replace('Z','+00:00'))).total_seconds()/3600,1)
        e.update(link=p['externalLink'],sentAt=p['sentAt'],metricsUpdatedAt=p['metricsUpdatedAt'],hours=h,latest=m)
        if m and (not e['snapshots'] or e['snapshots'][-1]['m']!=m): e['snapshots'].append({'h':h,'m':m})
        print(ep,h,'h',m,'updated',p['metricsUpdatedAt'])
    json.dump(old,open(S,'w'),indent=1)
if __name__=='__main__': main()
