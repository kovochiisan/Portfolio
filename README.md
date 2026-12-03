<div align="center">

# ⚡ Seth Kovo I. Gonzales — Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Motion](https://img.shields.io/badge/Motion-Animation-purple?style=for-the-badge&logo=framer&logoColor=white)](https://motion.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

_IT Graduate • Magna Cum Laude • Full-Stack Developer & Creative Creator_

</div>

---

## 🚀 About the Project

A high-performance, fully responsive personal portfolio website featuring smooth scroll animations, interactive video galleries, custom parallax effects, and dark/light theme switching. Built to showcase both technical software/IoT engineering builds and professional creative work (photography & high-retention short-form video editing).

---

## 🛠️ Built With

- **Framework:** [Next.js](https://nextjs.org) 16 (App Router)
- **Styling:** Tailwind CSS 4 & custom global CSS
- **Animations:** Motion (`motion/react`)
- **Icons:** [Lucide React](https://lucide.dev)

---

## 📁 Sections & Features

- **Hero:** Interactive mouse-tracking parallax layout with dynamic profile framing and quick navigation.
- **Technical Projects:** Showcases KOVOSFX, the Smart Solar Monitoring System, and the KJO website frontend prototype.
- **Creative Gallery:** Curated photography and cinematic video production work with auto-advancing pagination and modal filters.
- **Short-Form & AI UGC Showreel:** Dedicated vertical video showcase featuring **AI UGC Ads** (Fitness, Skincare, Hair Serum, Podcast Wellness) and **Real Estate Shorts** (Dove Canyon & Beverly Hills walkthroughs).
- **Experience & Resume:** Academic background (Magna Cum Laude, CTU Tuburan) and professional internship milestones.

---

## 🎧 Featured Project — KOVOSFX

A local sound effects management extension for Adobe Premiere Pro, released as a Windows beta. Includes a custom folder picker, virtualized browsing, interactive audio waveforms, favorites, preview settings, cache management, and automatic audio-track selection.

**Stack:** React, Vite, Tailwind CSS, Node.js, FFmpeg, Adobe CEP & ExtendScript.

[Source code](https://github.com/kovochiisan/kovosfx) · [Download v0.3.0-beta](https://github.com/kovochiisan/kovosfx/releases/tag/v0.3.0-beta)

The beta is unsigned and requires a compatible Premiere Pro CEP installation. See the project release for setup instructions.

---

## 📦 Getting Started

Clone the repository and run the development server locally:

```bash
# Clone the repository
git clone https://github.com/kovochiisan/Portfolio.git
cd Portfolio

# Install dependencies
npm install

# Run the dev server
npm run dev
```

## Maintenance

Original homepage structure, animated galleries, and autoplay previews are retained. Preview playback and automatic pagination suspend when offscreen or when the tab is hidden; pagination also suspends when users focus the gallery or select a video. Use the original pagination controls to select another page; leaving the section also clears the selected-video hold. Visitors who prefer reduced motion receive static content and can manually play videos.

Optional media optimization (requires FFmpeg on PATH or FFMPEG_PATH): `node scripts/optimize-media.mjs --export`. This exports review copies to a sibling directory without touching the originals. Review quality and copy back only approved smaller files. No actual media files or resume PDF are modified in this update.

Before merging: run `npm run lint`, `npx tsc --noEmit`, and `npm run build`; verify the preview, gallery playback and pagination, mobile controls, contact links, theme toggle and accessibility.

## Add short-form videos automatically

The original showreel still displays four videos per page, with the same animations, categories, autoplay and pagination. Its catalog is regenerated automatically before development and production builds.

### Recommended workflow (FFmpeg)

1. From the repository root run `npm run add-shorts` once to create the ignored local source folders. This command requires no FFmpeg if there are no input videos.
2. Copy source videos into `.shortform-inbox/ai-ugc/` or `.shortform-inbox/real-estate/`. Use descriptive filenames, such as `Fitness_AI_UGC_Ad.mp4`. MP4, MOV, M4V, WEBM and MKV inputs are accepted.
3. Set `FFMPEG_PATH` if FFmpeg is not on PATH, then run `npm run add-shorts`. It exports web-ready H.264/AAC MP4 and WebP poster frames into `public/videos/shortform/<category>/`, leaving original inputs untouched. Only new inputs are encoded; existing outputs are not overwritten. Originals and local import records are ignored by Git. Keep a separate backup of originals. Move already-imported inbox files elsewhere if the local state is removed or an output collision occurs.
4. Run `npm run dev`, review playback and title accuracy, then commit the new public assets and catalog/override changes. Do not commit the inbox. Verify client permission before publishing samples.

Already optimized MP4 files can be copied directly into `public/videos/shortform/ai-ugc/` or `public/videos/shortform/real-estate/`. Run `npm run shorts:catalog` (or start a new development/build process); no FFmpeg is needed. Optional same-stem .webp posters are detected automatically. Keep each published asset below GitHub's file limit.

### Customize titles and order

Edit `src/data/shortform-overrides.json`, using paths relative to public (no leading slash). The filename formatter does not inspect footage. For example:

```json
{
  "videos/shortform/ai-ugc/Fitness_AI_UGC_Ad.mp4": {
    "title": "Fitness AI UGC — Product Demo",
    "order": -1
  },
  "videos/Short1.mp4": {
    "title": "Fitness AI UGC Ad"
  }
}
```

Supported overrides: title, order (lower comes first), category (ai-ugc or realestate), and hidden (true hides the entry). Existing eight titles and ordering are preserved by default; new files follow them, sorted by category and filename. Run `npm run shorts:catalog` after editing overrides. No API or AI service is required. The generated catalog is safe to commit and should not be edited directly.

Catalog tests: `npm run test:shorts`. The build step scans files already in the repository; it does not run FFmpeg or upload videos automatically. For future large libraries, consider external media hosting rather than accumulating hundreds of MP4 files in Git.
