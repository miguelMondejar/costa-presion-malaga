import { useEffect, useState } from "react";
import Header from "./components/Header";
import AboutUs from "./components/AboutUs";
import Services from "./components/Services";
import QuoteForm from "./components/QuoteForm";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CookieConsent from "./components/CookieConsent";
import WhatsAppButton from "./components/WhatsAppButton";
import LegalPage, { type LegalPageKind } from "./pages/LegalPage";
import { isConfigured, SITE_CONFIG } from "./config/siteConfig";
import { getSectionId } from "./config/navigation";
import { getSeoMetadata, siteOrigin } from "./config/seo";

const LEGAL_PATHS: readonly LegalPageKind[] = ["aviso-legal", "privacidad", "cookies"];

function getLegalPage(pathname: string): LegalPageKind | null {
  const path = pathname.replace(/^\/+|\/+$/g, "");
  return LEGAL_PATHS.find((legalPath) => legalPath === path) ?? null;
}

function StructuredData() {
  const address = isConfigured(SITE_CONFIG.address)
    ? {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.address,
        addressLocality: SITE_CONFIG.locality,
        postalCode: "29190",
        addressCountry: "ES",
      }
    : undefined;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    "@id": `${siteOrigin}/#business`,
    name: SITE_CONFIG.name,
    description:
      "Bombeo, fontanería y mantenimiento para comunidades de propietarios, complejos residenciales, urbanizaciones y negocios en Málaga.",
    url: `${siteOrigin}/`,
    image: `${siteOrigin}/costa-presion-malaga.jpeg`,
    ...(address && { address }),
    telephone: [
      ...(isConfigured(SITE_CONFIG.phone) ? [SITE_CONFIG.phone] : []),
      ...(isConfigured(SITE_CONFIG.phoneSecondary) ? [SITE_CONFIG.phoneSecondary] : []),
    ],
    ...(isConfigured(SITE_CONFIG.email) && { email: SITE_CONFIG.email }),
    areaServed: { "@type": "City", name: SITE_CONFIG.locality },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

type AppProps = {
  initialPath?: string;
};

export default function App({ initialPath }: AppProps) {
  const pathname =
    initialPath ??
    (typeof window === "undefined" ? "/" : window.location.pathname);
  const legalPage = getLegalPage(pathname);
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);

  useEffect(() => {
    const metadata = getSeoMetadata(pathname);
    document.title = metadata.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", metadata.description);
    document.querySelector('meta[name="robots"]')?.setAttribute("content", metadata.robots);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", metadata.canonical);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", metadata.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", metadata.description);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", metadata.canonical);
    document.querySelector('meta[property="og:image"]')?.setAttribute("content", metadata.image);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", metadata.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", metadata.description);
    document.querySelector('meta[name="twitter:image"]')?.setAttribute("content", metadata.image);

    const sectionId = getSectionId(pathname);
    if (sectionId) {
      requestAnimationFrame(() =>
        document.getElementById(sectionId)?.scrollIntoView(),
      );
    }
  }, [pathname]);

  return (
    <>
      {!legalPage && <StructuredData />}
      <Header />
      {legalPage ? (
        <LegalPage kind={legalPage} />
      ) : (
        <main id="contenido">
          <AboutUs />
          <Services />
          <QuoteForm />
          <Contact />
        </main>
      )}
      <Footer onCookieSettingsClick={() => setCookieSettingsOpen(true)} />
      <WhatsAppButton />
      <CookieConsent
        settingsOpen={cookieSettingsOpen}
        onSettingsOpenChange={setCookieSettingsOpen}
      />
    </>
  );
}
