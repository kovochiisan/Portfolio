import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { buildCatalog, writeCatalog, titleFromFilename, toUrl } from "../scripts/shortform-catalog.mjs";

function fixture(fn) {
  const root = mkdtempSync(join(tmpdir(),"portfolio-shorts-"));
  const write = (path, content = "") => { const target = join(root,path); mkdirSync(dirname(target), {recursive:true}); writeFileSync(target,content); };
  write("src/data/shortform-legacy.json", JSON.stringify([{src:"/videos/Short1.mp4",title:"Original",category:"ai-ugc"}]));
  write("src/data/shortform-overrides.json","{}");
  write("public/videos/Short1.mp4");
  try { fn(root,write); } finally { rmSync(root,{recursive:true,force:true}); }
}

test("format titles and encode URL segments", () => {
  assert.equal(titleFromFilename("01_AI_UGC_skincare.mp4"),"AI UGC Skincare");
  assert.equal(toUrl("videos/real estate/#1.mp4"),"/videos/real%20estate/%231.mp4");
});
test("preserve original order, classify new videos and attach existing poster", () => fixture((root,write) => {
  write("public/videos/shortform/real-estate/02_Dove_Canyon.mp4");
  write("public/videos/shortform/real-estate/02_Dove_Canyon.webp");
  write("public/videos/shortform/ai-ugc/01_AI_Ad.mp4");
  write("public/videos/shortform/ai-ugc/ignore.mov");
  const catalog = writeCatalog(root);
  assert.deepEqual(catalog.map(x=>x.title),["Original","AI Ad","Dove Canyon"]);
  assert.equal(catalog[2].category,"realestate");
  assert.equal(catalog[2].poster,"/videos/shortform/real-estate/02_Dove_Canyon.webp");
  assert.deepEqual(JSON.parse(readFileSync(join(root,"src/data/shortform-catalog.json"),"utf8")),catalog);
}));
test("title/category/order overrides and hidden entries", () => fixture((root,write) => {
  write("public/videos/shortform/ai-ugc/sample.mp4");
  write("public/videos/shortform/real-estate/hidden.mp4");
  write("src/data/shortform-overrides.json",JSON.stringify({
    "videos/shortform/ai-ugc/sample.mp4":{title:"Custom",category:"realestate",order:-1},
    "videos/shortform/real-estate/hidden.mp4":{hidden:true}
  }));
  const result=buildCatalog(root);
  assert.equal(result.length,2);
  assert.deepEqual(result[0],{src:"/videos/shortform/ai-ugc/sample.mp4",title:"Custom",category:"realestate"});
}));
test("invalid override fails rather than silently losing a video", () => fixture((root,write) => {
  write("src/data/shortform-overrides.json",JSON.stringify({"videos/Short1.mp4":{category:"wrong"}}));
  assert.throws(()=>buildCatalog(root),/Invalid category/);
}));
