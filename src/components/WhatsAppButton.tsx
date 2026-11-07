import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { SITE_CONFIG, whatsappHref } from "../config/siteConfig";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappHref ?? "/contacto"}
      target={whatsappHref ? "_blank" : undefined}
      rel={whatsappHref ? "noopener noreferrer" : undefined}
      className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#168c54] text-2xl text-white shadow-xl transition hover:-translate-y-1 hover:bg-[#117443] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-sky"
      aria-label={
        whatsappHref
          ? `Contactar con ${SITE_CONFIG.name} por WhatsApp`
          : "Ver opciones de contacto"
      }
    >
      <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />
    </a>
  );
}
