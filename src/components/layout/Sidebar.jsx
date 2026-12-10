import { NavLink } from "react-router-dom";
import Icon from "../Icon";
import logo from "../../assets/images/logo-blanco.png";
import { CONFIG } from "../../data/config";
import { useOverlay } from "../../hooks/useOverlay";

const NAV = [
  { to: "/", label: "Inicio", end: true },
  { to: "/productos", label: "Productos" },
  { to: "/pago", label: "Métodos de Pago" },
  { to: "/#ubicacion", label: "Ubicación" },
  { to: "/contacto", label: "Contacto" },
];

export default function Sidebar({ open, onClose }) {
  useOverlay(open, onClose);

  return (
    <>
      <div className={`overlay ${open ? "show" : ""}`} onClick={onClose} aria-hidden="true" />
      <nav id="sidebar" className={`sidebar ${open ? "open" : ""}`} aria-label="Menú principal" aria-hidden={!open} inert={!open}>
        <button className="icon-btn sidebar-close" onClick={onClose} aria-label="Cerrar menú">
          <Icon name="close" />
        </button>
        <img className="sidebar-logo" src={logo} alt="" width="120" height="33" />
        <ul>
          {NAV.map((n) => (
            <li key={n.to}>
              <NavLink to={n.to} end={n.end} onClick={onClose}>
                {n.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <a className="sidebar-social" href={CONFIG.instagram} target="_blank" rel="noopener noreferrer">
          <Icon name="insta" /> @MAPES_WALLETS
        </a>
      </nav>
    </>
  );
}
