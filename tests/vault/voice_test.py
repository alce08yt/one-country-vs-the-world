"""Reads request.json; every job writes its files once, so a new run never pays twice for the same take."""
import base64,json,os,subprocess,urllib.request,urllib.error
from pathlib import Path
D=Path('tests/vault/voice');D.mkdir(exist_ok=True);A='https://api.elevenlabs.io';log=[]
def post(p,b):
    r=urllib.request.Request(A+p,json.dumps(b).encode(),{'xi-api-key':os.environ['ELEVENLABS_API_KEY'],'Content-Type':'application/json'})
    return json.load(urllib.request.urlopen(r,timeout=300))
R=json.load(open('tests/vault/request.json'));ids=json.load(open(D/'voices.json')) if (D/'voices.json').exists() else {}
for j in R['jobs']:
    try:
        n=j['name']
        if j['op']=='design' and not (D/f'{n}1.mp3').exists():
            for i,p in enumerate(post('/v1/text-to-voice/design',{'voice_description':j['description'],'text':j['text'],'model_id':j['model'],'guidance_scale':j.get('guidance',5)})['previews'],1):
                (D/f'{n}{i}.mp3').write_bytes(base64.b64decode(p['audio_base_64']));ids[f'{n}{i}']={'generated':p['generated_voice_id'],'description':j['description']}
        if j['op']=='save' and 'voice_id' not in ids[n]:
            ids[n]['voice_id']=post('/v1/text-to-voice',{'voice_name':j['voice_name'],'voice_description':ids[n]['description'],'generated_voice_id':ids[n]['generated']})['voice_id']
        if j['op']=='tts' and not (D/f'{n}.mp3').exists():
            v=j.get('voice_id') or ids[j['voice']]['voice_id']
            r=post(f'/v1/text-to-speech/{v}/with-timestamps?output_format=mp3_44100_128',{'text':j['text'],'model_id':j['model'],'voice_settings':j['settings']})
            (D/f'{n}.mp3').write_bytes(base64.b64decode(r['audio_base64']));json.dump(r['alignment'],open(D/f'{n}.json','w'))
        log.append(f"{n} {j['op']} ok")
    except urllib.error.HTTPError as x: log.append(f"{j['name']} {j['op']} HTTP {x.code} {x.read()[:300].decode(errors='replace')}")
    except Exception as x: log.append(f"{j['name']} {j['op']} {type(x).__name__} {x}")
json.dump(ids,open(D/'voices.json','w'),indent=1)
(D/'log.txt').write_text('\n'.join(log)+'\n');print('\n'.join(log))
import numpy as np
from faster_whisper import WhisperModel
m=None
for f in sorted(D.glob('*.mp3')):
    o=f.with_suffix('.heard.json')
    if o.exists(): continue
    m=m or WhisperModel('small.en',compute_type='int8');s,_=m.transcribe(np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',str(f),'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32),word_timestamps=True);w=[(x.word.strip(),round(float(x.start),2),round(float(x.end),2),round(float(x.probability),2)) for g in s for x in g.words]
    json.dump(w,open(o,'w'))
