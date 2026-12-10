import { Link } from "react-router-dom";
import Reveal from "../Reveal";
import Icon from "../Icon";
import foto1 from "../../assets/images/foto-1.jpg";
import foto2 from "../../assets/images/foto-2.jpg";
import foto3 from "../../assets/images/foto-3.jpg";

const CARDS = [
  { img: foto1, label: "Para tu día a día", alt: "Billetera Mapes con tarjetas sobre una laptop" },
  { img: foto2, label: "Cabe en una mano", alt: "Mano sosteniendo la billetera Mapes con tarjetas" },
  { img: foto3, label: "Edición Gris Titanio", alt: "Billetera Mapes gris en la consola de un auto" },
];

const FEATURES = [
  { icon: "shield", title: "Bloqueo RFID", text: "Evita que lean tus tarjetas sin contacto a distancia." },
  { icon: "popup", title: "Pop-up", text: "Un gatillo expulsa tus tarjetas escalonadas al instante." },
  { icon: "slim", title: "Ultra delgada", text: "Menos de 1 cm de grosor. Olvídate del bulto en el bolsillo." },
  { icon: "clock", title: "Duradera", text: "Aluminio anodizado que resiste el uso diario." },
];

export default function Showcase() {
  return (
    <section className="section container" id="coleccion">
      <Reveal className="section-head">
        <h2>Elegancia y Seguridad</h2>
        <p>Diseño delgado, aluminio resistente y tus tarjetas siempre a un clic.</p>
      </Reveal>
      <div className="showcase">
        {CARDS.map((c, i) => (
          <Reveal key={c.label} delay={i * 0.1}>
            <Link to="/productos" className="showcase-card">
              <img src={c.img} alt={c.alt} width="400" height="600" loading="lazy" />
              <span>{c.label}</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Features() {
  return (
    <section className="section section-dark">
      <div className="container features">
        {FEATURES.map((f, i) => (
          <Reveal as="article" className="feature" key={f.title} delay={i * 0.1}>
            <Icon name={f.icon} size={40} />
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
