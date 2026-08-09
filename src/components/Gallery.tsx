"use client";

import { motion } from "motion/react";

const photos = [
  {
    src: "/images/Photo1.jpg",
    title: "Wedding Photography",
  },
  {
    src: "/images/Photo2.jpg",
    title: "Debut & Events",
  },
  {
    src: "/images/Photo3.jpg",
    title: "Portrait Photography",
  },
  {
    src: "/images/Photo4.jpg",
    title: "Creative & Promotional",
  },
];

export default function Gallery() {
  return (
    <section className="section section-alt" id="gallery">
      <div className="container">
        <div className="section-heading gallery-heading">
          <div>
            <p className="eyebrow">CREATIVE WORK</p>
            <h2>Through my lens.</h2>
          </div>

          <p>
            A selection of photography and visual work from weddings,
            events, portraits, and creative projects.
          </p>
        </div>

        <div className="gallery-grid">
          {photos.map((photo, index) => (
            <motion.div
              className={`gallery-item gallery-item-${index + 1}`}
              key={photo.src}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <img src={photo.src} alt={photo.title} />

              <div className="gallery-overlay">
                <span>{photo.title}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}