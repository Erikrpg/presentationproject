import { Link } from "react-router-dom";
import { Hexagon, Instagram, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-block">
          <Link to="/" className="brand"><span className="brand-mark"><Hexagon size={22} /></span><span>Hex<span>Tech</span></span></Link>
          <p>ენერგია შენს ყოველდღიურობაში.</p>
        </div>
        <div>
          <h4>ნავიგაცია</h4>
          <div className="footer-links">
            <Link to="/">მთავარი</Link>
            <Link to="/partners">პარტნიორები</Link>
            <Link to="/gallery">გალერეა</Link>
            <Link to="/contact">კონტაქტი</Link>
          </div>
        </div>
        <div>
          <h4>დაგვიკავშირდი</h4>
          <div className="footer-links">
            <a href="mailto:hello@hextech.ge"><Mail size={15} /> hello@hextech.ge</a>
            <a href="tel:+995555000000"><Phone size={15} /> +995 555 00 00 00</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={15} /> Instagram</a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} HexTech. ყველა უფლება დაცულია.</span>
        <span>Power Your Everyday</span>
      </div>
    </footer>
  );
}
