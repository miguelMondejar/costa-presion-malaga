import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { SITE_CONFIG, whatsappHref } from "../config/siteConfig";

export default function WhatsAppButton() {
  const isWhatsAppAvailable = Boolean(whatsappHref);

  return (
    <a
      href={whatsappHref ?? "/contacto"}
      target={whatsappHref ? "_blank" : undefined}
      rel={whatsappHref ? "noopener noreferrer" : undefined}
      className="group fixed bottom-5 right-4 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-[#128c50] p-1.5 text-white shadow-[0_8px_24px_rgba(18,70,44,0.3)] transition duration-200 hover:-translate-y-1 hover:bg-[#0d7541] hover:shadow-[0_12px_28px_rgba(18,70,44,0.38)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-sky sm:right-6 sm:h-auto sm:w-auto sm:justify-start sm:gap-3 sm:py-3 sm:pl-3 sm:pr-6"
      aria-label={
        isWhatsAppAvailable
          ? `Contactar con ${SITE_CONFIG.name} por WhatsApp`
          : "Ver opciones de contacto"
      }
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 text-2xl ring-1 ring-white/20 transition-colors group-hover:bg-white/20 sm:h-12 sm:w-12">
        <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />
      </span>
      <span className="hidden text-left leading-tight sm:block">
        <span className="block text-sm font-bold">
          {isWhatsAppAvailable ? "¿Hablamos?" : "Contacto"}
        </span>
        <span className="mt-0.5 block text-xs text-white/85">
          {isWhatsAppAvailable ? "Escríbenos por WhatsApp" : "Ver opciones de contacto"}
        </span>
      </span>
    </a>
  );
}
