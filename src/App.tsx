import { useEffect } from "react";
import Header from "./components/Header";
import AboutUs from "./components/AboutUs";
import Services from "./components/Services";
import QuoteForm from "./components/QuoteForm";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import LegalPage, { type LegalPageKind } from "./pages/LegalPage";
import { isConfigured, SITE_CONFIG } from "./config/siteConfig";
import { getSectionId } from "./config/navigation";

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
        addressCountry: "ES",
      }
    : undefined;
  const schema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Plumber"],
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.slogan,
    ...(isConfigured(SITE_CONFIG.domain) && {
      url: `https://${SITE_CONFIG.domain.replace(/^https?:\/\//, "")}`,
    }),
    ...(address && { address }),
    ...(isConfigured(SITE_CONFIG.phone) && { telephone: SITE_CONFIG.phone }),
    ...(isConfigured(SITE_CONFIG.email) && { email: SITE_CONFIG.email }),
    areaServed: SITE_CONFIG.locality,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function App() {
  const legalPage = getLegalPage(window.location.pathname);

  useEffect(() => {
    const sectionId = getSectionId(window.location.pathname);
    if (sectionId) {
      requestAnimationFrame(() =>
        document.getElementById(sectionId)?.scrollIntoView(),
      );
    }
  }, []);

  return (
    <>
      <StructuredData />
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
      <Footer />
      <WhatsAppButton />
    </>
  );
}
