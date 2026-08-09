"use client";

import { motion } from "motion/react";

const photos = [
  {
    src: "/images/photo1.jpg",
    title: "Photography",
  },
  {
    src: "/images/photo2.jpg",
    title: "Creative Work",
  },
  {
    src: "/images/photo3.jpg",
    title: "Event Coverage",
  },
  {
    src: "/images/photo4.jpg",
    title: "Portrait",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="section">
      <div className="container">
        <div className="section-heading gallery-heading">
          <div>
            <p className="eyebrow">CREATIVE WORK</p>
            <h2>Behind the camera.</h2>
          </div>

          <p>
            A selection of photography and visual work showcasing my
            creative side.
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