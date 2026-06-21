import FinalCTASection from "../components/sections/FinalCTASection";
import PageHeader from "../components/common/PageHeader";
import SectionHeading from "../components/common/SectionHeading";
import PackageCard from "../components/cards/PackageCard";
import { packagesData } from "../data/packagesData";
import { whatsappTemplates } from "../data/siteData";

const comparisonRows = [
  ["Price Level", "More affordable", "More premium"],
  ["Best For", "Beginners, students, daily lunch", "Office workers, parents, schools"],
  ["Meal Variety", "Standard variety", "More complete variety"],
  ["Presentation", "Simple and clean", "More premium"],
  ["Add-ons", "Limited", "More options"],
  ["School Lunch Suitable", "Yes", "Yes"],
  ["Monthly Plan", "Yes", "Yes"],
  ["Order Method", "WhatsApp", "WhatsApp"],
];

function Packages() {
  return (
    <>
      <PageHeader
        eyebrow="Packages"
        subtitle="Choose a monthly healthy meal plan that fits your routine."
        title="Healthy Catering Packages"
      />

      <section className="section-space">
        <div className="container-shell space-y-10">
          <SectionHeading
            description="HealtY offers two main packages: Basic Package and Premium Package. Both are designed for healthy daily meals, but each has different levels of variety, nutrition, and presentation."
            eyebrow="Overview"
            title="Pick the package that matches how much structure and variety you need"
          />
          <div className="grid gap-6 lg:grid-cols-2">
            <PackageCard item={packagesData[0]} message={whatsappTemplates.basic} />
            <PackageCard featured item={packagesData[1]} message={whatsappTemplates.premium} />
          </div>
        </div>
      </section>

      <section className="section-space bg-[#F2EFE7]">
        <div className="container-shell space-y-10">
          <SectionHeading
            description="A direct comparison helps visitors choose between simple daily meals and a more complete premium plan."
            eyebrow="Comparison"
            title="Basic and Premium at a glance"
          />
          <div className="overflow-x-auto rounded-lg border border-[#E5E0D6] bg-white">
            <div className="min-w-[720px]">
              <div className="grid grid-cols-3 bg-[#2F8F5B] px-6 py-4 text-sm font-semibold text-[#FAF7F0]">
                <span>Feature</span>
                <span>Basic Package</span>
                <span>Premium Package</span>
              </div>
              {comparisonRows.map((row, index) => (
                <div
                  className={`grid grid-cols-3 gap-4 px-6 py-4 text-sm leading-6 ${
                    index % 2 === 0 ? "bg-[#FFFEFB]" : "bg-[#F9F6EF]"
                  }`}
                  key={row[0]}
                >
                  <span className="font-semibold text-[#1F5E3B]">{row[0]}</span>
                  <span className="text-[#4C4C4C]">{row[1]}</span>
                  <span className="text-[#4C4C4C]">{row[2]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell grid gap-8 lg:grid-cols-2">
          <article className="panel p-8">
            <h3 className="font-serif text-3xl font-semibold text-[#1F5E3B]">
              Choose Basic Package if:
            </h3>
            <ul className="mt-5 grid gap-3 text-base leading-7 text-[#5D5D5D]">
              <li>You are starting a healthy lifestyle</li>
              <li>You want affordable daily meals</li>
              <li>You need simple healthy lunch</li>
            </ul>
          </article>
          <article className="panel p-8">
            <h3 className="font-serif text-3xl font-semibold text-[#1F5E3B]">
              Choose Premium Package if:
            </h3>
            <ul className="mt-5 grid gap-3 text-base leading-7 text-[#5D5D5D]">
              <li>You want more complete nutrition</li>
              <li>You need more meal variety</li>
              <li>You are ordering for office routine, children, or schools</li>
            </ul>
          </article>
        </div>
      </section>

      <FinalCTASection
        buttonText="Ask Package Recommendation"
        message={whatsappTemplates.recommendation}
        title="Still confused which package fits you?"
      />
    </>
  );
}

export default Packages;
