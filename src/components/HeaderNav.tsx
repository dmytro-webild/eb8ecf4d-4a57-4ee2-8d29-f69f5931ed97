import { useState } from "react";
import { Phone, Shield, Menu, X, Globe, Clock, Award } from "lucide-react";
import { useLanguage } from "@/context/useLanguage";
import { COMPANY_INFO } from "@/content/roofingData";

export default function HeaderNav() {
  const { lang, setLang, toggleLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { name: t("Services", "Servicios"), href: "#services" },
    { name: t("Why Us", "Por Qué Nosotros"), href: "#why-us" },
    { name: t("How It Works", "Cómo Funciona"), href: "#how-it-works" },
    { name: t("Service Area", "Área de Servicio"), href: "#service-area" },
    { name: t("Testimonials", "Opiniones"), href: "#testimonials" },
    { name: t("FAQ", "Preguntas"), href: "#faq" },
    { name: t("Contact", "Contacto"), href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full shadow-md">
      {/* Top emergency announcement bar */}
      <div className="bg-[#0b1329] text-white text-xs sm:text-sm py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-3 text-slate-300">
            <span className="flex items-center gap-1.5 font-medium text-orange-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
              </span>
              {t("24/7 Emergency Roof Repair", "Reparación de Emergencia 24/7")}
            </span>
            <span className="hidden md:inline text-slate-600">•</span>
            <span className="hidden md:flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {t("Springfield & Northern VA", "Springfield y Norte de Virginia")}
            </span>
            <span className="hidden lg:inline text-slate-600">•</span>
            <span className="hidden lg:flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-orange-400" />
              {COMPANY_INFO.license}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="flex items-center gap-1.5 text-orange-400 font-bold hover:text-orange-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>

            <div className="h-3 w-px bg-slate-700"></div>

            {/* Language switch */}
            <div className="flex items-center bg-slate-800 rounded-full p-0.5 border border-slate-700">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2 py-0.5 rounded-full text-xs font-semibold transition-all ${
                  lang === "en"
                    ? "bg-orange-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-white"
                }`}
                aria-label="Switch to English"
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("es")}
                className={`px-2 py-0.5 rounded-full text-xs font-semibold transition-all ${
                  lang === "es"
                    ? "bg-orange-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-white"
                }`}
                aria-label="Cambiar a Español"
              >
                ES
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <nav className="bg-white text-slate-900 border-b border-slate-200 py-3.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-[#0f172a] text-orange-500 flex items-center justify-center font-bold shadow-md group-hover:bg-orange-600 group-hover:text-white transition-all">
              <Shield className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="font-extrabold text-slate-900 text-lg sm:text-xl tracking-tight leading-none group-hover:text-orange-600 transition-colors">
                {t(COMPANY_INFO.nameEn, COMPANY_INFO.nameEs)}
              </div>
              <div className="text-xs text-slate-500 font-medium tracking-wide mt-0.5">
                {t("Springfield, VA · Licensed & Insured", "Springfield, VA · Licenciados y Asegurados")}
              </div>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-slate-700 hover:text-orange-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Action Button & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="hidden sm:inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold px-4 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>{t("Call", "Llamar")}: {COMPANY_INFO.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={toggleLang}
              className="hidden sm:flex lg:hidden items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-lg border border-slate-300"
            >
              <Globe className="w-3.5 h-3.5 text-orange-600" />
              <span>{lang.toUpperCase()}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileOpen && (
          <div className="lg:hidden mt-3 pt-3 pb-2 border-t border-slate-200 flex flex-col gap-2">
            <div className="flex items-center justify-between px-2 py-1 mb-2 bg-slate-50 rounded-lg">
              <span className="text-xs font-semibold text-slate-600">Language / Idioma:</span>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => { setLang("en"); setMobileOpen(false); }}
                  className={`px-3 py-1 rounded text-xs font-bold ${lang === "en" ? "bg-orange-600 text-white" : "bg-slate-200 text-slate-700"}`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => { setLang("es"); setMobileOpen(false); }}
                  className={`px-3 py-1 rounded text-xs font-bold ${lang === "es" ? "bg-orange-600 text-white" : "bg-slate-200 text-slate-700"}`}
                >
                  Español
                </button>
              </div>
            </div>

            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 hover:text-orange-600 rounded-md transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              onClick={() => setMobileOpen(false)}
              className="mt-2 w-full flex items-center justify-center gap-2 bg-orange-600 text-white font-bold py-3 rounded-lg shadow"
            >
              <Phone className="w-4 h-4" />
              <span>{t("Call Now", "Llamar Ahora")}: {COMPANY_INFO.phoneDisplay}</span>
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
