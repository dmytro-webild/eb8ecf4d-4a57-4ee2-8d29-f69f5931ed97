import { ShieldCheck, Heart, Clock, Calculator, Award, Star, ThumbsUp, type LucideIcon } from "lucide-react";
import { useLanguage } from "@/context/useLanguage";
import { WHY_CHOOSE_US } from "@/content/roofingData";

const iconMap: Record<string, LucideIcon> = {
  ShieldCheck,
  Heart,
  Clock,
  Calculator,
  Award,
  Star,
};

export default function WhyChooseUsSection() {
  const { t } = useLanguage();

  return (
    <section id="why-us" data-section="why-us" className="py-20 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider">
            <ThumbsUp className="w-4 h-4 text-orange-600" />
            <span>{t("Why Springfield Homeowners Trust Us", "Por Qué Confían en Nosotros")}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            {t("Reliable, Local & Honest Roofing Experts", "Expertos de Techos Confiables, Locales y Honestos")}
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {t(
              "We aren't a nameless national chain. We are a family-owned Virginia business built on integrity, clear communication, and superior craftsmanship.",
              "No somos una franquicia sin nombre. Somos una empresa familiar de Virginia fundada en la integridad, comunicación transparente y excelente trabajo."
            )}
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item) => {
            const Icon = iconMap[item.iconName] || ShieldCheck;
            return (
              <div
                key={item.id}
                className="bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:border-orange-500/50 hover:bg-orange-50/30 transition-all duration-300 space-y-4 group"
              >
                <div className="w-14 h-14 rounded-xl bg-white text-orange-500 border border-slate-200 shadow-sm flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
                  <Icon className="w-7 h-7 group-hover:text-white transition-colors" />
                </div>

                <h3 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                  {t(item.titleEn, item.titleEs)}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {t(item.descEn, item.descEs)}
                </p>
              </div>
            );
          })}
        </div>

        {/* Additional trust stats box */}
        <div className="mt-16 bg-slate-900 text-white rounded-2xl p-8 sm:p-12 shadow-xl grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl font-extrabold text-orange-400">100%</div>
            <div className="text-xs sm:text-sm font-semibold text-slate-300">
              {t("Free Estimates & Inspections", "Presupuestos e Inspecciones Gratis")}
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl font-extrabold text-orange-400">24/7</div>
            <div className="text-xs sm:text-sm font-semibold text-slate-300">
              {t("Emergency Dispatch Available", "Despacho de Emergencias 24/7")}
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl font-extrabold text-orange-400">15+ Yrs</div>
            <div className="text-xs sm:text-sm font-semibold text-slate-300">
              {t("Experience in Northern VA", "Experiencia en el Norte de VA")}
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl font-extrabold text-orange-400">4.9 ★</div>
            <div className="text-xs sm:text-sm font-semibold text-slate-300">
              {t("185+ 5-Star Customer Reviews", "Más de 185 Reseñas de 5 Estrellas")}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
