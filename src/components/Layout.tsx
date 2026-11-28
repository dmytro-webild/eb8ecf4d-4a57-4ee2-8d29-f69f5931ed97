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
              name: "Services",
              href: "#services"
            },
            {
              name: "Process",
              href: "#about"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "Results",
              href: "#metrics-sticker-band"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq-slash-list"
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
          introDelay={3}
        />
      </header>
      <main className="flex-grow" data-button="pill" data-card="default" data-pattern="stripes">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterWordmarkMarquee
          wordmark="Alice Web Design"
          stickerText="Futuristic Local Web Design · 3x Lead Growth"
          newsletterTitle="Receive our monthly Local SEO & Web Conversion playbooks"
          emailLabel="Business Email*"
          emailPlaceholder="owner@yourcompany.com"
          submitText="Get Growth Insights"
          imageSrc="https://images.pexels.com/photos/33714894/pexels-photo-33714894.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Alice Web Design digital engineering studio setup"
          caption="/High-Impact Web Engineering for High-Growth Local Businesses"
          columns={[
            {
              title: "Core Solutions",
              items: [
                {
                  label: "High-Converting Custom Web Design",
                  href: "#services"
                },
                {
                  label: "Google Maps & Local 3-Pack SEO",
                  href: "#services"
                },
                {
                  label: "Automated Booking & Lead Engine",
                  href: "#services"
                },
                {
                  label: "Sub-Second Speed Infrastructure",
                  href: "#services"
                }
              ]
            },
            {
              title: "Industries Served",
              items: [
                {
                  label: "Home Services & Contracting"
                },
                {
                  label: "Medical & Dental Clinics"
                },
                {
                  label: "Legal & Professional Services"
                },
                {
                  label: "Local Hospitality & Retail"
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
                },
                {
                  label: "Zero Lock-In Contracts",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Navigation",
              items: [
                {
                  label: "Services",
                  href: "#services"
                },
                {
                  label: "Our Process",
                  href: "#about"
                },
                {
                  label: "Pricing Plans",
                  href: "#pricing"
                },
                {
                  label: "Client Results",
                  href: "#metrics-sticker-band"
                },
                {
                  label: "Book Consultation",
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
