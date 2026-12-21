"""python3 scripts/mix.py ep01 -> renders/ep01.mp4 (adds episodes/<ep>/voice.mp3 when it is there)"""
import json,os,subprocess,sys
e=sys.argv[1];d=f'episodes/{e}';ep=json.load(open(d+'/episode.json'));v=d+'/voice.mp3';has=os.path.exists(v) and 'voice' in ep['script'][0]
cmd=['ffmpeg','-y','-v','error','-i',f'renders/{e}_silent.mp4','-i',d+'/sfx.wav'];f=[]
if has:
    cmd+=['-i',v];n=len(ep['script']);f.append(f'[2:a]aresample=48000,asplit={n}'+''.join(f'[s{i}]' for i in range(n)))
    for i,l in enumerate(ep['script']):
        v=l['voice'];d=(v['b']-v['a'])/v['speed'];f.append(f"[s{i}]atrim={v['a']}:{v['b']},asetpts=PTS-STARTPTS,atempo={v['speed']},afade=t=in:d=0.02,afade=t=out:st={d-.05:.3f}:d=0.05,adelay={int(v['at']*1000-50)}:all=1[v{i}]")
    f.append(''.join(f'[v{i}]' for i in range(n))+f'amix={n}:normalize=0,apad,asplit[vo][sc]');f.append('[1:a][sc]sidechaincompress=threshold=0.03:ratio=5:attack=15:release=250[bg];[bg][vo]amix=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]')
else: f.append('[1:a]loudnorm=I=-16:TP=-1.5[a]')
subprocess.run(cmd+['-filter_complex',';'.join(f),'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-shortest','-movflags','+faststart',f'renders/{e}.mp4'],check=True);print('voice' if has else 'NO VOICE: sound effects only')
