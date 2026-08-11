"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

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

  const sectionRef = useRef<HTMLElement>(null);

  const filteredItems = mediaItems.filter(
    (item) => item.type === filter
  );

  /*
   * ============================================================
   * GALLERY SCROLL PROGRESS
   * ============================================================
   */

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  /*
   * ============================================================
   * GALLERY HEADING
   * ============================================================
   */

  const headingY = useTransform(
    scrollYProgress,
    [0, 0.18, 0.35],
    [45, 12, 0]
  );

  const headingOpacity = useTransform(
    scrollYProgress,
    [0, 0.16, 0.32],
    [0, 0.6, 1]
  );

  /*
   * ============================================================
   * DESCRIPTION
   * ============================================================
   */

  const descriptionY = useTransform(
    scrollYProgress,
    [0.05, 0.3],
    [25, 0]
  );

  const descriptionOpacity = useTransform(
    scrollYProgress,
    [0.08, 0.3],
    [0, 1]
  );

  /*
   * ============================================================
   * FILTERS
   * ============================================================
   */

  const filtersY = useTransform(
    scrollYProgress,
    [0.1, 0.32],
    [20, 0]
  );

  const filtersOpacity = useTransform(
    scrollYProgress,
    [0.12, 0.32],
    [0, 1]
  );

  /*
   * ============================================================
   * GALLERY CONTENT EXIT
   * ============================================================
   *
   * As the user reaches the bottom of the gallery,
   * the content subtly fades and scales down.
   */

  const galleryContentOpacity = useTransform(
    scrollYProgress,
    [0.68, 0.84, 1],
    [1, 0.95, 0.45]
  );

  const galleryContentScale = useTransform(
    scrollYProgress,
    [0.7, 1],
    [1, 0.985]
  );

  /*
   * ============================================================
   * TITLE EXIT
   * ============================================================
   */

  const titleOpacity = useTransform(
    scrollYProgress,
    [0.68, 0.84, 0.96],
    [1, 0.5, 0]
  );

  const titleY = useTransform(
    scrollYProgress,
    [0.68, 0.96],
    [0, -20]
  );

  /*
   * ============================================================
   * DARK TRANSITION
   * ============================================================
   *
   * The bottom of the gallery gradually becomes darker.
   *
   * IMPORTANT:
   * This is tied directly to scrollYProgress, so it naturally
   * reverses when the user scrolls back upward.
   */

  const transitionOpacity = useTransform(
    scrollYProgress,
    [0.55, 0.7, 0.84, 1],
    [0, 0.08, 0.45, 0.95]
  );

  /*
   * ============================================================
   * DARK TRANSITION HEIGHT
   * ============================================================
   *
   * The dark area grows upward as the user approaches
   * the next section.
   */

  const transitionHeight = useTransform(
    scrollYProgress,
    [0.55, 0.72, 0.9, 1],
    ["0%", "15%", "55%", "100%"]
  );

  /*
   * ============================================================
   * FINAL DARK FADE
   * ============================================================
   */

  const bottomFadeOpacity = useTransform(
    scrollYProgress,
    [0.7, 0.88, 1],
    [0, 0.45, 1]
  );

  /*
   * ============================================================
   * FULLSCREEN VIDEO HANDLING
   * ============================================================
   */

  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        const allVideos =
          document.querySelectorAll<HTMLVideoElement>(
            "#gallery video"
          );

        allVideos.forEach((video) => {
          video.muted = true;
          video.play().catch(() => {});
        });
      }
    };

    document.addEventListener(
      "fullscreenchange",
      handleFullscreenChange
    );

    document.addEventListener(
      "webkitfullscreenchange",
      handleFullscreenChange
    );

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange
      );

      document.removeEventListener(
        "webkitfullscreenchange",
        handleFullscreenChange
      );
    };
  }, []);

  /*
   * ============================================================
   * VIDEO CLICK
   * ============================================================
   */

  const handleVideoClick = async (
    event: React.MouseEvent<HTMLVideoElement>
  ) => {
    const video = event.currentTarget;

    const allVideos =
      document.querySelectorAll<HTMLVideoElement>(
        "#gallery video"
      );

    allVideos.forEach((otherVideo) => {
      if (otherVideo !== video) {
        otherVideo.pause();
      }
    });

    video.muted = false;

    try {
      await video.play();
    } catch (error) {
      console.error("Video playback failed:", error);
    }

    if (video.requestFullscreen) {
      try {
        await video.requestFullscreen();
      } catch (error) {
        console.error(
          "Fullscreen request failed:",
          error
        );
      }
    } else if (
      (
        video as HTMLVideoElement & {
          webkitRequestFullscreen?: () => Promise<void>;
        }
      ).webkitRequestFullscreen
    ) {
      try {
        await (
          video as HTMLVideoElement & {
            webkitRequestFullscreen: () => Promise<void>;
          }
        ).webkitRequestFullscreen!();
      } catch (error) {
        console.error(
          "Webkit fullscreen request failed:",
          error
        );
      }
    }
  };

  /*
   * ============================================================
   * RENDER
   * ============================================================
   */

  return (
    <section
      ref={sectionRef}
      className="section section-alt gallery-section"
      id="gallery"
    >
      {/* ======================================================
          MAIN GALLERY CONTENT
          ====================================================== */}

      <motion.div
        className="container gallery-content"
        style={{
          opacity: galleryContentOpacity,
          scale: galleryContentScale,
        }}
      >
        {/* ====================================================
            GALLERY HEADING
            ==================================================== */}

        <motion.div
          className="section-heading gallery-heading"
          style={{
            y: headingY,
            opacity: headingOpacity,
          }}
        >
          <motion.div
            style={{
              y: titleY,
              opacity: titleOpacity,
            }}
          >
            <p className="eyebrow">
              CREATIVE WORK
            </p>

            <h2>
              Through my lens.
            </h2>
          </motion.div>

          <motion.p
            style={{
              y: descriptionY,
              opacity: descriptionOpacity,
            }}
          >
            A selection of photography and visual work from
            weddings, events, portraits, and creative projects.
          </motion.p>
        </motion.div>

        {/* ====================================================
            FILTERS
            ==================================================== */}

        <motion.div
          className="gallery-filters"
          style={{
            y: filtersY,
            opacity: filtersOpacity,
          }}
        >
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
        </motion.div>

        {/* ====================================================
            GALLERY GRID
            ==================================================== */}

        <div className="gallery-grid">
          {filteredItems.map((item, index) => (
            <GalleryItem
              key={item.src}
              item={item}
              index={index}
              hoveredIndex={hoveredIndex}
              setHoveredIndex={setHoveredIndex}
              onVideoClick={handleVideoClick}
            />
          ))}
        </div>
      </motion.div>

      {/* ======================================================
          DARK ATMOSPHERE
          ====================================================== */}

      <motion.div
        className="gallery-transition"
        aria-hidden="true"
        style={{
          opacity: transitionOpacity,
          height: transitionHeight,
        }}
      />

      {/* ======================================================
          FINAL DARK FADE
          ====================================================== */}

      <motion.div
        className="gallery-bottom-fade"
        aria-hidden="true"
        style={{
          opacity: bottomFadeOpacity,
        }}
      />
    </section>
  );
}

/*
 * ==============================================================
 * INDIVIDUAL GALLERY ITEM
 * ==============================================================
 */

function GalleryItem({
  item,
  index,
  hoveredIndex,
  setHoveredIndex,
  onVideoClick,
}: {
  item: (typeof mediaItems)[number];
  index: number;
  hoveredIndex: number | null;
  setHoveredIndex: (index: number | null) => void;
  onVideoClick: (
    event: React.MouseEvent<HTMLVideoElement>
  ) => void;
}) {
  const itemRef = useRef<HTMLDivElement>(null);

  /*
   * ============================================================
   * INDIVIDUAL SCROLL PROGRESS
   * ============================================================
   */

  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ["start end", "end start"],
  });

  /*
   * ============================================================
   * DIFFERENT PARALLAX SPEEDS
   * ============================================================
   */

  const parallaxValues = [
    [0, -18],
    [18, -28],
    [-12, 20],
    [28, -35],
  ];

  const selectedParallax =
    parallaxValues[index % parallaxValues.length];

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      selectedParallax[0],
      0,
      selectedParallax[1],
    ]
  );

  /*
   * ============================================================
   * IMAGE EXPANSION
   * ============================================================
   */

  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.35, 0.65, 1],
    [0.98, 1.025, 1.05, 1.015]
  );

  /*
   * ============================================================
   * MOUSE MOVEMENT
   * ============================================================
   */

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothMouseX = useSpring(mouseX, {
    stiffness: 120,
    damping: 22,
    mass: 0.5,
  });

  const smoothMouseY = useSpring(mouseY, {
    stiffness: 120,
    damping: 22,
    mass: 0.5,
  });

  /*
   * ============================================================
   * HOVER LIFT
   * ============================================================
   */

  const hoverY = useSpring(0, {
    stiffness: 150,
    damping: 20,
  });

  /*
   * ============================================================
   * MOUSE MOVE
   * ============================================================
   */

  const handleMouseMove = (
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    const rect =
      event.currentTarget.getBoundingClientRect();

    const x =
      ((event.clientX - rect.left) /
        rect.width -
        0.5) *
      8;

    const y =
      ((event.clientY - rect.top) /
        rect.height -
        0.5) *
      8;

    mouseX.set(x);
    mouseY.set(y);
  };

  /*
   * ============================================================
   * MOUSE ENTER
   * ============================================================
   */

  const handleMouseEnter = () => {
    setHoveredIndex(index);
    hoverY.set(-3);
  };

  /*
   * ============================================================
   * MOUSE LEAVE
   * ============================================================
   */

  const handleMouseLeave = () => {
    setHoveredIndex(null);

    mouseX.set(0);
    mouseY.set(0);

    hoverY.set(0);
  };

  /*
   * ============================================================
   * RENDER ITEM
   * ============================================================
   */

  return (
    <motion.div
      ref={itemRef}
      className={`gallery-item gallery-item-${index + 1}`}
      initial={{
        opacity: 0,
        scale: 0.97,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
        y: 0,
      }}
      viewport={{
        once: false,
        amount: 0.12,
      }}
      transition={{
        duration: 0.75,
        delay: index * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{
        y: hoverY,
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
      {/* ====================================================
          MEDIA PARALLAX
          ==================================================== */}

      <motion.div
        className="gallery-media"
        style={{
          y: parallaxY,
          scale: imageScale,
          x: smoothMouseX,
        }}
      >
        <motion.div
          className="gallery-media-inner"
          style={{
            y: smoothMouseY,
          }}
        >
          {item.type === "video" ? (
            <video
              src={item.src}
              autoPlay
              loop
              muted
              playsInline
              controls={hoveredIndex === index}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
                display: "block",
                cursor: "pointer",
              }}
              onClick={onVideoClick}
            />
          ) : (
            <img
              src={item.src}
              alt={item.title}
              loading="lazy"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
                display: "block",
              }}
            />
          )}
        </motion.div>
      </motion.div>

      {/* ====================================================
          OVERLAY
          ==================================================== */}

      <div className="gallery-overlay">
        <span>{item.title}</span>
      </div>
    </motion.div>
  );
}