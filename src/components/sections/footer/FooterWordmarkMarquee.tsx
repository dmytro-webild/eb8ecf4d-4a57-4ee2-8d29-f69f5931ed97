import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ToastedSticker from "@/components/kit/ToastedSticker";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterLink = { label: string; href?: string };
type FooterColumn = { title: string; items: FooterLink[] };

type FooterWordmarkMarqueeProps = {
  wordmark?: string;
  stickerText?: string;
  newsletterTitle?: string;
  newsletterSubtitle?: string;
  emailLabel?: string;
  emailPlaceholder?: string;
  submitText?: string;
  successText?: string;
  imageSrc?: string;
  imageAlt?: string;
  caption?: string;
  columns?: FooterColumn[];
  copyright?: string;
  credit?: string;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_COLUMNS: FooterColumn[] = [
  { title: "Address", items: [{ label: "1824 West Division St, Chicago" }, { label: "Directions", href: "#" }] },
  { title: "Hours", items: [{ label: "8 AM to 4 PM" }, { label: "Every day of the week" }] },
  { title: "Contact", items: [{ label: "+1 773 555 0192", href: "tel:+17735550192" }, { label: "hello@crumbandbutter.com", href: "mailto:hello@crumbandbutter.com" }] },
  { title: "Socials", items: [{ label: "Instagram", href: "#" }, { label: "TikTok", href: "#" }, { label: "Facebook", href: "#" }] },
  { title: "Pages", items: [{ label: "Menu", href: "#" }, { label: "Events", href: "#" }, { label: "Workshops", href: "#" }, { label: "Reserve a table", href: "#" }] },
];

const FooterWordmarkMarquee = ({
  wordmark = "Crumb & Butter",
  stickerText = "come say hi",
  newsletterTitle = "Newsletter",
  newsletterSubtitle,
  emailLabel = "Email*",
  emailPlaceholder = "you@email.com",
  submitText = "Submit",
  successText = "You are on the list",
  imageSrc = "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=1200",
  imageAlt = "Green bowl with soft eggs",
  caption = "/Your next bite is here",
  columns = DEFAULT_COLUMNS,
  copyright = "All rights reserved",
  credit = "Made with Webild",
  ariaLabel = "Footer",
  className,
}: FooterWordmarkMarqueeProps) => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const form = useSiteForm();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);

  return (
    <footer ref={ref} aria-label={ariaLabel} className={cn("relative overflow-x-clip bg-background pb-8 pt-[var(--section-space)] text-foreground", className)}>
      <p className="sr-only">{wordmark}</p>
      <div aria-hidden="true" className="overflow-hidden">
        <motion.div style={{ x: reduce ? 0 : x }} className="flex w-max items-center">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center">
              <p className="whitespace-nowrap px-[clamp(1rem,2vw,2rem)] text-[length:var(--text-display)] leading-[1.1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)]">
                {wordmark}
              </p>
              <ToastedSticker text={stickerText} glyph="star" delay={i * 0.05} className="size-[clamp(5rem,10vw,9.5rem)] shrink-0" />
            </div>
          ))}
        </motion.div>
      </div>
      <div className="mx-auto mt-[clamp(3rem,6vw,5.5rem)] grid w-[var(--container)] grid-cols-1 gap-[clamp(2.5rem,4vw,4rem)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.8fr)]">
        <div className="flex flex-col justify-between rounded-[var(--radius)] border border-border/80 bg-card/60 p-6 sm:p-8 backdrop-blur-sm shadow-sm">
          <div>
            <span className="inline-block font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent mb-2">
              / Monthly Playbook
            </span>
            <h2 className="text-[length:var(--text-h3)] leading-tight font-heading text-foreground">
              {newsletterTitle}
            </h2>
            {newsletterSubtitle && (
              <p className="mt-2 text-sm text-muted-foreground">
                {newsletterSubtitle}
              </p>
            )}

            <form onSubmit={form.onSubmit} className="mt-6 flex flex-col gap-3">
              {form.honeypot}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="newsletter-email" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  {emailLabel}
                </label>
                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <input
                    id="newsletter-email"
                    type="email"
                    name="email"
                    required
                    placeholder={emailPlaceholder}
                    className="w-full rounded-[var(--radius)] border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground"
                  />
                  <button
                    type="submit"
                    disabled={form.sending || form.sent}
                    className="btn-primary shrink-0 justify-center min-h-[44px]"
                  >
                    <span className="btn-label font-mono text-xs uppercase tracking-[var(--label-tracking)]">
                      {form.sending ? "Sending..." : form.sent ? "Subscribed!" : submitText}
                    </span>
                  </button>
                </div>
              </div>
            </form>

            {form.sent ? (
              <p role="status" className="mt-3 font-mono text-xs text-emerald-500">
                ✓ {successText}
              </p>
            ) : form.failed ? (
              <p role="status" className="mt-3 font-mono text-xs text-destructive">
                {form.error || "Failed to subscribe. Please try again."}
              </p>
            ) : (
              <p className="mt-3 font-mono text-[11px] text-muted-foreground opacity-80">
                Zero spam. High-impact local growth insights only.
              </p>
            )}
          </div>

          {imageSrc && (
            <div className="mt-6 overflow-hidden rounded-[var(--radius-image)] border border-border/50">
              <img
                src={imageSrc}
                alt={imageAlt}
                className="h-28 w-full object-cover opacity-90 transition-opacity hover:opacity-100"
              />
              {caption && (
                <div className="bg-background/80 px-3 py-2 font-mono text-[11px] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  {caption}
                </div>
              )}
            </div>
          )}
        </div>
        <div className="grid grid-cols-2 gap-x-[var(--gap)] gap-y-[clamp(2.5rem,4vw,3.5rem)] sm:grid-cols-3">
          {columns.map((column, index) => (
            <div key={index} className="flex min-w-0 flex-col gap-5">
              <h3 className="text-[length:var(--text-h3)]">{column.title}</h3>
              <ul className="flex flex-col gap-2.5">
                {column.items.map((item, i) => (
                  <li key={i}>
                    {item.href ? (
                      <a href={item.href} className="group inline-flex items-center gap-1 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] [overflow-wrap:anywhere] hover:opacity-70">
                        <p className="min-w-0">{item.label}</p>
                        <ArrowUpRight aria-hidden="true" className="size-[1em] shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    ) : (
                      <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] [overflow-wrap:anywhere]">{item.label}</p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-[clamp(3rem,6vw,5rem)] flex w-[var(--container)] flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
        <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] opacity-70">{copyright}</p>
        <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] opacity-70">{credit}</p>
      </div>
    </footer>
  );
};

export default FooterWordmarkMarquee;
