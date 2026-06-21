import { Building2, ClipboardList, MapPin, MessageCircleMore } from "lucide-react";
import ContactFormUI from "../components/forms/ContactFormUI";
import PageHeader from "../components/common/PageHeader";
import SectionHeading from "../components/common/SectionHeading";
import WhatsAppButton from "../components/common/WhatsAppButton";
import FAQSection from "../components/sections/FAQSection";
import FinalCTASection from "../components/sections/FinalCTASection";
import { serviceCities, whatsappTemplates } from "../data/siteData";

const steps = [
  "Choose your package",
  "Choose your plan",
  "Confirm your city",
  "Confirm meal plan details",
  "Order via WhatsApp",
];

function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Contact / Order"
        subtitle="Choose your package, confirm meal plan details, and start your healthy catering order easily through WhatsApp."
        title="Order HealtY via WhatsApp"
      />

      <section className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-8">
            <SectionHeading
              description="Choose your package, confirm your city, and continue the order conversation through WhatsApp."
              eyebrow="Order Flow"
              title="Five steps from package selection to order chat"
            />
            <div className="grid gap-4">
              {steps.map((step, index) => (
                <article className="panel flex gap-4 p-5" key={step}>
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#2F8F5B] text-lg font-semibold text-[#FAF7F0]">
                    {index + 1}
                  </div>
                  <div className="flex items-center text-base font-medium text-[#1F5E3B]">{step}</div>
                </article>
              ))}
            </div>
            <WhatsAppButton message={whatsappTemplates.general} text="Order via WhatsApp" />
          </div>

          <div className="space-y-6">
            <div className="panel p-6 md:p-8">
              <h3 className="font-serif text-3xl font-semibold text-[#1F5E3B]">Business Contact</h3>
              <div className="mt-6 grid gap-4">
                <div className="flex items-start gap-3 text-sm leading-6 text-[#5D5D5D]">
                  <Building2 className="mt-0.5 shrink-0 text-[#1F5E3B]" size={18} />
                  <span>Business name: HealtY</span>
                </div>
                <div className="flex items-start gap-3 text-sm leading-6 text-[#5D5D5D]">
                  <ClipboardList className="mt-0.5 shrink-0 text-[#1F5E3B]" size={18} />
                  <span>Service: Healthy catering and school lunch catering</span>
                </div>
                <div className="flex items-start gap-3 text-sm leading-6 text-[#5D5D5D]">
                  <MapPin className="mt-0.5 shrink-0 text-[#1F5E3B]" size={18} />
                  <span>Areas: {serviceCities.join(", ")}</span>
                </div>
                <div className="flex items-start gap-3 text-sm leading-6 text-[#5D5D5D]">
                  <MessageCircleMore className="mt-0.5 shrink-0 text-[#1F5E3B]" size={18} />
                  <span>Order method: WhatsApp only</span>
                </div>
              </div>
            </div>
            <ContactFormUI />
          </div>
        </div>
      </section>

      <FAQSection />

      <FinalCTASection
        buttonText="Start Healthy Meal Plan"
        message={whatsappTemplates.general}
        title="Ready to make healthy eating easier?"
      />
    </>
  );
}

export default Contact;
