import { Star, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/useLanguage";
import { TESTIMONIALS, COMPANY_INFO } from "@/content/roofingData";

export default function TestimonialsSection() {
  const { t } = useLanguage();

  return (
    <section id="testimonials" data-section="testimonials" className="py-20 bg-slate-50 text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider">
            <Star className="w-4 h-4 fill-orange-600 text-orange-600" />
            <span>{t("Verified Customer Reviews", "Opiniones Verificadas de Clientes")}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
            {t("What Springfield Homeowners Say About Us", "Lo Que Dicen Nuestros Clientes en Springfield")}
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {t(
              "Read real experiences from local homeowners across Springfield, Alexandria, and Burke who trusted us with their roof repair.",
              "Lea opiniones reales de vecinos de Springfield, Alexandria y Burke que confiaron la reparación de su techo a nuestra empresa."
            )}
          </p>
        </div>

        {/* Testimonial Cards Grid (3 cards) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl p-8 border border-slate-200 shadow-md hover:shadow-xl hover:border-orange-500/40 transition-all duration-300 flex flex-col justify-between relative"
            >
              <div className="space-y-4">
                {/* Stars and Service Tag */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>

                  <span className="text-[11px] font-bold text-orange-700 bg-orange-50 px-2.5 py-1 rounded-md border border-orange-100">
                    {t(review.serviceEn, review.serviceEs)}
                  </span>
                </div>

                {/* Quote Text */}
                <p className="text-sm text-slate-700 italic leading-relaxed pt-2">
                  "{t(review.quoteEn, review.quoteEs)}"
                </p>
              </div>

              {/* Reviewer Info */}
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-900 text-orange-500 font-bold flex items-center justify-center text-sm shadow">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                      <span>{review.name}</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    </div>
                    <div className="text-xs text-slate-500 font-medium">
                      {t(review.locationEn, review.locationEs)}
                    </div>
                  </div>
                </div>

                <span className="text-[11px] text-slate-400 font-mono">{review.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Overall score bar */}
        <div className="mt-14 max-w-xl mx-auto bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex items-center justify-center gap-4 text-center text-sm">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-amber-400" />
            ))}
          </div>
          <div className="font-bold text-slate-800">
            {COMPANY_INFO.ratingScore} / 5.0 {t("Rating based on 185+ reviews in Northern VA", "Basado en más de 185 opiniones en Virginia")}
          </div>
        </div>

      </div>
    </section>
  );
}
