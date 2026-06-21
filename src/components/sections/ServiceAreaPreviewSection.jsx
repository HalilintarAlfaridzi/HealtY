import { ArrowRight } from "lucide-react";
import { serviceAreasData } from "../../data/serviceAreasData";
import { whatsappTemplates } from "../../data/siteData";
import Button from "../common/Button";
import SectionHeading from "../common/SectionHeading";
import ServiceAreaCard from "../cards/ServiceAreaCard";

function ServiceAreaPreviewSection() {
  return (
    <section className="section-space bg-[#F2EFE7]">
      <div className="container-shell space-y-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            description="HealtY is available in multiple cities across Indonesia. Confirm your location through WhatsApp to check package availability and meal plan details."
            eyebrow="Service Areas"
            title="Coverage shown clearly before anyone starts ordering"
          />
          <Button icon={ArrowRight} to="/service-areas" variant="secondary">
            See Service Areas
          </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {serviceAreasData.map((item) => (
            <ServiceAreaCard item={item} key={item.id} message={whatsappTemplates.serviceArea} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServiceAreaPreviewSection;
