<div align="center">

# Seth Kovo I. Gonzales — Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Motion](https://img.shields.io/badge/Motion-Animation-purple?style=for-the-badge)](https://motion.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

**Real Estate Video Editor • AI Ad Creator • Magna Cum Laude IT Graduate**

[Visit Live Portfolio](https://kovochiisan.vercel.app/)

</div>

---

## About

A personal portfolio showcasing real estate video editing, high-retention long-form and short-form content, AI-powered ads designed to sell, photography, videography, and technical projects. The website combines a responsive single-page layout with interactive media galleries, scroll-driven animations, mouse-tracking parallax, and dark/light themes.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| Next.js 16 (App Router) | Application framework |
| React 19 | Interactive components |
| TypeScript 5 | Typed application code |
| Tailwind CSS 4 and custom CSS | Styling and responsive layouts |
| Motion (`motion/react`) | Animation and scroll effects |
| Lucide React | Interface icons |
| Vercel | Website deployment |

## Website Features

- **Hero and About:** Professional introduction, academic background, creative skills, and parallax effects.
- **Experience and Skills:** Animated experience timeline and technical and creative capabilities.
- **Projects:** Featured software, web development, and IoT work.
- **Creative Gallery:** Photography and video samples with inline category filters and automatic pagination.
- **Short-Form Showreel:** Vertical AI ad and real estate video samples with category filtering and autoplay previews.
- **Resume and Contact:** Downloadable PDF resume, email and telephone links, and GitHub access.
- **Navigation and themes:** Active section indicator, mobile menu, and locally saved dark/light preference.
- **Media and accessibility:** Viewport-aware playback, pagination that pauses during interaction, mobile video controls, keyboard focus indicators, reduced-motion handling, and video error states.
- **SEO:** Page metadata, canonical URL, Open Graph sharing image, sitemap, and robots.txt.

## Creative Portfolio

The creative gallery currently lists 12 photographs and 8 video samples, covering events, portraits, aerial photography, promotional content, and film production.

The short-form showreel currently lists eight video entries, split between two categories:

| AI Ads | Real Estate Shorts |
| --- | --- |
| Fitness AI Ad | Dove Canyon Lifestyle Real Estate |
| Wellness Podcast UGC | Beverly Hills Property Walkthrough |
| Skincare AI Ad | Dove Canyon Real Estate Drive-Through |
| Limberwise Adjustable Knee Sleeve — AI Ad | Neighborhood & Lifestyle Spotlight |

These names reflect the configured showreel titles. Each page displays up to four items. Automatic pagination runs every five seconds in the creative gallery and every 5.5 seconds in the showreel when interaction and visibility conditions permit.

## Professional Experience

| Organization | Role | Period |
| --- | --- | --- |
| Finrow Realty Estates | Freelance Real Estate Video Editor | Aug 2026 – Present |
| Spectrum Films | Co-Founder · Photo & Video Creator | 2022 – Present |
| KJO Prints & Advertising Solutions | IT Intern | Feb 2026 – May 2026 |

**Education:** Information Technology graduate, Magna Cum Laude — Cebu Technological University, Tuburan Campus.

## Featured Technical Projects

### KOVOSFX — Sound Effects for Premiere Pro

A local sound effects management extension for Adobe Premiere Pro, released as a Windows beta. Features include a custom folder picker, virtualized browsing, interactive audio waveforms, favorites, preview settings, cache management, and automatic audio-track selection.

**Stack:** React, Vite, Tailwind CSS, Node.js, FFmpeg, Adobe CEP, and ExtendScript.

[Source code](https://github.com/kovochiisan/kovosfx) · [Download v0.3.0-beta](https://github.com/kovochiisan/kovosfx/releases/tag/v0.3.0-beta)

The beta is unsigned and requires a compatible Premiere Pro CEP installation. See the release for setup instructions.

### Smart Solar Monitoring and Control System for Off-grid Communities

An IoT capstone project for monitoring and controlling off-grid solar power systems.

### KJO Prints and Advertising Solutions Website Frontend Prototype

A responsive printing and advertising website prototype started during an IT internship and subsequently improved with a KJO-branded interface, scroll-driven animations, searchable service catalog, interactive gallery, multi-service quotation requests, artwork reference lists, browser print-to-PDF export, FAQ, and responsive image delivery. Includes SEO metadata and automated quality checks. Built with React, Vite, Tailwind CSS, JavaScript, and Framer Motion. The deployed demo remains a frontend prototype: requests can be prepared and exported locally, not submitted to an operational backend. Phase 7 backend work remains separate from the live demo.

[Source code](https://github.com/kovochiisan/kjo-website) · [Live demo](https://kjo-website.vercel.app/)

## Getting Started

Install Node.js and npm compatible with the project's Next.js version, then run:

```bash
git clone https://github.com/kovochiisan/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run typecheck
npm run build
npm audit
npm start
```

Use `npm start` after a successful production build.

## Updating Portfolio Media

Media is managed manually. There is no automatic import or generated catalog.

| Content | Asset location | Component |
| --- | --- | --- |
| Photography | `public/images/` | `src/components/Gallery.tsx` |
| Creative videos | `public/videos/` | `src/components/Gallery.tsx` |
| Short-form videos | `public/videos/` | `src/components/ShortFormReels.tsx` |
| Resume | `public/Seth-Kovo-Gonzales-Resume.pdf` | `src/components/Resume.tsx` |

To add a short-form video, copy the MP4 to `public/videos/` and add an entry to the existing `reelItems` array in `ShortFormReels.tsx`. For example:

```tsx
{
  src: "/videos/Short9.mp4",
  title: "Example AI Product Ad",
  category: "ai-ads",
},
```

Use `ai-ads` for AI advertising samples and `realestate` for real estate videos. Edit the `title` field to rename a video, and reorder the array to change its position. The showreel calculates pagination automatically from the array.

For the creative gallery, add entries to its `mediaItems` array using the correct asset path, title, and `photo` or `video` type. Review changes locally before committing and publishing. Only publish media you have permission to showcase.

## Maintenance and Media Optimization

Video previews are designed to pause outside the viewport or when the browser tab is hidden. Pagination pauses during hovering, keyboard focus, or video selection; changing pages manually or leaving the section clears the selected-video hold. Reduced-motion preferences disable automatic pagination and preview autoplay.

An optional offline FFmpeg script is available for creating compressed review copies of the MP4 files in `public/videos/`:

```bash
node scripts/optimize-media.mjs --export
```

FFmpeg must be on PATH or configured through `FFMPEG_PATH`. The script writes to a sibling `Portfolio-optimized-videos` folder, skips existing outputs, and does not overwrite the originals. Its 1080 × 1080 bounding box reduces vertical video resolution as well as landscape video resolution. Review quality and file size before replacing any assets.

The GitHub Actions quality workflow installs the locked dependencies with npm ci, checks ESLint, builds the Next.js production bundle, verifies TypeScript, and runs npm audit (failing for high or critical advisories). The scheduled weekly run checks for newly disclosed dependency vulnerabilities. If an audit reports issues, review npm audit, use npm audit fix without --force where compatible, then rerun lint, typecheck and build before committing the reviewed lockfile. Before publishing changes, also check mobile layout, theme switching, contact links, video playback, and pagination. Actual loading performance depends on media size, network connection, and device; no benchmark scores are claimed here.

---

[Live Portfolio](https://kovochiisan.vercel.app/) · [GitHub](https://github.com/kovochiisan)
