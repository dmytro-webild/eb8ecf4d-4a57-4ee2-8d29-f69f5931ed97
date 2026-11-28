import { Phone, Calendar, ShieldCheck, CheckCircle2, Star } from "lucide-react";
import { useLanguage } from "@/context/useLanguage";
import { COMPANY_INFO } from "@/content/roofingData";

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section id="hero" data-section="hero" className="relative bg-[#0f172a] text-white overflow-hidden py-16 lg:py-24">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={COMPANY_INFO.heroImage}
          alt={COMPANY_INFO.heroImageAlt}
          className="w-full h-full object-cover object-center opacity-25 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/95 to-[#0f172a]/70"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Headlines & Call to Action */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-400 text-xs sm:text-sm font-semibold tracking-wide">
              <ShieldCheck className="w-4 h-4 text-orange-400" />
              <span>{t("Licensed, Insured & Family-Owned in Springfield, VA", "Licenciados, Asegurados y Empresa Familiar en Springfield, VA")}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              {t(
                "Roof Repair You Can Trust in Springfield, VA",
                "Reparación de Techos de Confianza en Springfield, VA"
              )}
            </h1>

            {/* Bilingual Subtitle indicator */}
            <p className="text-base sm:text-xl text-slate-300 leading-relaxed max-w-2xl font-normal">
              {t(
                "Fast, honest leak repair, storm damage recovery, and complete roof replacements. Speak directly with local roofing experts in English or Spanish.",
                "Reparación rápida de fugas, daños por tormentas y reemplazo total de techos. Hable directamente con expertos locales en inglés o español."
              )}
            </p>

            {/* Trust Bullet List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-200 pt-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                <span>{t("100% Free Same-Day Estimates", "Presupuestos 100% Gratis el Mismo Día")}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                <span>{t("24/7 Emergency Leak Response", "Atención de Emergencia 24/7")}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                <span>{t("Written Labor & Material Warranty", "Garantía por Escrito en Mano de Obra")}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                <span>{t("Bilingual English & Spanish Team", "Atención Bilingüe Inglés y Español")}</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-center justify-center gap-3 bg-orange-600 hover:bg-orange-700 active:scale-[0.99] text-white text-base sm:text-lg font-extrabold px-7 py-4 rounded-xl shadow-xl shadow-orange-600/30 transition-all border border-orange-500/50 group"
              >
                <Phone className="w-5 h-5 fill-white group-hover:rotate-12 transition-transform" />
                <span>{t("Call Now", "Llamar Ahora")}: {COMPANY_INFO.phoneDisplay}</span>
              </a>

              <a
                href="#contact"
                className="flex items-center justify-center gap-2 bg-slate-800/90 hover:bg-slate-800 text-white text-base font-bold px-6 py-4 rounded-xl border border-slate-700 hover:border-slate-500 transition-all"
              >
                <Calendar className="w-5 h-5 text-orange-400" />
                <span>{t("Get a Free Estimate", "Solicitar Presupuesto Gratis")}</span>
              </a>
            </div>

            {/* Bottom rating proof */}
            <div className="flex items-center gap-4 pt-4 border-t border-slate-800/80 text-xs sm:text-sm text-slate-400">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <div>
                <strong className="text-white font-bold">{COMPANY_INFO.ratingScore} / 5.0</strong> rating from <span className="text-slate-300 font-semibold">{COMPANY_INFO.reviewCount} local homeowners</span> in Springfield & Fairfax County.
              </div>
            </div>
          </div>

          {/* Right Column: Quick Estimate Card */}
          <div className="lg:col-span-5">
            <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-200">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {t("Request Your Free Inspection", "Solicite su Inspección Gratuita")}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {t("No cost, zero obligation. Fast 15-min response.", "Sin costo ni compromiso. Respuesta en 15 min.")}
                  </p>
                </div>
              </div>

              <form action="#contact" className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    {t("Full Name", "Nombre Completo")} *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={t("e.g. John Miller / Juan Pérez", "ej. Juan Pérez")}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    {t("Phone Number", "Teléfono de Contacto")} *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="(703) 555-0199"
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    {t("Springfield Address / City", "Dirección en Springfield / Ciudad")}
                  </label>
                  <input
                    type="text"
                    placeholder={t("e.g. Springfield, VA 22150", "ej. Springfield, VA 22150")}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    {t("Roof Issue", "Problema en el Techo")}
                  </label>
                  <select className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-sm bg-white">
                    <option value="leak">{t("Active Roof Leak / Ceiling Drip", "Fuga Activa / Goteo en Techo")}</option>
                    <option value="storm">{t("Storm / Wind / Hail Damage", "Daños por Tormenta o Viento")}</option>
                    <option value="shingle">{t("Damaged or Missing Shingles", "Tejas Rotas o Sueltas")}</option>
                    <option value="replacement">{t("Full Roof Replacement", "Reemplazo Completo de Techo")}</option>
                    <option value="flat">{t("Flat Roof Repair", "Reparación de Techo Plano")}</option>
                    <option value="inspection">{t("General Inspection", "Inspección General")}</option>
                  </select>
                </div>

                <a
                  href="#contact"
                  className="w-full block text-center bg-orange-600 hover:bg-orange-700 text-white font-extrabold py-3.5 rounded-lg shadow-md hover:shadow-lg transition-all text-sm uppercase tracking-wide"
                >
                  {t("Get Free Estimate Now", "Obtener Presupuesto Gratis")}
                </a>

                <p className="text-[11px] text-center text-slate-500 pt-1">
                  🔒 {t("Your privacy is protected. We never sell your info.", "Su privacidad está protegida. No compartimos sus datos.")}
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
