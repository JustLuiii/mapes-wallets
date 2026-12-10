import { useEffect, useRef } from "react";
import Icon from "./Icon";
import "./Lightbox.css";

/** Visor de imágenes a pantalla completa usando <dialog>. */
export default function Lightbox({ images, index, onChange, onClose }) {
  const ref = useRef(null);
  const open = index !== null;

  useEffect(() => {
    const dlg = ref.current;
    if (open && !dlg.open) dlg.showModal();
    if (!open && dlg.open) dlg.close();
  }, [open]);

  const go = (step) => onChange((index + step + images.length) % images.length);

  return (
    <dialog
      ref={ref}
      className="lightbox"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
    >
      {open && (
        <>
          <button className="icon-btn lb-close" onClick={onClose} aria-label="Cerrar"><Icon name="close" /></button>
          <button className="lb-nav lb-prev" onClick={() => go(-1)} aria-label="Anterior">‹</button>
          <img src={images[index].src} alt={images[index].alt} />
          <button className="lb-nav lb-next" onClick={() => go(1)} aria-label="Siguiente">›</button>
        </>
      )}
    </dialog>
  );
}
