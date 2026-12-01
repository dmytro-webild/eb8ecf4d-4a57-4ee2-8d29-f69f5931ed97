import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Quote, CheckCircle2, ChevronLeft, ChevronRight, TrendingUp, Award, ShieldCheck, Building2 } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import SnellenbergWordRise from "@/components/kit/SnellenbergWordRise";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Testimonial = {
  name: string;
  caption?: string;
  quote?: string;
  result?: string;
  industry?: string;
  rating?: number;
  imageSrc?: string;
  videoSrc?: string;
  imageAlt?: string;
};

type TestimonialVideoCoverflowProps = {
  label?: string;
  title?: string;
  items?: Testimonial[];
  interval?: number;
  angle?: number;
  ariaLabel?: string;
  className?: string;
};

const defaultItems: Testimonial[] = [
  {
    name: "Marcus Vance",
    caption: "Owner, Vance Heating & Air",
    quote: "Alice Web Design redesigned our site with a sleek high-tech look and got us into the Google Local 3-Pack within 6 weeks. Our emergency service calls doubled!",
    result: "Emergency Calls Doubled in 6 Weeks",
    industry: "HVAC & Climate Services",
    rating: 5,
  },
  {
    name: "Dr. Elena Rostova",
    caption: "Lead Dentist, Apex Dental Clinic",
    quote: "The automated online booking and clean futuristic layout completely transformed patient onboarding. We get 25+ new patient bookings per week directly from search.",
    result: "25+ New Patient Bookings / Week",
    industry: "Medical & Dental Practice",
    rating: 5,
  },
  {
    name: "Jason Thorne",
    caption: "Managing Partner, Thorne Legal",
    quote: "Our previous site looked stuck in 2010. Alice Web Design delivered a confident, high-tech site that commands authority. Local consultations are up 180%.",
    result: "+180% Local Consultations",
    industry: "Legal & Professional Services",
    rating: 5,
  },
  {
    name: "Samantha Reed",
    caption: "Founder, Premier Auto Spa",
    quote: "The sub-second speed and instant SMS lead routing mean we capture customers before our competitors even return their calls. Best investment we've made.",
    result: "Sub-Second Lead Routing",
    industry: "Automotive & Detailing",
    rating: 5,
  },
  {
    name: "David Chen",
    caption: "Director, Apex Roofing & Solar",
    quote: "Transparent pricing, zero technical headaches, and real revenue results. If you want your local business to dominate online search, hire Alice Web Design.",
    result: "Top Search Rank Dominance",
    industry: "Roofing & Renewable Energy",
    rating: 5,
  },
];

function getInitials(name: string): string {
  if (!name) return "client";
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export default function TestimonialVideoCoverflow({
  label = "/ Client Success Stories",
  title = "What local business leaders say about Alice Web Design",
  items = defaultItems,
  interval = 7,
  ariaLabel = "Client Testimonials",
  className,
}: TestimonialVideoCoverflowProps) {
  const list = items.length > 0 ? items : defaultItems;
  const count = list.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Auto switch reviews
  useEffect(() => {
    if (isPaused || count <= 1 || interval <= 0) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, interval * 1000);

    return () => clearInterval(timer);
  }, [isPaused, count, interval]);

  const activeTestimonial = list[activeIndex] || list[0];
  const initials = getInitials(activeTestimonial.name);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % count);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className={cn("relative py-[var(--section-space)] px-[var(--gutter)] bg-background text-foreground overflow-hidden", className)}
    >
      {/* Background Decorative Accent */}
      <div className="pointer-events-none absolute inset-0 opacity-30 flex items-center justify-center overflow-hidden">
        <div className="w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-[var(--max-w)]">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center mb-12">
          {label && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary mb-3"
            >
              {label}
            </motion.p>
          )}

          {title && (
            <h2 className="font-heading text-[length:var(--text-h1)] text-foreground font-bold tracking-tight text-balance mb-6">
              <SnellenbergWordRise text={title} />
            </h2>
          )}

          {/* Overall Trust & Rating Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="inline-flex flex-wrap items-center justify-center gap-3 md:gap-6 px-5 py-2.5 rounded-full bg-card/80 border border-border backdrop-blur-sm shadow-xs"
          >
            <div className="flex items-center gap-1.5 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
              ))}
              <span className="font-mono text-xs font-bold text-foreground ml-1">5.0 / 5.0 Rating</span>
            </div>

            <div className="hidden sm:block h-3.5 w-px bg-border" />

            <div className="flex items-center gap-1.5 text-primary">
              <ShieldCheck className="w-4 h-4" />
              <span className="font-sans text-xs font-medium text-foreground">100% Verified Local Reviews</span>
            </div>

            <div className="hidden sm:block h-3.5 w-px bg-border" />

            <div className="flex items-center gap-1.5 text-primary">
              <Award className="w-4 h-4" />
              <span className="font-sans text-xs font-medium text-foreground">Google Local 3-Pack Verified</span>
            </div>
          </motion.div>
        </div>

        {/* Featured Review Spotlight */}
        <div className="mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="relative rounded-[var(--radius-card)] bg-card border border-border p-6 sm:p-10 md:p-12 shadow-lg overflow-hidden"
            >
              {/* Quote Background Watermark */}
              <Quote className="absolute -top-4 -right-4 w-40 h-40 text-primary/5 pointer-events-none rotate-180" />

              <div className="relative z-10 flex flex-col gap-6 md:gap-8">
                {/* Meta Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-border/60">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full font-mono text-xs font-semibold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5" />
                      {activeTestimonial.industry || "Local Business"}
                    </span>
                    <span className="px-3 py-1 rounded-full font-mono text-xs font-medium bg-secondary text-secondary-foreground flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                      Verified Owner
                    </span>
                  </div>

                  {/* 5-Star Rating */}
                  <div className="flex items-center gap-1">
                    {[...Array(activeTestimonial.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                </div>

                {/* Quote Text */}
                <blockquote className="text-foreground font-heading text-[length:var(--text-h3)] sm:text-2xl md:text-3xl leading-relaxed italic">
                  "{activeTestimonial.quote}"
                </blockquote>

                {/* Impact Result Tag & Author Info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-border/60">
                  {/* Author Meta */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground font-mono font-bold text-base flex items-center justify-center shrink-0 shadow-xs border border-primary/20">
                      {initials}
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-foreground text-[length:var(--text-body-lg)] leading-snug">
                        {activeTestimonial.name}
                      </h4>
                      {activeTestimonial.caption && (
                        <p className="font-mono text-[length:var(--text-small)] text-muted-foreground uppercase tracking-wider">
                          {activeTestimonial.caption}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Result Metric Tag */}
                  {activeTestimonial.result && (
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 border border-primary/20 text-primary font-mono text-xs font-bold sm:self-center">
                      <TrendingUp className="w-4 h-4 shrink-0 text-primary" />
                      <span>RESULT: {activeTestimonial.result}</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider Controls */}
          <div className="mt-6 flex items-center justify-between gap-4">
            {/* Progress Dots */}
            <div className="flex items-center gap-2">
              {list.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to review ${idx + 1} from ${item.name}`}
                  className={cn(
                    "h-2.5 rounded-full transition-all duration-300 cursor-pointer",
                    idx === activeIndex
                      ? "w-8 bg-primary"
                      : "w-2.5 bg-border hover:bg-muted-foreground/40"
                  )}
                />
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous review"
                className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:bg-muted hover:border-primary/40 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next review"
                className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:bg-muted hover:border-primary/40 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {list.map((item, idx) => {
            const isActive = idx === activeIndex;
            const itemInitials = getInitials(item.name);
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * idx }}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "p-5 rounded-[var(--radius-card)] bg-card border cursor-pointer transition-all duration-300 flex flex-col justify-between gap-4",
                  isActive
                    ? "border-primary ring-1 ring-primary/50 shadow-md translate-y-[-2px]"
                    : "border-border hover:border-primary/40 hover:shadow-xs"
                )}
              >
                <div className="flex flex-col gap-3">
                  {/* Top rating & verified */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {[...Array(item.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      ))}
                    </div>
                    {item.industry && (
                      <span className="font-mono text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-secondary text-secondary-foreground">
                        {item.industry}
                      </span>
                    )}
                  </div>

                  {/* Quote Excerpt */}
                  <p className="font-sans text-xs sm:text-sm text-foreground/90 line-clamp-3 italic leading-relaxed">
                    "{item.quote}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-3 pt-3 border-t border-border/50">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary font-mono font-bold text-xs flex items-center justify-center shrink-0 border border-primary/20">
                    {itemInitials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h5 className="font-sans font-bold text-xs text-foreground truncate">
                      {item.name}
                    </h5>
                    {item.caption && (
                      <p className="font-mono text-[10px] text-muted-foreground truncate">
                        {item.caption}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
