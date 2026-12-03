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

type ReelCategory = "all" | "ai-ads" | "realestate";

interface ReelItem {
  src: string;
  title: string;
  category: "ai-ads" | "realestate";
}

const reelItems: ReelItem[] = [
  {
    src: "/videos/Short1.mp4",
    title: "Fitness AI Ad",
    category: "ai-ads",
  },
  {
    src: "/videos/Short2.mp4",
    title: "Dove Canyon Lifestyle Real Estate",
    category: "realestate",
  },
  {
    src: "/videos/Short3.mp4",
    title: "Wellness Podcast UGC",
    category: "ai-ads",
  },
  {
    src: "/videos/Short4.mp4",
    title: "Beverly Hills Property Walkthrough",
    category: "realestate",
  },
  {
    src: "/videos/Short5.mp4",
    title: "Skincare AI Ad",
    category: "ai-ads",
  },
  {
    src: "/videos/Short6.mp4",
    title: "Dove Canyon Real Estate Drive-Through",
    category: "realestate",
  },
  {
    src: "/videos/Short7.mp4",
    title: "Limberwise Adjustable Knee Sleeve — AI Ad",
    category: "ai-ads",
  },
  {
    src: "/videos/Short8.mp4",
    title: "Neighborhood & Lifestyle Spotlight",
    category: "realestate",
  },
];

export default function ShortFormReel() {
  const [filter, setFilter] = useState<ReelCategory>("all");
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
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const baseItems =
    filter === "all"
      ? reelItems
      : reelItems.filter((item) => item.category === filter);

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
    }, 5500);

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

  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.18, 0.35, 0.68, 0.84, 1],
    [0, 0.6, 1, 1, 0.65, 0],
  );

  const contentScale = useTransform(scrollYProgress, [0.7, 1], [1, 0.985]);
  const titleOpacity = useTransform(
    scrollYProgress,
    [0.68, 0.84, 0.96],
    [1, 0.5, 0],
  );
  const titleY = useTransform(scrollYProgress, [0.68, 0.96], [0, -20]);

  const handleVideoClick = (event: React.MouseEvent<HTMLVideoElement>) => {
    const video = event.currentTarget;
    setVideoSelected(true);
    const allVideos = document.querySelectorAll<HTMLVideoElement>(
      "#shortform-reel video",
    );

    allVideos.forEach((otherVideo) => {
      if (otherVideo !== video) {
        otherVideo.pause();
      }
    });
  };

  return (
    <section
      ref={sectionRef}
      className="section section-alt gallery-section"
      id="shortform-reel"
    >
      <motion.div
        className="container gallery-content"
        style={{
          opacity: contentOpacity,
          scale: contentScale,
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
            <p className="eyebrow">SHORT-FORM SHOWREEL</p>
            <h2>Edits built to retain & convert.</h2>
          </motion.div>

          <motion.p
            style={{
              y: descriptionY,
              opacity: descriptionOpacity,
            }}
          >
            High-retention real estate short-form edits, dynamic motion
            graphics, and direct-response AI ads crafted for clients and
            brands.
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
            className={filter === "all" ? "active" : ""}
            aria-pressed={filter === "all"}
            onClick={() => {
              setFilter("all");
              setVideoSelected(false);
              setCurrentPage(0);
              setTimerKey((prev) => prev + 1);
            }}
          >
            All Edits
          </button>

          <button
            className={filter === "ai-ads" ? "active" : ""}
            aria-pressed={filter === "ai-ads"}
            onClick={() => {
              setFilter("ai-ads");
              setVideoSelected(false);
              setCurrentPage(0);
              setTimerKey((prev) => prev + 1);
            }}
          >
            AI Ads
          </button>

          <button
            className={filter === "realestate" ? "active" : ""}
            aria-pressed={filter === "realestate"}
            onClick={() => {
              setFilter("realestate");
              setVideoSelected(false);
              setCurrentPage(0);
              setTimerKey((prev) => prev + 1);
            }}
          >
            Real Estate Shorts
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
              style={{
                gridTemplateColumns: isMobile
                  ? "repeat(2, 1fr)"
                  : "repeat(4, 1fr)",
              }}
            >
              {filteredItems.map((item, index) => (
                <ReelCard
                  key={`${item.src}-${index}`}
                  item={item}
                  index={index}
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
                          initial={{ width: "0%" }}
                          animate={{ width: pausePagination ? "0%" : "100%" }}
                          transition={{ duration: 5.5, ease: "linear" }}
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

function ReelCard({
  item,
  index,
  hoveredIndex,
  setHoveredIndex,
  onVideoClick,
  isMobile,
}: {
  item: ReelItem;
  index: number;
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

  return (
    <motion.div
      ref={itemRef}
      className="gallery-item"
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
        gridRow: !isMobile ? "span 2" : undefined,
        aspectRatio: "9 / 16",
      }}
      onMouseEnter={() => {
        setHoveredIndex(index);
        hoverY.set(-3);
      }}
      onMouseLeave={() => {
        setHoveredIndex(null);
        mouseX.set(0);
        mouseY.set(0);
        hoverY.set(0);
      }}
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
        </motion.div>
      </motion.div>

      {videoFailed && <span className="media-error" role="status">Video unavailable</span>}
      <div className="gallery-overlay">
        <span>{item.title}</span>
      </div>
    </motion.div>
  );
}
