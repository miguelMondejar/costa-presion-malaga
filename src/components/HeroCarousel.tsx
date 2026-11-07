import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faArrowRight,
  faPause,
  faPlay,
} from "@fortawesome/free-solid-svg-icons";
import { navigateToSection } from "../config/navigation";

// TODO: sustituir estas imágenes de stock por fotos reales del equipo, instalaciones o trabajos.
const SLIDES = [
  {
    src: "/images/agua.webp",
    alt: "Agua en movimiento, imagen de stock temporal",
    title: "Soluciones para el agua",
  },
  {
    src: "/images/instalacion.webp",
    alt: "Instalación de fontanería, imagen de stock temporal",
    title: "Cuidamos tus instalaciones",
  },
  {
    src: "/images/trabajo.webp",
    alt: "Trabajo técnico en una instalación, imagen de stock temporal",
    title: "Servicio para hogares y negocios",
  },
];

export default function HeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (userPaused || interactionPaused || reducedMotion) return;

    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % SLIDES.length);
    }, 6000);
    return () => window.clearInterval(intervalId);
  }, [userPaused, interactionPaused, reducedMotion]);

  const moveSlide = (direction: -1 | 1) => {
    setActiveSlide((current) => (current + direction + SLIDES.length) % SLIDES.length);
  };

  return (
    <div
      className="hero-carousel group relative min-h-[30rem] overflow-hidden rounded-3xl bg-brand-navy sm:min-h-[34rem]"
      role="region"
      aria-roledescription="carrusel"
      aria-label="Imágenes de CostaPresión Málaga"
      onMouseEnter={() => setInteractionPaused(true)}
      onMouseLeave={() => setInteractionPaused(false)}
      onFocus={() => setInteractionPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setInteractionPaused(false);
        }
      }}
    >
      {SLIDES.map((slide, index) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          width="1400"
          height="850"
          loading={index === 0 ? "eager" : "lazy"}
          fetchPriority={index === 0 ? "high" : "auto"}
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            index === activeSlide ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={index !== activeSlide}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-[#071d33]/90 via-[#0b2f6b]/65 to-[#0b2f6b]/20" />
      <div className="relative z-10 flex min-h-[30rem] flex-col justify-center px-5 py-14 text-white sm:min-h-[34rem] sm:px-12 lg:max-w-3xl lg:px-16">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-sky-200 sm:text-sm">
          {SLIDES[activeSlide].title}
        </p>
        <h1 className="max-w-2xl text-[clamp(1.25rem,7vw,1.5rem)] font-extrabold leading-tight sm:text-5xl lg:text-6xl">
          Bombeo, fontanería y mantenimiento en Málaga
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
          Soluciones para viviendas, empresas, hoteles y comercios. Cuéntanos
          qué necesitas y te ayudamos a valorar el trabajo.
        </p>
        <a
          href="/presupuesto"
          onClick={(event) => {
            event.preventDefault();
            navigateToSection("/presupuesto");
          }}
          className="mt-8 inline-flex w-fit items-center justify-center rounded-full bg-[#0875a8] px-6 py-3.5 font-bold text-white shadow-lg transition hover:bg-[#075f89] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Solicitar presupuesto
        </a>
      </div>

      <div className="absolute bottom-4 right-3 z-20 flex items-center gap-1 sm:bottom-6 sm:right-6 sm:gap-2">
        <button
          type="button"
          onClick={() => moveSlide(-1)}
          aria-label="Imagen anterior"
          className="carousel-control h-11 w-11 sm:h-10 sm:w-10"
        >
          <FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" />
        </button>
        <div className="hidden items-center gap-1.5 px-1 sm:flex" aria-label="Seleccionar imagen">
          {SLIDES.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Mostrar imagen ${index + 1}: ${slide.title}`}
              aria-current={index === activeSlide ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all ${
                index === activeSlide ? "w-7 bg-white" : "w-2.5 bg-white/60 hover:bg-white"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => moveSlide(1)}
          aria-label="Imagen siguiente"
          className="carousel-control h-11 w-11 sm:h-10 sm:w-10"
        >
          <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setUserPaused((value) => !value)}
          aria-label={userPaused ? "Reanudar carrusel" : "Pausar carrusel"}
          aria-pressed={userPaused}
          className="carousel-control h-11 w-11 sm:h-10 sm:w-10"
        >
          <FontAwesomeIcon icon={userPaused ? faPlay : faPause} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
