import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="container page" style={{ textAlign: "center" }}>
      <p className="eyebrow">Error 404</p>
      <h1>Esta página no existe</h1>
      <p className="muted">Puede que el enlace esté roto o que la página se haya movido.</p>
      <Link to="/" className="btn">Volver al inicio</Link>
    </div>
  );
}
