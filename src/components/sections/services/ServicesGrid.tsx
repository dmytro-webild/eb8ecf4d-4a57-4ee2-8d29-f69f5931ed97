import { motion } from "motion/react";
import SnellenbergWordRise from "@/components/kit/SnellenbergWordRise";

export type ServiceItem = {
  id: string;
  code: string;
  title: string;
  description: string;
  features: string[];
  badge?: string;
};

const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: "web-design",
    code: "01 // DESIGN ENGINE",
    title: "High-Converting Futuristic Web Design",
    description: "Sleek, ultra-modern interfaces engineered for maximum conversion. We craft mobile-first digital experiences that establish immediate market authority.",
    features: ["Custom high-tech visuals", "Flawless mobile optimization", "Conversion-focused copy & UX", "Interactive UI components"],
    badge: "CORE ENGINE"
  },
  {
    id: "local-seo",
    code: "02 // SEARCH MATRIX",
    title: "Google Local 3-Pack Domination",
    description: "Dominate Google Maps and local search results when nearby customers search for your services. We engineer hyper-targeted local search visibility.",
    features: ["Google Business Profile optimization", "Local keyword domination", "Geo-targeted landing pages", "High-authority local citations"],
    badge: "HIGH IMPACT"
  },
  {
    id: "lead-automation",
    code: "03 // AUTOMATION",
    title: "Automated Lead & Booking Systems",
    description: "Convert site visitors into paying clients around the clock with integrated online scheduling, instant SMS notifications, and automated intake forms.",
    features: ["24/7 online calendar booking", "Instant SMS & email lead alerts", "Smart multi-step intake forms", "CRM & Zapier integration"]
  },
  {
    id: "speed-cloud",
    code: "04 // INFRASTRUCTURE",
    title: "Sub-Second Speed & Cloud Security",
    description: "Built on global edge networks ensuring page load times under 0.8 seconds. Ultra-fast speeds boost Google rankings and eliminate bounce rates.",
    features: ["Sub-800ms page load speeds", "Enterprise SSL & DDoS shield", "Global CDN edge deployment", "99.99% uptime guarantee"]
  },
  {
    id: "reputation-booster",
    code: "05 // REPUTATION",
    title: "Automated 5-Star Review Engine",
    description: "Automatically collect positive Google reviews from happy clients to build unshakeable trust and supercharge your local search algorithm rankings.",
    features: ["Automated SMS review requests", "Google Maps review sync", "Customer feedback filtering", "Trust badge embeds"]
  },
  {
    id: "growth-analytics",
    code: "06 // ANALYTICS",
    title: "Continuous Local Growth Analytics",
    description: "Stay ahead of competitors with transparent real-time performance dashboards tracking calls, form leads, map rankings, and organic growth.",
    features: ["Live lead & call tracking", "Monthly keyword performance", "Conversion rate optimization", "Dedicated strategy support"]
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
  label = "/Core Capabilities",
  title = "Engineering Local Market Domination",
  description = "Everything local businesses need to outshine competitors, capture high-intent leads, and turn local search traffic into predictable revenue.",
  services = DEFAULT_SERVICES,
  ariaLabel = "Services section"
}: ServicesGridProps) {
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
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="group relative flex flex-col justify-between p-8 rounded-[var(--radius-card)] bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,240,255,0.08)]"
            >
              <div>
                {/* Card Code & Badge */}
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="font-mono text-xs tracking-wider text-primary/80 uppercase">
                    {service.code}
                  </span>
                  {service.badge && (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-primary/10 text-primary border border-primary/20">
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

              {/* Feature Bullet List */}
              <div className="pt-6 border-t border-border/60">
                <ul className="space-y-2">
                  {service.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-center text-xs font-mono text-foreground/80">
                      <span className="text-primary font-bold mr-2">›</span>
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA banner below services */}
        <div className="mt-16 p-8 rounded-[var(--radius-card)] bg-gradient-to-r from-card via-muted to-card border border-primary/20 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="font-heading text-xl text-foreground font-bold mb-1">
              Need a custom high-tech setup for your business?
            </h4>
            <p className="font-sans text-sm text-muted-foreground">
              We build tailor-made digital growth engines designed for your specific local industry.
            </p>
          </div>
          <a
            href="#consultation"
            className="btn-primary shrink-0"
          >
            <span className="btn-label">Book Free Strategy Call</span>
          </a>
        </div>
      </div>
    </section>
  );
}
