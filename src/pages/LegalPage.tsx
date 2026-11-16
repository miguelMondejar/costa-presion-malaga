import { SITE_CONFIG } from "../config/siteConfig";

export type LegalPageKind = "aviso-legal" | "privacidad" | "cookies";

const LEGAL_CONTENT: Record<LegalPageKind, { title: string; paragraphs: string[] }> = {
  "aviso-legal": {
    title: "Aviso legal",
    paragraphs: [
      `Titular: ${SITE_CONFIG.legalName}. Nombre comercial: ${SITE_CONFIG.name}. NIF: ${SITE_CONFIG.taxId}.`,
      `Domicilio: ${SITE_CONFIG.address}, ${SITE_CONFIG.locality}. Contacto: ${SITE_CONFIG.email}.`,
      "Este texto es una plantilla pendiente de revisión y adaptación por la persona titular del sitio antes de su publicación definitiva.",
    ],
  },
  privacidad: {
    title: "Política de privacidad",
    paragraphs: [
      `Responsable: ${SITE_CONFIG.legalName} (${SITE_CONFIG.taxId}).`,
      `Los datos facilitados en el formulario se utilizarán para atender y responder a la solicitud de presupuesto. Para ejercer los derechos aplicables, contacta con ${SITE_CONFIG.email}.`,
      "Los datos se conservarán durante el tiempo necesario para gestionar la solicitud y cumplir las obligaciones legales aplicables.",
    ],
  },
  cookies: {
    title: "Política de cookies",
    paragraphs: [
      "Actualmente este sitio no tiene herramientas de analítica ni publicidad configuradas. Las categorías opcionales del panel de preferencias no activan rastreadores por sí solas.",
      "Guardamos la elección de preferencias en el almacenamiento local del navegador (localStorage) para recordar si se aceptaron o rechazaron categorías opcionales. Este almacenamiento no es una cookie.",
      "El alojamiento y el servicio de correo podrían tratar datos técnicos al prestar sus servicios. Revisa sus condiciones y actualiza esta política si se incorporan herramientas o cookies adicionales.",
    ],
  },
};

type LegalPageProps = {
  kind: LegalPageKind;
};

export default function LegalPage({ kind }: LegalPageProps) {
  const content = LEGAL_CONTENT[kind];

  return (
    <main id="contenido" className="mx-auto min-h-[65vh] max-w-4xl px-4 pb-20 pt-32 sm:px-6 lg:px-8">
      <a href="/" className="font-semibold text-brand-action underline underline-offset-4">
        Volver al inicio
      </a>
      <p className="eyebrow mt-10">Información legal</p>
      <h1 className="mt-3 text-3xl font-bold text-brand-navy sm:text-4xl">{content.title}</h1>
      <div className="mt-8 space-y-5 leading-relaxed text-slate-700">
        {content.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </main>
  );
}
