"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-background" />

      <div className="container hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="eyebrow">
            IT GRADUATE • PHOTO & VIDEO CREATOR
          </p>

          <h1>
            Seth Kovo I.
            <span> Gonzales</span>
          </h1>

          <p className="hero-description">
            IT graduate and Magna Cum Laude with hands-on experience in
            web development, technical support, photo and video
            production, and creative design.
          </p>

          <div className="hero-buttons">
            <a
              href="#projects"
              className="button button-primary"
            >
              View My Work
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#contact"
              className="button button-secondary"
            >
              Contact Me
              <Mail size={18} />
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/kovochiisan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <span className="github-icon">GH</span>
            </a>

            <a
              href="mailto:sethkovog@gmail.com"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="profile-frame">
            <div className="profile-placeholder">
              <img
                src="/images/seth-profile.png"
                alt="Seth Kovo I. Gonzales"
              />
            </div>
          </div>

          <div className="floating-card">
            <strong>2026</strong>
            <span>Magna Cum Laude</span>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="scroll-indicator"
      >
        <span>Scroll to explore</span>
        <ArrowDown size={16} />
      </a>
    </section>
  );
}