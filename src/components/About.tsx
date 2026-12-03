"use client";

import { motion } from "motion/react";
import { Code2, Camera, Video, Palette } from "lucide-react";

const interests = [
  {
    icon: Code2,
    title: "Web Development",
    text: "Building responsive and modern web applications using React, Next.js, JavaScript, PHP, MySQL, Tailwind CSS, and Vercel.",
    xOffset: -50,
  },
  {
    icon: Camera,
    title: "Photography",
    text: "Capturing weddings, debuts, birthdays, and other events with a focus on composition, lighting, and storytelling.",
    xOffset: 50,
  },
  {
    icon: Video,
    title: "Videography",
    text: "Producing event highlights, music videos, promotional content, and creative projects from shooting through final edit.",
    xOffset: -50,
  },
  {
    icon: Palette,
    title: "Creative Production",
    text: "Creating and refining visual content with Premiere Pro, Google Flow, ElevenLabs, Lightroom, Photoshop, and After Effects.",
    xOffset: 50,
  },
];

const headingLines = ["Where technology meets", "visual creativity."];

const paragraphs = [
  "I’m a real estate video editor and AI ad creator specializing in high-retention long-form and short-form content and direct-response ads designed to sell. I’m also a Magna Cum Laude Information Technology graduate with a background in photography and web development.",
  "I’m also the co-founder of Spectrum Films, a creative group where I’ve spent several years producing photo and video content for weddings, debuts, birthdays, music videos, promotional projects, and other events.",
  "I enjoy bringing technology and creativity together — from building modern web applications with Next.js to capturing and producing visual stories through photography and videography.",
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">ABOUT ME</p>

          <h2>
            {headingLines.map((line, index) => (
              <div
                key={index}
                style={{
                  overflow: "hidden",
                  display: "block",
                  lineHeight: "1.2",
                }}
              >
                <motion.span
                  style={{ display: "block" }}
                  initial={{ opacity: 0, y: "100%" }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-50px" }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                    ease: [0.215, 0.61, 0.355, 1],
                  }}
                >
                  {line}
                </motion.span>
              </div>
            ))}
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-text">
            {paragraphs.map((text, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                  ease: "easeOut",
                }}
              >
                {text}
              </motion.p>
            ))}
          </div>

          <div className="about-cards">
            {interests.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="about-card"
                  key={item.title}
                  initial={{ opacity: 0, x: item.xOffset }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, margin: "-50px" }}
                  whileHover={{ scale: 1.02 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                >
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Icon size={26} />
                  </motion.div>

                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
