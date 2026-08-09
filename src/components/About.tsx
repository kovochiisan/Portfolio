"use client";

import { motion } from "motion/react";
import { Code2, Camera, Video, Palette } from "lucide-react";

const interests = [
  {
    icon: Code2,
    title: "Web Development",
    text: "Building responsive web applications using React, JavaScript, PHP, MySQL, and modern web technologies.",
  },
  {
    icon: Camera,
    title: "Photography",
    text: "Capturing events and creating compelling images through composition, lighting, and creative direction.",
  },
  {
    icon: Video,
    title: "Videography",
    text: "Shooting and editing event highlights, music videos, promotional content, and other creative projects.",
  },
  {
    icon: Palette,
    title: "Creative Production",
    text: "Creating and refining visual content using Adobe Photoshop, Lightroom, Premiere Pro, After Effects, and Luminar.",
  },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">ABOUT ME</p>
          <h2>Where technology meets visual creativity.</h2>
        </div>

        <div className="about-grid">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p>
              I’m an Information Technology graduate and Magna Cum Laude with
              hands-on experience in web development, technical support, and
              creative production.
            </p>

            <p>
              Alongside building web applications and working with technologies
              like React, JavaScript, PHP, and MySQL, I also work as a photo and
              video creator, covering weddings, debuts, birthdays, music videos,
              promotional content, and other events.
            </p>

            <p>
              I enjoy combining technical problem-solving with visual creativity, from developing functional applications to capturing and producing engaging photo and video content.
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