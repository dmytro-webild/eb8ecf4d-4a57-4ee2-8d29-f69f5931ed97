import { Phone, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/useLanguage";
import { COMPANY_INFO } from "@/content/roofingData";

export default function StickyMobileCallBar() {
  const { t } = useLanguage();

  return (
    <div className="md:hidden fixed bottom-3 left-3 right-3 z-50 transition-transform duration-300">
      <div className="bg-[#0f172a] rounded-2xl p-2.5 shadow-2xl border border-orange-500/30 flex items-center justify-between gap-2 backdrop-blur-md">
        <div className="pl-2 flex flex-col justify-center">
          <div className="flex items-center gap-1 text-[11px] font-bold text-orange-400 uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{t("Free Inspection", "Inspección Gratis")}</span>
          </div>
          <span className="text-white text-xs font-semibold truncate max-w-[150px]">
            {t("Springfield, VA", "Springfield, VA")}
          </span>
        </div>

        <a
          href={`tel:${COMPANY_INFO.phoneRaw}`}
          className="flex-1 bg-orange-600 hover:bg-orange-700 active:scale-[0.98] text-white font-extrabold text-sm py-3 px-4 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all animate-pulse"
        >
          <Phone className="w-4 h-4 fill-white" />
          <span>{t("CALL NOW", "LLAMAR AHORA")}: {COMPANY_INFO.phoneDisplay}</span>
        </a>
      </div>
    </div>
  );
}
