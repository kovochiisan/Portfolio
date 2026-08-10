"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";

const mediaItems = [
  {
    src: "/images/Photo1.jpg",
    title: "Wedding Photography",
    type: "photo",
  },
  {
    src: "/images/Photo2.jpg",
    title: "Debut & Events",
    type: "photo",
  },
  {
    src: "/images/Photo3.jpg",
    title: "Portrait Photography",
    type: "photo",
  },
  {
    src: "/images/Photo4.jpg",
    title: "Creative & Promotional",
    type: "photo",
  },
  {
    src: "/videos/Video1.mp4",
    title: "KJO Paper Impression – Short Commercial",
    type: "video",
  },
  {
    src: "/videos/Video2.mp4",
    title: "KJO Tarpaulin Printing – Short Commercial",
    type: "video",
  },
  {
    src: "/videos/Video3.mp4",
    title: "Dance Concept Visual",
    type: "video",
  },
  {
    src: "/videos/Video4.mp4",
    title: "CTU Tuburan Campus – Institutional Film",
    type: "video",
  },
];

export default function Gallery() {
  const [filter, setFilter] = useState<"photo" | "video">("photo");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const filteredItems = mediaItems.filter((item) => item.type === filter);

  useEffect(() => {
    // Automatically re-mute videos and resume background looping when exiting fullscreen
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        const allVideos = document.querySelectorAll<HTMLVideoElement>("#gallery video");
        allVideos.forEach((v) => {
          v.muted = true;
          v.play().catch(() => {});
        });
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("webkitfullscreenchange", handleFullscreenChange);
    };
  }, []);

  const handleVideoClick = async (e: React.MouseEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;

    // Pause all other videos
    const allVideos = document.querySelectorAll<HTMLVideoElement>("#gallery video");
    allVideos.forEach((v) => {
      if (v !== video) {
        v.pause();
      }
    });

    // Unmute and ensure audio playback
    video.muted = false;
    try {
      await video.play();
    } catch (err) {
      console.error("Autoplay failed:", err);
    }

    // Trigger standard fullscreen
    if (video.requestFullscreen) {
      video.requestFullscreen();
    } else if ((video as any).webkitRequestFullscreen) {
      (video as any).webkitRequestFullscreen();
    } else if ((video as any).msRequestFullscreen) {
      (video as any).msRequestFullscreen();
    }
  };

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

        <div className="gallery-filters">
          <button
            className={filter === "photo" ? "active" : ""}
            onClick={() => setFilter("photo")}
          >
            Photos
          </button>
          <button
            className={filter === "video" ? "active" : ""}
            onClick={() => setFilter("video")}
          >
            Videos
          </button>
        </div>

        <div className="gallery-grid">
          {filteredItems.map((item, index) => (
            <motion.div
              className={`gallery-item gallery-item-${index + 1}`}
              key={item.src}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {item.type === "video" ? (
                <video
                  src={item.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls={hoveredIndex === index}
                  style={{ cursor: "pointer" }}
                  onClick={handleVideoClick}
                />
              ) : (
                <img src={item.src} alt={item.title} />
              )}

              <div className="gallery-overlay">
                <span>{item.title}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}