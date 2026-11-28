import { PhoneCall, FileText, CheckCircle2, ArrowRight, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/useLanguage";
import { HOW_IT_WORKS, COMPANY_INFO } from "@/content/roofingData";

export default function HowItWorksSection() {
  const { t } = useLanguage();

  const stepIcons = [
    <PhoneCall key="1" className="w-8 h-8 text-orange-600" />,
    <FileText key="2" className="w-8 h-8 text-orange-600" />,
    <CheckCircle2 key="3" className="w-8 h-8 text-orange-600" />,
  ];

  return (
    <section id="how-it-works" data-section="how-it-works" className="py-20 bg-slate-50 text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider">
            <span>{t("Simple & Transparent Process", "Proceso Simple y Transparente")}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            {t("How It Works: 3 Easy Steps", "Cómo Funciona: 3 Pasos Sencillos")}
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {t(
              "Getting your roof fixed shouldn't be stressful. We make the entire process hassle-free, from initial inspection to spotless cleanup.",
              "Reparar su techo no tiene por qué ser estresante. Hacemos que todo el proceso sea sencillo, transparente y sin complicaciones."
            )}
          </p>
        </div>

        {/* 3 Step Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {HOW_IT_WORKS.map((item, index) => (
            <div
              key={item.step}
              className="bg-white rounded-2xl p-8 border border-slate-200 shadow-md relative hover:shadow-xl hover:border-orange-500/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-5">
                {/* Step Number & Icon */}
                <div className="flex items-center justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center border border-orange-100 shadow-inner">
                    {stepIcons[index]}
                  </div>

                  <span className="text-4xl font-black text-slate-200 group-hover:text-orange-200 font-mono">
                    0{item.step}
                  </span>
                </div>

                {/* Step Title */}
                <h3 className="text-xl font-extrabold text-slate-900">
                  {t(item.titleEn, item.titleEs)}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t(item.descEn, item.descEs)}
                </p>
              </div>

              {/* Bottom Feature Pill */}
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-orange-700 bg-orange-50/70 p-3 rounded-lg border border-orange-100">
                <ShieldCheck className="w-4 h-4 text-orange-600 shrink-0" />
                <span>{t(item.detailEn, item.detailEs)}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Callout */}
        <div className="mt-14 text-center">
          <a
            href={`tel:${COMPANY_INFO.phoneRaw}`}
            className="inline-flex items-center gap-3 bg-orange-600 hover:bg-orange-700 text-white text-base font-extrabold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            <span>{t("Start Step 1: Call For Your Free Inspection", "Paso 1: Llama Ahora para tu Inspección Gratis")}</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>

      </div>
    </section>
  );
}
