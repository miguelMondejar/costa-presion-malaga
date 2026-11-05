import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { SECTIONS } from "../data/constants";
import { SERVICES_DATA } from "../data/services";
import { trackEvent } from "../utils/analyticsConfig";

export default function Services() {
  const services = SERVICES_DATA;

  const handleCTA = (serviceName) => {
    trackEvent("service_cta_click", { service: serviceName });
    document.querySelector(`#${SECTIONS.contact}`)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bg-[#f3f8fb] px-5 py-16 sm:px-6 md:py-20" id="servicios">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 grid items-end gap-4 sm:mb-12 md:grid-cols-[1fr_auto]">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[--color-secondary] sm:text-sm">
              En qué podemos ayudarte
            </p>
            <h2 className="text-3xl font-bold text-[--color-primary] md:text-4xl">Servicios</h2>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-sky-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-xl sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-[--color-secondary] transition group-hover:bg-[--color-primary] group-hover:text-white">
                  <FontAwesomeIcon icon={s.icon} className="text-xl" />
                </span>
                <span className="text-sm font-bold tracking-widest text-sky-200">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mb-3 text-xl font-bold text-[--color-primary] md:text-2xl">{s.title}</h3>
              <p className="mb-5 leading-relaxed text-gray-600">{s.desc}</p>
              {s.details && (
                <ul className="mt-auto space-y-3 border-t border-gray-100 pt-5 text-sm leading-relaxed text-gray-600 md:text-base">
                  {s.details.map((d, j) => (
                    <li key={j} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[--color-gold]" />
                      {d}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl bg-[--color-primary] p-6 text-center text-white sm:mt-12 sm:flex-row sm:p-8 sm:text-left">
          <div>
            <h3 className="text-xl font-bold sm:text-2xl">¿Tienes un trabajo en mente?</h3>
            <p className="mt-1 text-sm text-sky-100 sm:text-base">Cuéntanos qué necesitas y valoramos tu solicitud.</p>
          </div>
          <button
            onClick={() => handleCTA("General")}
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-6 py-3 font-bold text-[--color-primary] transition hover:bg-sky-100"
          >
            Solicitar presupuesto
            <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </div>
      </div>
    </section>
  );
}