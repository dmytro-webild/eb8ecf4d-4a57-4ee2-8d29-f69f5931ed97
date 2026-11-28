import { motion } from "motion/react";
import SnellenbergWordRise from "@/components/kit/SnellenbergWordRise";

export type PricingPlan = {
  id: string;
  name: string;
  tagline: string;
  price: string;
  period?: string;
  setupFee?: string;
  badge?: string;
  isPopular?: boolean;
  features: string[];
  ctaText: string;
  ctaHref: string;
};

const DEFAULT_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter Local",
    tagline: "Essential futuristic web presence for growing local businesses.",
    price: "$1,490",
    period: "one-time investment",
    setupFee: "or $149/mo maintenance",
    features: [
      "5-Page High-Speed Custom Website",
      "Google Business Profile Setup & Sync",
      "Sub-1s Mobile Speed Infrastructure",
      "Lead Capture & Contact Form",
      "SSL Security & Cloud CDN Hosting",
      "Standard 5-Day Delivery Guarantee"
    ],
    ctaText: "Choose Starter Plan",
    ctaHref: "#consultation"
  },
  {
    id: "growth",
    name: "Growth Engine",
    tagline: "High-converting web design & complete local search dominance.",
    price: "$2,890",
    period: "one-time investment",
    setupFee: "or $299/mo full growth suite",
    badge: "MOST POPULAR // HIGH ROI",
    isPopular: true,
    features: [
      "10-Page Futuristic Web Architecture",
      "Google Maps 3-Pack SEO Domination",
      "Automated 24/7 Calendar & SMS Booking",
      "Automated 5-Star Google Review Booster",
      "Sub-800ms Speed & Schema Markup",
      "Real-Time Lead & Call Tracking Dashboard",
      "Dedicated 24/7 Technical Support"
    ],
    ctaText: "Launch Growth Engine",
    ctaHref: "#consultation"
  },
  {
    id: "dominator",
    name: "Market Dominator",
    tagline: "Comprehensive web & SEO ecosystem for multi-location & top local leaders.",
    price: "$4,990",
    period: "one-time investment",
    setupFee: "or $499/mo full scale suite",
    features: [
      "Unlimited Geo-Targeted Service Pages",
      "Multi-Location Google Maps Dominance",
      "AI Smart Lead Qualification & SMS Bot",
      "Automated Competitor Rank Tracking",
      "Monthly Conversion & Keyword Strategy",
      "VIP Concierge 1-Hour Change Requests"
    ],
    ctaText: "Dominate Your Market",
    ctaHref: "#consultation"
  }
];

type PricingCardsProps = {
  label?: string;
  title?: string;
  description?: string;
  plans?: PricingPlan[];
  ariaLabel?: string;
};

export default function PricingCards({
  label = "/Transparent Pricing",
  title = "Predictable Investment for 5x Local Growth",
  description = "No hidden fees, no lock-in contracts. Transparent pricing packages designed to generate measurable revenue and top local search placement.",
  plans = DEFAULT_PLANS,
  ariaLabel = "Pricing section"
}: PricingCardsProps) {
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

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative flex flex-col justify-between p-8 rounded-[var(--radius-card)] bg-card border transition-all duration-300 ${
                plan.isPopular
                  ? "border-primary shadow-[0_0_40px_rgba(0,240,255,0.15)] ring-1 ring-primary/40 bg-card/90"
                  : "border-border hover:border-primary/40"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-widest bg-primary text-primary-foreground shadow-md">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div>
                {/* Plan Title & Tagline */}
                <h3 className="font-heading text-2xl text-foreground font-bold mb-2">
                  {plan.name}
                </h3>
                <p className="font-sans text-xs text-muted-foreground mb-6 min-h-[32px]">
                  {plan.tagline}
                </p>

                {/* Price Display */}
                <div className="mb-6 p-4 rounded-lg bg-background/60 border border-border/80">
                  <div className="flex items-baseline gap-2">
                    <span className="font-heading text-4xl text-foreground font-bold tracking-tight">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="font-mono text-xs text-muted-foreground">
                        / {plan.period}
                      </span>
                    )}
                  </div>
                  {plan.setupFee && (
                    <p className="font-mono text-[11px] text-primary/90 mt-1">
                      {plan.setupFee}
                    </p>
                  )}
                </div>

                {/* Features list */}
                <div className="space-y-3 mb-8">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">
                    Included Capabilities:
                  </p>
                  <ul className="space-y-2.5">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start text-xs font-sans text-foreground/90">
                        <span className="text-primary font-bold mr-2 text-sm leading-none">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action CTA */}
              <div>
                <a
                  href={plan.ctaHref}
                  className={`w-full ${plan.isPopular ? "btn-primary" : "btn-secondary"} text-center justify-center`}
                >
                  <span className="btn-label">{plan.ctaText}</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Guarantee Banner */}
        <div className="mt-12 text-center">
          <p className="font-mono text-xs text-muted-foreground">
            ⚡ All plans come with our <span className="text-primary font-bold">100% Satisfaction & Speed Guarantee</span>. Need custom enterprise billing? <a href="#consultation" className="underline hover:text-primary">Talk to our team</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
