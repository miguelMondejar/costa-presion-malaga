import { SERVICES } from "./services.ts";

export const SERVICE_OPTIONS = [...SERVICES.map(({ title }) => title), "Otro"] as const;

export type QuoteFormValues = {
  name: string;
  phone: string;
  email: string;
  locality: string;
  address: string;
  postalCode: string;
  service: string;
  message: string;
  privacyAccepted: boolean;
  website: string;
};

export type QuoteField = keyof QuoteFormValues;
export type QuoteErrors = Partial<Record<QuoteField, string>>;

export const QUOTE_LIMITS = {
  name: 80,
  phone: 20,
  email: 254,
  locality: 80,
  address: 180,
  postalCode: 5,
  message: 2000,
} as const;

export const EMPTY_QUOTE: QuoteFormValues = {
  name: "",
  phone: "",
  email: "",
  locality: "",
  address: "",
  postalCode: "",
  service: "",
  message: "",
  privacyAccepted: false,
  website: "",
};

export function validateQuote(values: QuoteFormValues): QuoteErrors {
  const errors: QuoteErrors = {};
  const name = values.name.trim();
  const phone = values.phone.replace(/[\s().-]/g, "").trim();
  const email = values.email.trim();
  const locality = values.locality.trim();
  const address = values.address.trim();
  const postalCode = values.postalCode.trim();
  const message = values.message.trim();

  if (!name) errors.name = "Indica tu nombre.";
  else if (name.length > QUOTE_LIMITS.name) errors.name = "Máximo 80 caracteres.";

  if (!phone) errors.phone = "Indica un teléfono.";
  else if (phone.length > QUOTE_LIMITS.phone || !/^(?:\+34|0034)?[6789]\d{8}$/.test(phone)) {
    errors.phone = "Introduce un teléfono español válido de 9 dígitos.";
  }

  if (!email) errors.email = "Indica tu email.";
  else if (
    email.length > QUOTE_LIMITS.email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
  ) {
    errors.email = "Introduce un email válido.";
  }

  if (!locality) errors.locality = "Indica tu localidad.";
  else if (locality.length > QUOTE_LIMITS.locality) {
    errors.locality = "Máximo 80 caracteres.";
  }

  if (!address) errors.address = "Indica la dirección del trabajo.";
  else if (address.length > QUOTE_LIMITS.address) {
    errors.address = "Máximo 180 caracteres.";
  }

  if (!postalCode) errors.postalCode = "Indica el código postal.";
  else if (!/^(?:0[1-9]|[1-4]\d|5[0-2])\d{3}$/.test(postalCode)) {
    errors.postalCode = "Introduce un código postal español válido.";
  }

  if (!SERVICE_OPTIONS.includes(values.service as (typeof SERVICE_OPTIONS)[number])) {
    errors.service = "Selecciona un tipo de servicio.";
  }

  if (!message) errors.message = "Describe brevemente el trabajo.";
  else if (message.length > QUOTE_LIMITS.message) {
    errors.message = "Máximo 2.000 caracteres.";
  }

  if (!values.privacyAccepted) {
    errors.privacyAccepted = "Debes aceptar la política de privacidad.";
  }

  return errors;
}
