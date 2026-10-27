import {readdir,stat} from 'node:fs/promises';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import sharp from 'sharp';
const directory=path.resolve(process.argv[2]??'public/gift/placeholders');
let ffmpeg=process.env.FFMPEG_PATH;
if(!ffmpeg){try{const folder=path.resolve('.gift-setup/tools/imageio_ffmpeg/binaries');const files=await readdir(folder);const binary=files.find(f=>/^ffmpeg.*(?:\.exe)?$/.test(f)&&!f.endsWith('.py'));if(binary)ffmpeg=path.join(folder,binary);}catch{/* System ffmpeg may be installed instead. */}}
let failed=false,total=0;
for(const item of await readdir(directory,{withFileTypes:true})){
  if(!item.isFile())continue;
  const file=path.join(directory,item.name),size=(await stat(file)).size;total+=size;
  if(/\.webp$/i.test(item.name)){
    const meta=await sharp(file).metadata();const pass=Math.max(meta.width??0,meta.height??0)<=1024;
    console.log(`${item.name}: WebP ${meta.width}x${meta.height}, ${size} bytes ${pass?'PASS':'FAIL'}`);failed||=!pass;
  }else if(/\.mp4$/i.test(item.name)){
    const probe=spawnSync(ffmpeg??'ffmpeg',['-hide_banner','-i',file],{encoding:'utf8'});
    const text=probe.stderr??'';const duration=text.match(/Duration: (\d+):(\d+):([\d.]+)/);const video=text.match(/Video: h264[^\n]*? (\d{2,5})x(\d{2,5})/);
    const seconds=duration?Number(duration[1])*3600+Number(duration[2])*60+Number(duration[3]):Infinity;
    const pass=Boolean(video&&Number(video[2])<=720&&seconds<=15);
    console.log(`${item.name}: ${video?'H.264 '+video[1]+'x'+video[2]:'codec not verified'}, ${seconds}s, ${size} bytes ${pass?'PASS':'FAIL'}`);failed||=!pass;
  }
}
console.log(`Synthetic fixture directory total: ${total} bytes. SVG is a source/icon fixture, not a personal photo.`);
if(failed)process.exitCode=1;
