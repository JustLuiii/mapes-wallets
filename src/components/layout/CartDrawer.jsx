import { Link } from "react-router-dom";
import Icon from "../Icon";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";
import { useOverlay } from "../../hooks/useOverlay";
import { getProduct } from "../../data/products";
import { CONFIG } from "../../data/config";
import { money } from "../../utils/format";

function ShippingMeter({ subtotal }) {
  const left = CONFIG.freeShippingFrom - subtotal;
  const pct = Math.min(100, (subtotal / CONFIG.freeShippingFrom) * 100);
  return (
    <div className="shipping-meter">
      <p>
        {left > 0 ? (
          <>Te faltan <strong>{money(left)}</strong> para envío gratis</>
        ) : (
          <>¡Tienes <strong>envío gratis</strong>!</>
        )}
      </p>
      <div className="meter"><span style={{ width: `${pct}%` }} /></div>
    </div>
  );
}

export default function CartDrawer() {
  const { items, subtotal, add, setQty, remove, isOpen, close } = useCart();
  const toast = useToast();
  useOverlay(isOpen, close);

  const handleRemove = (p) => {
    remove(p.id);
    toast(`${p.color} eliminado del carrito`);
  };

  return (
    <>
      <div className={`overlay ${isOpen ? "show" : ""}`} onClick={close} aria-hidden="true" />
      <aside className={`cart ${isOpen ? "open" : ""}`} aria-label="Carrito de compras" aria-hidden={!isOpen} inert={!isOpen}>
        <div className="cart-head">
          <h2>Tu carrito</h2>
          <button className="icon-btn" onClick={close} aria-label="Cerrar carrito"><Icon name="close" /></button>
        </div>

        <div className="cart-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <Icon name="bag" size={48} />
              <p>Tu carrito está vacío.</p>
              <Link to="/productos" className="btn" onClick={close}>Ver productos</Link>
            </div>
          ) : (
            items.map(({ id, qty }) => {
              const p = getProduct(id);
              return (
                <div className="cart-item" key={id}>
                  <img src={p.images[0]} alt={`${p.name} ${p.color}`} width="72" height="72" />
                  <div className="cart-item-info">
                    <strong>{p.name}</strong>
                    <span className="muted">{p.color}</span>
                    <div className="qty qty-sm">
                      <button onClick={() => setQty(id, qty - 1)} aria-label="Quitar uno">−</button>
                      <span aria-live="polite">{qty}</span>
                      <button
                        onClick={() => add(id) || toast(`Solo quedan ${p.stock} unidades de ${p.color}.`, "warn")}
                        aria-label="Agregar uno"
                      >+</button>
                    </div>
                  </div>
                  <div className="cart-item-end">
                    <strong>{money(p.price * qty)}</strong>
                    <button className="icon-btn icon-sm" onClick={() => handleRemove(p)} aria-label="Eliminar">
                      <Icon name="trash" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="cart-foot">
          {items.length > 0 && <ShippingMeter subtotal={subtotal} />}
          <div className="row"><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
          <Link
            to="/pago"
            className={`btn btn-block ${items.length ? "" : "disabled"}`}
            aria-disabled={!items.length}
            onClick={close}
          >
            Finalizar compra
          </Link>
          <button className="btn btn-ghost btn-block" onClick={close}>Seguir comprando</button>
        </div>
      </aside>
    </>
  );
}
