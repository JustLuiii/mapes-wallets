import { useEffect, useRef, useState } from "react";
import Icon from "../Icon";
import { PRODUCTS } from "../../data/products";
import { money } from "../../utils/format";

/** Vista rápida del producto con galería, variantes de color y cantidad. */
export default function ProductModal({ product, onClose, onSelect, onAdd }) {
  const ref = useRef(null);
  const [imgIndex, setImgIndex] = useState(0);
  const [qty, setQty] = useState(1);

  // Reiniciar galería y cantidad cuando cambia el producto
  const [shownId, setShownId] = useState(product?.id);
  if (product?.id !== shownId) {
    setShownId(product?.id);
    setImgIndex(0);
    setQty(1);
  }

  useEffect(() => {
    const dlg = ref.current;
    if (product && !dlg.open) dlg.showModal();
    if (!product && dlg.open) dlg.close();
  }, [product]);

  const clamp = (n) => Math.max(1, Math.min(product?.stock ?? 1, Number(n) || 1));
  const variants = product ? PRODUCTS.filter((x) => x.name === product.name) : [];
  const stockText = !product ? "" : product.stock > 5 ? "✓ En stock" : product.stock > 0 ? `¡Solo quedan ${product.stock}!` : "Agotado";

  return (
    <dialog ref={ref} className="modal" aria-labelledby="pm-title" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      {product && (
        <>
          <button className="icon-btn modal-close" onClick={onClose} aria-label="Cerrar"><Icon name="close" /></button>
          <div className="pm">
            <div className="pm-gallery">
              <img src={product.images[imgIndex]} alt={`${product.name} ${product.color} — foto ${imgIndex + 1}`} width="600" height="600" />
              <div className="pm-thumbs">
                {product.images.map((src, i) => (
                  <button key={src} onClick={() => setImgIndex(i)} aria-label={`Foto ${i + 1}`} aria-current={i === imgIndex}>
                    <img src={src} alt="" width="80" height="80" />
                  </button>
                ))}
              </div>
            </div>

            <div className="pm-info">
              {product.badge && <span className="badge">{product.badge}</span>}
              <h2 id="pm-title">{product.name}</h2>
              <p className="pm-price">{money(product.price)}</p>
              <p className="muted">{product.short}</p>

              <div className="pm-colors">
                <span>Color: <strong>{product.color}</strong></span>
                <div className="swatches">
                  {variants.map((v) => (
                    <button
                      key={v.id}
                      className="swatch"
                      style={{ "--c": v.colorHex }}
                      aria-label={v.color}
                      aria-pressed={v.id === product.id}
                      onClick={() => onSelect(v.id)}
                    />
                  ))}
                </div>
              </div>

              <div className="pm-buy">
                <div className="qty">
                  <button onClick={() => setQty((q) => clamp(q - 1))} aria-label="Quitar uno">−</button>
                  <input type="number" value={qty} min="1" max={product.stock} aria-label="Cantidad" onChange={(e) => setQty(clamp(e.target.value))} />
                  <button onClick={() => setQty((q) => clamp(q + 1))} aria-label="Agregar uno">+</button>
                </div>
                <button className="btn" disabled={!product.stock} onClick={() => onAdd(product.id, qty)}>
                  Agregar al carrito
                </button>
              </div>

              <p className={`stock ${product.stock <= 5 ? "low" : ""}`}>{stockText}</p>
              <table className="specs">
                <tbody>
                  {product.specs.map(([k, v]) => (
                    <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
