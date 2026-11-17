import { SITE_CONFIG } from "./siteConfig.ts";

const LEGAL_PAGE_METADATA = {
  "aviso-legal": {
    title: `Aviso legal | ${SITE_CONFIG.name}`,
    description: `Información legal del sitio web de ${SITE_CONFIG.name}.`,
  },
  privacidad: {
    title: `Política de privacidad | ${SITE_CONFIG.name}`,
    description: `Información sobre el tratamiento de datos personales en ${SITE_CONFIG.name}.`,
  },
  cookies: {
    title: `Política de cookies | ${SITE_CONFIG.name}`,
    description: `Información sobre cookies y preferencias de privacidad de ${SITE_CONFIG.name}.`,
  },
} as const;

export type SeoMetadata = {
  title: string;
  description: string;
  canonical: string;
  robots: "index,follow" | "noindex,follow";
  image: string;
};

const siteOrigin = (() => {
  try {
    const url = new URL(SITE_CONFIG.domain);
    return url.protocol === "https:" ? url.origin : "";
  } catch {
    return "";
  }
})();
const homeMetadata = {
  title: `Bombeo y fontanería para comunidades en Málaga | ${SITE_CONFIG.name}`,
  description:
    "Grupos de presión, bombeo, fontanería y mantenimiento en Málaga para comunidades de propietarios, residenciales, urbanizaciones y negocios. Solicita presupuesto.",
};

export function getSeoMetadata(pathname: string): SeoMetadata {
  const path = pathname.replace(/^\/+|\/+$/g, "");
  const legalPage = LEGAL_PAGE_METADATA[path as keyof typeof LEGAL_PAGE_METADATA];

  if (legalPage) {
    return {
      ...legalPage,
      canonical: siteOrigin ? `${siteOrigin}/${path}/` : "",
      robots: "noindex,follow",
      image: siteOrigin ? `${siteOrigin}/costa-presion-malaga.jpeg` : "",
    };
  }

  return {
    ...homeMetadata,
    canonical: siteOrigin ? `${siteOrigin}/` : "",
    robots: "index,follow",
    image: siteOrigin ? `${siteOrigin}/costa-presion-malaga.jpeg` : "",
  };
}

export { siteOrigin };
