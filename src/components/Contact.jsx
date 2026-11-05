import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faPhone,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import {
  PHONE_LINK,
  PHONE_FORMATTED,
  WHATSAPP_URL,
  EMAIL,
} from "../data/constants";

const CONTACT_METHODS = [
  {
    title: "Llámanos",
    label: PHONE_FORMATTED,
    href: PHONE_LINK,
    icon: faPhone,
    description: "Llamar a CostaPresión Málaga",
    detail: "Atención directa para tu consulta.",
  },
  {
    title: "WhatsApp",
    label: "WhatsApp",
    href: WHATSAPP_URL,
    icon: faWhatsapp,
    description: "Contactar con CostaPresión Málaga por WhatsApp",
    detail: "Escríbenos y cuéntanos qué necesitas.",
    external: true,
  },
  {
    title: "Email",
    label: EMAIL,
    href: `mailto:${EMAIL}?subject=Solicitud%20de%20presupuesto`,
    icon: faEnvelope,
    description: `Enviar email a CostaPresión Málaga: ${EMAIL}`,
    detail: "Envíanos los detalles del trabajo.",
  },
];

export default function Contact() {
  return (
    <section
      className="bg-[#f3f8fb] px-5 py-16 sm:px-6 md:py-20"
      id="contacto"
      aria-labelledby="contacto-title"
    >
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-[#082640] via-[--color-primary] to-[#124c70] p-7 text-white sm:p-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -right-20 -z-10 h-72 w-72 rounded-full border border-white/10"
          />
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-sky-300 sm:text-sm">
            Estamos para ayudarte
          </p>
          <h2
            id="contacto-title"
            className="max-w-md text-3xl font-bold leading-tight md:text-4xl"
          >
            Hablemos de tu instalación.
          </h2>
          <div className="my-5 h-1 w-20 rounded-full bg-[--color-gold]" />
          <p className="max-w-lg leading-relaxed text-slate-200">
            Para solicitar presupuesto de bombeo, fontanería o mantenimiento,
            cuéntanos qué trabajo necesitas y dónde está la instalación.
          </p>
        </div>

        <div className="flex flex-col justify-center gap-3 sm:gap-4">
          {CONTACT_METHODS.map(
            ({ title, label, href, icon, description, detail, external }) => (
              <a
                key={title}
                href={href}
                aria-label={description}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex items-center gap-4 rounded-2xl border border-sky-100 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-lg sm:gap-5 sm:p-5"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-50 text-lg text-[--color-secondary] transition group-hover:bg-[--color-primary] group-hover:text-white sm:h-14 sm:w-14">
                  <FontAwesomeIcon icon={icon} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold text-[--color-primary]">
                    {title}
                  </span>
                  <span className="mt-0.5 block break-all text-sm font-medium text-gray-700 sm:text-base">
                    {label}
                  </span>
                  <span className="mt-1 block text-xs text-gray-500 sm:text-sm">
                    {detail}
                  </span>
                </span>
                <FontAwesomeIcon
                  icon={faArrowRight}
                  aria-hidden="true"
                  className="hidden text-sm text-[--color-gold] transition group-hover:translate-x-1 sm:block"
                />
              </a>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
