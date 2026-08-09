"use client";

import { motion } from "motion/react";

import {
  SiCplusplus,
  SiJavascript,
  SiPhp,
  SiReact,
  SiVite,
  SiTailwindcss,
  SiBootstrap,
  SiJquery,
  SiMysql,
  SiArduino,
  SiEspressif,
  SiMqtt,
  SiGit,
  SiGithub,
} from "react-icons/si";

import { VscCode } from "react-icons/vsc";
import { MdAutoAwesome, MdCameraAlt, MdMovie } from "react-icons/md";

const skillGroups = [
  {
    title: "Photo & Video",
    skills: [
      { name: "Camera Operation", icon: MdCameraAlt, color: "#ffffff" },
      { name: "Event Coverage", icon: MdCameraAlt, color: "#ffffff" },
      { name: "Shot Composition", icon: MdCameraAlt, color: "#ffffff" },
      { name: "Photography", icon: MdCameraAlt, color: "#ffffff" },
      { name: "Videography", icon: MdMovie, color: "#ffffff" },
      {
        name: "Photo & Video Production",
        icon: MdMovie,
        color: "#ffffff",
      },

      { name: "Adobe Lightroom", icon: MdAutoAwesome, color: "#31A8FF" },
      { name: "Adobe Photoshop", icon: MdAutoAwesome, color: "#31A8FF" },
      { name: "Luminar", icon: MdAutoAwesome, color: "#ffffff" },

      { name: "RAW Photo Editing", icon: MdAutoAwesome, color: "#ffffff" },
      { name: "Photo Retouching", icon: MdAutoAwesome, color: "#ffffff" },
      { name: "Color Correction", icon: MdAutoAwesome, color: "#ffffff" },
      {
        name: "Exposure & Lighting Adjustments",
        icon: MdAutoAwesome,
        color: "#ffffff",
      },

      { name: "Adobe Premiere Pro", icon: MdMovie, color: "#9999FF" },
      { name: "Adobe After Effects", icon: MdMovie, color: "#9999FF" },
      { name: "Video Editing", icon: MdMovie, color: "#ffffff" },
      {
        name: "Video Cutting & Sequencing",
        icon: MdMovie,
        color: "#ffffff",
      },
      { name: "Color Grading", icon: MdMovie, color: "#ffffff" },
      { name: "Transitions & Effects", icon: MdMovie, color: "#ffffff" },
    ],
  },

  {
    title: "IT & Technical",
    skills: [
      { name: "C++", icon: SiCplusplus, color: "#00599C" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "PHP", icon: SiPhp, color: "#777BB4" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Vite", icon: SiVite, color: "#646CFF" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Bootstrap", icon: SiBootstrap, color: "#7952B3" },
      { name: "jQuery", icon: SiJquery, color: "#0769AD" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "Arduino", icon: SiArduino, color: "#00979D" },
      { name: "ESP32", icon: SiEspressif, color: "#E7352C" },
      { name: "MQTT", icon: SiMqtt, color: "#660066" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#ffffff" },
      { name: "XAMPP", icon: MdAutoAwesome, color: "#FB7A24" },
      { name: "Visual Studio Code", icon: VscCode, color: "#007ACC" },
      { name: "Arduino IDE", icon: SiArduino, color: "#00979D" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">

        <div className="skills-heading">
          <h2>Skills</h2>

          <p>
            A practical mix of creative production, software development, and
            technical support.
          </p>
        </div>

        <div className="skills-groups">
          {skillGroups.map((group, index) => (
            <motion.div
              className="skill-group"
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.1,
              }}
            >
              <h3>{group.title}</h3>

              <div className="skills">
                {group.skills.map((skill) => {
                  const Icon = skill.icon;

                  return (
                    <span className="skill" key={skill.name}>
                      <Icon
                        className="skill-icon"
                        size={17}
                        style={{ color: skill.color }}
                      />

                      {skill.name}
                    </span>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}