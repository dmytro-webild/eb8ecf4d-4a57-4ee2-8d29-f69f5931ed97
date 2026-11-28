import HeroWordmarkWindow from "@/components/sections/hero/HeroWordmarkWindow";
import AboutScatteredPolaroids from "@/components/sections/about/AboutScatteredPolaroids";
import ServicesGrid from "@/components/sections/services/ServicesGrid";
import PricingCards from "@/components/sections/pricing/PricingCards";
import MetricsStickerBand from "@/components/sections/metrics/MetricsStickerBand";
import TestimonialVideoCoverflow from "@/components/sections/testimonial/TestimonialVideoCoverflow";
import FaqSlashList from "@/components/sections/faq/FaqSlashList";
import ContactReserveForm from "@/components/sections/contact/ContactReserveForm";
import LoaderPanelFlick from "@/components/loaders/LoaderPanelFlick";

export default function HomePage() {
  return (
    <>
      <LoaderPanelFlick
        images={[
          "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&w=1200",
          "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&w=1200",
          "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&w=1200",
          "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&w=1200",
          "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&w=1200"
        ]}
        label="/Alice Web Design"
        caption="/Futuristic Web Design & Local Search Domination"
      />

      {/* Hero Section */}
      <div id="hero" data-webild-section="HeroWordmarkWindow" data-webild-section-id="HeroWordmarkWindow-1" data-section="hero" data-scene>
        <HeroWordmarkWindow
          title="Alice Web Design"
          description="Sleek, futuristic web design and local SEO engineered to help local businesses get found on Google, capture 3x more qualified leads, and dominate their local market."
          imageSrc="https://images.pexels.com/photos/39205065/pexels-photo-39205065.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Modern aesthetic web design studio team collaborating on website projects"
          leftLabel="/Next-Gen Web Engineering"
          rightLabel="/Get Found Online"
          primaryButton={{
            text: "Free Strategy Audit",
            href: "#consultation"
          }}
          secondaryButton={{
            text: "(800) 555-ALICE",
            href: "tel:8005552542"
          }}
          marquee={[
            "High-Converting Web Design",
            "Google Local 3-Pack SEO",
            "Sub-800ms Load Speed",
            "24/7 Automated Lead Capture",
            "Next-Gen Digital Architecture"
          ]}
          introDelay={3}
          handoff
        />
      </div>

      {/* Services Section */}
      <div id="services" data-webild-section="ServicesGrid" data-webild-section-id="ServicesGrid-1" data-section="services">
        <ServicesGrid
          label="/Core Capabilities"
          title="Engineering Local Market Domination"
          description="Everything local service businesses need to outshine competitors, capture high-intent leads, and turn local Google search traffic into predictable revenue."
        />
      </div>

      {/* Why Us / Process Section */}
      <div id="about" data-webild-section="AboutScatteredPolaroids" data-webild-section-id="AboutScatteredPolaroids-1" data-section="about">
        <AboutScatteredPolaroids
          label="/Our High-Tech Process"
          title="How we transform local business visibility into 3x lead volume"
          items={[
            {
              imageSrc: "https://images.pexels.com/photos/7698812/pexels-photo-7698812.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&_wi=1",
              imageAlt: "Digital SEO audit and keyword strategy mapping",
              caption: "1. Local Search Matrix & Competitor Audit",
              sticker: "Search Matrix"
            },
            {
              imageSrc: "https://images.pexels.com/photos/36747234/pexels-photo-36747234.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Futuristic website UI design and conversion architecture",
              caption: "2. High-Tech Web UI & Conversion Architecture",
              sticker: "Futuristic Design"
            },
            {
              imageSrc: "https://images.pexels.com/photos/16129724/pexels-photo-16129724.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&_wi=1",
              imageAlt: "Sub-second speed optimization and cloud engineering",
              caption: "3. Sub-800ms Speed Engine & Mobile Optimization"
            },
            {
              imageSrc: "https://images.pexels.com/photos/36733315/pexels-photo-36733315.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&_wi=1",
              imageAlt: "Automated booking integration and SMS lead routing",
              caption: "4. Automated 24/7 Lead & Booking Engines",
              sticker: "Automated Leads"
            },
            {
              imageSrc: "https://images.pexels.com/photos/9182457/pexels-photo-9182457.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&_wi=1",
              imageAlt: "Google Maps rank domination and client growth dashboard",
              caption: "5. Google Maps 3-Pack Rank Domination"
            }
          ]}
        />
      </div>

      {/* Pricing Section */}
      <div id="pricing" data-webild-section="PricingCards" data-webild-section-id="PricingCards-1" data-section="pricing">
        <PricingCards
          label="/Transparent Pricing"
          title="Predictable Investment Built for Local ROI"
          description="Clear, upfront packages with no hidden fees or lock-in contracts. Every plan is engineered to deliver high conversion rates and local search placement."
        />
      </div>

      {/* Metrics / Impact Band */}
      <div id="metrics-sticker-band" data-webild-section="MetricsStickerBand" data-webild-section-id="MetricsStickerBand-1" data-section="metrics-sticker-band">
        <MetricsStickerBand
          label="/Proven Local Growth"
          title="Engineered performance metrics for our local partners"
          sticker="Sub-0.8s Load Speed"
          plainLabels
          maskReveal
          ariaLabel="Performance metrics and growth statistics for Alice Web Design"
          items={[
            {
              value: 310,
              suffix: "%",
              label: "Average increase in Google Maps search visibility",
              imageSrc: "https://images.pexels.com/photos/7698812/pexels-photo-7698812.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&_wi=2",
              imageAlt: "High growth analytics chart"
            },
            {
              value: "0.8s",
              label: "Average mobile page load speed (blazing fast)",
              imageSrc: "https://images.pexels.com/photos/16129724/pexels-photo-16129724.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&_wi=2",
              imageAlt: "Ultra-fast website code performance"
            },
            {
              value: 4.2,
              suffix: "x",
              label: "Boost in monthly appointment & quote requests",
              imageSrc: "https://images.pexels.com/photos/36733315/pexels-photo-36733315.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&_wi=2",
              imageAlt: "Local business leads generated"
            },
            {
              value: "99.8%",
              label: "Client retention rate across local service sectors",
              imageSrc: "https://images.pexels.com/photos/9182457/pexels-photo-9182457.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&_wi=2",
              imageAlt: "Long term client partnership"
            }
          ]}
        />
      </div>

      {/* Testimonials Coverflow */}
      <div id="testimonial" data-webild-section="TestimonialVideoCoverflow" data-webild-section-id="TestimonialVideoCoverflow-1" data-section="testimonial">
        <TestimonialVideoCoverflow
          label="/Client Success Stories"
          title="What local business leaders say about Alice Web Design"
          items={[
            {
              name: "Marcus Vance",
              caption: "Owner, Vance Heating & Air",
              quote: "Alice Web Design redesigned our site with a sleek high-tech look and got us into the Google Local 3-Pack within 6 weeks. Our emergency service calls doubled!",
              imageSrc: "https://images.pexels.com/photos/8482824/pexels-photo-8482824.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Marcus Vance, HVAC company owner"
            },
            {
              name: "Dr. Elena Rostova",
              caption: "Lead Dentist, Apex Dental Clinic",
              quote: "The automated online booking and clean futuristic layout completely transformed patient onboarding. We get 25+ new patient bookings per week directly from search.",
              imageSrc: "https://picsum.photos/seed/2000538050/1200/800",
              imageAlt: "Dr. Elena Rostova"
            },
            {
              name: "Jason Thorne",
              caption: "Managing Partner, Thorne Legal",
              quote: "Our previous site looked stuck in 2010. Alice Web Design delivered a confident, high-tech site that commands authority. Local consultations are up 180%.",
              imageSrc: "https://picsum.photos/seed/291083330/1200/800",
              imageAlt: "Jason Thorne"
            },
            {
              name: "Samantha Reed",
              caption: "Founder, Premier Auto Spa",
              quote: "The sub-second speed and instant SMS lead routing mean we capture customers before our competitors even return their calls. Best investment we've made.",
              imageSrc: "https://picsum.photos/seed/982443774/1200/800",
              imageAlt: "Samantha Reed"
            },
            {
              name: "David Chen",
              caption: "Director, Apex Roofing & Solar",
              quote: "Transparent pricing, zero technical headaches, and real revenue results. If you want your local business to dominate online search, hire Alice Web Design.",
              imageSrc: "https://picsum.photos/seed/1659615294/1200/800",
              imageAlt: "David Chen"
            }
          ]}
        />
      </div>

      {/* FAQ Section */}
      <div id="faq-slash-list" data-webild-section="FaqSlashList" data-webild-section-id="FaqSlashList-1" data-section="faq-slash-list">
        <FaqSlashList
          label="/Frequently Asked Questions"
          title="Everything you need to know about scaling online"
          description="Have questions about our futuristic web design, local SEO tactics, pricing, or delivery timeline? Here are answers to common questions."
          sticker="Guaranteed ROI"
          items={[
            {
              title: "How fast will my new high-tech website go live?",
              description: "Our standard delivery timeframe is 5 to 10 business days depending on your package. We handle design, copywriting, speed optimization, and initial Google indexation seamlessly."
            },
            {
              title: "How does Local SEO get my business found on Google Maps?",
              description: "We optimize your site architecture, schema markup, Google Business Profile, and local citations targeting high-intent keywords in your city, pushing your business into the coveted Google Local 3-Pack."
            },
            {
              title: "What makes your futuristic sites outperform standard templates?",
              description: "Template sites are bloated, slow, and generic. Our custom futuristic sites are built on sub-second edge infrastructure with clear conversion paths, instant mobile responsiveness, and high-impact visual design."
            },
            {
              title: "Do I own my website, content, and domain completely?",
              description: "Yes, 100%. You retain full ownership of all custom design assets, copy, code, and accounts with no restrictive lock-in or hostage fees."
            },
            {
              title: "What is included in the Free Strategy Audit consultation?",
              description: "We analyze your current website speed, local Google search standings, competitor rankings, and conversion roadblocks, delivering a step-by-step custom growth blueprint with zero obligation."
            }
          ]}
        />
      </div>

      {/* Consultation Section */}
      <div id="consultation" data-webild-section="ContactReserveForm" data-webild-section-id="ContactReserveForm-1" data-section="consultation">
        <ContactReserveForm
          label="/Clear Call to Action"
          title="Schedule Your Free Strategy Audit & Web Consultation"
          description="Ready to transform your online presence and dominate local search? Request your complimentary web & SEO audit below, and our team will get back to you in under 2 hours."
          submitText="Claim Free Audit & Strategy Call"
          successText="Thank you! Your free audit request has been received. An Alice Web Design strategist will email your breakdown within 2 hours."
          details={[
            "Direct Studio Line: (800) 555-ALICE",
            "Response Guarantee: Under 2 Hours (Mon-Sat)",
            "Strategy Audit: 100% Free & Zero Obligation",
            "Location: Serving High-Growth Local Businesses Nationwide"
          ]}
          imageAlt="Alice Web Design strategy consultation and high-tech workspace"
          stickerText="Alice Web Design · Growth Audit"
          labels={{
            name: "Your Full Name*",
            email: "Business Email*",
            date: "Preferred Consultation Date",
            guests: "Current Monthly Website Visitors",
            note: "Your Website URL, City & Business Goals*"
          }}
        />
      </div>
    </>
  );
}
