import logo from "../../assets/images/logo-blanco.png";
import { cardBrand, digits } from "../../utils/card";

/** Tarjeta animada que refleja lo que se escribe y se voltea al editar el CVV. */
export default function CardPreview({ number, holder, expiry, cvv, flipped }) {
  const n = digits(number);
  const brand = cardBrand(n);
  const masked = (n + "•".repeat(16 - n.length)).replace(/(.{4})(?=.)/g, "$1 ");

  return (
    <div className={`card-preview ${flipped ? "flipped" : ""}`} data-brand={brand} aria-hidden="true">
      <div className="card-face front">
        <div className="cp-top">
          <img src={logo} alt="" className="cp-logo" />
          <span className="cp-brand">{brand.toUpperCase()}</span>
        </div>
        <div className="cp-chip" />
        <div className="cp-number">{masked}</div>
        <div className="cp-bottom">
          <div><small>Titular</small><span>{holder.toUpperCase() || "TU NOMBRE"}</span></div>
          <div><small>Vence</small><span>{expiry || "MM/AA"}</span></div>
        </div>
      </div>
      <div className="card-face back">
        <div className="cp-stripe" />
        <div className="cp-cvv"><small>CVV</small><span>{cvv.replace(/./g, "•") || "•••"}</span></div>
      </div>
    </div>
  );
}
