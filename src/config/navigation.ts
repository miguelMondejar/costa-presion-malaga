export const SECTION_ROUTES = [
  { path: "/conocenos", sectionId: "conocenos", label: "Conócenos" },
  { path: "/servicios", sectionId: "servicios", label: "Qué hacemos" },
  { path: "/presupuesto", sectionId: "presupuesto", label: "Pide tu presupuesto" },
  { path: "/contacto", sectionId: "contacto", label: "Contacto" },
] as const;

export type SectionRoute = (typeof SECTION_ROUTES)[number]["path"];

export function getSectionId(pathname: string): string | null {
  const path = pathname.replace(/\/+$/, "") || "/";
  return SECTION_ROUTES.find((route) => route.path === path)?.sectionId ?? null;
}

export function navigateToSection(path: SectionRoute): void {
  const sectionId = getSectionId(path);
  if (!sectionId) return;

  if (
    window.location.pathname === "/aviso-legal" ||
    window.location.pathname === "/privacidad" ||
    window.location.pathname === "/cookies"
  ) {
    window.location.assign(path);
    return;
  }

  if (window.location.pathname !== path) {
    window.history.pushState(null, "", path);
  }

  document.getElementById(sectionId)?.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}
