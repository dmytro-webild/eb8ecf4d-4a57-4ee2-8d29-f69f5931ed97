import { motion } from "motion/react";
import { Wrench, Stethoscope, Briefcase, Car, ShoppingBag, Building2, ArrowRight, CheckCircle2 } from "lucide-react";
import SnellenbergWordRise from "@/components/kit/SnellenbergWordRise";

export type IndustryItem = {
  id: string;
  code: string;
  title: string;
  description: string;
  highlights: string[];
  badge?: string;
  iconComponent: React.ElementType;
};

const DEFAULT_INDUSTRIES: IndustryItem[] = [
  {
    id: "home-services",
    code: "01 // TRADES & CONTRACTORS",
    title: "HVAC, Plumbing & Home Services",
    description: "High-speed mobile sites optimized for high-intent emergency service calls, instant quote requests, and Google Local 3-Pack rank dominance.",
    highlights: ["Emergency Call Routing", "Google Local 3-Pack Rank Boost", "Instant Mobile Quote Requests"],
    badge: "HIGH LEAD VOLUME",
    iconComponent: Wrench
  },
  {
    id: "healthcare",
    code: "02 // HEALTHCARE & CLINICS",
    title: "Medical & Dental Practices",
    description: "Sleek, reassuring digital experiences built to streamline patient onboarding, automate appointment booking, and drive 5-star Google reviews.",
    highlights: ["Automated Patient Onboarding", "HIPAA-Compliant Intake Forms", "Automated 5-Star Review Engine"],
    badge: "PATIENT GROWTH",
    iconComponent: Stethoscope
  },
  {
    id: "professional",
    code: "03 // PROFESSIONAL SERVICES",
    title: "Law Firms & Financial Advisors",
    description: "Commanding, authoritative web presence engineered to highlight firm credentials, establish trust, and convert high-value client consultations.",
    highlights: ["Authority-Building Design", "Instant Consultation Booking", "High-Value Client Lead Intake"],
    badge: "HIGH CONVERSION",
    iconComponent: Briefcase
  },
  {
    id: "automotive",
    code: "04 // AUTOMOTIVE & CRAFT",
    title: "Auto Repair & Detailing Spas",
    description: "Visual portfolio showcases with sub-second page loads and SMS lead integration to capture car owners before competitors respond.",
    highlights: ["Interactive Service Menus", "Sub-Second Mobile Speeds", "Instant SMS Lead Alerts"],
    badge: "RAPID BOOKINGS",
    iconComponent: Car
  },
  {
    id: "e-commerce",
    code: "05 // E-COMMERCE & RETAIL",
    title: "Shopify & Boutique Retailers",
    description: "Customized storefronts and conversion-tuned product pages built to maximize basket size, drive repeat orders, and scale online sales.",
    highlights: ["Custom Shopify Engineering", "Mobile Checkout Optimization", "Seamless Product & Inventory Sync"],
    badge: "SHOPIFY SPECIALISTS",
    iconComponent: ShoppingBag
  },
  {
    id: "real-estate",
    code: "06 // PROPERTY & REAL ESTATE",
    title: "Real Estate & Commercial Builders",
    description: "High-impact visual galleries, interactive property showcases, and direct agent contact tools designed for commercial authority.",
    highlights: ["High-Resolution Photo Galleries", "Property Valuation Tools", "Direct Lead Routing Systems"],
    badge: "COMMERCIAL SCALE",
    iconComponent: Building2
  }
];

type IndustriesServedProps = {
  label?: string;
  title?: string;
  description?: string;
  industries?: IndustryItem[];
  ariaLabel?: string;
};

export default function IndustriesServed({
  label = "/ Sectors We Empower",
  title = "Tailored Web Engineering For Core Local Industries",
  description = "We don't build generic templates. Every site is custom-engineered for the specific search behavior, decision criteria, and lead workflows of your industry.",
  industries = DEFAULT_INDUSTRIES,
  ariaLabel = "Industries Served section"
}: IndustriesServedProps) {
  return (
    <section aria-label={ariaLabel} className="relative py-[var(--section-space)] px-[var(--gutter)] bg-background">
      <div className="mx-auto max-w-[var(--max-w)]">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          {label && (
            <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary mb-3">
              {label}
            </p>
          )}
          <h2 className="font-heading text-[length:var(--text-h1)] text-foreground mb-6 font-bold tracking-tight">
            <SnellenbergWordRise text={title} />
          </h2>
          {description && (
            <p className="font-sans text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {industries.map((item, index) => {
            const IconComp = item.iconComponent || Building2;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.07 }}
                className="group relative flex flex-col justify-between p-8 rounded-[var(--radius-card)] bg-card border border-border/80 hover:border-primary transition-all duration-300 hover:shadow-[0_0_35px_rgba(0,240,255,0.12)]"
              >
                <div>
                  {/* Card Top: Icon, Code & Badge */}
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                        <IconComp className="size-5" />
                      </div>
                      <span className="font-mono text-xs tracking-wider text-primary/90 uppercase font-semibold">
                        {item.code}
                      </span>
                    </div>
                    {item.badge && (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-primary/10 text-primary border border-primary/30 font-bold">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-[length:var(--text-h3)] text-foreground font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-[length:var(--text-small)] text-muted-foreground leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div>
                  {/* Highlights Bullet List */}
                  <div className="pt-6 border-t border-border/60 mb-6">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground font-semibold mb-3">
                      Industry Features:
                    </p>
                    <ul className="space-y-2">
                      {item.highlights.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start text-xs font-sans text-foreground/90">
                          <CheckCircle2 className="size-3.5 text-primary shrink-0 mr-2 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA link to consultation */}
                  <a
                    href="#consultation"
                    className="w-full btn-secondary text-xs flex items-center justify-center gap-2 group-hover:border-primary/60 group-hover:text-primary transition-colors"
                  >
                    <span className="btn-label font-mono uppercase tracking-wider">Audit Your Industry Site</span>
                    <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
