import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work/real-estate", "/work/ai-ads", "/projects/kovosfx", "/projects/smart-solar", "/projects/kjo", "/resume"].map(path => ({url: "https://kovochiisan.vercel.app" + path}));
}
