"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Smart Solar Monitoring & Control System",
    description:
      "A prototype monitoring and control system designed for an off-grid community setup. The system monitors solar and battery parameters and provides load control and notifications.",
    technologies: [
      "PHP",
      "MySQL",
      "ESP32",
      "MQTT",
      "JavaScript",
      "Bootstrap",
    ],
    github: "https://github.com/kovochiisan",
  },
  {
    number: "02",
    title: "Company Website Frontend Prototype",
    description:
      "A modern frontend website prototype created during internship for a printing and advertising company.",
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
    <section id="projects" className="section section-alt">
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
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.1,
              }}
            >
              <div className="project-number">
                {project.number}
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="tag-list">
                  {project.technologies.map(
                    (technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    )
                  )}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View Project
                  <span className="github-icon">GH</span>
                </a>
              </div>

              <ArrowUpRight
                className="project-arrow"
                size={28}
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}