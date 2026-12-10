import { useEffect, useRef, useState } from "react";
import Reveal from "../Reveal";

const MESSAGES = {
  closed: "Tarjetas guardadas y protegidas.",
  open: "Tarjetas fuera: escalonadas y listas para usar.",
  scanning: "Escaneando…",
  blocked: "✓ Señal bloqueada. Nadie puede leer tus tarjetas.",
  read: "⚠ Las tarjetas fuera de la billetera pueden ser leídas. Guárdalas para protegerlas.",
};

/** Demo interactiva: expulsar tarjetas y simular un lector RFID. */
export default function WalletDemo() {
  const [open, setOpen] = useState(false);
  const [scan, setScan] = useState("idle"); // idle | scanning | blocked | read
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const toggle = () => {
    setOpen((o) => !o);
    setScan("idle");
  };

  const runScan = () => {
    if (scan === "scanning") return;
    setScan("scanning");
    timer.current = setTimeout(() => setScan(open ? "read" : "blocked"), 1600);
  };

  const status = scan === "idle" ? MESSAGES[open ? "open" : "closed"] : MESSAGES[scan];

  return (
    <section className="section container demo" id="como-funciona">
      <Reveal className="demo-text">
        <p className="eyebrow">Pruébala</p>
        <h2>Cómo funciona</h2>
        <p>Presiona el gatillo para sacar tus tarjetas, o simula un lector RFID para ver cómo Mapes bloquea la señal.</p>
        <div className="demo-actions">
          <button className="btn" onClick={toggle} aria-pressed={open}>
            {open ? "Guardar tarjetas" : "Presionar gatillo"}
          </button>
          <button className="btn btn-ghost" onClick={runScan}>Simular escaneo RFID</button>
        </div>
        <p className="demo-status" role="status">{status}</p>
      </Reveal>

      <Reveal className="demo-stage" delay={0.1} aria-hidden="true">
        <div className={`scanner ${scan}`}>
          <span>LECTOR</span>
          <i /><i /><i />
        </div>
        <div className={`wallet ${open ? "open" : ""}`}>
          <div className="card c1" />
          <div className="card c2" />
          <div className="card c3" />
          <div className="card c4" />
          <div className="wallet-body"><span>MAPES</span></div>
          <div className="trigger" />
        </div>
      </Reveal>
    </section>
  );
}
