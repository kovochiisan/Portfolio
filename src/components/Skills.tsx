"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "motion/react";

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

function FloatingSkillPill({
  skill,
  index,
  scrollYProgress,
}: {
  skill: (typeof skillGroups)[number]["skills"][number];
  index: number;
  scrollYProgress: MotionValue<number>;
}) {
  const Icon = skill.icon;

  const yDirection = index % 2 === 0 ? 1 : -1;
  const xDirection = index % 3 === 0 ? 1 : index % 3 === 1 ? -1 : 0.5;

  const yRange = 12 + (index % 5) * 2;
  const xRange = 6 + (index % 4) * 2;

  /*
   * PARALLAX
   *
   * The pills continue to move gently while scrolling,
   * but the movement becomes calmer near the transition.
   */
  const yParallax = useTransform(
    scrollYProgress,
    [0, 0.7, 1],
    [-yRange * yDirection, 0, yRange * yDirection]
  );

  const xParallax = useTransform(
    scrollYProgress,
    [0, 0.7, 1],
    [-xRange * xDirection, 0, xRange * xDirection]
  );

  /*
   * SKILLS → PROJECTS TRANSITION
   *
   * The pills remain normal for most of the Skills section.
   * Near the bottom they gradually shrink.
   */
  const transitionScale = useTransform(
    scrollYProgress,
    [0, 0.65, 0.82, 1],
    [1, 1, 0.72, 0.18]
  );

  /*
   * Gradually fade the pills as Projects approaches.
   */
  const transitionOpacity = useTransform(
    scrollYProgress,
    [0, 0.65, 0.82, 0.95, 1],
    [1, 1, 0.75, 0.25, 0]
  );

  /*
   * Very subtle blur at the end of the transition.
   */
  const transitionBlur = useTransform(
    scrollYProgress,
    [0.65, 0.85, 1],
    [0, 0.5, 2]
  );

  return (
    <motion.span
      className="skill"
      variants={{
        hidden: {
          opacity: 0,
          y: 20,
          scale: 0.95,
        },

        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      style={{
        x: xParallax,
        y: yParallax,
        scale: transitionScale,
        opacity: transitionOpacity,
        filter: transitionBlur,
      }}
      whileHover={{
        scale: 1.05,
        zIndex: 10,
      }}
    >
      <Icon
        className="skill-icon"
        size={17}
        style={{ color: skill.color }}
      />

      {skill.name}
    </motion.span>
  );
}

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="section overflow-hidden"
    >
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: false,
            amount: 0.2,
          }}
          variants={{
            hidden: {},

            visible: {
              transition: {
                staggerChildren: 0.25,
              },
            },
          }}
        >
          {/* Skills Heading */}
          <motion.div
            className="skills-heading"
            variants={{
              hidden: {
                opacity: 0,
                y: -30,
              },

              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.9,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
          >
            <h2>Skills</h2>

            <p>
              A practical mix of creative production, software development,
              and technical support.
            </p>
          </motion.div>

          {/* Skill Groups */}
          <div className="skills-groups">
            {skillGroups.map((group, groupIndex) => {
              const initialX = groupIndex === 0 ? -60 : 60;

              return (
                <motion.div
                  className="skill-group"
                  key={group.title}
                  variants={{
                    hidden: {
                      opacity: 0,
                      x: initialX,
                    },

                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: {
                        duration: 0.9,
                        ease: [0.22, 1, 0.36, 1],
                        staggerChildren: 0.05,
                        delayChildren: 0.1,
                      },
                    },
                  }}
                >
                  <h3>{group.title}</h3>

                  <div className="skills">
                    {group.skills.map((skill, skillIndex) => (
                      <FloatingSkillPill
                        key={skill.name}
                        skill={skill}
                        index={skillIndex}
                        scrollYProgress={scrollYProgress}
                      />
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}