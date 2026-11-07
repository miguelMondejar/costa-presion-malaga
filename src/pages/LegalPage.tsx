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
      "El formulario transmite los datos mediante EmailJS para gestionar la solicitud y enviar la confirmación. Antes de publicar, revisa la información contractual y de privacidad de EmailJS y completa esta plantilla con los detalles aplicables al tratamiento.",
      "Los datos se conservarán durante el tiempo necesario para gestionar la solicitud y cumplir las obligaciones legales aplicables. Esta plantilla debe revisarse y completarse antes de publicar el sitio.",
    ],
  },
  cookies: {
    title: "Política de cookies",
    paragraphs: [
      "Este sitio no utiliza cookies de analítica ni de publicidad de terceros.",
      "El alojamiento, la plataforma de correo o servicios activados posteriormente podrían utilizar tecnologías propias. Esta plantilla debe revisarse antes de publicar el sitio.",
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
