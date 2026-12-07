import { Link, NavLink } from "react-router-dom";
import { Hexagon, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { to: "/", label: "მთავარი" },
  { to: "/partners", label: "პარტნიორები" },
  { to: "/gallery", label: "გალერეა" },
  { to: "/contact", label: "კონტაქტი" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link to="/" className="brand" aria-label="HexTech მთავარი გვერდი" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark"><Hexagon size={23} strokeWidth={1.8} /></span>
          <span>Hex<span>Tech</span></span>
        </Link>

        <button className="mobile-menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label="მენიუს გახსნა">
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/partners" className="button button-small nav-cta" onClick={() => setMenuOpen(false)}>
            გახდი პარტნიორი
          </Link>
        </nav>
      </div>
    </header>
  );
}
