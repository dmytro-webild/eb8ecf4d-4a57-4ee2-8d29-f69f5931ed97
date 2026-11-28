import { Outlet } from "react-router-dom";
import { LanguageProvider } from "@/context/LanguageContext";
import HeaderNav from "@/components/HeaderNav";
import FooterRoofing from "@/components/FooterRoofing";
import StickyMobileCallBar from "@/components/StickyMobileCallBar";

export default function Layout() {
  return (
    <LanguageProvider>
      <div className="relative isolate min-h-svh flex flex-col bg-white text-slate-900 font-sans antialiased selection:bg-orange-500 selection:text-white">
        <HeaderNav />
        <main className="flex-grow">
          <Outlet />
        </main>
        <StickyMobileCallBar />
        <FooterRoofing />
      </div>
    </LanguageProvider>
  );
}
