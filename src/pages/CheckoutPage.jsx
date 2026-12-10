import { useEffect, useRef, useState } from "react";
import Field from "../components/Field";
import CardPreview from "../components/checkout/CardPreview";
import OrderSummary from "../components/checkout/OrderSummary";
import Confirmation from "../components/checkout/Confirmation";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { useForm } from "../hooks/useForm";
import { cardBrand, digits, formatCardNumber, formatExpiry } from "../utils/card";
import { cartTotals } from "../utils/pricing";
import { money } from "../utils/format";
import visa from "../assets/images/visa.png";
import mastercard from "../assets/images/mastercard.png";
import "../components/checkout/Checkout.css";

const INITIAL = { name: "", email: "", phone: "", city: "", address: "", holder: "", card: "", expiry: "", cvv: "" };
const SCHEMA = { name: "name", email: "email", phone: "phone", city: "city", address: "address", holder: "holder", card: "card", expiry: "expiry", cvv: "cvv" };
const FORMATTERS = {
  phone: (v) => v.replace(/[^\d\s+()-]/g, ""),
  holder: (v) => v.replace(/[^a-zA-ZÀ-ÿ\s'.-]/g, ""),
  card: formatCardNumber,
  expiry: (v, e) => formatExpiry(v, e.nativeEvent?.inputType === "deleteContentBackward"),
  cvv: (v) => digits(v).slice(0, 3),
};

const STEPS = ["Carrito", "Pago", "Confirmación"];

export default function CheckoutPage() {
  const { items, clear } = useCart();
  const toast = useToast();
  const { values, errors, field, validateAll } = useForm(INITIAL, SCHEMA, FORMATTERS);
  const [coupon, setCoupon] = useState(null);
  const [cvvFocus, setCvvFocus] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [order, setOrder] = useState(null);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const totals = cartTotals(items, coupon?.value ?? 0);
  const brand = cardBrand(values.card);

  const submit = (e) => {
    e.preventDefault();
    if (!items.length) return toast("Tu carrito está vacío", "warn");
    const firstInvalid = validateAll();
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return toast("Revisa los campos marcados", "warn");
    }
    setProcessing(true);
    // Simulación de pasarela de pago: nunca se envían ni guardan datos de tarjeta.
    timer.current = setTimeout(() => {
      setOrder({
        id: "MP-" + Date.now().toString(36).toUpperCase().slice(-6),
        email: values.email,
        items,
        totals,
        coupon: coupon?.code,
      });
      clear();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1800);
  };

  const step = order ? 2 : 1;

  return (
    <div className="container page">
      <h1>Método de Pago</h1>

      {!order && (
        <p className="demo-note">
          Demo de portafolio: no se procesan pagos reales ni se guardan datos de tarjeta. Usa la tarjeta de prueba <code>4242 4242 4242 4242</code>.
        </p>
      )}

      <ol className="steps" aria-label="Progreso de la compra">
        {STEPS.map((s, i) => (
          <li key={s} className={i < step ? "done" : i === step ? "active" : ""} aria-current={i === step ? "step" : undefined}>
            {s}
          </li>
        ))}
      </ol>

      {order ? (
        <Confirmation order={order} />
      ) : (
        <div className="checkout">
          <form className="card-box" onSubmit={submit} noValidate>
            <fieldset>
              <legend>Datos de envío</legend>
              <div className="grid-2">
                <Field label="Nombre completo" error={errors.name} autoComplete="name" {...field("name")} />
                <Field label="Correo electrónico" error={errors.email} type="email" autoComplete="email" {...field("email")} />
                <Field label="Teléfono" error={errors.phone} type="tel" autoComplete="tel" placeholder="829 000 0000" {...field("phone")} />
                <Field label="Ciudad" error={errors.city} autoComplete="address-level2" {...field("city")} />
                <Field label="Dirección" error={errors.address} wrapperClass="span-2" autoComplete="street-address" {...field("address")} />
              </div>
            </fieldset>

            <fieldset>
              <legend>Detalles de facturación</legend>
              <CardPreview number={values.card} holder={values.holder} expiry={values.expiry} cvv={values.cvv} flipped={cvvFocus} />

              <Field label="Nombre en la tarjeta" error={errors.holder} autoComplete="off" {...field("holder")} />
              <Field label="Número de tarjeta" error={errors.card} id="card">
                <div className="input-icons">
                  <input {...field("card")} inputMode="numeric" autoComplete="off" placeholder="XXXX XXXX XXXX XXXX" maxLength={19} />
                  <div className="brands">
                    <img src={visa} alt="Visa" className={brand && brand !== "visa" ? "dim" : ""} />
                    <img src={mastercard} alt="Mastercard" className={brand && brand !== "mastercard" ? "dim" : ""} />
                  </div>
                </div>
              </Field>
              <div className="grid-2">
                <Field label="Fecha de vencimiento" error={errors.expiry} inputMode="numeric" autoComplete="off" placeholder="MM/AA" maxLength={5} {...field("expiry")} />
                <Field
                  label="CVV"
                  error={errors.cvv}
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="123"
                  maxLength={3}
                  {...field("cvv")}
                  onFocus={() => setCvvFocus(true)}
                  onBlur={(e) => {
                    setCvvFocus(false);
                    field("cvv").onBlur(e);
                  }}
                />
              </div>
            </fieldset>

            <button type="submit" className="btn btn-block btn-lg" disabled={!items.length || processing}>
              {processing ? <><span className="spinner" /> Procesando…</> : items.length ? `Pagar ${money(totals.total)}` : "Pagar"}
            </button>
          </form>

          <OrderSummary items={items} totals={totals} coupon={coupon} onCoupon={setCoupon} />
        </div>
      )}
    </div>
  );
}
