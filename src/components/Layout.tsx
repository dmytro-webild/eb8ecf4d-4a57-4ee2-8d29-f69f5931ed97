import { Outlet } from "react-router-dom";
import NavbarSlashLinks from "@/components/navbars/NavbarSlashLinks";
import FooterWordmarkMarquee from "@/components/sections/footer/FooterWordmarkMarquee";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="pill" data-card="default" data-pattern="stripes">
      <header data-webild-section="Header">
        <NavbarSlashLinks
          brand="Alice Web Design"
          navItems={[
            {
              name: "Core Solutions",
              href: "#solutions"
            },
            {
              name: "Industries Served",
              href: "#industries"
            },
            {
              name: "Consultation",
              href: "#consultation"
            }
          ]}
          primaryButton={{
            text: "Free Strategy Audit",
            href: "#consultation"
          }}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="default" data-pattern="stripes">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterWordmarkMarquee
          wordmark="Alice Web Design"
          stickerText="Futuristic Local Web Design · 3x Lead Growth"
          newsletterTitle=""
          emailLabel="Business Email*"
          emailPlaceholder="owner@yourcompany.com"
          submitText="Get Growth Insights"
          imageSrc="https://storage.googleapis.com/webild/users/user_3Mi6FHcxmHglDbelvVWflZAJ9lW/uploaded-1796101156133-uns83zr6.jpg"
          imageAlt="Alice Web Design digital engineering studio setup"
          caption="/High-Impact Web Engineering for High-Growth Local Businesses"
          columns={[
            {
              title: "Solutions & Sectors",
              items: [
                {
                  label: "Core Solutions",
                  href: "#solutions"
                },
                {
                  label: "Industries Served",
                  href: "#industries"
                }
              ]
            },
            {
              title: "Consultation",
              items: [
                {
                  label: "Schedule Free Web Audit",
                  href: "#consultation"
                },
                {
                  label: "Response Guarantee: < 2 Hours",
                  href: "#consultation"
                }
              ]
            }
          ]}
          copyright="© 2026 Alice Web Design. All rights reserved."
          credit="Alice Web Design - Dominating Local Search with Futuristic Web Design"
          successText="You're subscribed! Check your inbox for our local growth strategy guide."
          ariaLabel="Alice Web Design footer"
        />
      </footer>
    </div>
  );
}
