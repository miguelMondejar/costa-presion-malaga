export const SITE_CONFIG = {
  name: "CostaPresión Málaga",
  slogan: "Bombeo · Fontanería · Mantenimiento",
  email: "info@costapresionmalaga.com",
  phone: "+34 747 008 328",
  phoneSecondary: "+34 747 007 166",
  whatsappNumber: "34747007166",
  address: "Calle Lombardía, 37",
  locality: "Málaga",
  domain: "https://www.costapresionmalaga.com/",
  legalName: "Costa Presión Málaga",
  taxId: "F05980271",
  quoteRecipient: "info@costapresionmalaga.com",
} as const;

export type SiteConfigKey = keyof typeof SITE_CONFIG;

export const isConfigured = (value: string): boolean =>
  value.trim() !== "" && !value.toLowerCase().includes("[por definir]");

export const phoneHref = isConfigured(SITE_CONFIG.phone)
  ? `tel:${SITE_CONFIG.phone.replace(/[^\d+]/g, "")}`
  : null;

export const phoneSecondaryHref = isConfigured(SITE_CONFIG.phoneSecondary)
  ? `tel:${SITE_CONFIG.phoneSecondary.replace(/[^\d+]/g, "")}`
  : null;

export const emailHref = isConfigured(SITE_CONFIG.email)
  ? `mailto:${SITE_CONFIG.email}`
  : null;

export const whatsappHref = isConfigured(SITE_CONFIG.whatsappNumber)
  ? `https://wa.me/${SITE_CONFIG.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent("Hola, me gustaría pedir información sobre vuestros servicios.")}`
  : null;
