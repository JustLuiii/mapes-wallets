import Icon from "../Icon";
import Reveal from "../Reveal";
import { money } from "../../utils/format";

export default function ProductCard({ product: p, onOpen, onAdd, delay }) {
  return (
    <Reveal as="article" className="product-card" delay={delay}>
      <button className="product-media" onClick={() => onOpen(p.id)} aria-label={`Ver detalles de ${p.name} ${p.color}`}>
        {p.badge && <span className="badge">{p.badge}</span>}
        <img src={p.images[0]} alt={`${p.name} color ${p.color}`} loading="lazy" width="600" height="600" />
        {p.images[1] && <img className="alt" src={p.images[1]} alt="" loading="lazy" width="600" height="600" />}
        <span className="quick">Vista rápida</span>
      </button>
      <div className="product-body">
        <h2>{p.name}</h2>
        <p className="muted">//Original version//{p.color}//{p.stock > 0 ? "Stock" : "Agotado"}//</p>
        <div className="product-foot">
          <strong>{money(p.price)}</strong>
          <button className="btn btn-sm" onClick={() => onAdd(p.id, 1)} disabled={!p.stock}>
            <Icon name="bag" /> Agregar
          </button>
        </div>
      </div>
    </Reveal>
  );
}
