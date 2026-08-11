"use client";

import { useRef, useState, useEffect } from "react";
import type { MouseEvent } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
} from "lucide-react";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Track scroll progress throughout the Hero section
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "25%"]
  );

  const backgroundScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, 1.15]
  );

  // Text fades upward on scroll
  const textY = useTransform(
    scrollYProgress,
    [0, 0.7, 1],
    ["0px", "-60px", "-120px"]
  );

  const textOpacity = useTransform(
    scrollYProgress,
    [0, 0.6],
    [1, 0]
  );

  // Portrait image moves upward quickly as the section exits
  const profileY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["0px", "-80px", "-260px"]
  );

  const profileRotate = useTransform(
    scrollYProgress,
    [0, 0.35, 1],
    [3, 0, -2]
  );

  const profileScale = useTransform(
    scrollYProgress,
    [0, 0.35, 1],
    [1, 0.98, 0.9]
  );

  const cardY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0px", "-180px"]
  );

  const cardRotate = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 10]
  );

  const orbOneY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0px", "220px"]
  );

  const orbTwoY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0px", "-180px"]
  );

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothMouseX = useSpring(mouseX, {
    stiffness: 80,
    damping: 20,
  });

  const smoothMouseY = useSpring(mouseY, {
    stiffness: 80,
    damping: 20,
  });

  const profileMouseX = useTransform(
    smoothMouseX,
    [-1, 1],
    [-12, 12]
  );

  const profileMouseY = useTransform(
    smoothMouseY,
    [-1, 1],
    [-12, 12]
  );

  const cardMouseX = useTransform(
    smoothMouseX,
    [-1, 1],
    [-20, 20]
  );

  const cardMouseY = useTransform(
    smoothMouseY,
    [-1, 1],
    [-20, 20]
  );

  const handleMouseMove = (
    event: MouseEvent<HTMLElement>
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    mouseX.set((x - 0.5) * 2);
    mouseY.set((y - 0.5) * 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="hero-background"
        style={{
          y: backgroundY,
          scale: backgroundScale,
        }}
      />

      <motion.div
        className="parallax-orb orb-one"
        style={{
          y: orbOneY,
        }}
      />

      <motion.div
        className="parallax-orb orb-two"
        style={{
          y: orbTwoY,
        }}
      />

      <div className="container hero-content">
        <motion.div
          className="hero-text"
          style={{
            y: textY,
            opacity: textOpacity,
          }}
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
        >
          <motion.p
            className="eyebrow"
            initial={{
              opacity: 0,
              x: -20,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.7,
              delay: 0.15,
            }}
          >
            IT GRADUATE • PHOTO & VIDEO CREATOR
          </motion.p>

          <h1>
            Seth Kovo I.
            <span> Gonzales</span>
          </h1>

          <p className="hero-description">
            IT graduate and Magna Cum Laude with
            hands-on experience in web development,
            technical support, photo and video
            production, and creative design.
          </p>

          <div className="hero-buttons">
            <motion.a
              href="#projects"
              className="button button-primary"
              whileHover={{
                y: -4,
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.97,
              }}
            >
              View My Work
              <ArrowUpRight size={18} />
            </motion.a>

            <motion.a
              href="#contact"
              className="button button-secondary"
              whileHover={{
                y: -4,
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.97,
              }}
            >
              Contact Me
              <Mail size={18} />
            </motion.a>
          </div>

          <div className="social-links">
            <motion.a
              href="https://github.com/kovochiisan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              whileHover={{
                y: -4,
                rotate: -5,
              }}
              whileTap={{
                scale: 0.95,
              }}
            >
              <span className="github-icon">
                GH
              </span>
            </motion.a>

            <motion.a
              href="mailto:sethkovog@gmail.com"
              aria-label="Email"
              whileHover={{
                y: -4,
                rotate: 5,
              }}
              whileTap={{
                scale: 0.95,
              }}
            >
              <Mail size={20} />
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{
            opacity: 0,
            scale: 0.9,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 1,
            delay: 0.2,
          }}
        >
          <motion.div
            className="profile-parallax"
            style={{
              y: profileY,
              x: profileMouseX,
              rotate: profileRotate,
              scale: profileScale,
            }}
          >
            <motion.div
              className="profile-frame"
              style={{
                y: profileMouseY,
              }}
            >
              <div className="profile-placeholder">
                <img
                  src="/images/seth-profile.png"
                  alt="Seth Kovo I. Gonzales"
                />
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="floating-card-parallax"
            style={{
              y: cardY,
              x: cardMouseX,
              rotate: cardRotate,
            }}
          >
            <div className="floating-card">
              <strong>2026</strong>
              <span>Magna Cum Laude</span>
            </div>
          </motion.div>

          <motion.div
            className="floating-dot dot-one"
            animate={{
              y: [0, -18, 0],
              x: [0, 8, 0],
              rotate: [0, 90, 180],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.div
            className="floating-dot dot-two"
            animate={{
              y: [0, 20, 0],
              x: [0, -10, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="scroll-indicator"
        style={{ opacity: isMounted ? textOpacity : 1 }}
        animate={{
          y: [0, 8, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <span>Scroll to explore</span>
        <ArrowDown size={16} />
      </motion.a>
    </section>
  );
}