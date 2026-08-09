"use client";

import { motion } from "motion/react";
import { Briefcase, Calendar, MapPin } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">EXPERIENCE</p>
          <h2>Where I've worked and learned.</h2>
        </div>

        <motion.div
          className="experience-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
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
                Developed a frontend website prototype using React, Vite,
                and Tailwind CSS.
              </li>
              <li>
                Worked with Adobe Photoshop, Illustrator, Premiere Pro,
                and After Effects.
              </li>
              <li>
                Assisted in digital printing operations including DTF,
                UV printing, laminating, sticker cutting, and die-cut
                preparation.
              </li>
              <li>
                Printed and prepared over 2,100 sheets of synthetic stickers.
              </li>
            </ul>

            <div className="tag-list">
              <span>React</span>
              <span>Tailwind CSS</span>
              <span>Adobe Photoshop</span>
              <span>Illustrator</span>
              <span>Premiere Pro</span>
              <span>After Effects</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}