import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faEnvelope,
  faPhone,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import Brand from "./Brand";
import {
  emailHref,
  phoneHref,
  SITE_CONFIG,
  whatsappHref,
} from "../config/siteConfig";
import {
  getSectionId,
  navigateToSection,
  SECTION_ROUTES,
  type SectionRoute,
} from "../config/navigation";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const currentRoute = SECTION_ROUTES.find(
        ({ path }) => path === window.location.pathname,
      );
      if (currentRoute && getSectionId(window.location.pathname)) {
        navigateToSection(currentRoute.path);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const isLegalPage = ["/aviso-legal", "/privacidad", "/cookies"].includes(
      window.location.pathname,
    );
    if (isLegalPage) return;

    const sections = SECTION_ROUTES.map(({ sectionId }) =>
      document.getElementById(sectionId),
    ).filter(
      (section): section is HTMLElement => section instanceof HTMLElement,
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleSections[0]) {
          setActiveSection(`/${visibleSections[0].target.id}`);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.1, 0.25, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavigation = (event: React.MouseEvent<HTMLAnchorElement>, path: SectionRoute) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    navigateToSection(path);
    setMenuOpen(false);
  };

  return (
    <>
      <a
        href="/conocenos"
        onClick={(event) => handleNavigation(event, "/conocenos")}
        className="skip-link"
      >
        Saltar al contenido
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b border-slate-100 bg-white shadow-lg transition-all duration-300 ${
          scrolled ? "py-0.5" : "py-1.5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between gap-2 transition-all duration-300 ${
              scrolled ? "min-h-16" : "min-h-20"
            }`}
          >
            <Brand />

            <nav
              aria-label="Navegación principal"
              className="mx-2 hidden flex-1 justify-center gap-3 lg:flex xl:mx-5 xl:gap-6"
            >
              {SECTION_ROUTES.map(({ path, label }) => {
                const isActive = activeSection === path;
                return (
                  <a
                    key={path}
                    href={path}
                    onClick={(event) => handleNavigation(event, path)}
                    aria-current={isActive ? "location" : undefined}
                    className={`group relative whitespace-nowrap py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? "text-brand-navy"
                        : "text-slate-600 hover:text-brand-navy"
                    }`}
                  >
                    {label}
                    <span
                      className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-brand-gold transition-transform duration-300 ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-3">
              {emailHref && (
                <a
                  href={emailHref}
                  aria-label="Enviar email"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-50 text-brand-action transition-all hover:-translate-y-0.5 hover:bg-brand-action hover:text-white hover:shadow-md"
                >
                  <FontAwesomeIcon icon={faEnvelope} size="lg" aria-hidden="true" />
                </a>
              )}
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Contactar con ${SITE_CONFIG.name} por WhatsApp`}
                  title="WhatsApp"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-green-600 text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
                >
                  <FontAwesomeIcon icon={faWhatsapp} size="lg" aria-hidden="true" />
                </a>
              )}
              {phoneHref && (
                <a
                  href={phoneHref}
                  aria-label={`Llamar a ${SITE_CONFIG.name}`}
                  title="Llamar"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-navy text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-sky hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
                >
                  <FontAwesomeIcon icon={faPhone} size="sm" aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-1 sm:gap-2 lg:hidden">
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Contactar con ${SITE_CONFIG.name} por WhatsApp`}
                  title="WhatsApp"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-green-600 text-white transition-colors hover:bg-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
                >
                  <FontAwesomeIcon icon={faWhatsapp} size="lg" aria-hidden="true" />
                </a>
              )}
              {phoneHref && (
                <a
                  href={phoneHref}
                  aria-label={`Llamar a ${SITE_CONFIG.name}`}
                  title="Llamar"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-navy text-white transition-colors hover:bg-brand-sky focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
                >
                  <FontAwesomeIcon icon={faPhone} size="sm" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-sky"
                aria-expanded={menuOpen}
                aria-controls="primary-navigation"
                aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
                onClick={() => setMenuOpen((open) => !open)}
              >
                <FontAwesomeIcon
                  icon={menuOpen ? faXmark : faBars}
                  size="lg"
                  className={`transition-transform duration-300 ${
                    menuOpen ? "rotate-90" : "rotate-0"
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          <nav
            id="primary-navigation"
            aria-label="Navegación principal móvil"
            aria-hidden={!menuOpen}
            inert={!menuOpen}
            className={`overflow-hidden transition-all duration-300 ease-in-out lg:hidden ${
              menuOpen ? "max-h-96 pb-4 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="mt-2 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-lg">
              <ul className="flex flex-col gap-1 p-2">
                {SECTION_ROUTES.map(({ path, label }) => {
                  const isActive = activeSection === path;
                  return (
                    <li key={path}>
                      <a
                        href={path}
                        onClick={(event) => handleNavigation(event, path)}
                        aria-current={isActive ? "location" : undefined}
                        className={`block rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                          isActive
                            ? "bg-brand-navy/10 text-brand-navy"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {label}
                      </a>
                    </li>
                  );
                })}
                {emailHref && (
                  <>
                    <li
                      className="my-1 h-px w-full bg-brand-gold/60"
                      aria-hidden="true"
                    />
                    <li className="grid grid-cols-2 gap-2">
                      {emailHref && (
                        <a
                          href={emailHref}
                          className="flex items-center justify-center gap-2 rounded-xl bg-sky-50 py-3 font-semibold text-brand-action"
                        >
                          <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />
                          Email
                        </a>
                      )}
                    </li>
                  </>
                )}
              </ul>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
