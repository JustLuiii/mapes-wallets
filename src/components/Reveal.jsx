import { useReveal } from "../hooks/useReveal";

/** Envuelve contenido y lo anima al aparecer en pantalla. */
export default function Reveal({ as: Tag = "div", delay = 0, className = "", style, children, ...rest }) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? "visible" : ""} ${className}`.trim()}
      style={{ ...style, transitionDelay: `${delay}s` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
