import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { getProduct } from "../../data/products";
import { money } from "../../utils/format";

export default function Confirmation({ order }) {
  const ref = useRef(null);
  useEffect(() => ref.current?.focus(), []);
  const { totals } = order;

  return (
    <section className="confirm" ref={ref} tabIndex={-1}>
      <div className="confirm-icon">✓</div>
      <h2>¡Gracias por tu compra!</h2>
      <p>
        Tu pedido <strong>{order.id}</strong> fue confirmado.<br />
        Te enviamos el recibo a <strong>{order.email}</strong>.
      </p>
      <div className="order-items">
        {order.items.map(({ id, qty }) => {
          const p = getProduct(id);
          return (
            <div key={id}><span>{qty} × {p.name} ({p.color})</span><span>{money(p.price * qty)}</span></div>
          );
        })}
        {totals.disc > 0 && <div><span>Descuento ({order.coupon})</span><span>−{money(totals.disc)}</span></div>}
        <div><span>Envío</span><span>{totals.ship ? money(totals.ship) : "Gratis"}</span></div>
        <div className="grand"><span>Total pagado</span><span>{money(totals.total)}</span></div>
      </div>
      <Link to="/productos" className="btn">Seguir comprando</Link>
    </section>
  );
}
