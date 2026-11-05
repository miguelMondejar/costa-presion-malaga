import emailjs from "@emailjs/browser";
import {
  EMAIL,
  EMAILJS_PUBLIC_KEY,
  EMAILJS_QUOTE_TEMPLATE_ID,
  EMAILJS_SERVICE_ID,
} from "../data/constants";
import { QUOTE_SERVICES } from "../data/quoteRequest";

const RATE_LIMIT_STORAGE_KEY = "quote_request_submissions";
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const MAX_SUBMISSIONS = 3;

export function validateQuoteRequest(values) {
  const errors = {};

  if (!values.name?.trim()) errors.name = "Indica tu nombre.";
  if (!QUOTE_SERVICES.includes(values.service)) errors.service = "Selecciona un servicio.";
  if (!values.location?.trim()) errors.location = "Indica la ubicación del trabajo.";
  if (!values.details?.trim()) errors.details = "Describe brevemente el trabajo.";

  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Introduce un email válido.";
  }
  if (!values.email?.trim() && !values.phone?.trim()) {
    errors.phone = "Indica un teléfono o un email para poder responderte.";
  }
  if (values.phone && !/^[\d\s()+-]{7,}$/.test(values.phone.trim())) {
    errors.phone = "Introduce un teléfono válido.";
  }

  return errors;
}

export function isQuoteRequestHoneypotFilled(value) {
  return typeof value === "string" && value.trim().length > 0;
}

export function sanitizeQuoteRequestValue(value) {
  if (typeof value !== "string") return "";
  const element = document.createElement("div");
  element.textContent = value.trim();
  return element.innerHTML;
}

export function checkQuoteRequestRateLimit() {
  const now = Date.now();
  const submissions = JSON.parse(
    window.localStorage.getItem(RATE_LIMIT_STORAGE_KEY) || "[]",
  ).filter((timestamp) => Number.isFinite(timestamp) && timestamp <= now && now - timestamp < RATE_LIMIT_WINDOW_MS);

  if (submissions.length >= MAX_SUBMISSIONS) {
    const minutes = Math.ceil(
      (RATE_LIMIT_WINDOW_MS - (now - submissions[0])) / 60000,
    );
    return {
      allowed: false,
      message: `Espera ${minutes} minutos antes de volver a solicitar un presupuesto.`,
    };
  }

  return { allowed: true };
}

export function recordQuoteRequestSubmission() {
  const now = Date.now();
  const submissions = JSON.parse(
    window.localStorage.getItem(RATE_LIMIT_STORAGE_KEY) || "[]",
  ).filter((timestamp) => Number.isFinite(timestamp) && timestamp <= now && now - timestamp < RATE_LIMIT_WINDOW_MS);
  submissions.push(now);
  window.localStorage.setItem(RATE_LIMIT_STORAGE_KEY, JSON.stringify(submissions));
}

export async function sendQuoteRequest(values) {
  if (!EMAILJS_SERVICE_ID || !EMAILJS_QUOTE_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
    throw new Error("Falta configurar EmailJS para las solicitudes de presupuesto.");
  }

  const templateParams = {
    from_name: sanitizeQuoteRequestValue(values.name),
    from_email: sanitizeQuoteRequestValue(values.email),
    from_phone: sanitizeQuoteRequestValue(values.phone),
    service: sanitizeQuoteRequestValue(values.service),
    location: sanitizeQuoteRequestValue(values.location),
    details: sanitizeQuoteRequestValue(values.details),
    to_email: EMAIL,
  };

  return emailjs.send(
    EMAILJS_SERVICE_ID,
    EMAILJS_QUOTE_TEMPLATE_ID,
    templateParams,
    EMAILJS_PUBLIC_KEY,
  );
}
