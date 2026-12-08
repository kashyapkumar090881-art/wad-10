import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner page-shell">
        <a className="brand footer-brand" href="#home" aria-label="Boundary Club home">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="brand-name">
            BOUNDARY <span>CLUB</span>
          </span>
        </a>
        <p>© {new Date().getFullYear()} Boundary Club. All rights reserved.</p>
        <a className="back-to-top" href="#home">
          Back to top <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
