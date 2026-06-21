import { ArrowRight } from "lucide-react";
import { pricingData } from "../../data/pricingData";
import { whatsappTemplates } from "../../data/siteData";
import Button from "../common/Button";
import SectionHeading from "../common/SectionHeading";
import PricingCard from "../cards/PricingCard";

function PricingPreviewSection() {
  return (
    <section className="section-space bg-[#F2EFE7]">
      <div className="container-shell space-y-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            description="Pick a monthly plan that fits your routine. Final package details, meal planning, and city service information can be confirmed through WhatsApp."
            eyebrow="Pricing Preview"
            title="Simple package references for monthly plans"
          />
          <Button icon={ArrowRight} to="/pricing" variant="secondary">
            See Pricing
          </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {pricingData.map((item) => (
            <PricingCard item={item} key={item.id} message={whatsappTemplates.pricing} />
          ))}
        </div>
        <p className="rounded-md border border-[#E5E0D6] bg-white px-5 py-4 text-sm leading-6 text-[#6B6B6B]">
          Prices are displayed as package references. Final package details can be confirmed through
          WhatsApp.
        </p>
      </div>
    </section>
  );
}

export default PricingPreviewSection;
