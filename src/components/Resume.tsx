"use client";

import { motion } from "motion/react";
import { Download, FileText } from "lucide-react";

export default function Resume() {
  return (
    <section className="section section-alt">
      <div className="container">
        <motion.div
          className="resume-card"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="resume-icon">
            <FileText size={30} />
          </div>

          <div>
            <p className="eyebrow">RESUME</p>
            <h2>Want to know more about me?</h2>
            <p>
              Download my resume for a complete overview of my experience,
              skills, projects, and qualifications.
            </p>
          </div>

          <a
            href="/Seth-Kovo-Gonzales-Resume.pdf"
            download
            className="button button-primary"
          >
            Download Resume
            <Download size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}