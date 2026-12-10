import { useEffect, useRef, useState } from "react";

/** Devuelve [ref, visible]: visible pasa a true la primera vez que el elemento entra en pantalla. */
export function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  // Sin IntersectionObserver (navegadores muy viejos) se muestra todo de inmediato.
  const [visible, setVisible] = useState(() => !("IntersectionObserver" in window));

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, visible]);

  return [ref, visible];
}
