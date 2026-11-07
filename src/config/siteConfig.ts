export const SITE_CONFIG = {
  name: "CostaPresión Málaga",
  slogan: "Bombeo · Fontanería · Mantenimiento",
  email: "info@costapresionmalaga.com",
  phone: "+34 600 000 000",
  whatsappNumber: "34600000000",
  address: "[por definir]",
  locality: "Málaga",
  domain: "[por definir]",
  legalName: "[por definir]",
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
