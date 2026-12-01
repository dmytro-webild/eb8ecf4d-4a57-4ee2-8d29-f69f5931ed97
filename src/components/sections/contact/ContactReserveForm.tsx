import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Phone, Mail, Clock, ShieldCheck, ArrowRight, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import Media from "@/components/kit/Media";
import SnellenbergWordRise from "@/components/kit/SnellenbergWordRise";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FormLabels = { name?: string; email?: string; phone?: string; note?: string };

type ContactReserveFormProps = {
  label?: string;
  labels?: FormLabels;
  title?: string;
  description?: string;
  submitText?: string;
  successText?: string;
  details?: string[];
  imageSrc?: string;
  imageAlt?: string;
  stickerText?: string;
  ariaLabel?: string;
  className?: string;
};

const ease = [0.22, 1, 0.36, 1] as const;

const ContactReserveForm = ({
  label = "/Direct Action Studio",
  labels,
  title = "Schedule Your Free Strategy Audit & Web Consultation",
  description = "Ready to transform your online presence and dominate local search? Request your complimentary web & SEO audit below, and our team will get back to you in under 2 hours.",
  submitText = "Claim Free Audit & Strategy Call",
  successText = "Thank you! Your free audit request has been received. An Alice Web Design strategist will email your breakdown within 2 hours.",
  details,
  imageSrc = "https://storage.googleapis.com/webild/users/user_3Mi6FHcxmHglDbelvVWflZAJ9lW/uploaded-1796100611068-92wg67lq.png",
  imageAlt = "Alice Web Design strategy consultation and high-tech workspace",
  stickerText = "Alice Web Design · Fast 2-Hour Response",
  ariaLabel,
  className,
}: ContactReserveFormProps) => {
  const reduce = useReducedMotion();
  const form = useSiteForm();

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        {/* Left Column: Headline & Direct Contact Info */}
        <div className="flex flex-col lg:col-span-5">
          {label && (
            <p className="mb-3 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary">
              {label}
            </p>
          )}

          <SnellenbergWordRise
            tag="h2"
            text={title}
            className="text-balance text-[length:var(--text-h1)] font-bold tracking-tight text-foreground leading-[1.1]"
          />

          {description && (
            <p className="mt-4 text-balance text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}

          {/* Clean Contact Info Pills */}
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="tel:2029931781"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-mono text-foreground hover:border-primary/50 transition-colors"
            >
              <Phone className="size-3.5 text-primary shrink-0" />
              <span>(202) 993-1781</span>
            </a>
            <a
              href="mailto:hello@alicewebdesign.com"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-mono text-foreground hover:border-primary/50 transition-colors"
            >
              <Mail className="size-3.5 text-primary shrink-0" />
              <span>alicepricelevi@gmail.com</span>
            </a>
            <div className="inline-flex items-center gap-2 rounded-lg border border-primary/20 bg-primary/5 px-3.5 py-2 text-xs font-mono text-primary">
              <Clock className="size-3.5 shrink-0" />
              <span>Audit turn-around: &lt; 2 Hrs</span>
            </div>
          </div>

          {/* Clean Image Preview Card */}
          {imageSrc && (
            <div className="relative mt-8 overflow-hidden rounded-[var(--radius-image)] border border-border bg-card shadow-lg hidden sm:block">
              <Media
                src={imageSrc}
                alt={imageAlt}
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              {stickerText && (
                <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full border border-border/80 bg-background/90 px-3 py-1 text-xs font-mono text-foreground backdrop-blur-md">
                  <Sparkles className="size-3 text-primary animate-pulse" />
                  <span>{stickerText}</span>
                </div>
              )}
            </div>
          )}

          {details && details.length > 0 && (
            <div className="mt-6 flex flex-col gap-2 border-t border-border pt-4">
              {details.map((line, index) => (
                <p key={index} className="font-mono text-xs uppercase tracking-[var(--label-tracking)] text-muted-foreground flex items-center gap-2">
                  <ShieldCheck className="size-3.5 text-primary shrink-0" /> {line}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Clean, Streamlined Form */}
        <div className="lg:col-span-7">
          <motion.form
            onSubmit={form.onSubmit}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.6, ease }}
            className="rounded-[var(--radius-card)] bg-card p-6 sm:p-8 border border-border shadow-xl flex flex-col gap-5"
          >
            {form.honeypot}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5 min-w-0">
                <span className="font-mono text-xs uppercase tracking-[var(--label-tracking)] text-foreground/90 font-semibold">
                  {labels?.name ?? "Full Name"}*
                </span>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="e.g. Marcus Vance"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-[length:var(--text-body)] text-foreground outline-none transition-all placeholder:text-muted-foreground/50 focus:border-primary focus:ring-1 focus:ring-primary font-sans"
                />
              </label>

              <label className="flex flex-col gap-1.5 min-w-0">
                <span className="font-mono text-xs uppercase tracking-[var(--label-tracking)] text-foreground/90 font-semibold">
                  {labels?.email ?? "Business Email"}*
                </span>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="owner@yourcompany.com"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-[length:var(--text-body)] text-foreground outline-none transition-all placeholder:text-muted-foreground/50 focus:border-primary focus:ring-1 focus:ring-primary font-sans"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5 w-full">
              <span className="font-mono text-xs uppercase tracking-[var(--label-tracking)] text-foreground/90 font-semibold">
                {labels?.phone ?? "Phone Number"}*
              </span>
              <input
                name="phone"
                type="tel"
                required
                placeholder="(202) 993-1781"
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-[length:var(--text-body)] text-foreground outline-none transition-all placeholder:text-muted-foreground/50 focus:border-primary focus:ring-1 focus:ring-primary font-sans"
              />
            </label>

            <label className="flex flex-col gap-1.5 w-full">
              <span className="font-mono text-xs uppercase tracking-[var(--label-tracking)] text-foreground/90 font-semibold">
                {labels?.note ?? "Website URL & Primary Business Goal"}*
              </span>
              <textarea
                name="note"
                rows={3}
                required
                placeholder="e.g. www.vanceheating.com — looking to rank top 3 on Google Maps in Chicago."
                className="w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-[length:var(--text-body)] text-foreground outline-none transition-all placeholder:text-muted-foreground/50 focus:border-primary focus:ring-1 focus:ring-primary font-sans"
              />
            </label>

            <div className="flex flex-col gap-3 pt-2">
              <button
                type="submit"
                disabled={form.sending}
                className="btn-primary w-full py-3.5 text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 transition-transform active:scale-[0.99]"
              >
                {form.sending ? (
                  <>
                    <Loader2 className="size-4 animate-spin text-primary-foreground" />
                    <span>Sending Audit Request...</span>
                  </>
                ) : (
                  <>
                    <span>{submitText}</span>
                    <ArrowRight className="size-4" />
                  </>
                )}
              </button>

              {form.sent && (
                <div role="status" className="p-4 rounded-lg bg-primary/10 border border-primary/30 text-primary text-xs font-mono flex items-center gap-2.5 animate-in fade-in slide-in-from-top-1">
                  <CheckCircle2 className="size-4 shrink-0 text-primary" />
                  <span>{successText}</span>
                </div>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactReserveForm;
