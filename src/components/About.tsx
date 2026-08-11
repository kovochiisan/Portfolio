"use client";

import { motion } from "motion/react";
import { Code2, Camera, Video, Palette } from "lucide-react";

const interests = [
  {
    icon: Code2,
    title: "Web Development",
    text: "Building responsive web applications using React, JavaScript, PHP, MySQL, and modern web technologies.",
    xOffset: -50,
  },
  {
    icon: Camera,
    title: "Photography",
    text: "Capturing events and creating compelling images through composition, lighting, and creative direction.",
    xOffset: 50,
  },
  {
    icon: Video,
    title: "Videography",
    text: "Shooting and editing event highlights, music videos, promotional content, and other creative projects.",
    xOffset: -50,
  },
  {
    icon: Palette,
    title: "Creative Production",
    text: "Creating and refining visual content using Adobe Photoshop, Lightroom, Premiere Pro, After Effects, and Luminar.",
    xOffset: 50,
  },
];

const headingLines = ["Where technology meets", "visual creativity."];

const paragraphs = [
  "I’m an Information Technology graduate and Magna Cum Laude with hands-on experience in web development, technical support, and creative production.",
  "Alongside building web applications and working with technologies like React, JavaScript, PHP, and MySQL, I also work as a photo and video creator, covering weddings, debuts, birthdays, music videos, promotional content, and other events.",
  "I enjoy combining technical problem-solving with visual creativity, from developing functional applications to capturing and producing engaging photo and video content.",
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