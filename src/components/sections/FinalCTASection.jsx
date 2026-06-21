import { whatsappTemplates } from "../../data/siteData";
import SectionHeading from "../common/SectionHeading";
import WhatsAppButton from "../common/WhatsAppButton";

function FinalCTASection({
  title = "Start Eating Better Without Losing the Taste You Love",
  description = "Choose your package, confirm the meal plan details, and start your healthy catering order through WhatsApp.",
  buttonText = "Start Healthy Meal Plan",
  message = whatsappTemplates.general,
}) {
  return (
    <section className="section-space">
      <div className="container-shell">
        <div className="overflow-hidden rounded-lg bg-[#2F8F5B] px-6 py-10 text-[#FAF7F0] md:px-10 md:py-14">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <SectionHeading
              alignment="left"
              description={description}
              eyebrow="Ready to Order"
              title={title}
              variant="inverse"
            />
            <WhatsAppButton message={message} text={buttonText} variant="accent" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default FinalCTASection;
