import ServicesGrid from "@/components/sections/services/ServicesGrid";
import IndustriesServed from "@/components/sections/industries/IndustriesServed";
import ContactReserveForm from "@/components/sections/contact/ContactReserveForm";

export default function HomePage() {
  return (
    <>
      {/* Core Solutions Section */}
      <div id="solutions" data-webild-section="ServicesGrid" data-webild-section-id="ServicesGrid-1" data-section="solutions">
        <ServicesGrid />
      </div>

      {/* Industries Served Section */}
      <div id="industries" data-webild-section="IndustriesServed" data-webild-section-id="IndustriesServed-1" data-section="industries">
        <IndustriesServed />
      </div>

      {/* Consultation Section */}
      <div id="consultation" data-webild-section="ContactReserveForm" data-webild-section-id="ContactReserveForm-1" data-section="consultation">
        <ContactReserveForm
          label="/Clear Call to Action"
          title="Schedule Your Free Strategy Audit & Web Consultation"
          description="Ready to transform your online presence and dominate local search? Request your complimentary web & SEO audit below, and our team will get back to you in under 2 hours."
          submitText="Claim Free Audit & Strategy Call"
          successText="Thank you! Your free audit request has been received. An Alice Web Design strategist will email your breakdown within 2 hours."
          imageAlt="Alice Web Design strategy consultation and high-tech workspace"
          stickerText="Alice Web Design · Growth Audit"
          labels={{
            name: "Full Name",
            email: "Business Email",
            phone: "Phone Number",
            note: "Website URL & Primary Business Goals"
          }}
        />
      </div>
    </>
  );
}
