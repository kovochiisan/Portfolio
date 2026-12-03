import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { createReadStream, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync, renameSync, unlinkSync, statSync } from "node:fs";
import { join, resolve, extname, basename } from "node:path";
import { categories, writeCatalog } from "./shortform-catalog.mjs";

const root = process.cwd();
if (!existsSync(join(root, "src", "data", "shortform-legacy.json"))) throw Error("Run from the Portfolio repository root.");
const inbox = join(root, ".shortform-inbox");
const stateDir = join(root, ".shortform-state");
const ffmpeg = process.env.FFMPEG_PATH || "ffmpeg";
const catalogOnly = process.argv.includes("--catalog-only");
const supported = /\.(mp4|mov|m4v|webm|mkv)$/i;
const maxBytes = 95 * 1024 * 1024;

function run(args) {
  const result = spawnSync(ffmpeg, ["-hide_banner", "-loglevel", "error", ...args], { stdio: "inherit" });
  if (result.error || result.status !== 0) throw Error("FFmpeg failed. Set FFMPEG_PATH or install FFmpeg. " + (result.error?.message ?? ""));
}
function digest(file) {
  return new Promise((res, rej) => {
    const hash = createHash("sha256");
    const stream = createReadStream(file);
    stream.on("data", chunk => hash.update(chunk));
    stream.on("error", rej);
    stream.on("end", () => res(hash.digest("hex")));
  });
}
function cleanup(path) { if (existsSync(path)) unlinkSync(path); }

async function importVideos() {
  mkdirSync(stateDir, { recursive: true });
  for (const folder of Object.keys(categories)) {
    const inputDir = join(inbox, folder);
    const outputDir = join(root, "public", "videos", "shortform", folder);
    mkdirSync(inputDir, { recursive: true });
    mkdirSync(outputDir, { recursive: true });
    const sources = readdirSync(inputDir, { withFileTypes: true }).filter(x => x.isFile() && supported.test(x.name));
    const claimed = new Set();
    for (const source of sources) {
      const stem = basename(source.name, extname(source.name)).trim();
      if (!stem || stem.startsWith(".") || !/^[^\\/:*?"<>|]+$/.test(stem)) throw Error("Use a normal descriptive filename: " + source.name);
      const name = stem + ".mp4";
      if (claimed.has(name.toLowerCase())) throw Error("Two inputs use the same output name: " + name);
      claimed.add(name.toLowerCase());
      const input = join(inputDir, source.name);
      const video = join(outputDir, name);
      const poster = join(outputDir, stem + ".webp");
      const key = createHash("sha256").update(folder + "/" + name.toLowerCase()).digest("hex");
      const record = join(stateDir, key + ".json");
      const hash = await digest(input);
      if (existsSync(video)) {
        const saved = existsSync(record) ? JSON.parse(readFileSync(record, "utf8")) : null;
        if (saved?.sourceHash === hash && existsSync(poster)) { console.log("Already imported: " + name); continue; }
        throw Error("Output already exists: " + name + ". Rename the inbox source or move it out of the inbox; existing videos are never overwritten.");
      }
      if (existsSync(poster)) throw Error("Poster already exists: " + poster);
      const tmpVideo = join(stateDir, key + ".tmp.mp4");
      const tmpPoster = join(stateDir, key + ".tmp.webp");
      cleanup(tmpVideo); cleanup(tmpPoster);
      try {
        // Keep 1080-wide vertical exports; cap dimensions and bitrate for browser playback.
        run(["-y","-i",input,"-map","0:v:0","-map","0:a:0?","-vf","scale=w='min(1080,iw)':h='min(1920,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2","-c:v","libx264","-preset","fast","-crf","23","-maxrate","5M","-bufsize","10M","-pix_fmt","yuv420p","-c:a","aac","-b:a","128k","-movflags","+faststart",tmpVideo]);
        if (statSync(tmpVideo).size > maxBytes) throw Error("Encoded output exceeds the 95 MiB safety limit; shorten or compress it further before committing.");
        run(["-y","-i",tmpVideo,"-frames:v","1","-vf","scale=540:960:force_original_aspect_ratio=decrease","-c:v","libwebp","-quality","82",tmpPoster]);
        if (!statSync(tmpVideo).size || !statSync(tmpPoster).size) throw Error("Empty encoded media: " + name);
        renameSync(tmpPoster, poster);
        try { renameSync(tmpVideo, video); } catch (error) { cleanup(poster); throw error; }
        writeFileSync(record, JSON.stringify({ sourceHash: hash, name }) + "\n");
        console.log("Imported " + folder + "/" + name + " (" + (statSync(video).size / 1048576).toFixed(1) + " MiB)");
      } finally { cleanup(tmpVideo); cleanup(tmpPoster); }
    }
  }
}

if (!catalogOnly) await importVideos();
const items = writeCatalog(root);
console.log("Short-form catalog: " + items.length + " videos.");
if (!catalogOnly) console.log("Original files remain in the ignored .shortform-inbox folders. Review local playback and commit only public/videos/shortform and catalog/override changes.");
