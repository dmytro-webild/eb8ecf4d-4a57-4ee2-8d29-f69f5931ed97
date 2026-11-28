import React, { useState } from "react";
import { Phone, Clock, MapPin, AlertCircle, CheckCircle2, Shield, Send } from "lucide-react";
import { useLanguage } from "@/context/useLanguage";
import { COMPANY_INFO } from "@/content/roofingData";

export default function ContactSection() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" data-section="contact" className="py-20 bg-slate-50 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider">
            <Phone className="w-4 h-4 text-orange-600" />
            <span>{t("Get Your Free Quote Today", "Obtén tu Presupuesto Gratis Hoy")}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            {t("Contact Our Springfield Roof Repair Team", "Contacta a Nuestro Equipo en Springfield")}
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {t(
              "Call us immediately for urgent leaks or submit the form below for a free, zero-obligation written roof inspection & estimate.",
              "Llámanos inmediatamente para fugas urgentes o llena el formulario para una inspección y presupuesto sin compromiso."
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left Column: Direct Contact Info, Hours, Map */}
          <div className="lg:col-span-5 space-y-8">

            {/* Emergency Hotline Box */}
            <div className="bg-[#0f172a] text-white rounded-2xl p-7 shadow-xl border border-slate-800 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400">
                <AlertCircle className="w-4 h-4 text-orange-500 animate-bounce" />
                <span>{t("24/7 Emergency Service Available", "Servicio de Emergencia 24/7 Disponible")}</span>
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-white">
                  {t("Active Roof Leak?", "¿Fuga Activa en el Techo?")}
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  {t("Do not wait! Water causes interior structural damage. Call our emergency dispatch immediately.", "¡No espere! El agua destruye estructuras. Llame a nuestro despacho de emergencia inmediatamente.")}
                </p>
              </div>

              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-lg py-4 px-6 rounded-xl shadow-lg flex items-center justify-center gap-3 transition-all"
              >
                <Phone className="w-5 h-5 fill-white" />
                <span>{t("CALL NOW", "LLAMAR AHORA")}: {COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* Hours & Location Cards */}
            <div className="bg-white rounded-2xl p-7 shadow-sm border border-slate-200 space-y-6">

              {/* Service Hours */}
              <div className="flex items-start gap-4 pb-6 border-b border-slate-100">
                <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-extrabold text-slate-900">
                    {t("Service Hours", "Horario de Servicio")}
                  </h4>
                  <p className="text-sm font-semibold text-slate-700 mt-1">
                    {t("Mon – Sat: 7:00 AM – 7:00 PM", "Lunes a Sábado: 7:00 AM – 7:00 PM")}
                  </p>
                  <p className="text-xs text-orange-600 font-medium mt-0.5">
                    {t("24/7 Emergency Dispatch Available", "Despacho de Emergencias 24/7 Disponible")}
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-extrabold text-slate-900">
                    {t("Headquarters Location", "Ubicación Principal")}
                  </h4>
                  <p className="text-sm text-slate-700 font-medium mt-1">
                    {COMPANY_INFO.address}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {t("Serving Springfield, Alexandria, Burke, Annandale, Fairfax & Woodbridge", "Servicio en Springfield, Alexandria, Burke, Annandale, Fairfax y Woodbridge")}
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Map Visual Representation */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-200">
              <div className="bg-slate-900 text-white px-4 py-3 text-xs font-bold flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-orange-400">
                  <MapPin className="w-4 h-4" />
                  {t("Service Area Map · Springfield, VA", "Mapa de Servicio · Springfield, VA")}
                </span>
                <span className="text-slate-400 text-[11px]">Fairfax County</span>
              </div>
              <div className="relative h-[220px] bg-slate-200 w-full">
                <iframe
                  title="Springfield VA Service Area Map"
                  src="https://maps.google.com/maps?q=Springfield,%20VA%2022150&t=&z=12&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                ></iframe>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-8 sm:p-10 shadow-xl border border-slate-200">
              <div className="pb-6 border-b border-slate-100 mb-6">
                <h3 className="text-2xl font-extrabold text-slate-900">
                  {t("Request a Free Inspection & Written Estimate", "Solicita una Inspección Gratis y Cotización")}
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  {t(
                    "Fill out this simple form and our team will get back to you within 15 to 30 minutes.",
                    "Llena este formulario y nuestro equipo te responderá en 15 a 30 minutos."
                  )}
                </p>
              </div>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-8 text-center space-y-4 my-6">
                  <div className="w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-extrabold text-emerald-900">
                    {t("Thank You! Request Received", "¡Gracias! Solicitud Recibida")}
                  </h4>
                  <p className="text-sm text-emerald-800 max-w-md mx-auto">
                    {t(
                      "Our Springfield roofing team is reviewing your details. We will call you at the provided phone number shortly.",
                      "Nuestro equipo está revisando los detalles. Le llamaremos en breve al número proporcionado."
                    )}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-xs font-bold text-emerald-800 underline uppercase tracking-wider"
                    >
                      {t("Submit Another Request", "Enviar Otra Solicitud")}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                        {t("Your Name", "Tu Nombre")} *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={t("e.g. Michael Smith", "ej. Carlos Rodríguez")}
                        className="w-full px-4 py-3.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-sm bg-slate-50/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                        {t("Phone Number", "Teléfono de Contacto")} *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="(703) 555-0199"
                        className="w-full px-4 py-3.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-sm bg-slate-50/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      {t("Property Address / Zip Code", "Dirección de la Propiedad / Código Postal")} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t("e.g. 7037 Brookfield Plaza, Springfield, VA 22150", "ej. Springfield, VA 22150")}
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-sm bg-slate-50/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                      {t("Describe your roof problem", "Describe el problema de tu techo")} *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder={t(
                        "e.g. I noticed a ceiling leak after the heavy rain yesterday, or I have missing shingles on the front slope...",
                        "ej. Noté una fuga de agua en la sala después de la tormenta de ayer, o me faltan tejas en el techo..."
                      )}
                      className="w-full px-4 py-3.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-sm bg-slate-50/50 resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-orange-600 hover:bg-orange-700 active:scale-[0.99] text-white font-extrabold text-base py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 uppercase tracking-wide"
                  >
                    <Send className="w-5 h-5" />
                    <span>{t("Request Free Estimate", "Solicitar Presupuesto Gratis")}</span>
                  </button>

                  <div className="flex items-center justify-center gap-2 text-xs text-slate-500 pt-2">
                    <Shield className="w-4 h-4 text-orange-600" />
                    <span>{t("Licensed & Insured · 100% Free No-Obligation Inspection", "Licenciados y Asegurados · Inspección 100% Gratuita")}</span>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
