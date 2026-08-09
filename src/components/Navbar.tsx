"use client";

import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [lightMode, setLightMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
      document.documentElement.classList.add("light");
      setLightMode(true);
    }
  }, []);

  function toggleTheme() {
    const nextMode = !lightMode;

    document.documentElement.classList.toggle("light", nextMode);

    localStorage.setItem(
      "theme",
      nextMode ? "light" : "dark"
    );

    setLightMode(nextMode);
  }

  return (
    <header className="navbar">
      <div className="container nav-container">

        <a href="#home" className="logo">
          SK<span>.</span>
        </a>

        <nav className="desktop-nav">
          {links.map((link) => (
            <a key={link.name} href={link.href}>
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
              lightMode
                ? "Switch to dark mode"
                : "Switch to light mode"
            }
            title={
              lightMode
                ? "Switch to dark mode"
                : "Switch to light mode"
            }
          >
            {lightMode ? (
              <Moon size={18} />
            ) : (
              <Sun size={18} />
            )}
          </button>

          {/* Mobile Menu */}
          <button
            className="mobile-menu-button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>
      </div>

      {open && (
        <nav className="mobile-nav">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.name}
            </a>
          ))}

          <button
            className="mobile-theme-button"
            onClick={toggleTheme}
          >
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