import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faMinus } from "@fortawesome/free-solid-svg-icons";
import { Helmet } from "react-helmet-async";

const faqs = [
  {
    question: "¿Qué servicios ofrece CostaPresión Málaga?",
    answer:
      "Ofrecemos servicios de bombeo, fontanería y mantenimiento. Cuéntanos qué necesitas para valorar tu solicitud.",
  },
  {
    question: "¿Puedo solicitar un presupuesto?",
    answer:
      "Sí. Llámanos, escríbenos por WhatsApp o envíanos un email con los detalles del trabajo.",
  },
  {
    question: "¿Qué información incluyo en mi solicitud?",
    answer:
      "Describe brevemente el trabajo que necesitas e indica dónde se encuentra la instalación. Puedes añadir cualquier detalle que ayude a entender la solicitud.",
  },
  {
    question: "¿Trabajáis en mi zona?",
    answer:
      "Contacta con nosotros e indica tu localidad para confirmar si podemos atender el servicio.",
  },
];

export default function FAQ() {
  const [expandedId, setExpandedId] = useState(null);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <section
        className="relative isolate overflow-hidden bg-gradient-to-br from-[#082640] via-[--color-primary] to-[#124c70] px-5 py-16 text-white sm:px-6 md:py-20"
        id="faq"
        aria-labelledby="faq-title"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 -top-32 -z-10 h-96 w-96 rounded-full border border-white/10"
        />
        <div className="mx-auto max-w-5xl">
          <div className="mb-9 text-center sm:mb-12">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-sky-300 sm:text-sm">
              Resolvemos tus dudas
            </p>
            <h2 id="faq-title" className="text-3xl font-bold md:text-4xl">
              Preguntas frecuentes
            </h2>
            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[--color-gold]" />
          </div>
          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isExpanded = expandedId === index;
              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border transition duration-200 ${
                    isExpanded
                      ? "border-sky-300/50 bg-white shadow-xl shadow-black/10"
                      : "border-white/15 bg-white/10 hover:border-white/30 hover:bg-white/[0.14]"
                  }`}
                >
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                    aria-expanded={isExpanded}
                    aria-controls={`answer-${index}`}
                  >
                    <span
                      className={`text-base font-semibold sm:text-lg ${
                        isExpanded ? "text-[--color-primary]" : "text-white"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                        isExpanded
                          ? "bg-sky-100 text-[--color-primary]"
                          : "bg-white/10 text-sky-300"
                      }`}
                    >
                      <FontAwesomeIcon icon={isExpanded ? faMinus : faPlus} />
                    </span>
                  </button>
                  {isExpanded && (
                    <p
                      id={`answer-${index}`}
                      className="border-t border-sky-100 px-5 pb-5 pt-4 leading-relaxed text-gray-700 sm:px-6"
                    >
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-8 text-center sm:mt-10">
            <a
              href="#contacto"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              ¿Tienes otra consulta? Contacta
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
