"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Gallery", href: "#gallery" },
  { name: "Showreel", href: "#shortform-reel" },
  { name: "Contact", href: "#contact" },
];

// The document class is the source of truth for the saved theme.
function subscribeToTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}
const getThemeSnapshot = () => document.documentElement.classList.contains("light");
const getServerThemeSnapshot = () => false;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const lightMode = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let active = "#home";
      for (const link of links) {
        const section = document.querySelector(link.href);
        if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.32) active = link.href;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) active = "#contact";
      setActiveSection(active);
    };
    const queueUpdate = () => { if (!frame) frame = requestAnimationFrame(update); };
    queueUpdate();
    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", queueUpdate);
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queueUpdate);
      window.removeEventListener("resize", queueUpdate);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  function toggleTheme() {
    const nextMode = !getThemeSnapshot();

    document.documentElement.classList.toggle("light", nextMode);

    try { localStorage.setItem("theme", nextMode ? "light" : "dark"); } catch {}

  }

  return (
    <header className="navbar">
      <div className="container nav-container">
        <a href="#home" className="logo">
          SK<span>.</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.name} href={link.href} aria-current={activeSection === link.href ? "location" : undefined}>
              {link.name}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          {/* Theme Toggle */}
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={
              lightMode ? "Switch to dark mode" : "Switch to light mode"
            }
            title={lightMode ? "Switch to dark mode" : "Switch to light mode"}
          >
            {lightMode ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Mobile Menu */}
          <button
            className="mobile-menu-button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls={open ? "mobile-navigation" : undefined}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
          {links.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setOpen(false)} aria-current={activeSection === link.href ? "location" : undefined}>
              {link.name}
            </a>
          ))}

          <button className="mobile-theme-button" onClick={toggleTheme}>
            {lightMode ? (
              <>
                <Moon size={17} />
                Dark Mode
              </>
            ) : (
              <>
                <Sun size={17} />
                Light Mode
              </>
            )}
          </button>
        </nav>
      )}
    </header>
  );
}
