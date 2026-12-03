import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const site = "https://kovochiisan.vercel.app";
const title = "Seth Kovo Gonzales | Video Editor, AI Creator & Developer";
const description = "Real estate video editing, high-retention shorts, AI-powered advertisements, cinematic creative work, and software projects including KOVOSFX.";
export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: title, template: "%s | Seth Kovo Gonzales" },
  description,
  openGraph: { type: "website", siteName: "Seth Kovo Gonzales", title, description, url: site, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Seth Kovo Gonzales portfolio" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
};
const person = { "@context": "https://schema.org", "@type": "Person", name: "Seth Kovo I. Gonzales", url: site, jobTitle: "Video Editor, AI Video Creator and Software Developer", sameAs: ["https://github.com/kovochiisan"] };
const themeScript = "try{var t=localStorage.getItem('theme');document.documentElement.classList.toggle('light',t==='light'||(!t&&matchMedia('(prefers-color-scheme: light)').matches))}catch(e){}";
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en" suppressHydrationWarning><head><Script id="portfolio-theme" strategy="beforeInteractive">{themeScript}</Script></head><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(person).replace(/</g, "\\u003c")}}/>{children}</body></html>;
}
