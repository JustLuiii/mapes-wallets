/**
 * Campo de formulario con etiqueta y mensaje de error.
 * `wrapperClass` va al contenedor; el resto de props van al <input>.
 */
export default function Field({ label, error, wrapperClass = "", children, ...inputProps }) {
  return (
    <div className={`field ${wrapperClass}`.trim()}>
      <label htmlFor={inputProps.id}>{label}</label>
      {children ?? <input {...inputProps} />}
      <small className="error" id={`${inputProps.id}-error`}>{error}</small>
    </div>
  );
}
