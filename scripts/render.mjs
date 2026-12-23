// node scripts/render.mjs stills 1,3.5,5 | node scripts/render.mjs video
import {bundle} from '@remotion/bundler';import {renderStill,renderMedia,selectComposition} from '@remotion/renderer';import path from 'path';import fs from 'fs';
const ep=process.env.EP||'ep01';const inputProps={ep:JSON.parse(fs.readFileSync(`episodes/${ep}/episode.json`))};
const browserExecutable=process.env.CHROME||null;const o={browserExecutable,chromeMode:process.env.CHROME?'headless-shell':undefined};
const serveUrl=await bundle({entryPoint:path.resolve('src/index.tsx')});const composition=await selectComposition({serveUrl,id:'Episode',inputProps,...o});
if(process.argv[2]==='stills')for(const s of process.argv[3].split(','))await renderStill({serveUrl,composition,inputProps,frame:Math.round(s*30),output:`renders/f_${s.padStart(5,'0')}.jpeg`,imageFormat:'jpeg',scale:.5,...o});
else if(process.argv[2]==='test'){const c=await selectComposition({serveUrl,id:'VaultTest',inputProps,...o});if(process.argv[3])for(const s of process.argv[3].split(','))await renderStill({serveUrl,composition:c,inputProps,frame:Math.min(599,Math.round(s*30)),output:`renders/v_${s.padStart(5,'0')}.jpeg`,imageFormat:'jpeg',scale:.5,...o});else await renderMedia({serveUrl,composition:c,inputProps,codec:'h264',crf:17,muted:true,imageFormat:'jpeg',jpegQuality:92,outputLocation:'renders/vault_silent.mp4',concurrency:2,...o})}
else if(process.argv[2]==='avatar'){const c=await selectComposition({serveUrl,id:'Avatar',inputProps,...o});await renderStill({serveUrl,composition:c,inputProps,output:'renders/Foto profilo.png',...o})}
else if(process.argv[2]==='cover'){const c=await selectComposition({serveUrl,id:'Cover',inputProps,...o});await renderStill({serveUrl,composition:c,inputProps,output:`renders/${ep}_cover.png`,...o})}
else await renderMedia({serveUrl,composition,inputProps,codec:'h264',crf:18,muted:true,imageFormat:'jpeg',jpegQuality:92,outputLocation:`renders/${ep}_silent.mp4`,concurrency:2,...o});
