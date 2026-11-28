import { motion } from "motion/react";
import { Check, ArrowRight, ShieldCheck, Zap } from "lucide-react";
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
    tagline: "Essential futuristic web presence built for high conversion & local trust.",
    price: "$1,490",
    period: "one-time flat investment",
    setupFee: "Includes 1 year free high-speed hosting",
    features: [
      "5-Page High-Speed Custom Website",
      "Google Business Profile Setup & Sync",
      "Sub-800ms Mobile Speed Infrastructure",
      "Lead Capture Form & Instant Email Alert",
      "SSL Security Shield & Cloud CDN",
      "Standard 5-Day Delivery Guarantee"
    ],
    ctaText: "Select Starter Plan",
    ctaHref: "#consultation"
  },
  {
    id: "growth",
    name: "Growth Engine",
    tagline: "High-converting web design & complete Google Local 3-Pack rank dominance.",
    price: "$2,890",
    period: "one-time flat investment",
    setupFee: "Most popular choice for local growth",
    badge: "RECOMMENDED // BEST VALUE",
    isPopular: true,
    features: [
      "10-Page Futuristic Web Architecture",
      "Google Maps 3-Pack SEO Domination",
      "Automated 24/7 Calendar & SMS Lead Booking",
      "Automated 5-Star Google Review Booster",
      "Sub-800ms Speed & Schema Markup",
      "Real-Time Lead & Call Tracking Dashboard",
      "Dedicated 24/7 VIP Technical Support"
    ],
    ctaText: "Launch Growth Engine",
    ctaHref: "#consultation"
  },
  {
    id: "dominator",
    name: "Market Dominator",
    tagline: "Comprehensive web & SEO ecosystem for multi-location & top market leaders.",
    price: "$4,990",
    period: "one-time flat investment",
    setupFee: "Complete digital market takeover",
    features: [
      "Unlimited Geo-Targeted Service Pages",
      "Multi-City Google Maps 3-Pack Dominance",
      "AI Lead Qualification & Automated SMS Bot",
      "Automated Competitor Rank Tracking Matrix",
      "Monthly Conversion Rate Optimization",
      "VIP Concierge 1-Hour Change Requests"
    ],
    ctaText: "Claim Market Dominator",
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
  label = "/Simple Transparent Pricing",
  title = "Predictable Investment for 5x Local Growth",
  description = "No hidden fees, no lock-in contracts, and no surprise charges. Simple upfront flat-rate pricing engineered to generate top local search placement and high lead conversion.",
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

          {/* Simple pricing badges */}
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-3 p-2 rounded-full bg-card border border-border">
            <span className="px-3.5 py-1 rounded-full text-xs font-mono text-primary bg-primary/10 border border-primary/20 flex items-center gap-1.5 font-semibold">
              <ShieldCheck className="size-3.5" /> 100% Upfront Pricing
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-mono text-foreground/80 flex items-center gap-1.5">
              <Zap className="size-3.5 text-primary" /> Zero Contract Lock-In
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-mono text-foreground/80 flex items-center gap-1.5">
              <Check className="size-3.5 text-primary" /> 5-Day Delivery Guarantee
            </span>
          </div>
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
                  ? "border-primary shadow-[0_0_40px_rgba(0,240,255,0.2)] ring-1 ring-primary/50 bg-card/95"
                  : "border-border/80 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(0,240,255,0.08)]"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                  <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-widest bg-primary text-primary-foreground shadow-[0_0_20px_rgba(0,240,255,0.6)]">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div>
                {/* Plan Title & Tagline */}
                <div className="mb-4">
                  <h3 className="font-heading text-2xl text-foreground font-bold mb-2">
                    {plan.name}
                  </h3>
                  <p className="font-sans text-xs text-muted-foreground min-h-[32px] leading-relaxed">
                    {plan.tagline}
                  </p>
                </div>

                {/* Price Display */}
                <div className="mb-6 p-5 rounded-xl bg-background/80 border border-border/80">
                  <div className="flex items-baseline gap-2">
                    <span className="font-heading text-4xl text-foreground font-extrabold tracking-tight">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="font-mono text-xs text-muted-foreground">
                        / {plan.period}
                      </span>
                    )}
                  </div>
                  {plan.setupFee && (
                    <p className="font-mono text-[11px] text-primary font-medium mt-1.5 flex items-center gap-1">
                      <span className="size-1.5 rounded-full bg-primary" /> {plan.setupFee}
                    </p>
                  )}
                </div>

                {/* Features list */}
                <div className="space-y-3 mb-8">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground font-bold">
                    Included Capabilities:
                  </p>
                  <ul className="space-y-3">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start text-xs font-sans text-foreground/90">
                        <Check className="size-4 text-primary shrink-0 mr-2 mt-0.5" />
                        <span className="leading-tight">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action CTA */}
              <div className="pt-4">
                <a
                  href={plan.ctaHref}
                  className={`w-full ${
                    plan.isPopular ? "btn-primary shadow-[0_0_25px_rgba(0,240,255,0.4)]" : "btn-secondary"
                  } text-center justify-center flex items-center gap-2 py-3`}
                >
                  <span className="btn-label font-bold uppercase tracking-wider">{plan.ctaText}</span>
                  <ArrowRight className="size-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Guarantee Banner */}
        <div className="mt-12 p-6 rounded-[var(--radius-card)] bg-tint-1/50 border border-border/80 text-center flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="size-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary shrink-0">
              <ShieldCheck className="size-5" />
            </div>
            <div>
              <p className="font-heading text-sm text-foreground font-bold">
                100% Risk-Free Guarantee
              </p>
              <p className="font-sans text-xs text-muted-foreground">
                If your site doesn't pass Google PageSpeed indexation benchmarks, we work for free until it does.
              </p>
            </div>
          </div>
          <a
            href="#consultation"
            className="btn-secondary text-xs shrink-0 font-mono uppercase tracking-wider"
          >
            <span className="btn-label">Questions? Speak With A Strategist</span>
          </a>
        </div>
      </div>
    </section>
  );
}
