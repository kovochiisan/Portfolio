"use client";

import { motion } from "motion/react";
import { Briefcase, Calendar, MapPin } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">EXPERIENCE</p>
          <h2>Where I've worked and learned.</h2>
        </div>

        {/* Spectrum Films */}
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

            <div className="tag-list">
              <span>Photography</span>
              <span>Videography</span>
              <span>Lightroom</span>
              <span>Photoshop</span>
              <span>Premiere Pro</span>
              <span>After Effects</span>
              <span>Luminar</span>
            </div>
          </div>
        </motion.div>

        {/* KJO Prints & Advertising Solutions */}
        <motion.div
          className="experience-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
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
              <span>React</span>
              <span>Vite</span>
              <span>Tailwind CSS</span>
              <span>Photoshop</span>
              <span>Illustrator</span>
              <span>Premiere Pro</span>
              <span>After Effects</span>
              <span>Technical Support</span>
              <span>Digital Printing</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}