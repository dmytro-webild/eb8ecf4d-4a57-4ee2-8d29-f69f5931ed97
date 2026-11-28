import { Droplets, Home, CloudLightning, Layers, Square, Wrench, Search, ArrowRight, Phone, type LucideIcon } from "lucide-react";
import { useLanguage } from "@/context/useLanguage";
import { SERVICES, COMPANY_INFO } from "@/content/roofingData";

const iconMap: Record<string, LucideIcon> = {
  Droplets,
  Home,
  CloudLightning,
  Layers,
  Square,
  Wrench,
  Search,
};

export default function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section id="services" data-section="services" className="py-20 bg-slate-50 text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider">
            <span>{t("Comprehensive Roofing Solutions", "Soluciones Integrales de Techado")}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            {t("Our Roof Repair & Maintenance Services", "Nuestros Servicios de Reparación y Mantenimiento")}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {t(
              "From emergency leak fixes to complete architectural roof installations, our licensed Springfield team provides fast, dependable workmanship for your home.",
              "Desde reparaciones de fugas de emergencia hasta instalaciones completas de techos, nuestro equipo certificado ofrece trabajo rápido y garantizado."
            )}
          </p>
        </div>

        {/* Services Grid (7 items) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.iconName] || Search;
            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-xl border border-slate-200 hover:border-orange-500/40 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-xl bg-orange-50 group-hover:bg-orange-600 group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-inner">
                      <Icon className="w-7 h-7 text-orange-600 group-hover:text-white transition-colors" />
                    </div>

                    {service.badgeEn && (
                      <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-orange-100 text-orange-800 border border-orange-200">
                        {t(service.badgeEn, service.badgeEs || service.badgeEn)}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                    {t(service.titleEn, service.titleEs)}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {t(service.descEn, service.descEs)}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                  <a
                    href="#contact"
                    className="text-xs font-bold text-slate-900 group-hover:text-orange-600 flex items-center gap-1.5 transition-colors uppercase tracking-wider"
                  >
                    <span>{t("Request Service", "Solicitar Servicio")}</span>
                    <ArrowRight className="w-4 h-4 text-orange-600 group-hover:translate-x-1 transition-transform" />
                  </a>

                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw}`}
                    className="text-xs text-slate-500 hover:text-orange-600 font-semibold flex items-center gap-1"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>(703) 555-7663</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 bg-[#0f172a] text-white rounded-2xl p-8 sm:p-10 shadow-xl border border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <h3 className="text-2xl font-extrabold text-white">
              {t("Not Sure What Repairs Your Roof Needs?", "¿No estás seguro de qué reparación necesita tu techo?")}
            </h3>
            <p className="text-sm text-slate-300 max-w-2xl">
              {t(
                "We offer 100% free multi-point roof inspections. Our technician will assess the damage and give you an honest photo report.",
                "Ofrecemos inspecciones 100% gratuitas. Nuestro técnico evaluará los daños y le entregará un reporte fotográfico transparente."
              )}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="bg-orange-600 hover:bg-orange-700 text-white font-extrabold px-6 py-3.5 rounded-xl text-sm shadow-md transition-all flex items-center gap-2"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>{t("Call For Inspection", "Llamar para Inspección")}</span>
            </a>
            <a
              href="#contact"
              className="bg-slate-800 hover:bg-slate-700 text-white font-bold px-6 py-3.5 rounded-xl text-sm border border-slate-700 transition-all"
            >
              {t("Book Online", "Reservar En Línea")}
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
