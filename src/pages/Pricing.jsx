import FinalCTASection from "../components/sections/FinalCTASection";
import PageHeader from "../components/common/PageHeader";
import SectionHeading from "../components/common/SectionHeading";
import PricingCard from "../components/cards/PricingCard";
import { pricingData } from "../data/pricingData";
import { whatsappTemplates } from "../data/siteData";

const comparisonData = [
  ["Basic Monthly", "Daily meal routine", "Monthly", "WhatsApp"],
  ["Premium Monthly", "Schools, serious lifestyle users", "Monthly", "WhatsApp"],
];

function Pricing() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        subtitle="Choose a healthy catering plan that fits your lifestyle, routine, and budget."
        title="Simple Monthly Pricing"
      />

      <section className="section-space">
        <div className="container-shell space-y-10">
          <SectionHeading
            description="Prices are displayed as package references. Final meal plan, city availability, and package details can be confirmed through WhatsApp."
            eyebrow="Pricing Note"
            title="Pricing that keeps monthly choices clear"
          />
          <div className="grid gap-6 md:grid-cols-2">
            {pricingData.map((item) => (
              <PricingCard item={item} key={item.id} message={whatsappTemplates.pricing} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-[#F2EFE7]">
        <div className="container-shell space-y-10">
          <SectionHeading
            description="A compact comparison closes the loop for users who just want duration and audience fit."
            eyebrow="Comparison"
            title="Plan summary"
          />
          <div className="overflow-x-auto rounded-lg border border-[#E5E0D6] bg-white">
            <div className="min-w-[760px]">
              <div className="grid grid-cols-4 bg-[#2F8F5B] px-6 py-4 text-sm font-semibold text-[#FAF7F0]">
                <span>Plan</span>
                <span>Best For</span>
                <span>Duration</span>
                <span>Order Method</span>
              </div>
              {comparisonData.map((row, index) => (
                <div
                  className={`grid grid-cols-4 gap-4 px-6 py-4 text-sm leading-6 ${
                    index % 2 === 0 ? "bg-[#FFFEFB]" : "bg-[#F9F6EF]"
                  }`}
                  key={row[0]}
                >
                  {row.map((item) => (
                    <span className="text-[#4C4C4C]" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCTASection
        buttonText="Ask Package Price"
        message={whatsappTemplates.pricing}
        title="Want to confirm the best price for your city?"
      />
    </>
  );
}

export default Pricing;
