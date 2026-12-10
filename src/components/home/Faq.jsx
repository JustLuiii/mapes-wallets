import { Link } from "react-router-dom";
import Reveal from "../Reveal";

const FAQ = [
  {
    q: "¿Qué es el bloqueo RFID?",
    a: "Las tarjetas sin contacto pueden leerse con un lector a corta distancia. El aluminio de la billetera actúa como escudo y bloquea esa señal mientras las tarjetas están dentro.",
  },
  { q: "¿Cuántas tarjetas caben?", a: "Hasta 6 tarjetas estándar, o 4 tarjetas con relieve. También puedes doblar algunos billetes por detrás." },
  { q: "¿Cuánto tarda el envío?", a: "De 2 a 5 días hábiles. El envío es gratis en pedidos desde $50." },
  {
    q: "¿Qué métodos de pago aceptan?",
    a: (
      <>Aceptamos tarjetas Visa y Mastercard. Ve a <Link to="/pago">Métodos de pago</Link> para completar tu compra.</>
    ),
  },
];

export default function Faq() {
  return (
    <section className="section section-soft">
      <div className="container narrow">
        <Reveal className="section-head"><h2>Preguntas frecuentes</h2></Reveal>
        <Reveal className="faq">
          {FAQ.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
