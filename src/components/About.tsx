"use client";

import { motion } from "motion/react";
import { Code2, Camera, Video, Palette } from "lucide-react";

const interests = [
  {
    icon: Code2,
    title: "Web Development",
    text: "Building responsive and functional web applications using modern technologies.",
  },
  {
    icon: Camera,
    title: "Photography",
    text: "Creating visual stories through composition, lighting, and creative photography.",
  },
  {
    icon: Video,
    title: "Videography",
    text: "Capturing and editing video content for creative and professional projects.",
  },
  {
    icon: Palette,
    title: "Creative Design",
    text: "Using Adobe Creative Suite for graphics, photo manipulation, and video production.",
  },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">ABOUT ME</p>
          <h2>Technology meets creativity.</h2>
        </div>

        <div className="about-grid">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p>
              I am an Information Technology graduate with a strong interest
              in both technology and visual creativity.
            </p>

            <p>
              My experience includes web development, database-driven
              applications, technical support, photo and video production,
              graphic design, and digital printing operations.
            </p>

            <p>
              I enjoy learning new technologies and finding practical ways
              to combine technical skills with creative problem-solving.
            </p>
          </motion.div>

          <div className="about-cards">
            {interests.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  className="about-card"
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Icon size={26} />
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