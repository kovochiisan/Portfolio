"use client";

import { motion } from "motion/react";
import { useState } from "react";

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState("");
  async function copyEmail() {
    try { await navigator.clipboard.writeText('sethkovog@gmail.com'); setCopyStatus('Email copied.'); }
    catch { setCopyStatus('Copy unavailable. Select the email address instead.'); }
  }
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
            LET'S WORK TOGETHER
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
            Looking for a video editor, AI creative producer, or developer? Tell me about your project and the results you want to achieve.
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
            <motion.a href="mailto:sethkovog@gmail.com"  className="button button-primary" whileHover={{ y: -2 }} transition={{duration: 0.2}}>Send an email</motion.a>

            <motion.a href="https://wa.me/639702563417" target="_blank" rel="noopener noreferrer" className="button button-secondary" whileHover={{ y: -2 }} transition={{duration: 0.2}}>WhatsApp</motion.a>

            <motion.a href="https://github.com/kovochiisan" target="_blank" rel="noopener noreferrer" className="button button-secondary" whileHover={{ y: -2 }} transition={{duration: 0.2}}>GitHub ↗</motion.a>
            <button type="button" className="button button-secondary" onClick={copyEmail}>Copy email</button>
          </motion.div>
          <p className="v2-muted">sethkovog@gmail.com <span role="status">{copyStatus}</span></p>
        </motion.div>
      </div>
    </section>
  );
}
