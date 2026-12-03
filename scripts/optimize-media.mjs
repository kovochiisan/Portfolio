// Optional offline export; never overwrites original assets.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { resolve, join, extname } from "node:path";
const source = resolve("public/videos"), output = resolve("..", "Portfolio-optimized-videos");
const ffmpeg = process.env.FFMPEG_PATH || "ffmpeg";
if (!existsSync(source)) throw Error("Run from the Portfolio repository root.");
if (!process.argv.includes("--export")) { console.log("Run node scripts/optimize-media.mjs --export to create review copies outside the repo."); process.exit(0); }
mkdirSync(output, { recursive: true });
for (const name of readdirSync(source).filter(name => extname(name).toLowerCase() === ".mp4")) {
  const input = join(source, name), target = join(output, name);
  if (existsSync(target)) { console.log("Skipping existing export: " + name); continue; }
  const result = spawnSync(ffmpeg, ["-n","-i",input,"-map","0:v:0","-map","0:a?","-vf","scale=1080:1080:force_original_aspect_ratio=decrease:force_divisible_by=2","-c:v","libx264","-crf","24","-preset","medium","-pix_fmt","yuv420p","-c:a","aac","-b:a","128k","-movflags","+faststart",target],{stdio:"inherit"});
  if (result.error || result.status !== 0) throw Error("Export failed for " + name + ". Inspect/remove incomplete output before retrying.");
  console.log(name + ": " + statSync(input).size + " -> " + statSync(target).size + " bytes");
}
console.log("Review quality in " + output + ". Copy back only approved smaller files. Originals remain untouched.");
