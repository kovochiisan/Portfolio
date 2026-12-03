import type { Metadata } from "next";
import CaseStudy from "../../../components/CaseStudy";
export const metadata: Metadata = {"title":"AI UGC & Direct-Response Ads","description":"AI-assisted vertical ad samples designed around clear hooks, engaging pacing, and product storytelling.","alternates":{"canonical":"/work/ai-ads"},"openGraph":{"title":"AI UGC & Direct-Response Ads","description":"AI-assisted vertical ad samples designed around clear hooks, engaging pacing, and product storytelling.","url":"/work/ai-ads"}};
const study = {
  "title": "AI UGC & Direct-Response Ads",
  "eyebrow": "CREATIVE PRODUCTION / AI VIDEO",
  "description": "AI-assisted vertical ad samples designed around clear hooks, engaging pacing, and product storytelling.",
  "role": "AI video creator and editor. The selected samples demonstrate creative production techniques rather than verified advertising results.",
  "process": [
    "Develop or interpret the script and visual direction.",
    "Generate AI scenes and voiceovers, refine consistency, and select usable takes.",
    "Edit for pacing, clarity, captions, and sound design."
  ],
  "result": "A collection of fitness, wellness, skincare and hair-serum creative samples.",
  "tools": [
    "Google Flow",
    "ElevenLabs",
    "Adobe Premiere Pro"
  ],
  "videos": [
    {
      "src": "/videos/Short1.mp4",
      "title": "Fitness AI UGC Ad"
    },
    {
      "src": "/videos/Short3.mp4",
      "title": "Wellness Podcast UGC"
    },
    {
      "src": "/videos/Short5.mp4",
      "title": "Skincare AI UGC Ad"
    },
    {
      "src": "/videos/Short7.mp4",
      "title": "Hair Serum AI UGC Ad"
    }
  ]
};
export default function Page(){return <CaseStudy study={study}/>;}
