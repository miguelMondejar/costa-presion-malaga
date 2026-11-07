import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { SERVICES } from "../config/services";
import { SITE_CONFIG } from "../config/siteConfig";
import { navigateToSection } from "../config/navigation";
import HeroCarousel from "./HeroCarousel";

export default function AboutUs() {
  return (
    <section id="conocenos" aria-labelledby="about-title" className="scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-28 sm:px-6 lg:px-8 lg:pt-32">
        <HeroCarousel />

        <div className="grid gap-8 border-b border-brand-gold/50 py-12 md:grid-cols-[1fr_auto] md:items-center md:gap-12 md:py-16">
          <div className="max-w-3xl">
            <p className="eyebrow">{SITE_CONFIG.name}</p>
            <h2
              id="about-title"
              className="mt-3 text-3xl font-bold leading-tight text-brand-navy sm:text-4xl"
            >
              Servicio para el agua y tus instalaciones
            </h2>
            <p className="mt-5 leading-relaxed text-slate-600">
              Atendemos necesidades de bombeo, fontanería e instalaciones
              hidráulicas en {SITE_CONFIG.locality}. Trabajamos con
              particulares y con
              empresas, hoteles, comercios y otros negocios que necesitan
              atención para sus instalaciones de agua.
            </p>
            <p className="mt-3 font-semibold text-slate-700">{SITE_CONFIG.slogan}</p>
          </div>
          <div className="flex flex-col items-center gap-5 md:items-end">
            <img
              src="/costa-presion-malaga.jpeg"
              alt="Imagen corporativa de CostaPresión Málaga con el lema Bombeo, Fontanería y Mantenimiento"
              width="993"
              height="551"
              loading="lazy"
              decoding="async"
              className="w-full max-w-[19rem] rounded-2xl border border-slate-100 bg-white object-contain p-2"
            />
            <a
              href="/servicios"
              onClick={(event) => {
                event.preventDefault();
                navigateToSection("/servicios");
              }}
              className="inline-flex w-fit items-center gap-2 font-semibold text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-8 hover:text-brand-action focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-sky"
            >
              Conoce nuestros servicios
              <FontAwesomeIcon icon={faArrowDown} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
