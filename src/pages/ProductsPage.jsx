import { useDeferredValue, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import Icon from "../components/Icon";
import ProductCard from "../components/products/ProductCard";
import ProductModal from "../components/products/ProductModal";
import { PRODUCTS, getProduct } from "../data/products";
import { colorOptions, filterProducts } from "../utils/catalog";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import "../components/products/Products.css";

const SORTS = [
  ["featured", "Destacados"],
  ["price-asc", "Precio: menor a mayor"],
  ["price-desc", "Precio: mayor a menor"],
  ["name", "Nombre"],
];

export default function ProductsPage() {
  // Filtros y producto abierto viven en la URL: se pueden compartir y sobreviven a recargas.
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const color = params.get("color") ?? "Todos";
  const sort = params.get("orden") ?? "featured";
  const openId = params.get("producto");
  const deferredQ = useDeferredValue(q);

  const { add, open: openCart } = useCart();
  const toast = useToast();

  const list = useMemo(() => filterProducts(PRODUCTS, { q: deferredQ, color, sort }), [deferredQ, color, sort]);

  const update = (key, value, defaultValue) =>
    setParams(
      (p) => {
        const next = new URLSearchParams(p);
        if (!value || value === defaultValue) next.delete(key);
        else next.set(key, value);
        return next;
      },
      { replace: true }
    );

  const handleAdd = (id, qty) => {
    const p = getProduct(id);
    if (add(id, qty)) {
      toast(
        <>
          <strong>{p.color}</strong> agregado al carrito ·{" "}
          <button onClick={openCart}>Ver carrito</button>
        </>
      );
      update("producto", null);
    } else {
      toast(`Solo quedan ${p.stock} unidades de ${p.color}.`, "warn");
    }
  };

  const resetFilters = () => setParams({}, { replace: true });

  return (
    <div className="container page">
      <div className="page-head">
        <h1>Productos</h1>
        <p className="muted" role="status">{list.length} {list.length === 1 ? "producto" : "productos"}</p>
      </div>

      <div className="toolbar">
        <label className="search">
          <span className="sr-only">Buscar productos</span>
          <Icon name="search" />
          <input type="search" placeholder="Buscar…" autoComplete="off" value={q} onChange={(e) => update("q", e.target.value)} />
        </label>
        <div className="chips" role="group" aria-label="Filtrar por color">
          {colorOptions(PRODUCTS).map((c) => {
            const hex = PRODUCTS.find((p) => p.color === c)?.colorHex;
            return (
              <button key={c} className="chip" aria-pressed={c === color} onClick={() => update("color", c, "Todos")}>
                {hex && <i style={{ background: hex }} />}
                {c}
              </button>
            );
          })}
        </div>
        <label className="select">
          <span className="sr-only">Ordenar</span>
          <select value={sort} onChange={(e) => update("orden", e.target.value, "featured")}>
            {SORTS.map(([v, label]) => <option key={v} value={v}>{label}</option>)}
          </select>
        </label>
      </div>

      <div className="product-grid">
        {list.length ? (
          list.map((p, i) => (
            <ProductCard key={p.id} product={p} delay={i * 0.08} onOpen={(id) => update("producto", id)} onAdd={handleAdd} />
          ))
        ) : (
          <div className="empty">
            <p>No encontramos productos para “{q}”.</p>
            <button className="btn btn-ghost" onClick={resetFilters}>Limpiar filtros</button>
          </div>
        )}
      </div>

      <ProductModal
        product={openId ? getProduct(openId) ?? null : null}
        onClose={() => update("producto", null)}
        onSelect={(id) => update("producto", id)}
        onAdd={handleAdd}
      />
    </div>
  );
}
