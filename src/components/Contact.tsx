"use client";

import { motion } from "motion/react";

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container contact-container">
        <motion.div
          className="contact-content"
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
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <motion.p
            className="eyebrow"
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
              amount: 0.2,
            }}
            transition={{
              duration: 0.7,
              delay: 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            LET&apos;S WORK TOGETHER
          </motion.p>

          <motion.h2
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: false,
              amount: 0.2,
            }}
            transition={{
              duration: 1.2,
              delay: 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            Have a project
            <br />
            in mind?
          </motion.h2>

          <motion.p
            className="contact-description"
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: false,
              amount: 0.15,
            }}
            transition={{
              duration: 0.8,
              delay: 0.35,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            Whether you need a video editor, creative collaborator, or help developing a digital project, feel free to reach out.
          </motion.p>

          <motion.div
            className="contact-links"
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: false,
              amount: 0.1,
            }}
            transition={{
              duration: 0.8,
              delay: 0.45,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <motion.a
              href="mailto:sethkovog@gmail.com"
              className="button button-primary"
              whileHover={{
                y: -2,
              }}
              transition={{
                duration: 0.2,
              }}
            >
              sethkovog@gmail.com
            </motion.a>

            <motion.a
              href="tel:+639702563417"
              className="button button-secondary"
              whileHover={{
                y: -2,
              }}
              transition={{
                duration: 0.2,
              }}
            >
              +63 970 256 3417
            </motion.a>

            <motion.a
              href="https://github.com/kovochiisan" target="_blank" rel="noopener noreferrer"
              className="button button-secondary"
              whileHover={{
                y: -2,
              }}
              transition={{
                duration: 0.2,
              }}
            >
              GitHub ↗
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
