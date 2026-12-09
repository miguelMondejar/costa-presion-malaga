import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import emailjs, { EmailJSResponseStatus } from "@emailjs/browser";
import { SERVICE_OPTIONS, QUOTE_LIMITS, EMPTY_QUOTE, validateQuote } from "../config/quoteForm";
import type { QuoteErrors, QuoteField, QuoteFormValues } from "../config/quoteForm";
import { EMAILJS_CONFIG, isEmailJsConfigured } from "../config/emailjs";
import { SITE_CONFIG } from "../config/siteConfig";

type SubmissionState = "idle" | "loading" | "success" | "error";

export default function QuoteForm() {
  const [values, setValues] = useState<QuoteFormValues>({ ...EMPTY_QUOTE });
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>("idle");
  const [submissionError, setSubmissionError] = useState("");
  const [submissionNotice, setSubmissionNotice] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const updateValue = (field: QuoteField, value: string | boolean) => {
    setValues((current) => ({ ...current, [field]: value }) as QuoteFormValues);
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmissionError("");
    setSubmissionNotice("");
    if (submission !== "idle") setSubmission("idle");
  };

  const handleTextChange =
    (field: Exclude<QuoteField, "privacyAccepted">) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      updateValue(field, event.target.value);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateQuote(values);
    setErrors(validationErrors);
    setSubmission("idle");

    if (Object.keys(validationErrors).length > 0) {
      formRef.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus();
      return;
    }

    if (values.website.trim()) {
      setSubmission("error");
      setSubmissionError("No se ha podido validar la solicitud. Inténtalo de nuevo.");
      return;
    }

    if (!isEmailJsConfigured()) {
      setSubmission("error");
      setSubmissionError(
        "El formulario todavía no está configurado. Puedes contactarnos por teléfono o email.",
      );
      return;
    }

    setSubmission("loading");
    let requestSent = false;
    try {
      const templateParams = {
        name: values.name.trim(),
        phone: values.phone.trim(),
        email: values.email.trim(),
        locality: values.locality.trim(),
        address: values.address.trim(),
        postalCode: values.postalCode.trim(),
        service: values.service,
        message: values.message.trim(),
        company_name: SITE_CONFIG.name,
        to_email: SITE_CONFIG.quoteRecipient,
      };

      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.requestTemplateId,
        templateParams,
        { publicKey: EMAILJS_CONFIG.publicKey },
      );
      requestSent = true;

      try {
        await emailjs.send(
          EMAILJS_CONFIG.serviceId,
          EMAILJS_CONFIG.confirmationTemplateId,
          {
            name: templateParams.name,
            email: templateParams.email,
            service: templateParams.service,
            company_name: SITE_CONFIG.name,
            to_email: templateParams.email,
          },
          { publicKey: EMAILJS_CONFIG.publicKey },
        );
      } catch (error) {
        console.error("EmailJS no pudo enviar la confirmación al cliente.", error);
        setSubmissionNotice(
          "Tu solicitud se ha enviado, pero no se pudo enviar el email de confirmación.",
        );
      }

      setSubmission("success");
      setSubmissionError("");
      setValues({ ...EMPTY_QUOTE });
      setErrors({});
    } catch (error) {
      console.error("EmailJS no pudo enviar la solicitud de presupuesto.", error);
      if (requestSent) {
        setSubmission("success");
        setSubmissionNotice(
          "Tu solicitud se ha enviado, pero no se pudo enviar el email de confirmación.",
        );
        setValues({ ...EMPTY_QUOTE });
        setErrors({});
      } else {
        setSubmission("error");
        setSubmissionError(
          error instanceof EmailJSResponseStatus && error.status === 429
            ? "Se han enviado demasiadas solicitudes recientemente. Inténtalo más tarde."
            : "No se ha podido enviar la solicitud. Inténtalo más tarde o contacta con nosotros por otro canal.",
        );
      }
    }
  };

  const fieldError = (field: QuoteField) => errors[field];

  const sharedInputClass =
    "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-brand-sky focus:outline-none focus:ring-2 focus:ring-brand-sky/20";

  return (
    <section
      id="presupuesto"
      aria-labelledby="quote-title"
      className="scroll-mt-24 py-16 sm:py-20"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Pide tu presupuesto</p>
          <h2 id="quote-title" className="mt-3 text-3xl font-bold text-brand-navy sm:text-4xl">
            Cuéntanos qué necesitas
          </h2>
          <p className="mt-5 leading-relaxed text-slate-600">
            Trabajamos con particulares, comunidades de propietarios, residenciales,
            urbanizaciones y negocios. Cuéntanos qué necesita tu instalación y nos
            pondremos en contacto contigo.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-500">
            Los campos marcados con <span className="text-red-700">*</span> son
            obligatorios.
          </p>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8"
        >
          <fieldset>
            <legend className="mb-4 text-sm font-bold uppercase tracking-[0.14em] text-brand-action">
              1. Tus datos de contacto
            </legend>
            <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Nombre" required error={fieldError("name")} id="quote-name">
              <input
                id="quote-name"
                name="name"
                autoComplete="name"
                placeholder="Nombre de contacto"
                maxLength={QUOTE_LIMITS.name}
                value={values.name}
                onChange={handleTextChange("name")}
                aria-invalid={Boolean(fieldError("name"))}
                aria-describedby={fieldError("name") ? "quote-name-error" : undefined}
                className={sharedInputClass}
              />
            </Field>
            <Field label="Teléfono" required error={fieldError("phone")} id="quote-phone">
              <input
                id="quote-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="600 000 000"
                maxLength={QUOTE_LIMITS.phone}
                value={values.phone}
                onChange={handleTextChange("phone")}
                aria-invalid={Boolean(fieldError("phone"))}
                aria-describedby={fieldError("phone") ? "quote-phone-error" : undefined}
                className={sharedInputClass}
              />
            </Field>
            <Field label="Email" required error={fieldError("email")} id="quote-email" className="sm:col-span-2">
              <input
                id="quote-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="nombre@mail.com"
                maxLength={QUOTE_LIMITS.email}
                value={values.email}
                onChange={handleTextChange("email")}
                aria-invalid={Boolean(fieldError("email"))}
                aria-describedby={fieldError("email") ? "quote-email-error" : undefined}
                className={sharedInputClass}
              />
            </Field>
            </div>
          </fieldset>

          <fieldset className="mt-7 border-t border-slate-200 pt-6">
            <legend className="mb-4 pr-3 text-sm font-bold uppercase tracking-[0.14em] text-brand-action">
              2. Ubicación del trabajo
            </legend>
            <div className="grid gap-5 sm:grid-cols-[1fr_8rem]">
            <Field
              label="Dirección"
              required
              error={fieldError("address")}
              id="quote-address"
              className="sm:col-span-2"
            >
              <input
                id="quote-address"
                name="address"
                type="text"
                autoComplete="street-address"
                maxLength={QUOTE_LIMITS.address}
                value={values.address}
                onChange={handleTextChange("address")}
                aria-invalid={Boolean(fieldError("address"))}
                aria-describedby={
                  fieldError("address") ? "quote-address-error" : undefined
                }
                placeholder="Calle, número, piso o portal"
                className={sharedInputClass}
              />
            </Field>
            <Field
              label="Código postal"
              required
              error={fieldError("postalCode")}
              id="quote-postal-code"
            >
              <input
                id="quote-postal-code"
                name="postalCode"
                type="text"
                inputMode="numeric"
                pattern="[0-9]{5}"
                placeholder="29001"
                autoComplete="postal-code"
                maxLength={QUOTE_LIMITS.postalCode}
                value={values.postalCode}
                onChange={handleTextChange("postalCode")}
                aria-invalid={Boolean(fieldError("postalCode"))}
                aria-describedby={
                  fieldError("postalCode") ? "quote-postal-code-error" : undefined
                }
                className={sharedInputClass}
              />
            </Field>
            <Field
              label="Localidad"
              required
              error={fieldError("locality")}
              id="quote-locality"
              className="sm:col-span-2"
            >
              <input
                id="quote-locality"
                name="locality"
                autoComplete="address-level2"
                placeholder="Málaga"
                maxLength={QUOTE_LIMITS.locality}
                value={values.locality}
                onChange={handleTextChange("locality")}
                aria-invalid={Boolean(fieldError("locality"))}
                aria-describedby={fieldError("locality") ? "quote-locality-error" : undefined}
                className={sharedInputClass}
              />
            </Field>
            </div>
          </fieldset>

          <fieldset className="mt-7 border-t border-slate-200 pt-6">
            <legend className="mb-4 pr-3 text-sm font-bold uppercase tracking-[0.14em] text-brand-action">
              3. Datos del trabajo
            </legend>
            <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="Tipo de servicio"
              required
              error={fieldError("service")}
              id="quote-service"
              className="sm:col-span-2"
            >
              <select
                id="quote-service"
                name="service"
                value={values.service}
                onChange={handleTextChange("service")}
                aria-invalid={Boolean(fieldError("service"))}
                aria-describedby={fieldError("service") ? "quote-service-error" : undefined}
                className={sharedInputClass}
              >
                <option value="">Selecciona un servicio</option>
                {SERVICE_OPTIONS.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </Field>
            <Field
              label="Cuéntanos qué necesitas"
              required
              error={fieldError("message")}
              id="quote-message"
              className="sm:col-span-2"
            >
              <textarea
                id="quote-message"
                name="message"
                rows={5}
                placeholder="Cuéntanos qué necesitas y cualquier detalle que consideres relevante."
                maxLength={QUOTE_LIMITS.message}
                value={values.message}
                onChange={handleTextChange("message")}
                aria-invalid={Boolean(fieldError("message"))}
                aria-describedby={
                  fieldError("message")
                    ? "quote-message-error quote-message-count"
                    : "quote-message-count"
                }
                className={sharedInputClass}
              />
              <span id="quote-message-count" className="mt-1 block text-right text-xs text-slate-500">
                {values.message.length}/{QUOTE_LIMITS.message}
              </span>
            </Field>
            </div>
          </fieldset>

          <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="quote-website">No rellenes este campo</label>
            <input
              id="quote-website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={handleTextChange("website")}
            />
          </div>

          <div className="mt-6">
            <label className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
              <input
                type="checkbox"
                name="privacyAccepted"
                checked={values.privacyAccepted}
                required
                onChange={(event) => updateValue("privacyAccepted", event.target.checked)}
                aria-invalid={Boolean(fieldError("privacyAccepted"))}
                aria-describedby={
                  fieldError("privacyAccepted") ? "quote-privacy-error" : undefined
                }
                className="mt-1 h-4 w-4 rounded border-slate-400 text-brand-navy focus:ring-brand-sky"
              />
              <span>
                He leído y acepto la{" "}
                <a
                  href="/privacidad"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-brand-navy underline decoration-brand-gold underline-offset-2"
                >
                  política de privacidad
                </a>
                . <span className="text-red-700">*</span>
              </span>
            </label>
            {fieldError("privacyAccepted") && (
              <p id="quote-privacy-error" className="field-error" role="alert">
                {fieldError("privacyAccepted")}
              </p>
            )}
          </div>

          <div
            className="mt-5 min-h-6 text-sm"
            aria-live="polite"
            aria-atomic="true"
          >
            {submission === "success" && (
              <p className="font-semibold text-green-800">
                {submissionNotice ||
                  "Solicitud enviada. Te hemos enviado un email de confirmación."}
              </p>
            )}
            {submission === "error" && (
              <p className="font-semibold text-red-800">
                {submissionError}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submission === "loading"}
            className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#0875a8] px-6 py-3 font-bold text-white transition hover:bg-[#075f89] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy disabled:cursor-wait disabled:opacity-70 sm:w-auto"
          >
            {submission === "loading" ? "Enviando solicitud…" : "Enviar solicitud"}
          </button>
        </form>
      </div>
    </section>
  );
}

type FieldProps = {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: React.ReactNode;
};

function Field({ id, label, required, error, className = "", children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="font-semibold text-slate-800">
        {label} {required && <span className="text-red-700">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
