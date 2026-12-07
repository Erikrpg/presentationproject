import { Link, NavLink } from "react-router-dom";
import { Hexagon, Menu, X, Sun, Moon } from "lucide-react";
import { useState } from "react";
import { useTheme } from "../app/ThemeContext";

const links = [
  { to: "/", label: "მთავარი" },
  { to: "/partners", label: "პარტნიორები" },
  { to: "/gallery", label: "გალერეა" },
  { to: "/contact", label: "კონტაქტი" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link to="/" className="brand" aria-label="HexTech მთავარი გვერდი" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark"><Hexagon size={23} strokeWidth={1.8} /></span>
          <span>Hex<span>Tech</span></span>
        </Link>

        <button className="mobile-menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "მენიუს დახურვა" : "მენიუს გახსნა"}>
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              {link.label}
            </NavLink>
          ))}
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "ღია თემაზე გადართვა" : "მუქ თემაზე გადართვა"}
            title={theme === "dark" ? "ღია თემა" : "მუქი თემა"}
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            <span>{theme === "dark" ? "ღია თემა" : "მუქი თემა"}</span>
          </button>
          <Link to="/partners" className="button button-small nav-cta" onClick={() => setMenuOpen(false)}>
            გახდი პარტნიორი
          </Link>
        </nav>
      </div>
    </header>
  );
}
