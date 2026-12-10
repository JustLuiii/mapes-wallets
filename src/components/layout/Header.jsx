import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../Icon";
import logo from "../../assets/images/logo-blanco.png";
import { useCart } from "../../context/CartContext";

export default function Header({ onMenu, menuOpen }) {
  const { count, open } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <a
        className="skip-link"
        href="#contenido"
        onClick={(e) => {
          e.preventDefault(); // con HashRouter, un #ancla cambiaría de ruta
          document.getElementById("contenido")?.focus();
        }}
      >
        Saltar al contenido
      </a>
      <div className="topbar">
        <button className="icon-btn" onClick={onMenu} aria-label="Abrir menú" aria-controls="sidebar" aria-expanded={menuOpen}>
          <Icon name="menu" />
        </button>
        <Link to="/" className="brand" aria-label="Mapes's Wallets — inicio">
          <img src={logo} alt="Mapes" width="140" height="38" />
        </Link>
        <button className="icon-btn cart-btn" onClick={open} aria-label={`Abrir carrito (${count} productos)`}>
          <Icon name="bag" />
          {count > 0 && <span className="cart-count" key={count}>{count}</span>}
        </button>
      </div>
    </header>
  );
}
