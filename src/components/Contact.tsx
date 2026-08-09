"use client";

import { useState } from "react";
import { Mail, Phone, Send } from "lucide-react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">CONTACT</p>
          <h2>Let's work together.</h2>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <p>
              Whether you have a job opportunity, project, collaboration,
              or simply want to connect, feel free to reach out.
            </p>

            <div className="contact-links">
              <a href="mailto:sethkovog@gmail.com">
                <Mail size={20} />
                <span>sethkovog@gmail.com</span>
              </a>

              <a href="tel:+639702563417">
                <Phone size={20} />
                <span>+63 970 256 3417</span>
              </a>

              <a
                href="https://github.com/kovochiisan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <span className="github-icon">GH</span>
                <span>github.com/kovochiisan</span>
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input
                type="text"
                placeholder="Your name"
                required
              />
            </label>

            <label>
              Email
              <input
                type="email"
                placeholder="your@email.com"
                required
              />
            </label>

            <label>
              Message
              <textarea
                rows={6}
                placeholder="Tell me about your project..."
                required
              />
            </label>

            <button
              type="submit"
              className="button button-primary"
            >
              {sent ? "Message Ready" : "Send Message"}
              <Send size={17} />
            </button>

            {sent && (
              <p className="form-note">
                For now, this form is frontend-only. Connect it to a
                form service or API to receive messages.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}