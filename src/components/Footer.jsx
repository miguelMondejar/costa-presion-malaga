import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import {
  COMPANY_NAME,
  COMPANY_FULL_NAME,
  PHONE_LINK,
  PHONE_FORMATTED,
  EMAIL,
  WHATSAPP_URL,
} from "../data/constants";

export default function Footer() {
  return (
    <footer className="bg-[--color-primary] text-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pb-8">
          <div>
            <h2 className="font-bold text-xl mb-3">{COMPANY_NAME}</h2>
            <p className="text-white/80">{COMPANY_FULL_NAME}</p>
          </div>
          <div>
            <h2 className="font-bold text-xl mb-3">Contacto</h2>
            <div className="flex flex-col items-start gap-3">
              <a href={PHONE_LINK} className="hover:text-[--color-secondary] transition">
                <FontAwesomeIcon icon={faPhone} className="mr-2" />
                {PHONE_FORMATTED}
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[--color-secondary] transition">
                <FontAwesomeIcon icon={faWhatsapp} className="mr-2" />
                WhatsApp
              </a>
              <a href={`mailto:${EMAIL}`} className="hover:text-[--color-secondary] transition break-all">
                <FontAwesomeIcon icon={faEnvelope} className="mr-2" />
                {EMAIL}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[--color-gold] pt-6">
          <nav className="flex flex-wrap gap-x-5 gap-y-2 justify-center text-sm">
            <a href="/legal#terminos" className="hover:text-[--color-secondary] transition">
              Términos de servicio
            </a>
            <a href="/legal#privacidad" className="hover:text-[--color-secondary] transition">
              Política de privacidad
            </a>
            <a href="/legal#aviso-legal" className="hover:text-[--color-secondary] transition">
              Aviso legal
            </a>
            <a href="/legal#cookies" className="hover:text-[--color-secondary] transition">
              Política de cookies
            </a>
          </nav>
          <p className="text-center text-xs text-white/60 mt-6">
            © {new Date().getFullYear()} {COMPANY_NAME} · Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
