import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Phone, Mail, Clock, ShieldCheck, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import SnellenbergWordRise from "@/components/kit/SnellenbergWordRise";
import ToastedSticker from "@/components/kit/ToastedSticker";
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
  stickerText = "Alice Web Design · Growth Audit",
  ariaLabel,
  className,
}: ContactReserveFormProps) => {
  const reduce = useReducedMotion();
  const photoRef = useRef<HTMLDivElement>(null);
  const form = useSiteForm();
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ["start end", "center center"] });
  const clipPath = useTransform(scrollYProgress, [0, 1], ["inset(12% 10% 12% 10%)", "inset(0% 0% 0% 0%)"]);

  const fields = [
    { name: "name", label: `${labels?.name ?? "Your Full Name"}*`, type: "text", placeholder: "e.g. Marcus Vance", required: true, wide: false },
    { name: "email", label: `${labels?.email ?? "Business Email"}*`, type: "email", placeholder: "owner@yourcompany.com", required: true, wide: false },
    { name: "phone", label: `${labels?.phone ?? "Phone Number"}*`, type: "tel", placeholder: "(202) 993-1781", required: true, wide: false },
    { name: "service", label: "Package / Service Goal", type: "text", placeholder: "e.g. Growth Engine / Local SEO", required: false, wide: false },
  ];

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-[clamp(2.5rem,5vw,5rem)] lg:grid-cols-2 lg:items-stretch">
        <div className="flex flex-col">
          {label && (
            <p className="mb-4 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary">
              {label}
            </p>
          )}
          <SnellenbergWordRise tag="h2" text={title} className="text-balance text-[length:var(--text-h1)] font-bold tracking-tight text-foreground" />
          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.9, ease, delay: 0.15 }}
              className="mt-4 max-w-[32em] text-balance text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed"
            >
              {description}
            </motion.p>
          )}

          {/* Quick Direct Contact Badges */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="tel:2029931781"
              className="btn-secondary py-2 px-4 text-xs font-mono uppercase flex items-center gap-2 border-primary/30 text-primary hover:bg-primary/10 transition-colors"
            >
              <Phone className="size-3.5" /> Call (202) 993-1781
            </a>
            <a
              href="mailto:hello@alicewebdesign.com"
              className="btn-secondary py-2 px-4 text-xs font-mono uppercase flex items-center gap-2 text-foreground/90 hover:border-primary/50"
            >
              <Mail className="size-3.5 text-primary" /> hello@alicewebdesign.com
            </a>
            <span className="px-3 py-1 rounded-full text-xs font-mono text-muted-foreground bg-card border border-border flex items-center gap-1.5">
              <Clock className="size-3 text-primary animate-pulse" /> SLA: &lt; 2 Hours
            </span>
          </div>

          {/* Form */}
          <motion.form
            onSubmit={form.onSubmit}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.9, ease, delay: 0.25 }}
            className="mt-8 grid grid-cols-2 gap-x-[var(--gap)] gap-y-5 p-6 rounded-[var(--radius-card)] bg-card border border-border/80 shadow-[0_0_30px_rgba(0,0,0,0.3)]"
          >
            {form.honeypot}
            {fields.map((field) => (
              <label key={field.name} className={cn("flex min-w-0 flex-col gap-2", field.wide ? "col-span-2" : "col-span-2 sm:col-span-1")}>
                <p className="font-mono text-xs uppercase tracking-[var(--label-tracking)] text-foreground/90 font-semibold">{field.label}</p>
                <input
                  name={field.name}
                  type={field.type}
                  required={field.required}
                  placeholder={field.placeholder}
                  className="w-full min-w-0 rounded-lg border border-border bg-background/80 px-4 py-3 text-[length:var(--text-body)] text-foreground outline-none transition-all placeholder:text-muted-foreground/60 focus:border-primary focus:ring-1 focus:ring-primary/50 font-sans"
                />
              </label>
            ))}
            <label className="col-span-2 flex flex-col gap-2">
              <p className="font-mono text-xs uppercase tracking-[var(--label-tracking)] text-foreground/90 font-semibold">
                {labels?.note ?? "Your Website URL, City & Business Goals*"}
              </p>
              <textarea
                name="note"
                rows={3}
                required
                placeholder="e.g. www.mycompany.com in Chicago, IL — looking to improve local Google search visibility and convert more leads."
                className="w-full resize-none rounded-lg border border-border bg-background/80 px-4 py-3 text-[length:var(--text-body)] text-foreground outline-none transition-all placeholder:text-muted-foreground/60 focus:border-primary focus:ring-1 focus:ring-primary/50 font-sans"
              />
            </label>
            <div className="col-span-2 flex flex-col gap-3 pt-2">
              <button
                type="submit"
                disabled={form.sending}
                className="btn-primary w-full py-4 text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(0,240,255,0.4)] transition-all cursor-pointer disabled:opacity-75"
              >
                {form.sending ? (
                  <>
                    <Loader2 className="size-4 animate-spin text-primary-foreground" />
                    <span className="btn-label">Sending Request...</span>
                  </>
                ) : (
                  <>
                    <span className="btn-label">{submitText}</span>
                    <ArrowRight className="size-4" />
                  </>
                )}
              </button>
              {form.sent && (
                <div role="status" className="p-4 rounded-lg bg-primary/10 border border-primary/30 text-primary text-xs font-mono flex items-center gap-2.5 animate-in fade-in slide-in-from-top-1">
                  <CheckCircle2 className="size-4 shrink-0" />
                  <span>{successText}</span>
                </div>
              )}
            </div>
          </motion.form>

          {details && details.length > 0 && (
            <div className="mt-8 flex flex-col gap-1.5 border-t border-border pt-5">
              {details.map((line, index) => (
                <p key={index} className="font-mono text-xs uppercase tracking-[var(--label-tracking)] text-muted-foreground flex items-center gap-2">
                  <ShieldCheck className="size-3.5 text-primary shrink-0" /> {line}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Right side Image & Sticker */}
        <div ref={photoRef} className="relative min-h-[26rem] lg:min-h-[36rem]">
          <motion.div style={{ clipPath: reduce ? undefined : clipPath }} className="absolute inset-0">
            <ImageScrollParallax imageSrc={imageSrc} imageAlt={imageAlt} strength={0.18} className="aspect-auto size-full rounded-[var(--radius-image)] border border-border" />
          </motion.div>
          <ToastedSticker text={stickerText} glyph="sparkles" className="absolute -left-4 -top-6 size-24 lg:-left-10 lg:size-32" />
        </div>
      </div>
    </section>
  );
};

export default ContactReserveForm;
