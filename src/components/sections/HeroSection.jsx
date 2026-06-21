import { ArrowRight } from "lucide-react";
import { heroImage, serviceCities, whatsappTemplates } from "../../data/siteData";
import Badge from "../common/Badge";
import Button from "../common/Button";
import WhatsAppButton from "../common/WhatsAppButton";

function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-9rem)] overflow-hidden bg-[#2F8F5B] text-[#FAF7F0]">
      <img
        alt="Healthy catering spread with balanced meals"
        className="absolute inset-0 h-full w-full object-cover"
        src={heroImage}
      />
      <div className="absolute inset-0 bg-[#1F5E3B]/62" />
      <div className="container-shell relative flex min-h-[calc(100vh-9rem)] items-center py-16 md:py-20">
        <div className="max-w-3xl space-y-7">
          <Badge tone="accent">Premium Healthy Catering</Badge>
          <h1 className="font-serif text-4xl leading-tight font-semibold text-white md:text-6xl">
            Healthy Meals That Still Taste Delicious
          </h1>
          <p className="max-w-2xl text-base leading-8 text-[#EFE8D7] md:text-xl">
            Daily healthy meals and school lunch catering for customers in{" "}
            {serviceCities.join(", ")}.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton message={whatsappTemplates.general} text="Order via WhatsApp" />
            <Button className="border-[#FAF7F0] text-[#FAF7F0] hover:bg-[#2F8F5B] hover:text-[#FAF7F0]" icon={ArrowRight} to="/packages" variant="secondary">
              View Packages
            </Button>
          </div>
          <div className="grid gap-3 pt-4 sm:grid-cols-3">
            {[
              ["Plans", "Monthly"],
              ["Focus", "Daily & school lunch"],
              ["Order", "WhatsApp only"],
            ].map(([label, value]) => (
              <div className="border-l border-[#C9A227] bg-white/10 px-4 py-3 backdrop-blur" key={label}>
                <div className="text-xs font-semibold text-[#F2D77C]">{label}</div>
                <div className="mt-1 text-base font-semibold text-white">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
