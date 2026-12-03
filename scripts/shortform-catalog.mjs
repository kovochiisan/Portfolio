import { readdirSync, existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, relative, sep } from "node:path";

export const categories = { "ai-ugc": "ai-ugc", "real-estate": "realestate" };
export const toUrl = (path) => "/" + path.split("/").map(encodeURIComponent).join("/");
export function titleFromFilename(name) {
  const words = name.replace(/\.[^.]+$/, "").replace(/^\d+[-_ ]+/, "").replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
  return words.split(" ").map(word => {
    const lower = word.toLowerCase();
    if (["ai","ugc","vsl","cta","usa","oc","uk","usa","b2b","dtc","4k"].includes(lower)) return lower.toUpperCase();
    return word.charAt(0).toUpperCase() + word.slice(1);
  }).join(" ");
}

export function buildCatalog(root) {
  const data = join(root, "src", "data");
  const publicDir = join(root, "public");
  const legacy = JSON.parse(readFileSync(join(data, "shortform-legacy.json"), "utf8"));
  const overrides = JSON.parse(readFileSync(join(data, "shortform-overrides.json"), "utf8"));
  if (!overrides || typeof overrides !== "object" || Array.isArray(overrides)) throw Error("shortform-overrides.json must contain an object.");
  const items = [];
  const seen = new Set();
  const insert = (rawPath, title, category, defaultOrder) => {
    const key = rawPath.replace(/^\//, "");
    const override = Object.hasOwn(overrides, key) ? overrides[key] : {};
    if (!override || typeof override !== "object" || Array.isArray(override)) throw Error("Invalid override for " + key);
    if (override.hidden === true) return;
    if (seen.has(key.toLowerCase())) throw Error("Duplicate video path: " + key);
    seen.add(key.toLowerCase());
    const finalCategory = override.category ?? category;
    if (!Object.values(categories).includes(finalCategory)) throw Error("Invalid category for " + key);
    const finalTitle = override.title ?? title;
    if (typeof finalTitle !== "string" || !finalTitle.trim()) throw Error("Invalid title for " + key);
    const order = override.order ?? defaultOrder;
    if (!Number.isFinite(order)) throw Error("Invalid order for " + key);
    const item = { src: toUrl(key), title: finalTitle.trim(), category: finalCategory };
    const poster = key.replace(/\.mp4$/i, ".webp");
    if (existsSync(join(publicDir, ...poster.split("/")))) item.poster = toUrl(poster);
    items.push({ item, order, sequence: items.length });
  };
  legacy.forEach((item, i) => {
    if (!existsSync(join(publicDir, ...item.src.replace(/^\//, "").split("/")))) throw Error("Missing existing short: " + item.src);
    insert(item.src, item.title, item.category, i);
  });
  let sequence = 1000;
  for (const [folder, category] of Object.entries(categories)) {
    const dir = join(publicDir, "videos", "shortform", folder);
    if (!existsSync(dir)) continue;
    const videos = readdirSync(dir, { withFileTypes: true })
      .filter(entry => entry.isFile() && /\.mp4$/i.test(entry.name))
      .sort((a,b) => a.name.localeCompare(b.name, "en", { numeric: true }));
    for (const entry of videos) {
      const path = relative(publicDir, join(dir, entry.name)).split(sep).join("/");
      insert(path, titleFromFilename(entry.name), category, sequence++);
    }
  }
  return items.sort((a,b) => a.order - b.order || a.sequence - b.sequence).map(x => x.item);
}

export function writeCatalog(root) {
  const items = buildCatalog(root);
  const path = join(root, "src", "data", "shortform-catalog.json");
  const json = JSON.stringify(items, null, 2) + "\n";
  mkdirSync(join(root, "src", "data"), { recursive: true });
  if (!existsSync(path) || readFileSync(path, "utf8") !== json) writeFileSync(path, json);
  return items;
}
