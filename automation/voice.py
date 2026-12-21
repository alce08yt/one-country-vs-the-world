"""python3 automation/voice.py ep01 -> narration (voice.mp3) and measured word times (voice.json), made once per episode."""
import base64,json,os,sys,urllib.request,urllib.error
from pathlib import Path
VOICE='N2lVS1w4EtoT3dr4eOWO';MODEL='eleven_v4';API=os.environ.get('ELEVEN_API','https://api.elevenlabs.io')
def words(lines,al):
    """character times -> one [start,end] per spoken word, per line; checks that the text matches"""
    ch,s,e=al['characters'],al['character_start_times_seconds'],al['character_end_times_seconds'];out=[];cur='';tag=False
    for c,a,b in zip(ch+[' '],s+[0],e+[0]):
        if c=='[' and not cur: tag=True
        if tag:
            if c==']': tag=False
            continue
        if c.isspace():
            if cur: out.append((cur,t0,t1))
            cur=''
        else:
            if not cur: t0=a
            cur+=c;t1=b
    want=[w for l in lines for w in l['text'].split()]
    if [w for w,_,_ in out]!=want: sys.exit('timings do not match the script: '+' '.join(w for w,_,_ in out)[:300])
    it=iter(out);return [[list(next(it)[1:]) for _ in l['text'].split()] for l in lines]
def main(ep):
    d=Path('episodes')/ep
    if (d/'voice.mp3').exists() and (d/'voice.json').exists(): return print('narration already made')
    L=json.load(open(d/'episode.json'))['script'];text='\n'.join((f"[{l['tag']}] " if l.get('tag') else '')+l['text'] for l in L)
    if not os.environ.get('ELEVENLABS_API_KEY'): sys.exit('the secret ELEVENLABS_API_KEY is missing')
    r=urllib.request.Request(f'{API}/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_128',json.dumps({'text':text,'model_id':MODEL}).encode(),{'xi-api-key':os.environ['ELEVENLABS_API_KEY'],'Content-Type':'application/json'})
    try: j=json.load(urllib.request.urlopen(r,timeout=300))
    except urllib.error.HTTPError as x: sys.exit(f'ElevenLabs {x.code}: {x.read()[:400]}')
    (d/'voice.mp3').write_bytes(base64.b64decode(j['audio_base64']));json.dump(words(L,j['alignment']),open(d/'voice.json','w'));print('narration made:',len(text),'characters')
if __name__=='__main__': main(sys.argv[1])
