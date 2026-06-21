import ServiceAreaCard from "../components/cards/ServiceAreaCard";
import PageHeader from "../components/common/PageHeader";
import SectionHeading from "../components/common/SectionHeading";
import FinalCTASection from "../components/sections/FinalCTASection";
import { serviceAreasData } from "../data/serviceAreasData";
import { whatsappTemplates } from "../data/siteData";

function ServiceAreas() {
  return (
    <>
      <PageHeader
        eyebrow="Service Areas"
        subtitle="Premium healthy catering available in multiple cities across Indonesia."
        title="HealtY Service Areas"
      />

      <section className="section-space">
        <div className="container-shell space-y-10">
          <SectionHeading
            description="City-level clarity reduces friction before people start asking about plans and availability."
            eyebrow="Coverage"
            title="Where HealtY is currently available"
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {serviceAreasData.map((item) => (
              <ServiceAreaCard item={item} key={item.id} message={whatsappTemplates.serviceArea} />
            ))}
          </div>
          <p className="rounded-md border border-[#E5E0D6] bg-[#F2EFE7] px-5 py-4 text-sm leading-6 text-[#6B6B6B]">
            Service availability, delivery details, and meal plan options may vary by city. Please
            confirm your location through WhatsApp before ordering.
          </p>
        </div>
      </section>

      <FinalCTASection
        buttonText="Check Service Availability"
        message={whatsappTemplates.serviceArea}
        title="Need to confirm if HealtY serves your exact area?"
      />
    </>
  );
}

export default ServiceAreas;
