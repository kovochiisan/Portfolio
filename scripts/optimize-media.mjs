// Optional local media optimization. Preserves originals outside the repository.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, copyFileSync, renameSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { resolve, basename, extname, join } from "node:path";
const root=process.cwd(), source=resolve(root,"public/videos"), posters=resolve(root,"public/posters");
const apply=process.argv.includes("--apply");
const backup=resolve(root,"..","Portfolio-media-backup");
const ffmpeg=process.env.FFMPEG_PATH || "ffmpeg";
function run(args){ const p=spawnSync(ffmpeg,args,{stdio:"inherit"}); if(p.error||p.status!==0) throw Error("FFmpeg failed: "+(p.error?.message||p.status)); }
if(!existsSync(source))throw Error("Run from the Portfolio repository root.");
if(!apply){console.log("Dry run. To create posters and compress MP4s with backups, run node scripts/optimize-media.mjs --apply");process.exit(0);}
mkdirSync(backup,{recursive:true});mkdirSync(posters,{recursive:true});const map={};
for(const file of readdirSync(source).filter(x=>extname(x).toLowerCase()===".mp4")){
 const input=join(source,file), saved=join(backup,file), out=join(backup,basename(file,".mp4")+".optimized.mp4"), poster=basename(file,".mp4")+".webp";
 if(!existsSync(saved))copyFileSync(input,saved);
 run(["-y","-i",saved,"-frames:v","1","-vf","scale=640:640:force_original_aspect_ratio=decrease","-c:v","libwebp","-quality","82",join(posters,poster)]);
 run(["-y","-i",saved,"-map","0:v:0","-map","0:a?","-vf","scale=1080:1080:force_original_aspect_ratio=decrease:force_divisible_by=2","-c:v","libx264","-preset","medium","-crf","24","-pix_fmt","yuv420p","-c:a","aac","-b:a","128k","-movflags","+faststart",out]);
 if(statSync(out).size<statSync(input).size){copyFileSync(out,input);}
 unlinkSync(out);map["/videos/"+file]="/posters/"+poster;
 console.log(file+": "+statSync(saved).size+" -> "+statSync(input).size+" bytes");
}
writeFileSync(resolve(root,"src/data/video-posters.json"),JSON.stringify(map,null,2)+"\n");console.log("Review video quality and git status before committing. Originals: "+backup);
