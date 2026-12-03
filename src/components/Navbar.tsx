"use client";

import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "Work", href: "#featured" },
  { name: "Showreel", href: "#shortform-reel" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Gallery", href: "#gallery" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [lightMode, setLightMode] = useState(false);
  const [active, setActive] = useState("#home");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setLightMode(root.classList.contains("light"));
    sync();
    const themeObserver = new MutationObserver(sync);
    themeObserver.observe(root, { attributes: true, attributeFilter: ["class"] });
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      let next = "#home";
      for (const link of links) {
        const node = document.querySelector(link.href);
        if (node && node.getBoundingClientRect().top <= line) next = link.href;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) next = "#contact";
      setActive(next);
      setScrolled(window.scrollY > 600);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      root.style.setProperty("--page-progress", (max > 0 ? Math.min(1, window.scrollY / max) : 0).toString());
    };
    const scroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", key);
    return () => { themeObserver.disconnect(); cancelAnimationFrame(frame); window.removeEventListener("scroll", scroll); window.removeEventListener("resize", scroll); document.removeEventListener("keydown", key); };
  }, []);
  function toggleTheme() {
    const next = !document.documentElement.classList.contains("light");
    document.documentElement.classList.toggle("light", next);
    try { localStorage.setItem("theme", next ? "light" : "dark"); } catch {}
  }
  return (
    <header className="navbar">
      <div className="container nav-container">
        <a href="#home" className="logo" aria-label="Home">SK<span>.</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(link => <a key={link.href} href={link.href} aria-current={active === link.href ? "location" : undefined}>{link.name}</a>)}
        </nav>
        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label={lightMode ? "Switch to dark mode" : "Switch to light mode"}>{lightMode ? <Moon size={18}/> : <Sun size={18}/>}</button>
          <button className="mobile-menu-button" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} aria-controls={open ? "mobile-navigation" : undefined}>{open ? <X size={24}/> : <Menu size={24}/>}</button>
        </div>
      </div>
      {open && <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">{links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)} aria-current={active === link.href ? "location" : undefined}>{link.name}</a>)}<button className="mobile-theme-button" onClick={toggleTheme}>{lightMode ? "Dark Mode" : "Light Mode"}</button></nav>}
      <div className="v2-scroll-progress" aria-hidden="true"/>
      {scrolled && <a className="v2-back-top" href="#home" aria-label="Back to top">↑</a>}
    </header>
  );
}
