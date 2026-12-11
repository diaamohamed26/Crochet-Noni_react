import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ShoppingBag, Flower2 } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function Header({ cartCount }) {
  const [open, setOpen] = useState(false);
  const { isArabic, toggleLanguage } = useLanguage();

  const links = isArabic
    ? [["الرئيسية", "/"], ["تسوقي الآن", "/products"], ["من نحن", "/about"], ["اتصلي بنا", "/contact"]]
    : [["Home", "/"], ["Shop", "/products"], ["About", "/about"], ["Contact", "/contact"]];

  return (
    <header className="header">
      <Link to="/" className="logo" onClick={() => setOpen(false)}>
        <Flower2 size={29} />
        <span>Crochet <b>Noni</b></span>
      </Link>

      <nav className={open ? "nav active" : "nav"}>
        {links.map(([label, path]) => (
          <NavLink key={path} to={path} onClick={() => setOpen(false)}
            className={({ isActive }) => isActive ? "nav-link selected" : "nav-link"}>
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="header-actions">
        <button className="language-btn" onClick={toggleLanguage}>
          {isArabic ? "English" : "العربية"}
        </button>
        <Link to="/products" className="cart-link">
          <ShoppingBag size={21} />
          <span>{cartCount}</span>
        </Link>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
