import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Matches", href: "#matches" },
  { label: "Book Tickets", href: "#matches", featured: true },
  { label: "My Bookings", href: "#bookings" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <nav className="navbar page-shell" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Boundary Club home" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="brand-name">
            BOUNDARY <span>CLUB</span>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <div className={`nav-links${menuOpen ? " nav-links-open" : ""}`}>
          {links.map(({ label, href, featured }) => (
            <a
              className={featured ? "nav-cta" : "nav-link"}
              href={href}
              key={label}
              onClick={closeMenu}
            >
              {label}
              {featured && <ArrowUpRight size={15} aria-hidden="true" />}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
