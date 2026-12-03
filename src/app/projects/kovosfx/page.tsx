import type { Metadata } from "next";
import CaseStudy from "../../../components/CaseStudy";
export const metadata: Metadata = {"title":"KOVOSFX — Sound Effects for Premiere Pro","description":"A local sound effects management extension built to reduce context switching during editing.","alternates":{"canonical":"/projects/kovosfx"},"openGraph":{"title":"KOVOSFX — Sound Effects for Premiere Pro","description":"A local sound effects management extension built to reduce context switching during editing.","url":"/projects/kovosfx"}};
const study = {
  "title": "KOVOSFX — Sound Effects for Premiere Pro",
  "eyebrow": "SOFTWARE / PUBLISHED WINDOWS BETA",
  "description": "A local sound effects management extension built to reduce context switching during editing.",
  "role": "Independent developer and video editor; designed, developed, tested in my editing environment, and published the beta.",
  "process": [
    "Build a React-based CEP panel with a custom folder picker, local search, categories, and favorites.",
    "Use FFmpeg waveform generation, bounded concurrency, caching, and virtualized scrolling.",
    "Integrate Premiere ExtendScript for playhead placement with automatic track selection and overlap checks."
  ],
  "result": "Published v0.3.0-beta with a Windows installer. The unsigned beta requires a compatible Premiere CEP runtime; waveform generation requires FFmpeg. See the release for installation and compatibility details.",
  "tools": [
    "React",
    "Vite",
    "Tailwind CSS",
    "Node.js",
    "FFmpeg",
    "Adobe CEP",
    "ExtendScript"
  ],
  "image": "/images/kovosfx-cover.svg",
  "links": [
    {
      "href": "https://github.com/kovochiisan/kovosfx",
      "label": "Source code"
    },
    {
      "href": "https://github.com/kovochiisan/kovosfx/releases/tag/v0.3.0-beta",
      "label": "Download beta"
    }
  ]
};
export default function Page(){return <CaseStudy study={study}/>;}
