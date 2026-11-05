import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faDroplet,
  faScrewdriverWrench,
  faWrench,
} from "@fortawesome/free-solid-svg-icons";

const SERVICE_AREAS = [
  { label: "Bombeo", icon: faDroplet },
  { label: "Fontanería", icon: faWrench },
  { label: "Mantenimiento", icon: faScrewdriverWrench },
];

export default function AboutUs() {
  return (
    <section
      id="quienes-somos"
      className="relative isolate overflow-hidden bg-gradient-to-br from-[#082640] via-[--color-primary] to-[#124c70] px-5 pb-16 pt-28 text-white sm:px-6 md:pb-20 md:pt-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full border border-white/10 sm:-right-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 -z-10 h-[27rem] w-[27rem] rounded-full border border-white/10"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div className="text-center lg:text-left">
          <h1 className="mx-auto max-w-3xl text-3xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:mx-0 lg:text-6xl">
            El agua en movimiento.
            <span className="mt-2 block text-sky-300">
              Tus instalaciones, en buenas manos.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:mt-6 sm:text-lg lg:mx-0">
            Soluciones de bombeo, fontanería y mantenimiento en Málaga. Nos
            cuentas qué necesitas y te ayudamos a encontrar la solución adecuada.
          </p>
          <div className="mt-3 flex flex-col justify-center gap-2 sm:mt-8 sm:flex-row sm:gap-3 lg:justify-start">
            <a
              href="#servicios"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-6 py-3.5 font-bold text-[--color-primary] transition hover:-translate-y-0.5 hover:bg-sky-100"
            >
              Descubrir servicios
              <FontAwesomeIcon icon={faArrowRight} />
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3.5 font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              Pedir presupuesto
            </a>
          </div>
        </div>

        <div className="relative mx-auto flex min-h-64 w-full max-w-md items-center justify-center sm:min-h-80">
          <div
            aria-hidden="true"
            className="absolute h-56 w-56 rounded-full bg-sky-400/20 blur-3xl sm:h-72 sm:w-72"
          />
          <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-sky-300/25 to-white/5 shadow-[0_24px_80px_rgba(0,0,0,0.22)] sm:h-64 sm:w-64">
            <div className="absolute inset-4 rounded-full border border-white/15 sm:inset-5" />
            <FontAwesomeIcon
              icon={faDroplet}
              aria-hidden="true"
              className="text-[6.5rem] text-sky-200 drop-shadow-[0_10px_24px_rgba(56,169,220,0.4)] sm:text-[9rem]"
            />
            <span className="absolute -bottom-3 rounded-full border border-white/20 bg-[#0b2e4f] px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-lg sm:text-sm">
              CostaPresión Málaga
            </span>
          </div>
          <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 flex-col gap-3 sm:flex">
            {SERVICE_AREAS.map(({ label, icon }) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-3 text-sm font-medium text-slate-100 backdrop-blur"
              >
                <FontAwesomeIcon icon={icon} className="w-4 text-sky-300" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 grid max-w-4xl grid-cols-3 gap-2 border-t border-white/15 pt-5 text-center sm:mt-16 sm:gap-6 sm:pt-6 lg:hidden">
        {SERVICE_AREAS.map(({ label, icon }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-2 text-xs font-semibold text-slate-200 sm:flex-row sm:justify-center sm:text-sm"
          >
            <FontAwesomeIcon icon={icon} className="text-sky-300" />
            {label}
          </div>
        ))}
      </div>
    </section>
  );
}
