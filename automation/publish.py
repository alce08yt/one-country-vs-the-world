"""next -> prints the next approved, unpublished episode. send <ep> -> uploads it to Buffer and schedules it on TikTok."""
import base64,datetime as dt,json,os,sys,time,urllib.request
from pathlib import Path
from zoneinfo import ZoneInfo
P=Path('automation/published.json');C=json.load(open('automation/posting.json'))
API=os.environ.get('BUFFER_API','https://api.buffer.com');UP=os.environ.get('BUFFER_UPLOADS','https://uploads.buffer.com')
F='%Y-%m-%dT%H:%M:%S.000Z'
def slot(now,c=C,taken=None):
    """next free posting hour in the target region: one episode per hour, never two on the same one"""
    if taken is None: taken=[v['dueAt'] for v in json.load(open(P)).values()]
    r=c['regions'][c['region']];z=ZoneInfo(r['tz']);d=now.astimezone(z).date()
    for i in range(30):
        for q in r['slots']:
            h,m=map(int,q.split(':'));x=d+dt.timedelta(i);t=dt.datetime(x.year,x.month,x.day,h,m,tzinfo=z).astimezone(dt.timezone.utc)
            if t>now+dt.timedelta(minutes=20) and t.strftime(F) not in taken: return t
def nxt():
    done=json.load(open(P))
    for d in sorted(Path('episodes').glob('ep*')):
        e=json.load(open(d/'episode.json'))
        if d.name in done: continue
        return d.name if e.get('approved') is True and (d/'caption.txt').exists() else ''
    return ''
def req(url,data,h):
    r=urllib.request.Request(url,data,{'Authorization':'Bearer '+os.environ['BUFFER_API_KEY'],'User-Agent':'one-country',**h})
    with urllib.request.urlopen(r,timeout=300) as f: return json.load(f)
def gql(q,v={}):
    j=req(API,json.dumps({'query':q,'variables':v}).encode(),{'Content-Type':'application/json'})
    if j.get('errors'): sys.exit('Buffer: '+json.dumps(j['errors']))
    return j['data']
def send(ep):
    if not Path(f'episodes/{ep}/voice.mp3').exists(): sys.exit('no narration, not publishing')
    done=json.load(open(P))
    if ep in done: sys.exit(ep+' already sent')
    f=Path(f'renders/{ep}.mp4').read_bytes();assert len(f)<100e6,'over 100 MB'
    org=gql('query{account{organizations{id}}}')['account']['organizations'][0]['id']
    ch=[c['id'] for c in gql('query($i:ChannelsInput!){channels(input:$i){id service}}',{'i':{'organizationId':org}})['channels'] if c['service']=='tiktok']
    if len(ch)!=1: sys.exit(f'expected one TikTok channel in Buffer, found {len(ch)}')
    b=lambda s:base64.b64encode(s.encode()).decode()
    a=req(UP+'/uploads',f,{'Tus-Resumable':'1.0.0','Content-Type':'application/offset+octet-stream','Upload-Length':str(len(f)),'Upload-Metadata':f'filename {b(ep+".mp4")},organizationId {b(org)}'})
    w=5
    while a['status']!='ready':
        if a['status']=='failed' or w>160: sys.exit('Buffer could not process the video')
        time.sleep(min(w,60));w*=2
        a=gql('query($i:AssetsInput!){assets(input:$i){id status}}',{'i':{'organizationId':org,'ids':[a['id']]}})['assets'][0]
    due=slot(dt.datetime.now(dt.timezone.utc)).strftime(F)
    r=gql('mutation($i:CreatePostInput!){createPost(input:$i){... on PostActionSuccess{post{id}} ... on MutationError{message}}}',{'i':dict(channelId=ch[0],text=Path(f'episodes/{ep}/caption.txt').read_text().strip(),schedulingType='automatic',mode='customScheduled',dueAt=due,assets=[{'video':{'id':a['id']}}],metadata={'tiktok':{'isAiGenerated':True}})})['createPost']
    if 'post' not in r: sys.exit('Buffer: '+r.get('message','unknown error'))
    done[ep]={'post':r['post']['id'],'dueAt':due};P.write_text(json.dumps(done,indent=1));print(ep,'scheduled for',due)
def check():
    # posts nothing: only shows which channel Buffer would use
    org=gql('query{account{organizations{id}}}')['account']['organizations'][0]['id']
    c=gql('query($i:ChannelsInput!){channels(input:$i){id name service isDisconnected}}',{'i':{'organizationId':org}})['channels']
    print('channels:',[(x['service'],x['name'],'disconnected' if x['isDisconnected'] else 'ok') for x in c]);print('next slot:',slot(dt.datetime.now(dt.timezone.utc)))
    for e,v in json.load(open(P)).items(): print('post:',e,gql('query($i:PostInput!){post(input:$i){status dueAt sentAt externalLink}}',{'i':{'id':v['post']}})['post'])
if __name__=='__main__': {'next':lambda:print(nxt()),'check':check,'send':lambda:send(sys.argv[2])}[sys.argv[1]]()
