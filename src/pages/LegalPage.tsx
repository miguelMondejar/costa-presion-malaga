import { SITE_CONFIG } from "../config/siteConfig";

export type LegalPageKind = "aviso-legal" | "privacidad" | "cookies";

const LEGAL_CONTENT: Record<LegalPageKind, { title: string; paragraphs: string[] }> = {
  "aviso-legal": {
    title: "Aviso legal",
    paragraphs: [
      `Titular del sitio: ${SITE_CONFIG.legalName}. Nombre comercial: ${SITE_CONFIG.name}. Domicilio social: ${SITE_CONFIG.address}, 29190 ${SITE_CONFIG.locality}. Correo de contacto: ${SITE_CONFIG.email}. Teléfonos de contacto: ${SITE_CONFIG.phone}${SITE_CONFIG.phoneSecondary ? ` y ${SITE_CONFIG.phoneSecondary}` : ""}.`,
      `CIF: ${SITE_CONFIG.taxId}.`,
      `El presente aviso regula el acceso y uso del sitio web ${SITE_CONFIG.domain}. Al navegar por el sitio, el usuario acepta las condiciones descritas aquí y debe usar sus contenidos de forma lícita, diligente y respetando a terceros.`,
      "Los textos, diseños, imágenes, marcas, logotipos y demás elementos contenidos en este sitio están protegidos por los derechos aplicables. No está permitida su reproducción, distribución o modificación sin autorización expresa del titular, salvo los usos legales que permitan las normas vigentes.",
      "El titular podrá modificar la presentación, configuración y contenidos del sitio para mantenerlos actualizados o mejorar su funcionamiento. Los enlaces a sitios externos se proporcionan para facilitar información adicional, pero el titular no controla ni responde de los contenidos o políticas de dichos sitios.",
      "Para consultas relacionadas con este aviso, puedes utilizar los datos de contacto indicados anteriormente.",
    ],
  },
  privacidad: {
    title: "Política de privacidad",
    paragraphs: [
      `Responsable del tratamiento: ${SITE_CONFIG.legalName}. Nombre comercial: ${SITE_CONFIG.name}. Domicilio: ${SITE_CONFIG.address}, 29190 ${SITE_CONFIG.locality}. Correo de contacto: ${SITE_CONFIG.email}.`,
      "Esta política informa sobre cómo se tratan los datos personales facilitados a través de este sitio web, incluidos los datos enviados mediante el formulario de solicitud de presupuesto.",
      "Datos que se pueden recopilar: nombre, teléfono, dirección de correo electrónico, localidad, dirección y código postal del trabajo, tipo de servicio y descripción del trabajo solicitado. Estos datos se solicitarán únicamente para atender y gestionar la consulta, valorar el desplazamiento y el trabajo, facilitar información sobre el servicio solicitado y mantener, si procede, comunicaciones relacionadas con la solicitud.",
      "Finalidad y legitimación: los datos se utilizan para responder a solicitudes, gestionar presupuestos y prestar los servicios solicitados. La base jurídica será la solicitud o consentimiento de la persona interesada y, cuando corresponda, la relación contractual, precontractual o una obligación legal aplicable.",
      "Destinatarios y conservación: la solicitud se transmite mediante el proveedor de servicios de correo utilizado por el sitio para enviar y confirmar el presupuesto. Los datos se conservarán durante el tiempo necesario para atender la solicitud y cumplir las obligaciones legales. Cuando ya no sean necesarios, se eliminarán o anonimizarán conforme a los requisitos aplicables.",
      "El proveedor de alojamiento y los proveedores técnicos asociados podrían tratar datos de acceso, dirección IP o información técnica necesaria para prestar y proteger el sitio web. Dichos datos se usarán para seguridad, mantenimiento y resolución de incidencias.",
      `Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad, cuando sean aplicables, mediante una solicitud dirigida a ${SITE_CONFIG.email}. La solicitud puede requerir acreditar la identidad. También puedes presentar una reclamación ante la Agencia Española de Protección de Datos si consideras que el tratamiento no se ajusta a la normativa aplicable.`,
      "No facilitamos los datos personales a terceros con fines comerciales ajenos. Los datos se podrán comunicar a autoridades, organismos públicos o asesores profesionales cuando exista una obligación legal o sea necesario para prestar el servicio solicitado.",
      "El formulario incluye medidas básicas contra envíos automatizados y solicita la aceptación de esta política. No obstante, el usuario debe evitar incluir datos sensibles o información de terceros que no sea necesaria para tramitar la solicitud.",
      "El responsable podrá actualizar esta política para adaptarla a cambios legales o técnicos. La fecha de actualización se reflejará en el sitio cuando se publique una nueva versión.",
    ],
  },
  cookies: {
    title: "Política de cookies",
    paragraphs: [
      "Una cookie es un pequeño archivo que el sitio o terceros pueden almacenar en el navegador para recordar información, medir el uso o prestar determinadas funciones.",
      "Actualmente este sitio no utiliza cookies propias de analítica ni cookies publicitarias. Cuando se solicite información, la única aceptación necesaria puede estar relacionada con el tratamiento de datos descrito en la política de privacidad.",
      "La configuración de privacidad guardada por el sitio se almacena en el navegador mediante almacenamiento local. Esta elección permite recordar si se han aceptado o rechazado categorías opcionales y no sirve por sí sola para identificar a la persona usuaria.",
      "Categorías disponibles: las cookies necesarias permiten el funcionamiento básico del sitio; las categorías opcionales pueden utilizarse en el futuro para analítica o publicidad, pero no se activan mientras no exista una herramienta conectada.",
      "La persona usuaria puede aceptar todas las categorías opcionales, rechazarlas o configurar sus preferencias desde el panel de privacidad. La elección puede modificarse posteriormente utilizando el enlace situado en el pie de página.",
      "El navegador permite eliminar o bloquear cookies y almacenamientos locales. Ten en cuenta que bloquear tecnologías necesarias puede afectar al funcionamiento de algunas funciones del sitio.",
      "El proveedor de alojamiento, el correo utilizado para gestionar solicitudes o servicios técnicos activados posteriormente podrían procesar datos técnicos necesarios para prestar su servicio. Si se incorporan nuevas cookies o herramientas, esta política se actualizará antes de activarlas.",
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
