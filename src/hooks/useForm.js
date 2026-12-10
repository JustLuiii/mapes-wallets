import { useState } from "react";
import { rules } from "../utils/validators";

/**
 * Manejo de formularios con validación.
 * @param initial  valores iniciales { campo: "" }
 * @param schema   { campo: "nombreDeRegla" } (ver utils/validators)
 * @param formatters { campo: (valor, evento) => valorFormateado }
 */
export function useForm(initial, schema, formatters = {}) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});

  const check = (name, value) => {
    const rule = schema[name];
    const msg = rule ? rules[rule](value) : "";
    setErrors((e) => ({ ...e, [name]: msg }));
    return msg;
  };

  const onChange = (e) => {
    const { name } = e.target;
    const format = formatters[name];
    const value = format ? format(e.target.value, e) : e.target.value;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) check(name, value); // revalidar en vivo solo si ya tenía error
  };

  const onBlur = (e) => {
    if (e.target.value) check(e.target.name, values[e.target.name]);
  };

  /** Valida todo; devuelve el nombre del primer campo inválido o null. */
  const validateAll = () => {
    let first = null;
    for (const name of Object.keys(schema)) {
      if (check(name, values[name] ?? "") && !first) first = name;
    }
    return first;
  };

  const reset = () => {
    setValues(initial);
    setErrors({});
  };

  /** Props listas para un <input>: valor, eventos y estado accesible. */
  const field = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange,
    onBlur,
    className: `input ${values[name] && errors[name] === "" ? "valid" : ""}`,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": `${name}-error`,
  });

  return { values, errors, field, validateAll, reset, setValues };
}
