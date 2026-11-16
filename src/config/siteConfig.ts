export const SITE_CONFIG = {
  name: "CostaPresión Málaga",
  slogan: "Bombeo · Fontanería · Mantenimiento",
  email: "info@costapresionmalaga.com",
  phone: "+34 600 111 222",
  whatsappNumber: "34600111222",
  address: "[por definir]",
  locality: "Málaga",
  domain: "https://costapresionmalaga.com/",
  legalName: "Costa Presión Málaga",
  taxId: "[por definir]",
  quoteRecipient: "info@costapresionmalaga.com",
} as const;

export type SiteConfigKey = keyof typeof SITE_CONFIG;

export const isConfigured = (value: string): boolean =>
  value.trim() !== "" && !value.toLowerCase().includes("[por definir]");

export const phoneHref = isConfigured(SITE_CONFIG.phone)
  ? `tel:${SITE_CONFIG.phone.replace(/[^\d+]/g, "")}`
  : null;

export const emailHref = isConfigured(SITE_CONFIG.email)
  ? `mailto:${SITE_CONFIG.email}`
  : null;

export const whatsappHref = isConfigured(SITE_CONFIG.whatsappNumber)
  ? `https://wa.me/${SITE_CONFIG.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent("Hola, me gustaría pedir información sobre vuestros servicios.")}`
  : null;
