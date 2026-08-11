"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Briefcase, Calendar, MapPin } from "lucide-react";

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize(); // Initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Track scroll position across the experience section to drive the vertical line
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 50%"],
  });

  // Scale vertical line height along the scroll path
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // Section heading slide-in (Adjusted speed offset)
  const { scrollYProgress: headingScroll } = useScroll({
    target: sectionRef,
    offset: isMobile
      ? ["start 100%", "start 50%"] // Slower & smoother on mobile (50% viewport distance)
      : ["start 85%", "start 20%"], // Smooth range on desktop
  });

  const headingX = useTransform(headingScroll, [0, 1], [isMobile ? -40 : -120, 0]);
  const headingOpacity = useTransform(headingScroll, [0, 0.8], [0, 1]);

  // Tags for Spectrum Films
  const spectrumTags = [
    "Photography",
    "Videography",
    "Lightroom",
    "Photoshop",
    "Premiere Pro",
    "After Effects",
    "Luminar",
  ];

  // Tags for KJO Prints
  const kjoTags = [
    "React",
    "Vite",
    "Tailwind CSS",
    "Photoshop",
    "Illustrator",
    "Premiere Pro",
    "After Effects",
    "Technical Support",
    "Digital Printing",
  ];

  return (
    <section id="experience" ref={sectionRef} className="section overflow-hidden">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">EXPERIENCE</p>
          <motion.h2 style={{ x: headingX, opacity: headingOpacity }}>
            Where I've worked and learned.
          </motion.h2>
        </div>

        {/* Timeline Container */}
        <div
          className="timeline-wrapper"
          style={{
            position: "relative",
            maxWidth: "1100px",
            margin: "0 auto",
            paddingLeft: isMobile ? "20px" : "28px",
            paddingRight: isMobile ? "4px" : "0px",
          }}
        >
          {/* Growing Vertical Line - White in dark mode, dark in light mode via var(--foreground) */}
          <motion.div
            className="timeline-line"
            style={{
              position: "absolute",
              left: "7px",
              top: "32px",
              bottom: "32px",
              width: "2px",
              background: "var(--foreground)",
              scaleY: lineScaleY,
              transformOrigin: "top",
              boxShadow: "0 0 8px var(--foreground)",
              opacity: 0.35,
              zIndex: 1,
            }}
          />

          {/* Spectrum Films */}
          <div
            style={{
              position: "relative",
              marginBottom: "3.5rem",
              paddingLeft: isMobile ? "16px" : "24px",
            }}
          >
            {/* Timeline Bullet Node */}
            <motion.div
              className="timeline-node"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: false, margin: "-50px" }}
              transition={{ duration: 0.3 }}
              style={{
                position: "absolute",
                left: isMobile ? "-20px" : "-28px",
                top: "28px",
                width: "16px",
                height: "16px",
                borderRadius: "50%",
                background: "var(--foreground)",
                border: "3px solid var(--background)",
                boxShadow: "0 0 10px var(--foreground)",
                zIndex: 2,
              }}
            />

            <motion.div
              className="experience-card"
              initial={{ opacity: 0, x: isMobile ? 30 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-50px" }}
              transition={{ duration: 0.6, ease: [0.215, 0.61, 0.355, 1] }}
              style={{ width: "100%" }}
            >
              <div className="experience-icon">
                <Briefcase size={24} />
              </div>

              <div className="experience-content">
                <div className="experience-header">
                  <div>
                    <h3>Spectrum Films</h3>
                    <p className="role">Photo & Video Creator</p>
                  </div>

                  <div className="experience-meta">
                    <span>
                      <Calendar size={15} />
                      2022 – Present
                    </span>

                    <span>
                      <MapPin size={15} />
                      Cebu, Philippines
                    </span>
                  </div>
                </div>

                <ul>
                  <li>
                    Capture and edit photo and video content for weddings,
                    debut celebrations, birthdays, school projects, music videos,
                    promotional videos, and other events.
                  </li>
                  <li>
                    Handle event coverage, including camera operation, shot
                    composition, and capturing footage according to project
                    requirements.
                  </li>
                  <li>
                    Edit photographs using Adobe Lightroom, Adobe Photoshop,
                    and Luminar, including color correction, exposure adjustments,
                    retouching, and image enhancement.
                  </li>
                  <li>
                    Edit videos using Adobe Premiere Pro and Adobe After Effects
                    for event highlights, promotional content, music videos,
                    recaps, and other projects.
                  </li>
                  <li>
                    Collaborate with clients and team members regarding concepts,
                    shot requirements, editing preferences, revisions, and
                    deadlines.
                  </li>
                </ul>

                <motion.div
                  className="tag-list"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, margin: "-50px" }}
                  variants={{
                    hidden: {},
                    visible: {
                      transition: {
                        staggerChildren: 0.08,
                      },
                    },
                  }}
                >
                  {spectrumTags.map((tag) => (
                    <motion.span
                      key={tag}
                      variants={{
                        hidden: { opacity: 0, y: 12, scale: 0.9 },
                        visible: { opacity: 1, y: 0, scale: 1 },
                      }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* KJO Prints & Advertising Solutions */}
          <div
            style={{
              position: "relative",
              paddingLeft: isMobile ? "16px" : "24px",
            }}
          >
            {/* Timeline Bullet Node */}
            <motion.div
              className="timeline-node"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: false, margin: "-50px" }}
              transition={{ duration: 0.3 }}
              style={{
                position: "absolute",
                left: isMobile ? "-20px" : "-28px",
                top: "28px",
                width: "16px",
                height: "16px",
                borderRadius: "50%",
                background: "var(--foreground)",
                border: "3px solid var(--background)",
                boxShadow: "0 0 10px var(--foreground)",
                zIndex: 2,
              }}
            />

            <motion.div
              className="experience-card"
              initial={{ opacity: 0, x: isMobile ? -30 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, margin: "-50px" }}
              transition={{ duration: 0.6, ease: [0.215, 0.61, 0.355, 1] }}
              style={{ width: "100%" }}
            >
              <div className="experience-icon">
                <Briefcase size={24} />
              </div>

              <div className="experience-content">
                <div className="experience-header">
                  <div>
                    <h3>KJO Prints & Advertising Solutions</h3>
                    <p className="role">IT Intern</p>
                  </div>

                  <div className="experience-meta">
                    <span>
                      <Calendar size={15} />
                      Feb 2026 – May 2026
                    </span>

                    <span>
                      <MapPin size={15} />
                      Cebu, Philippines
                    </span>
                  </div>
                </div>

                <ul>
                  <li>
                    Developed a responsive frontend prototype for the company
                    website using React, Vite, and Tailwind CSS.
                  </li>
                  <li>
                    Created digital graphics and multimedia assets using Adobe
                    Photoshop, Adobe Illustrator, Adobe Premiere Pro, and Adobe
                    After Effects.
                  </li>
                  <li>
                    Provided technical support by troubleshooting hardware and
                    software issues and installing/configuring computer systems,
                    applications, and peripherals.
                  </li>
                  <li>
                    Assisted with digital printing operations, including DTF/UV
                    printing, laminating, sticker cutting, and die-cut preparation.
                  </li>
                </ul>

                <div className="tag-list">
                  {kjoTags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}