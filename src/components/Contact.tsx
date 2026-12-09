import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faLocationDot,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import {
  SITE_CONFIG,
  emailHref,
  isConfigured,
  phoneHref,
  phoneSecondaryHref,
  whatsappHref,
} from "../config/siteConfig";

export default function Contact() {
  const addressAvailable = isConfigured(SITE_CONFIG.address);
  const mapHref = addressAvailable
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${SITE_CONFIG.address}, ${SITE_CONFIG.locality}`)}`
    : null;

  return (
    <section
      id="contacto"
      aria-labelledby="contact-title"
      className="scroll-mt-24 bg-[#f5f8fb] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="eyebrow">Contacto</p>
          <h2 id="contact-title" className="mt-3 text-3xl font-bold text-brand-navy sm:text-4xl">
            Estamos en Málaga. Hablemos.
          </h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            Atendemos consultas de particulares, comunidades de propietarios,
            residenciales, urbanizaciones y negocios. Elige el canal que te resulte
            más cómodo para hablar sobre tus instalaciones o pedir presupuesto.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ContactCard
            icon={<FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />}
            label="Email"
            value={SITE_CONFIG.email}
            href={emailHref}
          />
          <ContactCard
            icon={<FontAwesomeIcon icon={faPhone} aria-hidden="true" />}
            label="Teléfono principal"
            value={SITE_CONFIG.phone}
            href={phoneHref}
          />
          <ContactCard
            icon={<FontAwesomeIcon icon={faPhone} aria-hidden="true" />}
            label="Teléfono secundario"
            value={SITE_CONFIG.phoneSecondary}
            href={phoneSecondaryHref}
          />
          {mapHref && (
            <ContactCard
              icon={<FontAwesomeIcon icon={faLocationDot} aria-hidden="true" />}
              label="Dirección"
              value={`${SITE_CONFIG.address}, ${SITE_CONFIG.locality}`}
              href={mapHref}
              external
            />
          )}
          <ContactCard
            icon={<FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />}
            label="WhatsApp"
            value={SITE_CONFIG.whatsappNumber}
            href={whatsappHref}
            external
          />
        </div>
      </div>
    </section>
  );
}

type ContactCardProps = {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string | null;
  external?: boolean;
};

function ContactCard({ icon, label, value, href, external = false }: ContactCardProps) {
  const content = (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-lg text-brand-sky">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-slate-500">{label}</span>
        <span className="mt-1 block break-words font-semibold leading-snug text-brand-navy">
          {value}
        </span>
      </span>
    </>
  );

  if (!href) {
    return (
      <div className="flex min-h-28 min-w-0 items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:gap-4 sm:p-5">
        {content}
      </div>
    );
  }

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="flex min-h-28 min-w-0 items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-brand-sky/50 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-sky sm:gap-4 sm:p-5"
    >
      {content}
    </a>
  );
}
