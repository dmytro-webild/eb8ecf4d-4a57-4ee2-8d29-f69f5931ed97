import { MapPin, Navigation, Clock, ShieldCheck, Phone } from "lucide-react";
import { useLanguage } from "@/context/useLanguage";
import { SERVICE_AREAS, COMPANY_INFO } from "@/content/roofingData";

export default function ServiceAreaSection() {
  const { t } = useLanguage();

  return (
    <section id="service-area" data-section="service-area" className="py-20 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-4 h-4 text-orange-600" />
            <span>{t("Local Northern Virginia Coverage", "Cobertura en el Norte de Virginia")}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            {t("Cities & Areas We Proudly Serve", "Ciudades y Comunidades que Atendemos")}
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {t(
              "Based in Springfield, VA, we provide fast, same-day dispatch and emergency roof repair services across Fairfax and Prince William counties.",
              "Basados en Springfield, VA, ofrecemos atención el mismo día y despacho de emergencia en todo el Condado de Fairfax y áreas cercanas."
            )}
          </p>
        </div>

        {/* Cities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_AREAS.map((city) => (
            <div
              key={city.name}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-orange-500/50 hover:bg-orange-50/20 transition-all duration-300 space-y-4 group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-600 text-white flex items-center justify-center font-bold shadow-md">
                    <Navigation className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                      {city.name}, {city.state}
                    </h3>
                    <span className="text-xs text-slate-500 font-medium">
                      {t("Fairfax / Northern VA", "Norte de Virginia")}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-xs font-bold text-orange-700 bg-orange-100 px-2.5 py-1 rounded-full">
                  <Clock className="w-3.5 h-3.5 text-orange-600" />
                  <span>{city.etaMinutes}</span>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {t(city.descriptionEn, city.descriptionEs)}
              </p>

              {/* Zip Codes list */}
              <div className="pt-3 border-t border-slate-200/80 flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-semibold text-slate-500 mr-1">
                  {t("Zip Codes:", "Códigos Postales:")}
                </span>
                {city.zipCodes.map((zip) => (
                  <span
                    key={zip}
                    className="text-xs font-mono font-semibold bg-white border border-slate-200 text-slate-700 px-2 py-0.5 rounded"
                  >
                    {zip}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Map Banner Card */}
        <div className="mt-14 bg-gradient-to-r from-[#0f172a] to-[#1e293b] text-white rounded-2xl p-8 sm:p-10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-orange-400 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>{t("Express Local Dispatch", "Despacho Local Rápido")}</span>
            </div>
            <h3 className="text-2xl font-extrabold text-white">
              {t("Need Urgent Roof Leak Repair in Springfield or Nearby?", "¿Necesita Reparación de Emergencia en Springfield o Alrededores?")}
            </h3>
            <p className="text-sm text-slate-300 max-w-xl">
              {t(
                "Our mobile roofing unit is fully loaded with emergency tarping, sealants, and shingles for immediate response.",
                "Nuestra unidad móvil está equipada con lonas, selladores y tejas para respuesta inmediata."
              )}
            </p>
          </div>

          <a
            href={`tel:${COMPANY_INFO.phoneRaw}`}
            className="shrink-0 bg-orange-600 hover:bg-orange-700 text-white font-extrabold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2 text-base"
          >
            <Phone className="w-5 h-5 fill-white" />
            <span>{t("Call Now: (703) 555-ROOF", "Llamar: (703) 555-ROOF")}</span>
          </a>
        </div>

      </div>
    </section>
  );
}
