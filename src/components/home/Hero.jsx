import { Link } from "react-router-dom";
import heroImg from "../../assets/images/hero.jpg";

const TICKER = ["Available Now // Mapes's Wallets", "Bloqueo RFID", "Envío gratis desde $50"];

export function Ticker() {
  // Se duplica la lista para que la animación sea continua.
  const items = [...TICKER, ...TICKER, ...TICKER, ...TICKER];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {items.map((t, i) => <span key={i}>{t}</span>)}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero">
      <img className="hero-bg" src={heroImg} alt="Billetera Mapes negra en el bolsillo de un jean" width="1600" height="660" />
      <div className="hero-panel">
        <p className="eyebrow">Colección 2026</p>
        <h1>Mapes&apos;s<br /><span>Wallets</span></h1>
        <p>
          Hemos integrado tecnología de bloqueo RFID en nuestras billeteras para protegerte de posibles
          escaneos no deseados. ¡La seguridad está en cada detalle!
        </p>
        <div className="hero-actions">
          <Link to="/productos" className="btn btn-light">Ordena ya</Link>
          <Link to="/#como-funciona" className="btn btn-outline-light">Cómo funciona</Link>
        </div>
      </div>
    </section>
  );
}
