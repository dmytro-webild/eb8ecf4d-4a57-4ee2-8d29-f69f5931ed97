import { motion } from "motion/react";
import { Layout, Search, Zap, Calendar, ShieldCheck, BarChart3, ArrowRight, CheckCircle2 } from "lucide-react";
import SnellenbergWordRise from "@/components/kit/SnellenbergWordRise";

export type ServiceItem = {
  id: string;
  code: string;
  title: string;
  description: string;
  features: string[];
  badge?: string;
  icon?: string;
};

const DEFAULT_SERVICES: (ServiceItem & { iconComponent: React.ElementType })[] = [
  {
    id: "web-design",
    code: "01 // DESIGN ENGINE",
    title: "High-Converting Futuristic Web Design",
    description: "Sleek, modern web architecture engineered to convert local visitors into active inquiries. Built for mobile-first speed, flawless branding, and high market authority.",
    features: ["Custom high-tech visuals ", "Flawless mobile & tablet optimization", "Conversion-focused copy & UX design", "Sub-800ms page render speed"],
    badge: "CORE ENGINE",
    iconComponent: Layout
  },
  {
    id: "local-seo",
    code: "02 // SEARCH MATRIX",
    title: "Google Local 3-Pack SEO Domination",
    description: "Put your business at the top of Google Maps and local organic search results when nearby customers search for your exact services.",
    features: ["Google Business Profile optimization", "High-intent local keyword domination", "Geo-targeted service area pages", "Local citation & map pack sync"],
    badge: "HIGH ROI",
    iconComponent: Search
  },
  {
    id: "lead-automation",
    code: "03 // AUTOMATION",
    title: "Personalized Shopify Website ",
    description: "Get a Professional fully customized Shopify website designed to showcase your brand and turn visitors into customers. From personalized layouts and product pages to seamless shopping experinece.  ",
    features: ["Ongoing website maintenance & technical support ", "Regular website updates &contet management ", "Product, pricing & inventory updates ", "Performance monitoring, security & website optimization "],
    badge: "24/7 SYSTEM",
    iconComponent: Calendar
  },
  {
    id: "speed-cloud",
    code: "04 // INFRASTRUCTURE",
    title: "Sub-Second Speed & Edge Hosting",
    description: "Deployed on global edge cloud networks guaranteeing load speeds under 0.8s, eliminating bounce rates, and boosting Google SEO rank factors.",
    features: ["Sub-800ms mobile page load times", "Enterprise SSL & DDoS security shield", "Global CDN edge infrastructure", "99.99% uptime SLA guarantee"],
    iconComponent: Zap
  },
  {
    id: "reputation-booster",
    code: "05 // REPUTATION",
    title: "Automated 5-Star Review Booster",
    description: "Automatically convert satisfied clients into 5-star Google reviews. Supercharge your local reputation and trigger Google algorithm rank boosts.",
    features: ["Automated SMS review requests", "Direct Google Maps review syncing", "Customer satisfaction filtering", "Live review badges for your website"],
    iconComponent: ShieldCheck
  },
  {
    id: "growth-analytics",
    code: "06 // ANALYTICS",
    title: "Continuous Local Growth Analytics",
    description: "Track real-time lead volume, call conversions, Google Maps keyword standings, and organic website growth with transparent monthly reporting.",
    features: ["Live call & web lead dashboard", "Monthly local keyword tracking", "Conversion rate optimization tweaks", "Dedicated strategist support"],
    iconComponent: BarChart3
  }
];

type ServicesGridProps = {
  label?: string;
  title?: string;
  description?: string;
  services?: ServiceItem[];
  ariaLabel?: string;
};

export default function ServicesGrid({
  label = "/Clear High-Impact Services",
  title = "Engineering Local Market Domination",
  description = "Transparent, specialized digital solutions designed to help local service businesses capture high-intent Google search traffic and convert leads into revenue.",
  services,
  ariaLabel = "Services section"
}: ServicesGridProps) {
  const displayServices = services || DEFAULT_SERVICES;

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

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {displayServices.map((service, index) => {
            const IconComp = (service as { iconComponent?: React.ElementType }).iconComponent || Layout;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="group relative flex flex-col justify-between p-8 rounded-[var(--radius-card)] bg-card border border-border/80 hover:border-primary transition-all duration-300 hover:shadow-[0_0_35px_rgba(0,240,255,0.12)]"
              >
                <div>
                  {/* Card Header: Icon, Code & Badge */}
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                        <IconComp className="size-5" />
                      </div>
                      <span className="font-mono text-xs tracking-wider text-primary/90 uppercase font-semibold">
                        {service.code}
                      </span>
                    </div>
                    {service.badge && (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-primary/10 text-primary border border-primary/30 font-bold">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-[length:var(--text-h3)] text-foreground font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-[length:var(--text-small)] text-muted-foreground leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div>
                  {/* Key Deliverables Bullet List */}
                  <div className="pt-6 border-t border-border/60 mb-6">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground font-semibold mb-3">
                      Key Deliverables:
                    </p>
                    <ul className="space-y-2">
                      {service.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start text-xs font-sans text-foreground/90">
                          <CheckCircle2 className="size-3.5 text-primary shrink-0 mr-2 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Direct Contact Button */}
                  <a
                    href="#consultation"
                    className="w-full btn-secondary text-xs flex items-center justify-center gap-2 group-hover:border-primary/60 group-hover:text-primary transition-colors"
                  >
                    <span className="btn-label font-mono uppercase tracking-wider">Book This Service</span>
                    <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Strong CTA banner below services */}
        <div className="mt-16 p-8 rounded-[var(--radius-card)] bg-gradient-to-r from-card via-tint-1 to-card border border-primary/40 shadow-[0_0_30px_rgba(0,240,255,0.1)] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              <p className="font-mono text-xs uppercase tracking-wider text-primary font-bold">Ready to outrank local competitors?</p>
            </div>
            <h4 className="font-heading text-xl text-foreground font-bold">
              Get a Customized Web & Local SEO Audit For Your Business
            </h4>
            <p className="font-sans text-sm text-muted-foreground">
              We analyze your current Google position, site speed, and conversion gaps in under 2 hours.
            </p>
          </div>
          <a
            href="#consultation"
            className="btn-primary shrink-0 text-sm py-3 px-6 shadow-[0_0_25px_rgba(0,240,255,0.4)]"
          >
            <span className="btn-label font-bold uppercase tracking-wider flex items-center gap-2">
              Request Free Audit & Strategy Call <ArrowRight className="size-4" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
