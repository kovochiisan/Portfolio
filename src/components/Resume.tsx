"use client";

import { motion } from "motion/react";
import { Download, FileText } from "lucide-react";

export default function Resume() {
  return (
    <section className="section section-alt">
      <div className="container">
        <motion.div
          className="resume-card"
          initial={{
            opacity: 0,
            y: 100,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: false,
            amount: 0.25,
          }}
          transition={{
            duration: 0.9,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <motion.div
            className="resume-icon"
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: false,
              amount: 0.25,
            }}
            transition={{
              duration: 0.7,
              delay: 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <FileText size={30} />
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: false,
              amount: 0.25,
            }}
            transition={{
              duration: 0.7,
              delay: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <p className="eyebrow">RESUME</p>

            <h2>Want to know more about me?</h2>

            <p>
              Download my resume for a complete overview of my experience,
              skills, projects, and qualifications.
            </p>
          </motion.div>

          <motion.a
            href="/Seth-Kovo-Gonzales-Resume.pdf"
            download
            className="button button-primary resume-button"
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: false,
              amount: 0.25,
            }}
            transition={{
              duration: 0.7,
              delay: 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover="hover"
            whileTap={{
              scale: 0.97,
            }}
          >
            <span>Download Resume</span>

            <motion.span
              variants={{
                hover: {
                  x: 4,
                },
              }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 20,
              }}
              style={{
                display: "inline-flex",
              }}
            >
              <Download size={18} />
            </motion.span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
