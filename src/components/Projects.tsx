"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

type Project = {
  number: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github: string;
  release?: string;
  demo?: string;
  status?: string;
};

const projects: Project[] = [
  {
    number: "01",
    title: "KOVOSFX — Sound Effects for Premiere Pro",
    description:
      "A published Windows beta extension built to streamline professional sound design and video editing. Browse local sound libraries with virtualized scrolling, preview interactive FFmpeg waveforms, save favorites, and place audio at the playhead on an available track. Built by an editor, for editors.",
    image: "/images/kovosfx-cover.svg",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "FFmpeg",
      "Adobe CEP",
      "ExtendScript",
    ],
    github: "https://github.com/kovochiisan/kovosfx",
    release: "https://github.com/kovochiisan/kovosfx/releases/tag/v0.3.0-beta",
    status: "Published beta · v0.3.0",
  },
  {
    number: "02",
    title: "Smart Solar Monitoring and Control System for Off-grid Communities",
    description:
      "An IoT-based solar monitoring and control system developed as a capstone project for off-grid communities. The system monitors solar and battery parameters, provides automated load control, and supports real-time data transmission and notifications.",
    image: "/images/SmartSolarLogo.jpg",
    technologies: [
      "C++",
      "PHP",
      "MySQL",
      "JavaScript",
      "ESP32",
      "MQTT",
      "Bootstrap",
    ],
    github: "https://github.com/kovochiisan",
  },
  {
    number: "03",
    title: "KJO Prints and Advertising Solutions Website Frontend Prototype",
    description:
      "A modern printing and advertising website prototype started during my IT internship and continuously improved. Features a branded responsive interface, scroll-driven motion, searchable services, an interactive gallery, multi-service quotation requests, PDF export via browser printing, and responsive image delivery.",
    image: "/images/Kjo.jpg",
    technologies: ["React", "Vite", "Tailwind CSS", "JavaScript", "Framer Motion"],
    github: "https://github.com/kovochiisan/kjo-website",
    demo: "https://kjo-website.vercel.app/",
    status: "Frontend prototype",
  },
];

const contentVariants: Variants = {
  hidden: {
    opacity: 0,
  },

  visible: {
    opacity: 1,
    transition: {
      duration: 0.7,
      delayChildren: 0.05,
      staggerChildren: 0.09,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.98,
  },

  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const cardRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  /*
   * IMAGE PARALLAX
   *
   * Image moves farther than the content
   * to create depth.
   */

  const imageY = useTransform(scrollYProgress, [0, 0.5, 1], [80, 0, -30]);

  /*
   * TEXT PARALLAX
   */

  const textY = useTransform(scrollYProgress, [0, 0.5, 1], [30, 0, -10]);

  /*
   * MOUSE PARALLAX
   */

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothMouseX = useSpring(mouseX, {
    stiffness: 120,
    damping: 20,
    mass: 0.5,
  });

  const smoothMouseY = useSpring(mouseY, {
    stiffness: 120,
    damping: 20,
    mass: 0.5,
  });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;

    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 6;

    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      className="project-card"
      initial={{
        opacity: 0,
      }}
      whileInView={{
        opacity: 1,
      }}
      viewport={{
        once: false,
        amount: 0.15,
      }}
      transition={{
        duration: 0.8,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {/* PROJECT IMAGE */}

      <motion.div
        className="project-image"
        style={{
          y: imageY,
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div
          className="project-image-inner"
          style={{
            x: smoothMouseX,
            y: smoothMouseY,
          }}
        >
          <motion.div
            className="project-image-scale"
            whileHover={{
              scale: 1.06,
              filter: "brightness(1.1)",
            }}
            transition={{
              duration: 0.6,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 650px) 100vw, 320px"
              unoptimized={project.image.endsWith(".svg")}
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* PROJECT CONTENT */}

      <motion.div
        className="project-content"
        style={{
          y: textY,
        }}
        variants={contentVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: false,
          amount: 0.15,
        }}
      >
        {/* PROJECT NUMBER */}

        <motion.span className="project-number" variants={itemVariants}>
          PROJECT {project.number}{project.status ? ` · ${project.status}` : ""}
        </motion.span>

        {/* TECHNOLOGY STACK */}

        <motion.div className="project-stack" variants={itemVariants}>
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </motion.div>

        {/* PROJECT TITLE */}

        <div className="project-title-mask">
          <motion.h3 variants={itemVariants}>{project.title}</motion.h3>
        </div>

        {/* DESCRIPTION */}

        <motion.p variants={itemVariants}>{project.description}</motion.p>

        {/* PROJECT LINK */}

        <div className="project-links">
        <motion.a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link"
          variants={itemVariants}
        >
          {project.release || project.demo ? "Source Code" : "View Project"}
          <ArrowUpRight size={16} />
        </motion.a>
        {project.demo && (
          <motion.a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link" variants={itemVariants}>
            Live Demo
            <ArrowUpRight size={16} />
          </motion.a>
        )}
        {project.release && (
          <motion.a
            href={project.release}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
            variants={itemVariants}
          >
            Download Beta
            <ArrowUpRight size={16} />
          </motion.a>
        )}
        </div>
      </motion.div>
    </motion.article>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  /*
   * PROJECTS HEADING ENTRANCE
   */

  const headingY = useTransform(scrollYProgress, [0, 0.18, 0.38], [60, 20, 0]);

  const headingOpacity = useTransform(
    scrollYProgress,
    [0, 0.15, 0.35],
    [0, 0.5, 1],
  );

  const headingScale = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4],
    [0.92, 0.97, 1],
  );

  /*
   * SELECTED WORK EYEBROW
   */

  const eyebrowOpacity = useTransform(
    scrollYProgress,
    [0.05, 0.2, 0.35],
    [0, 0.5, 1],
  );

  const eyebrowY = useTransform(scrollYProgress, [0.05, 0.35], [25, 0]);

  /*
   * PROJECTS EXIT
   *
   * The project section gradually becomes
   * smaller and softer near the bottom.
   *
   * This prepares the transition into Gallery.
   */

  const projectsExitOpacity = useTransform(
    scrollYProgress,
    [0.62, 0.78, 0.95],
    [1, 0.8, 0.35],
  );

  const projectsExitScale = useTransform(
    scrollYProgress,
    [0.62, 0.78, 0.95],
    [1, 0.97, 0.93],
  );

  const projectsExitY = useTransform(scrollYProgress, [0.62, 0.95], [0, -25]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="section projects-section"
    >
      <motion.div
        className="container"
        style={{
          opacity: projectsExitOpacity,
          scale: projectsExitScale,
          y: projectsExitY,
        }}
      >
        {/* PROJECTS HEADING */}

        <motion.div
          className="section-heading"
          style={{
            y: headingY,
            opacity: headingOpacity,
            scale: headingScale,
          }}
        >
          <motion.p
            className="eyebrow"
            style={{
              opacity: eyebrowOpacity,
              y: eyebrowY,
            }}
          >
            TECHNICAL PROJECTS
          </motion.p>

          <h2>Projects I&apos;ve built.</h2>
        </motion.div>

        {/* PROJECT LIST */}

        <div className="projects-list">
          {projects.map((project, index) => (
            <ProjectCard key={project.number} project={project} index={index} />
          ))}
        </div>

        {/* VISUAL TRANSITION SPACE */}

        <motion.div
          className="projects-gallery-transition"
          style={{
            opacity: useTransform(
              scrollYProgress,
              [0.72, 0.9, 1],
              [0, 0.25, 0],
            ),
            scale: useTransform(
              scrollYProgress,
              [0.72, 0.9, 1],
              [0.95, 1, 0.95],
            ),
          }}
        />
      </motion.div>
    </section>
  );
}
