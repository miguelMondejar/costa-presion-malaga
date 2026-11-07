export const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() ?? "",
  requestTemplateId: import.meta.env.VITE_EMAILJS_REQUEST_TEMPLATE_ID?.trim() ?? "",
  confirmationTemplateId:
    import.meta.env.VITE_EMAILJS_CONFIRMATION_TEMPLATE_ID?.trim() ?? "",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() ?? "",
} as const;

export function isEmailJsConfigured(): boolean {
  return Object.values(EMAILJS_CONFIG).every(Boolean);
}
