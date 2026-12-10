import { Link } from "react-router-dom";
import Icon from "../Icon";
import logo from "../../assets/images/logo-blanco.png";
import { CONFIG } from "../../data/config";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid container">
        <div>
          <img src={logo} alt="Mapes" width="130" height="36" className="footer-logo" />
          <p className="muted">Elegancia y seguridad en cada detalle. Billeteras minimalistas con bloqueo RFID.</p>
        </div>
        <div>
          <h3>Contacto</h3>
          <p><a href={`mailto:${CONFIG.email}`}><Icon name="mail" /> {CONFIG.email}</a></p>
          <p><Icon name="phone" /> {CONFIG.phone}</p>
        </div>
        <div>
          <h3>Síguenos en</h3>
          <p><a href={CONFIG.instagram} target="_blank" rel="noopener noreferrer"><Icon name="insta" /> @MAPES_WALLETS</a></p>
        </div>
        <div>
          <h3>Tienda</h3>
          <p><Link to="/productos">Productos</Link></p>
          <p><Link to="/pago">Métodos de pago</Link></p>
          <p><Link to="/contacto">Contacto</Link></p>
        </div>
      </div>
      <div className="separator" />
      <p className="copy">&copy; {new Date().getFullYear()} Mapes&apos;s Wallets. Todos los derechos reservados.</p>
    </footer>
  );
}
