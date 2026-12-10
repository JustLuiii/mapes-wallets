import { useEffect } from "react";

/** Bloquea el scroll del body y cierra con Escape mientras `active` sea true. */
export function useOverlay(active, onClose) {
  useEffect(() => {
    if (!active) return;
    const prevFocus = document.activeElement;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.body.classList.add("no-scroll");
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("no-scroll");
      document.removeEventListener("keydown", onKey);
      prevFocus?.focus?.();
    };
  }, [active, onClose]);
}
