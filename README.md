<div align="center">

# ⚡ Seth Kovo I. Gonzales — Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Motion](https://img.shields.io/badge/Motion-Animation-purple?style=for-the-badge&logo=framer&logoColor=white)](https://motion.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

_Video Editor • AI Video Creator • Software Developer • Magna Cum Laude_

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

---

## Portfolio 2.0

- Featured real estate, AI advertising and KOVOSFX work; dedicated case study routes.
- Click-to-play media previews with keyboard-accessible native dialogs; manual gallery paging.
- Functional contact links, active navigation, reduced-motion handling, and print-ready resume.
- Open Graph metadata, sitemap, robots and structured data.

### Optional local media optimization

The existing videos are preserved in this branch. To generate actual WebP poster frames and smaller MP4s, run from the repository root with FFmpeg available on PATH (or set FFMPEG_PATH):

```bash
node scripts/optimize-media.mjs
node scripts/optimize-media.mjs --apply
```

Originals are backed up to a sibling Portfolio-media-backup folder outside the repository. Inspect quality, preview playback, and review git status before committing. The site uses generated posters when present; otherwise it displays a lightweight play card. The script does not rewrite Git history. No new analytics provider is configured; choose a privacy-friendly provider and review its settings before enabling tracking. Add approved testimonials and actual KOVOSFX screenshots when available. The updated resume is printable at /resume; the original PDF is unchanged.

### Validation

Run npm ci, npm run lint, npx tsc --noEmit, npm run build, and inspect the Vercel preview. Test keyboard navigation, dialog close/focus restoration, mobile playback, theme switching, case-study links, and contact buttons. Measure Lighthouse before and after media optimization.
