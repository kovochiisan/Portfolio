"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { usePreviewVisibility } from "./usePreviewVisibility";
import {
  AnimatePresence,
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
    src: "/images/Photo5.jpg",
    title: "Wedding Story",
    type: "photo",
  },
  {
    src: "/images/Photo6.jpg",
    title: "Portraits & Editorial",
    type: "photo",
  },
  {
    src: "/images/Photo7.jpg",
    title: "Family Moments",
    type: "photo",
  },
  {
    src: "/images/Photo8.jpg",
    title: "Wedding Details",
    type: "photo",
  },
  {
    src: "/images/Photo9.jpg",
    title: "Wedding Details",
    type: "photo",
  },
  {
    src: "/images/Photo10.jpg",
    title: "Aerial Photography",
    type: "photo",
  },
  {
    src: "/images/Photo11.jpg",
    title: "Wedding Portraits",
    type: "photo",
  },
  {
    src: "/images/Photo12.jpg",
    title: "Night Cityscape",
    type: "photo",
  },
  {
    src: "/videos/Video1.mp4",
    title: "KJO Paper Impression",
    type: "video",
  },
  {
    src: "/videos/Video2.mp4",
    title: "KJO Tarpaulin Printing",
    type: "video",
  },
  {
    src: "/videos/Video3.mp4",
    title: "Dance Concept Visual",
    type: "video",
  },
  {
    src: "/videos/Video4.mp4",
    title: "CTU Tuburan Institutional Film",
    type: "video",
  },
  {
    src: "/videos/Video5.mp4",
    title: "Why Choose Spectrum Films",
    type: "video",
  },
  {
    src: "/videos/Video6.mp4",
    title: "Pre-Debut Video Trailer",
    type: "video",
  },
  {
    src: "/videos/Video7.mp4",
    title: "KJO Book Binding",
    type: "video",
  },
  {
    src: "/videos/Video8.mp4",
    title: "KJO DTF Sticker",
    type: "video",
  },
];

export default function Gallery() {
  const [filter, setFilter] = useState<"photo" | "video">("photo");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [timerKey, setTimerKey] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  const sectionRef = useRef<HTMLElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [videoSelected, setVideoSelected] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);
  const pausePagination = isHovered || isFocused || videoSelected || !pageVisible;
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    let inView = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPageVisible(inView && !document.hidden && !reduced.matches);
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; if (!inView) setVideoSelected(false); sync(); });
    observer.observe(node);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); reduced.removeEventListener("change", sync); };
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();

    window.addEventListener("resize", checkMobile);

    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const baseItems = mediaItems.filter((item) => item.type === filter);

  const itemsPerPage = 4;
  const totalPages = Math.ceil(baseItems.length / itemsPerPage);

  const filteredItems = baseItems.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage,
  );

  const handlePageChange = useCallback((newPage: number) => {
    setVideoSelected(false);
    setCurrentPage(newPage);
    setTimerKey((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (totalPages <= 1 || pausePagination) return;

    const interval = setInterval(() => {
      setCurrentPage((prevPage) => (prevPage + 1) % totalPages);
      setTimerKey((prev) => prev + 1);
    }, 5000);

    return () => clearInterval(interval);
  }, [totalPages, timerKey, pausePagination]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const headingY = useTransform(scrollYProgress, [0, 0.18, 0.35], [45, 12, 0]);

  const headingOpacity = useTransform(
    scrollYProgress,
    [0, 0.16, 0.32],
    [0, 0.6, 1],
  );

  const descriptionY = useTransform(scrollYProgress, [0.05, 0.3], [25, 0]);

  const descriptionOpacity = useTransform(scrollYProgress, [0.08, 0.3], [0, 1]);

  const filtersY = useTransform(scrollYProgress, [0.1, 0.32], [20, 0]);

  const filtersOpacity = useTransform(scrollYProgress, [0.12, 0.32], [0, 1]);

  const galleryContentOpacity = useTransform(
    scrollYProgress,
    [0, 0.18, 0.35, 0.68, 0.84, 1],
    [0, 0.6, 1, 1, 0.65, 0],
  );

  const galleryContentScale = useTransform(
    scrollYProgress,
    [0.7, 1],
    [1, 0.985],
  );

  const titleOpacity = useTransform(
    scrollYProgress,
    [0.68, 0.84, 0.96],
    [1, 0.5, 0],
  );

  const titleY = useTransform(scrollYProgress, [0.68, 0.96], [0, -20]);


  const handleVideoClick = (event: React.MouseEvent<HTMLVideoElement>) => {
    const video = event.currentTarget;
    setVideoSelected(true);

    const allVideos =
      document.querySelectorAll<HTMLVideoElement>("#gallery video");

    allVideos.forEach((otherVideo) => {
      if (otherVideo !== video) {
        otherVideo.pause();
      }
    });
  };

  const desktopPageTwoLayout =
    !isMobile && currentPage === 1 && filter === "photo"
      ? {
          gridTemplateColumns: "repeat(4, 1fr)",
        }
      : {};

  return (
    <section
      ref={sectionRef}
      className="section section-alt gallery-section"
      id="gallery"
    >
      <motion.div
        className="container gallery-content"
        style={{
          opacity: galleryContentOpacity,
          scale: galleryContentScale,
          position: "relative",
          zIndex: 2,
        }}
      >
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
            <p className="eyebrow">CREATIVE WORK</p>

            <h2>Through my lens.</h2>
          </motion.div>

          <motion.p
            style={{
              y: descriptionY,
              opacity: descriptionOpacity,
            }}
          >
            A selection of photography and visual work from weddings, events,
            portraits, and creative projects.
          </motion.p>
        </motion.div>

        <motion.div
          className="gallery-filters"
          style={{
            y: filtersY,
            opacity: filtersOpacity,
          }}
        >
          <button
            className={filter === "photo" ? "active" : ""}
            aria-pressed={filter === "photo"}
            onClick={() => {
              setFilter("photo");
              setVideoSelected(false);
              setCurrentPage(0);
              setTimerKey((prev) => prev + 1);
            }}
          >
            Photos
          </button>

          <button
            className={filter === "video" ? "active" : ""}
            aria-pressed={filter === "video"}
            onClick={() => {
              setFilter("video");
              setVideoSelected(false);
              setCurrentPage(0);
              setTimerKey((prev) => prev + 1);
            }}
          >
            Videos
          </button>
        </motion.div>

        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsFocused(false); }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${filter}-${currentPage}`}
              initial={{
                opacity: 0,
                y: 20,
                scale: 0.98,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -20,
                scale: 0.98,
              }}
              transition={{
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="gallery-grid"
              style={desktopPageTwoLayout}
            >
              {filteredItems.map((item, index) => (
                <GalleryItem
                  key={`${item.src}-${index}`}
                  item={item}
                  index={index}
                  filter={filter}
                  currentPage={currentPage}
                  hoveredIndex={hoveredIndex}
                  setHoveredIndex={setHoveredIndex}
                  onVideoClick={handleVideoClick}
                  isMobile={isMobile}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {totalPages > 1 && (
            <div
              className="gallery-pagination"
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px",
                marginTop: "28px",
              }}
            >
              {Array.from({ length: totalPages }).map((_, pageIndex) => {
                const isActive = currentPage === pageIndex;

                return (
                  <button
                    key={pageIndex}
                    aria-label={`Page ${pageIndex + 1} of ${totalPages}`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => handlePageChange(pageIndex)}
                    style={{
                      background: "transparent",
                      border: "none",
                      padding: "8px 4px",
                      cursor: "pointer",

                    }}
                  >
                    <div
                      style={{
                        width: isActive ? "36px" : "16px",
                        height: "3px",
                        backgroundColor: isActive ? "var(--foreground)" : "var(--muted)",
                        borderRadius: "2px",
                        transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                        position: "relative",
                        overflow: "hidden",
                      }}
                    >
                      {isActive && (
                        <motion.div
                          key={timerKey}
                          initial={{
                            width: "0%",
                          }}
                          animate={{
                            width: pausePagination ? "0%" : "100%",
                          }}
                          transition={{
                            duration: 5,
                            ease: "linear",
                          }}
                          style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            height: "100%",
                            backgroundColor: "var(--foreground)",
                          }}
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}

function GalleryItem({
  item,
  index,
  filter,
  currentPage,
  hoveredIndex,
  setHoveredIndex,
  onVideoClick,
  isMobile,
}: {
  item: (typeof mediaItems)[number];
  index: number;
  filter: "photo" | "video";
  currentPage: number;
  hoveredIndex: number | null;
  setHoveredIndex: (index: number | null) => void;
  onVideoClick: (event: React.MouseEvent<HTMLVideoElement>) => void;
  isMobile: boolean;
}) {
  const itemRef = useRef<HTMLDivElement>(null);
  const videoRef = usePreviewVisibility();
  const [videoFailed, setVideoFailed] = useState(false);
  const [keyboardFocused, setKeyboardFocused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 0.5, 1], [18, 0, -18]);

  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.35, 0.65, 1],
    [0.98, 1.025, 1.05, 1.015],
  );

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

  const hoverY = useSpring(0, {
    stiffness: 150,
    damping: 20,
  });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();

    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 8;

    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 8;

    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => {
    setHoveredIndex(index);
    hoverY.set(-3);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
    mouseX.set(0);
    mouseY.set(0);
    hoverY.set(0);
  };

  let layoutClass = `gallery-item-${index + 1}`;

  let extraInlineStyle: React.CSSProperties = {};

  /*
   * DESKTOP LAYOUT
   *
   * Keep your existing layouts exactly the same.
   */
  if (!isMobile) {
    if (currentPage === 1) {
      if (filter === "photo") {
        layoutClass = "";

        extraInlineStyle = {
          gridRow: "span 2",
        };
      } else {
        if (index === 0) {
          layoutClass = "gallery-item-4";
        } else if (index === 1) {
          layoutClass = "gallery-item-1";
        } else {
          layoutClass = "";
        }
      }
    } else if (currentPage === 2) {
      if (index === 0) {
        layoutClass = "gallery-item-4";
      } else if (index === 1) {
        layoutClass = "gallery-item-1";
      } else {
        layoutClass = "";
      }
    }
  }

  /*
   * MOBILE
   *
   * Ignore all desktop special layouts.
   *
   * Every page becomes:
   *
   * 2 columns
   * 2 rows
   * square items
   *
   * This means Page 2 will no longer have
   * one large image or an uneven layout.
   */
  if (isMobile) {
    layoutClass = "";
    extraInlineStyle = {};
  }

  return (
    <motion.div
      ref={itemRef}
      className={`gallery-item ${layoutClass}`}
      initial={{
        opacity: 0,
        scale: 0.97,
        y: 30,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        y: 0,
      }}
      transition={{
        duration: 0.75,
        delay: index * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{
        y: hoverY,
        ...extraInlineStyle,
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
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
              ref={videoRef}
              src={item.src}
              aria-label={item.title}
              tabIndex={0}
              onFocus={() => setKeyboardFocused(true)}
              onBlur={() => setKeyboardFocused(false)}
              onError={() => setVideoFailed(true)}
              loop
              muted
              playsInline
              controls={isMobile || keyboardFocused || hoveredIndex === index}
              preload="none"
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

      {videoFailed && <span className="media-error" role="status">Video unavailable</span>}
      <div className="gallery-overlay">
        <span>{item.title}</span>
      </div>
    </motion.div>
  );
}
