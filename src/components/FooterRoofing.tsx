import { Shield, Phone, MapPin, Clock, Award, Star } from "lucide-react";
import { useLanguage } from "@/context/useLanguage";
import { COMPANY_INFO, SERVICE_AREAS } from "@/content/roofingData";

export default function FooterRoofing() {
  const { lang, setLang, t } = useLanguage();

  return (
    <footer className="bg-[#0a0f1d] text-white pt-16 pb-24 md:pb-12 border-t border-slate-800" data-section="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">

          {/* Column 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-orange-600 text-white flex items-center justify-center font-bold shadow-md">
                <Shield className="w-6 h-6 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold tracking-tight text-white">
                  {t(COMPANY_INFO.nameEn, COMPANY_INFO.nameEs)}
                </h3>
                <p className="text-xs text-orange-400 font-semibold mt-0.5">
                  {t("Springfield, VA Roofing Experts", "Especialistas en Techos de Springfield, VA")}
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              {t(
                "Professional, reliable, and family-owned roof repair company serving Springfield, VA and surrounding Northern Virginia communities with 24/7 emergency leak repair, roof replacements, and storm damage recovery.",
                "Empresa familiar profesional y confiable especializada en reparación de techos, fugas de emergencia, reemplazos y daños por tormentas en Springfield, VA y el Norte de Virginia."
              )}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="flex items-center gap-1 text-xs bg-slate-900 border border-slate-800 text-orange-400 font-semibold px-3 py-1.5 rounded-full">
                <Star className="w-3.5 h-3.5 fill-orange-400 text-orange-400" />
                <span>{COMPANY_INFO.ratingScore} / 5.0 ({COMPANY_INFO.reviewCount} {t("Reviews", "Opiniones")})</span>
              </div>
              <div className="flex items-center gap-1 text-xs bg-slate-900 border border-slate-800 text-slate-300 font-semibold px-3 py-1.5 rounded-full">
                <Award className="w-3.5 h-3.5 text-orange-400" />
                <span>{COMPANY_INFO.license}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-orange-400">
              {t("Navigation", "Navegación")}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a href="#services" className="hover:text-orange-400 transition-colors flex items-center gap-1">
                  <span>{t("Services", "Servicios")}</span>
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-orange-400 transition-colors flex items-center gap-1">
                  <span>{t("Why Choose Us", "Por Qué Elegirnos")}</span>
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-orange-400 transition-colors flex items-center gap-1">
                  <span>{t("How It Works", "Cómo Funciona")}</span>
                </a>
              </li>
              <li>
                <a href="#service-area" className="hover:text-orange-400 transition-colors flex items-center gap-1">
                  <span>{t("Service Area", "Área de Servicio")}</span>
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-orange-400 transition-colors flex items-center gap-1">
                  <span>{t("Testimonials", "Opiniones")}</span>
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-orange-400 transition-colors flex items-center gap-1">
                  <span>{t("FAQ", "Preguntas Frecuentes")}</span>
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-orange-400 transition-colors flex items-center gap-1">
                  <span>{t("Free Estimate", "Presupuesto Gratis")}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Service Areas */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-orange-400">
              {t("Service Area", "Áreas de Servicio")}
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              {SERVICE_AREAS.map((city) => (
                <li key={city.name} className="flex items-center justify-between text-xs sm:text-sm py-1 border-b border-slate-800/60">
                  <span className="font-medium text-slate-200">{city.name}, {city.state}</span>
                  <span className="text-xs text-orange-400 bg-orange-950/40 px-2 py-0.5 rounded font-mono">
                    {city.etaMinutes}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-orange-400">
              {t("Contact Us", "Contacto Directo")}
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-slate-300">
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-900 border border-slate-800 hover:border-orange-500/50 transition-colors group"
              >
                <Phone className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-orange-400 uppercase tracking-wide">
                    {t("24/7 Hotline", "Línea Directa 24/7")}
                  </div>
                  <div className="text-base font-extrabold text-white group-hover:text-orange-400 transition-colors">
                    {COMPANY_INFO.phoneDisplay}
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">{t("Hours of Operation", "Horario de Atención")}</div>
                  <div className="text-slate-400 text-xs">{t(COMPANY_INFO.hoursEn, COMPANY_INFO.hoursEs)}</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">{t("Location", "Ubicación")}</div>
                  <div className="text-slate-400 text-xs">{COMPANY_INFO.address}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} {COMPANY_INFO.nameEn}. {t("All rights reserved.", "Todos los derechos reservados.")}
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "es" : "en")}
              className="text-slate-300 hover:text-orange-400 font-semibold underline underline-offset-4"
            >
              {lang === "en" ? "Ver sitio en Español" : "View site in English"}
            </button>
            <span>•</span>
            <span className="text-slate-500">{t("Springfield, Virginia Roofers", "Techeros en Springfield, Virginia")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
