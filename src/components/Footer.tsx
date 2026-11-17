import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faEnvelope,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import Brand from "./Brand";
import { emailHref, SITE_CONFIG } from "../config/siteConfig";
import { SECTION_ROUTES } from "../config/navigation";

const LEGAL_LINKS = [
  { href: "/aviso-legal", label: "Aviso legal" },
  { href: "/privacidad", label: "Política de privacidad" },
  { href: "/cookies", label: "Política de cookies" },
];

const linkClassName =
  "text-sm text-slate-300 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold";

type FooterProps = {
  onCookieSettingsClick: () => void;
};

export default function Footer({ onCookieSettingsClick }: FooterProps) {
  return (
    <footer className="bg-[#08264f] text-white">
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        <div className="flex flex-col gap-6 rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-200">
              Estamos aquí para ayudarte
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              ¿Necesitas ayuda con tu instalación?
            </h2>
            <p className="mt-2 leading-relaxed text-slate-300">
              Cuéntanos qué necesitas y te orientaremos sobre los siguientes pasos.
            </p>
          </div>
          <a
            href="/presupuesto"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-brand-navy transition-colors hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Solicitar presupuesto
            <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-10 border-b border-white/15 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-8 lg:py-12">
          <div>
            <div className="inline-flex rounded-lg bg-white px-3 py-2">
              <Brand />
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-300">
              {SITE_CONFIG.slogan} para particulares, comunidades de propietarios,
              residenciales, urbanizaciones y negocios de {SITE_CONFIG.locality}.
            </p>
          </div>

          <nav aria-label="Navegación del pie de página">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              Explora
            </h2>
            <ul className="mt-4 space-y-3">
              {SECTION_ROUTES.map(({ path, label }) => (
                <li key={path}>
                  <a className={linkClassName} href={path}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              Contacto
            </h2>
            <ul className="mt-4 space-y-4">
              {emailHref && (
                <li>
                  <a
                    className={`${linkClassName} inline-flex items-start gap-3`}
                    href={emailHref}
                  >
                    <FontAwesomeIcon
                      icon={faEnvelope}
                      className="mt-0.5 text-sky-200"
                      aria-hidden="true"
                    />
                    <span>{SITE_CONFIG.email}</span>
                  </a>
                </li>
              )}
              <li className="flex items-start gap-3 text-sm text-slate-300">
                <FontAwesomeIcon
                  icon={faLocationDot}
                  className="mt-0.5 text-sky-200"
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.locality}, España</span>
              </li>
            </ul>
          </div>

          <nav aria-label="Información legal">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              Información legal
            </h2>
            <ul className="mt-4 space-y-3">
              {LEGAL_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <a className={linkClassName} href={href}>
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onCookieSettingsClick}
                  className={`${linkClassName} text-left`}
                >
                  Preferencias de privacidad
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-2 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. Todos los derechos reservados.
          </p>
          <p>Servicio profesional en {SITE_CONFIG.locality}.</p>
        </div>
      </div>
    </footer>
  );
}
