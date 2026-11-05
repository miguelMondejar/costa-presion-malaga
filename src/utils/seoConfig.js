export const SITE_URL = "https://costapresionmalaga.com";
export const SITE_NAME = "CostaPresión Málaga";
export const SITE_DESCRIPTION =
  "Servicios de bombeo, fontanería y mantenimiento en Málaga. Contacta con CostaPresión Málaga para consultar tu servicio.";
export const SITE_IMAGE = `${SITE_URL}/costa-presion-malaga.jpeg`;

export const SEO_DATA = {
  home: {
    title: "Bombeo, Fontanería y Mantenimiento en Málaga",
    description: SITE_DESCRIPTION,
    keywords: [
      "bombeo Málaga",
      "fontanería Málaga",
      "mantenimiento Málaga",
      "CostaPresión Málaga",
    ].join(", "),
    ogType: "website",
    canonical: SITE_URL,
  },
  legal: {
    title: "Información legal",
    description: `Información legal de ${SITE_NAME}.`,
    keywords: "información legal, política de privacidad, términos de servicio",
    ogType: "website",
    canonical: `${SITE_URL}/legal`,
  },
  privacy: {
    title: "Política de privacidad",
    description: `Política de privacidad de ${SITE_NAME}.`,
    keywords: "política de privacidad, protección de datos",
    ogType: "website",
    canonical: `${SITE_URL}/privacy`,
  },
};

const serviceNames = ["Bombeo", "Fontanería", "Mantenimiento"];

export const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  logo: SITE_IMAGE,
  image: SITE_IMAGE,
  email: "info@costapresionmalaga.com",
  areaServed: { "@type": "City", name: "Málaga" },
};

export const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
  name: SITE_NAME,
  image: SITE_IMAGE,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  email: "info@costapresionmalaga.com",
  areaServed: { "@type": "City", name: "Málaga" },
  knowsAbout: serviceNames,
};

export const SERVICES_SCHEMA = serviceNames.map((name) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  description: `${name} para instalaciones en Málaga.`,
  provider: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  },
  areaServed: { "@type": "City", name: "Málaga" },
}));
