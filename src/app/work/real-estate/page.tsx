import type { Metadata } from "next";
import CaseStudy from "../../../components/CaseStudy";
export const metadata: Metadata = {"title":"Real Estate Video Editing","description":"Long-form YouTube videos and short-form real estate content for a Southern California real estate audience.","alternates":{"canonical":"/work/real-estate"},"openGraph":{"title":"Real Estate Video Editing","description":"Long-form YouTube videos and short-form real estate content for a Southern California real estate audience.","url":"/work/real-estate"}};
const study = {
  "title": "Real Estate Video Editing",
  "eyebrow": "CLIENT WORK / POST-PRODUCTION",
  "description": "Long-form YouTube videos and short-form real estate content for a Southern California real estate audience.",
  "role": "Freelance video editor responsible for editing, visual storytelling, sound design, and short-form repurposing.",
  "process": [
    "Review source footage and identify a clear narrative or hook.",
    "Assemble B-roll, location imagery, typography, captions, and music.",
    "Deliver long-form videos and vertical edits with consistent branding."
  ],
  "result": "A recurring collection of neighborhood, property and lifestyle edits. Selected vertical samples are shown here; no unverified performance metrics are claimed.",
  "tools": [
    "Adobe Premiere Pro",
    "Media Encoder",
    "FFmpeg"
  ],
  "videos": [
    {
      "src": "/videos/Short2.mp4",
      "title": "Dove Canyon Lifestyle"
    },
    {
      "src": "/videos/Short4.mp4",
      "title": "Beverly Hills Property Walkthrough"
    },
    {
      "src": "/videos/Short6.mp4",
      "title": "Dove Canyon Drive-Through"
    },
    {
      "src": "/videos/Short8.mp4",
      "title": "Neighborhood & Lifestyle Spotlight"
    }
  ]
};
export default function Page(){return <CaseStudy study={study}/>;}
