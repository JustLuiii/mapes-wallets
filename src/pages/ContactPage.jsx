import Field from "../components/Field";
import Icon from "../components/Icon";
import Reveal from "../components/Reveal";
import MapEmbed from "../components/MapEmbed";
import { useForm } from "../hooks/useForm";
import { useToast } from "../context/ToastContext";
import { CONFIG } from "../data/config";
import "./ContactPage.css";

const SUBJECTS = ["Información de producto", "Estado de mi pedido", "Ventas al por mayor", "Otro"];
const MAX = 500;

export default function ContactPage() {
  const toast = useToast();
  const { values, errors, field, validateAll, reset } = useForm(
    { cname: "", cemail: "", subject: SUBJECTS[0], message: "" },
    { cname: "name", cemail: "email", message: "message" }
  );

  const submit = (e) => {
    e.preventDefault();
    const firstInvalid = validateAll();
    if (firstInvalid) return document.getElementById(firstInvalid)?.focus();

    // Sin backend: se abre el cliente de correo con el mensaje listo.
    const subject = `[Web] ${values.subject} — ${values.cname}`;
    const body = `${values.message}\n\n— ${values.cname} (${values.cemail})`;
    window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast("Abriendo tu correo para enviar el mensaje…");
    reset();
  };

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CONFIG.phone);
      toast("Teléfono copiado");
    } catch {
      toast(CONFIG.phone);
    }
  };

  return (
    <div className="container page">
      <div className="contact-intro">
        <h1>Contacto</h1>
        <p className="muted">¿Tienes preguntas sobre tu pedido o quieres comprar al por mayor? Escríbenos.</p>
      </div>

      <div className="contact-cards">
        <Reveal>
          <a className="contact-card" href={`mailto:${CONFIG.email}`}>
            <Icon name="mail" size={32} />
            <h2>Email</h2>
            <p>{CONFIG.email}</p>
          </a>
        </Reveal>
        <Reveal delay={0.1}>
          <button className="contact-card" onClick={copyPhone}>
            <Icon name="phone" size={32} />
            <h2>Teléfono</h2>
            <p>{CONFIG.phone}</p>
            <small className="muted">Toca para copiar</small>
          </button>
        </Reveal>
        <Reveal delay={0.2}>
          <a className="contact-card" href={CONFIG.instagram} target="_blank" rel="noopener noreferrer">
            <Icon name="insta" size={32} />
            <h2>Síguenos en</h2>
            <p>@MAPES_WALLETS</p>
          </a>
        </Reveal>
      </div>

      <div className="contact-layout">
        <Reveal as="form" className="card-box" onSubmit={submit} noValidate>
          <h2>Envíanos un mensaje</h2>
          <div className="grid-2">
            <Field label="Nombre" error={errors.cname} autoComplete="name" {...field("cname")} />
            <Field label="Correo" error={errors.cemail} type="email" autoComplete="email" {...field("cemail")} />
          </div>
          <Field label="Asunto" id="subject">
            <select {...field("subject")}>
              {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </Field>
          <div className="field">
            <label htmlFor="message">Mensaje</label>
            <textarea rows={5} maxLength={MAX} {...field("message")} />
            <div className="field-foot">
              <small className="error" id="message-error">{errors.message}</small>
              <small className="muted">{values.message.length}/{MAX}</small>
            </div>
          </div>
          <button className="btn btn-block" type="submit">Enviar mensaje</button>
        </Reveal>

        <Reveal className="contact-map" delay={0.1}>
          <MapEmbed height={420} />
          <p className="muted">{CONFIG.location.label} · {CONFIG.location.hours}</p>
        </Reveal>
      </div>
    </div>
  );
}
