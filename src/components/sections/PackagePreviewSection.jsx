import { ArrowRight } from "lucide-react";
import { packagesData } from "../../data/packagesData";
import { whatsappTemplates } from "../../data/siteData";
import Button from "../common/Button";
import SectionHeading from "../common/SectionHeading";
import PackageCard from "../cards/PackageCard";

function PackagePreviewSection() {
  return (
    <section className="section-space bg-[#F2EFE7]">
      <div className="container-shell space-y-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            description="Choose between Basic Package for simple daily healthy meals or Premium Package for better variety, more complete nutrition, and elevated presentation."
            eyebrow="Popular Packages"
            title="Two core plans, shaped for different routines"
          />
          <Button icon={ArrowRight} to="/packages" variant="secondary">
            View Packages
          </Button>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {packagesData.map((item, index) => (
            <PackageCard
              featured={index === 1}
              item={item}
              key={item.id}
              message={item.slug === "basic-package" ? whatsappTemplates.basic : whatsappTemplates.premium}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default PackagePreviewSection;
