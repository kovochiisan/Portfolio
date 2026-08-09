import { Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div>
          <div className="logo">
            SK<span>.</span>
          </div>

          <p>IT Graduate • Photo & Video Creator</p>
        </div>

        <div className="footer-links">
          <a
            href="https://github.com/kovochiisan"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <span className="github-icon">GH</span>
          </a>

          <a
            href="mailto:sethkovog@gmail.com"
            aria-label="Email"
          >
            <Mail size={19} />
          </a>

          <a
            href="#home"
            aria-label="Back to top"
          >
            <ArrowUp size={19} />
          </a>
        </div>
      </div>

      <div className="container copyright">
        © {new Date().getFullYear()} Seth Kovo I. Gonzales. All rights reserved.
      </div>
    </footer>
  );
}