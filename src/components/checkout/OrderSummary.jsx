import { useState } from "react";
import { Link } from "react-router-dom";
import { getProduct } from "../../data/products";
import { money } from "../../utils/format";
import { couponValue } from "../../utils/pricing";
import { useToast } from "../../context/ToastContext";

export default function OrderSummary({ items, totals, coupon, onCoupon }) {
  const [code, setCode] = useState("");
  const toast = useToast();

  const apply = (e) => {
    e.preventDefault();
    const value = couponValue(code);
    if (value) {
      onCoupon({ code: code.trim().toUpperCase(), value });
      toast(<>Cupón <strong>{code.toUpperCase()}</strong> aplicado: {value * 100}% de descuento</>);
    } else {
      onCoupon(null);
      toast("Ese código no es válido", "warn");
    }
  };

  return (
    <aside className="summary" aria-label="Resumen del pedido">
      <h2>Tu pedido</h2>
      {items.length === 0 ? (
        <div className="cart-empty">
          <p>Tu carrito está vacío.</p>
          <Link to="/productos" className="btn btn-sm">Ver productos</Link>
        </div>
      ) : (
        items.map(({ id, qty }) => {
          const p = getProduct(id);
          return (
            <div className="summary-item" key={id}>
              <div className="thumb"><img src={p.images[0]} alt="" width="56" height="56" /><span>{qty}</span></div>
              <div><strong>{p.name}</strong><br /><span className="muted">{p.color}</span></div>
              <strong>{money(p.price * qty)}</strong>
            </div>
          );
        })
      )}

      <form className="coupon" onSubmit={apply}>
        <label htmlFor="coupon" className="sr-only">Código de descuento</label>
        <input id="coupon" className="input" placeholder="Código de descuento" autoComplete="off" value={code} onChange={(e) => setCode(e.target.value)} />
        <button className="btn btn-ghost btn-sm">Aplicar</button>
      </form>
      <p className="hint muted">Prueba con <code>MAPES10</code></p>

      <dl className="totals">
        <div><dt>Subtotal</dt><dd>{money(totals.sub)}</dd></div>
        {totals.disc > 0 && <div><dt>Descuento</dt><dd>−{money(totals.disc)} ({coupon.code})</dd></div>}
        <div><dt>Envío</dt><dd>{totals.ship ? money(totals.ship) : "Gratis"}</dd></div>
        <div className="grand"><dt>Total</dt><dd>{money(totals.total)}</dd></div>
      </dl>
    </aside>
  );
}
