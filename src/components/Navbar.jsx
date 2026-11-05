import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faXmark,
  faPhone,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { PHONE_LINK, MENU_ITEMS, WHATSAPP_URL, EMAIL } from "../data/constants";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      let current = "";
      MENU_ITEMS.forEach((item) => {
        const section = document.querySelector(item.href);
        if (section) {
          const sectionTop = section.offsetTop - 100;
          if (window.scrollY >= sectionTop) {
            current = item.href;
          }
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); 
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMenuItemClick = (e, href) => {
    e.preventDefault(); 
    setMenuOpen(false); 

    const section = document.querySelector(href);
    if (section) {
      const sectionTop = section.offsetTop - 100;
      window.scrollTo({
        top: sectionTop,
        behavior: "smooth",
      });
    }
  };

  const scrollToTop = (e) => {
    e.preventDefault(); 
    const path = window.location.pathname;
    
    // Si está en /legal, vuelve a inicio
    if (path.includes("/legal")) {
      window.location.href = "/";
    } else {
      // Si está en inicio, scroll suave al top
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      setMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white shadow-lg py-1"
          : "bg-white shadow-md py-2"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20 transition-all duration-300">
          
          {/* Logo */}
          <a
            href="#inicio"
            onClick={scrollToTop}
            className="flex shrink-0 items-center gap-2 whitespace-nowrap font-bold text-[--color-primary] transition-all duration-300 hover:scale-[1.02]"
            aria-label="CostaPresión Málaga - Inicio"
          >
            <span className="leading-tight">
              <span className="flex items-center gap-1 text-sm tracking-wide sm:text-base">
                <span className="text-[--color-primary]">COSTA</span>
                <span className="text-[--color-secondary]">PRESIÓN</span>
                <span className="text-[--color-primary]">MÁLAGA</span>
              </span>
              <span className="hidden text-[10px] font-semibold tracking-[0.16em] text-gray-600 sm:block">
                BOMBEO · FONTANERÍA · MANTENIMIENTO
              </span>
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="mx-4 hidden flex-1 justify-center gap-4 lg:flex xl:mx-5 xl:gap-6 2xl:gap-8">
            {MENU_ITEMS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleMenuItemClick(e, item.href)}
                  className={`relative group whitespace-nowrap py-2 text-sm font-semibold transition-all duration-300 ${
                    isActive ? "text-[--color-primary]" : "text-gray-600 hover:text-[--color-primary]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 rounded-full bg-[--color-gold] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  ></span>
                </a>
              );
            })}
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-3">
            {/* WhatsApp */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-md bg-green-100 text-green-600 hover:bg-green-500 hover:text-white"
              title="Contactar por WhatsApp"
            >
              <FontAwesomeIcon icon={faWhatsapp} size="lg" />
            </a>

            {/* Email */}
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-md bg-blue-100 text-blue-600 hover:bg-blue-500 hover:text-white"
              title="Enviar email"
            >
              <FontAwesomeIcon icon={faEnvelope} size="lg" />
            </a>

            {/* Phone */}
            <a
              href={PHONE_LINK}
              className={`flex items-center px-5 py-2.5 rounded-full font-bold transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md ${
                scrolled
                  ? "bg-[--color-primary] text-white hover:bg-[--color-secondary]"
                  : "bg-white text-[--color-primary] hover:bg-gray-50"
              }`}
            >
              <FontAwesomeIcon icon={faPhone} className="mr-2" />
              <span className="hidden lg:inline">Llamar</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3 lg:hidden">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-full transition-all duration-300 bg-green-100 text-green-600"
            >
              <FontAwesomeIcon icon={faWhatsapp} size="lg" />
            </a>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-10 h-10 flex items-center justify-center rounded-lg transition-all duration-300 text-gray-700 bg-gray-100 hover:bg-gray-200"
              aria-expanded={menuOpen}
            >
              <FontAwesomeIcon
                icon={menuOpen ? faXmark : faBars}
                size="lg"
                className={`transition-transform duration-300 ${menuOpen ? "rotate-90" : "rotate-0"}`}
              />
            </button>
          </div>
        </div>

        {/* Mobile Menu Panel con animación suave */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            menuOpen ? "max-h-[500px] opacity-100 pb-4" : "max-h-0 opacity-0"
          }`}
        >
          <div
            className="rounded-2xl mt-2 overflow-hidden shadow-lg border bg-white border-gray-100"
          >
            <div className="flex flex-col p-2 space-y-1">
              {/* AQUÍ ES DONDE IBA EL CÓDIGO QUE PREGUNTABAS */}
              {MENU_ITEMS.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleMenuItemClick(e, item.href)}
                    className={`px-4 py-3 rounded-xl text-base font-semibold transition-all duration-300 ${
                      isActive ? "bg-[--color-primary]/10 text-[--color-primary]" : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              <div className="h-px w-full my-2 bg-[--color-gold]"></div>

              <div className="grid grid-cols-2 gap-2 mt-2">
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex justify-center items-center gap-2 py-3 rounded-xl font-medium transition-all bg-blue-50 text-blue-600"
                >
                  <FontAwesomeIcon icon={faEnvelope} /> Email
                </a>
                <a
                  href={PHONE_LINK}
                  className="flex justify-center items-center gap-2 py-3 rounded-xl font-bold transition-all shadow-sm bg-[--color-primary] text-white"
                >
                  <FontAwesomeIcon icon={faPhone} /> Llamar
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}