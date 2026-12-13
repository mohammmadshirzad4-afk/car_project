import { useState } from "react";
import { ArrowUpRight, ChevronDown, Globe, Menu } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import Container from "./Container";
import { useLanguage } from "../../context/LanguageContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { language, setLanguage, isPersian } = useLanguage();

  return (
    <header className="header">
      <Container className="nav">
        <Link to="/" className="brand">
          <span className="brand-mark">A</span>
          <span>
            AutoHub<small>Motors</small>
          </span>
        </Link>
        <button
          className="icon-btn mobile-menu"
          onClick={() => setOpen(!open)}
          aria-label="باز و بسته کردن فهرست"
          aria-expanded={open}
        >
          <Menu />
        </button>
        <nav className={open ? "nav-links show" : "nav-links"}>
          <NavLink to="/" onClick={() => setOpen(false)}>{isPersian ? "خانه" : "Home"}</NavLink>
          <NavLink to="/cars" onClick={() => setOpen(false)}>{isPersian ? "خودروها" : "Inventory"}</NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)}>{isPersian ? "درباره ما" : "Our Story"}</NavLink>
          <NavLink to="/contact" onClick={() => setOpen(false)}>{isPersian ? "تماس با ما" : "Contact"}</NavLink>
          <button
            className="mobile-language-option"
            onClick={() => setLanguage(language === "fa" ? "en" : "fa")}
            aria-label={isPersian ? "Switch to English" : "Change to Persian"}
          >
            <Globe size={18} />
            <span>{isPersian ? "تغییر زبان" : "Change language"}</span>
            <strong>{isPersian ? "EN" : "فارسی"}</strong>
          </button>
        </nav>
        <div className="nav-actions">
        <button
          className="language-toggle"
          onClick={() => setLanguage(language === "fa" ? "en" : "fa")}
          aria-label={isPersian ? "Switch to English" : "تغییر به فارسی"}
        >
          <Globe size={22} strokeWidth={1.8} />
          <span>{isPersian ? "فارسی" : "English"}</span>
          <ChevronDown size={16} strokeWidth={2} />
        </button>
        <Link className="button button-gold nav-cta" to="/contact">
          {isPersian ? "رزرو بازدید" : "Book a visit"} <ArrowUpRight size={15} />
        </Link>
        </div>
      </Container>
    </header>
  );
}
