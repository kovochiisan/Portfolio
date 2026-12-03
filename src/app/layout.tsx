import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const site = "https://kovochiisan.vercel.app";
const title = "Seth Kovo I. Gonzales | Video Editor & AI Video Creator";
const description = "Real estate long-form and short-form video editing, AI-powered ads, photography, and software projects including KOVOSFX.";
export const metadata: Metadata = {
  metadataBase: new URL(site),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", title, description, url: site, siteName: "Seth Kovo Gonzales" },
  twitter: { card: "summary_large_image", title, description },
};
const themeScript = "try{document.documentElement.classList.toggle('light',localStorage.getItem('theme')==='light')}catch(e){}";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><Script id="portfolio-theme" strategy="beforeInteractive">{themeScript}</Script></head>
      <body>{children}</body>
    </html>
  );
}
