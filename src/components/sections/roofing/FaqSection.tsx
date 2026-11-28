import { useState } from "react";
import { ChevronDown, HelpCircle, PhoneCall } from "lucide-react";
import { useLanguage } from "@/context/useLanguage";
import { FAQS, COMPANY_INFO } from "@/content/roofingData";

export default function FaqSection() {
  const { t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>("faq-cost");

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" data-section="faq" className="py-20 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-4 h-4 text-orange-600" />
            <span>{t("Frequently Asked Questions", "Preguntas Frecuentes")}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            {t("Got Questions About Roof Repair?", "¿Tienes Preguntas Sobre Reparación de Techos?")}
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {t(
              "Here are straightforward answers to common questions about costs, timelines, emergency services, and insurance coverage.",
              "Respuestas claras a las dudas más comunes sobre costos, tiempos, servicio de emergencia y seguros de hogar."
            )}
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-slate-50 border-orange-500/60 shadow-md"
                    : "bg-white border-slate-200 hover:border-slate-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 font-bold text-lg sm:text-xl text-slate-900 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center text-sm shrink-0">
                      ?
                    </span>
                    <span>{t(faq.questionEn, faq.questionEs)}</span>
                  </span>

                  <div className={`w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center transition-transform duration-300 ${isOpen ? "rotate-180 bg-orange-600 text-white border-orange-600" : "text-slate-500"}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-7 pt-1 sm:px-7 text-slate-700 text-sm sm:text-base leading-relaxed border-t border-slate-200/60">
                    <p>{t(faq.answerEn, faq.answerEs)}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct contact helper */}
        <div className="mt-12 text-center p-6 bg-slate-100 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left space-y-1">
            <h4 className="font-extrabold text-slate-900 text-base">
              {t("Have a specific question not listed here?", "¿Tienes alguna duda que no esté aquí?")}
            </h4>
            <p className="text-xs text-slate-600">
              {t("Our local team is ready to assist you right now in English or Spanish.", "Nuestro equipo local está listo para responderte en inglés o español.")}
            </p>
          </div>

          <a
            href={`tel:${COMPANY_INFO.phoneRaw}`}
            className="shrink-0 bg-orange-600 hover:bg-orange-700 text-white font-bold px-6 py-3 rounded-xl text-sm shadow flex items-center gap-2"
          >
            <PhoneCall className="w-4 h-4" />
            <span>{t("Call Us Directly", "Llámanos Directamente")}</span>
          </a>
        </div>

      </div>
    </section>
  );
}
