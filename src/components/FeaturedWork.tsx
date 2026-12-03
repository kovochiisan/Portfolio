import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Film, Sparkles } from "lucide-react";
const items = [
  { label: "01 / CLIENT WORK", title: "Real Estate Video Editing", description: "Long-form YouTube content, neighborhood tours, property walkthroughs, and high-retention short-form edits.", href: "/work/real-estate", icon: Film },
  { label: "02 / CREATIVE PRODUCTION", title: "AI UGC & Direct-Response Ads", description: "AI-assisted actors, product visuals, hooks, pacing, and ads designed to sell.", href: "/work/ai-ads", icon: Sparkles },
  { label: "03 / SOFTWARE", title: "KOVOSFX — Premiere Pro Extension", description: "My published sound effects tool built for a faster editing workflow.", href: "/projects/kovosfx", icon: null },
];
export default function FeaturedWork() {
  return <section id="featured" className="section"><div className="container"><div className="section-heading"><p className="eyebrow">SELECTED WORK</p><h2>Creative work. Practical technology.</h2></div><div className="v2-feature-grid">{items.map(item => { const Icon = item.icon; return <Link href={item.href} className="v2-feature-card" key={item.href}><div className="v2-feature-art">{Icon ? <><Icon size={48} aria-hidden="true"/><span>{item.label}</span></> : <Image src="/images/kovosfx-cover.svg" alt="KOVOSFX brand artwork" fill sizes="(max-width: 700px) 100vw, 350px" unoptimized/>}</div><div className="v2-feature-copy"><p className="eyebrow">{item.label}</p><h3>{item.title}</h3><p>{item.description}</p><span className="v2-feature-link">Explore work <ArrowUpRight size={16}/></span></div></Link>})}</div><div className="v2-achievements"><span>Magna Cum Laude · BS Information Technology</span><span>Film Fest 2024 · Grand Champion & Best Cinematography, <i>Unspoken</i></span><span>Creator of KOVOSFX · Published Windows beta</span></div></div></section>;
}
