import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Plugin } from "vite";
import { isConfigured, SITE_CONFIG } from "./src/config/siteConfig";
import { siteOrigin } from "./src/config/seo";

function companyMetadata(emailJsEnv: Record<string, string>): Plugin {
  const domain = (() => {
    if (!isConfigured(SITE_CONFIG.domain)) return null;
    try {
      const url = new URL(
        SITE_CONFIG.domain.startsWith("http")
          ? SITE_CONFIG.domain
          : `https://${SITE_CONFIG.domain}`,
      );
      return url.protocol === "https:" && !url.username && !url.password
        ? url.origin
        : null;
    } catch {
      return null;
    }
  })();

  return {
    name: "company-metadata",
    buildStart() {
      const missing = Object.entries(SITE_CONFIG)
        .filter(([, value]) => !isConfigured(value))
        .map(([key]) => key);
      if (missing.length) {
        this.warn(
          `Datos de empresa pendientes en src/config/siteConfig.ts: ${missing.join(", ")}.`,
        );
      }
      if (isConfigured(SITE_CONFIG.domain) && !domain) {
        this.error("El dominio de src/config/siteConfig.ts debe ser una URL HTTPS válida.");
      }
      if (!domain) {
        this.error("Configura el dominio HTTPS real antes de generar la versión de producción.");
      }
      const missingEmailJsSettings = [
        "VITE_EMAILJS_SERVICE_ID",
        "VITE_EMAILJS_REQUEST_TEMPLATE_ID",
        "VITE_EMAILJS_CONFIRMATION_TEMPLATE_ID",
        "VITE_EMAILJS_PUBLIC_KEY",
      ].filter((key) => !emailJsEnv[key]?.trim());
      if (missingEmailJsSettings.length) {
        this.warn(
          `Configuración de EmailJS pendiente: ${missingEmailJsSettings.join(", ")}. El formulario no podrá enviar solicitudes.`,
        );
      }
    },
    transformIndexHtml(html) {
      if (!domain) return html;
      return html.replace(
        "</head>",
        `    <link rel="canonical" href="${domain}/" />\n    <meta property="og:url" content="${domain}/" />\n    <meta property="og:image" content="${domain}/costa-presion-malaga.jpeg" />\n    <meta name="twitter:image" content="${domain}/costa-presion-malaga.jpeg" />\n  </head>`,
      );
    },
    generateBundle() {
      if (!domain) {
        this.error("No se puede generar el sitemap sin un dominio HTTPS válido.");
      }
      const sitemapDomain = domain;
      const routes = [""];
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
        .map((route) => `  <url><loc>${sitemapDomain}/${route}</loc></url>`)
        .join("\n")}\n</urlset>\n`;
      const robots = `User-agent: *\nAllow: /\nSitemap: ${sitemapDomain}/sitemap.xml\n`;

      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap });
      this.emitFile({ type: "asset", fileName: "robots.txt", source: robots });
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), companyMetadata(loadEnv(mode, ".", ""))],
}));
