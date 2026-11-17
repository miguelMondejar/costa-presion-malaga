import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faCheck } from "@fortawesome/free-solid-svg-icons";
import { SERVICES } from "../config/services";
import { SITE_CONFIG } from "../config/siteConfig";
import { navigateToSection } from "../config/navigation";

export default function Services() {
  return (
    <section
      id="servicios"
      aria-labelledby="services-title"
      className="scroll-mt-24 bg-[#f5f8fb] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <p className="eyebrow">Qué hacemos</p>
          <h2 id="services-title" className="mt-3 text-3xl font-bold text-brand-navy sm:text-4xl">
            Servicios para viviendas, comunidades y negocios
          </h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            Bombeo, fontanería y mantenimiento para particulares, comunidades de
            propietarios, complejos residenciales, urbanizaciones y empresas en{" "}
            {SITE_CONFIG.locality}.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ id, title, description, icon }, index) => (
            <article
              key={id}
              className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-7"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-lg text-brand-sky">
                  <FontAwesomeIcon icon={icon} aria-hidden="true" />
                </span>
                <span className="text-sm font-bold tracking-widest text-brand-gold">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-6 text-xl font-bold text-brand-navy">{title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-slate-600">{description}</p>
              <a
                href="/presupuesto"
                onClick={(event) => {
                  event.preventDefault();
                  navigateToSection("/presupuesto");
                }}
                className="mt-6 inline-flex items-center gap-2 border-t border-brand-gold/40 pt-4 text-sm font-bold text-brand-navy hover:text-brand-action focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-sky"
              >
                Consultar este servicio
                <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-14 grid gap-8 rounded-3xl bg-brand-navy p-7 text-white sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-sky-200">
              Nuestra forma de trabajar
            </p>
            <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
              Atención cercana. Servicio técnico profesional.
            </h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Escuchamos qué necesitas.",
              "Valoramos la instalación y el trabajo.",
              "Te explicamos los siguientes pasos.",
              "Te atendemos por los canales de contacto disponibles.",
            ].map((item) => (
              <p key={item} className="flex gap-3 leading-relaxed text-white/90">
                <FontAwesomeIcon
                  icon={faCheck}
                  className="mt-1 shrink-0 text-brand-gold"
                  aria-hidden="true"
                />
                {item}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
