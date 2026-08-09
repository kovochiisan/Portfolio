"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    number: "01",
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
    number: "02",
    title: "KJO Prints and Advertising Solutions Website Frontend Prototype",
    description:
      "A responsive company website frontend prototype developed during an IT internship for a printing and advertising company, built to present the company's services and digital presence.",
    image: "/images/Kjo.jpg",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "JavaScript",
    ],
    github: "https://github.com/kovochiisan",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">

        <div className="section-heading">
          <p className="eyebrow">SELECTED WORK</p>
          <h2>Projects I've built.</h2>
        </div>

        <div className="projects-list">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.1,
              }}
            >
              {/* Project Image */}
              <div className="project-image">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 650px) 100vw, 320px"
                />
              </div>

              {/* Project Details */}
              <div className="project-content">

                <span className="project-number">
                  PROJECT {project.number}
                </span>

                {/* Technology Stack */}
                <div className="project-stack">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View Project
                  <ArrowUpRight size={16} />
                </a>

              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}