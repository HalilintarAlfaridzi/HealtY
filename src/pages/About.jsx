import { HandPlatter, Sandwich, ShieldCheck, Sparkles } from "lucide-react";
import FinalCTASection from "../components/sections/FinalCTASection";
import PageHeader from "../components/common/PageHeader";
import SectionHeading from "../components/common/SectionHeading";
import { serviceCities, whatsappTemplates } from "../data/siteData";

const promises = [
  { title: "Fresh Preparation", icon: HandPlatter },
  { title: "Balanced Meal Composition", icon: ShieldCheck },
  { title: "Clean Food Presentation", icon: Sparkles },
  { title: "Practical Daily Meal Planning", icon: Sandwich },
];

const audiences = [
  "Diet customers",
  "Students",
  "Office workers",
  "Parents",
  "Schools",
  "Busy people",
  "Healthy lifestyle beginners",
];

function About() {
  return (
    <>
      <PageHeader
        eyebrow="About HealtY"
        subtitle="A premium healthy catering brand created for people who want better meals without boring diet food."
        title="About HealtY"
      />

      <section className="section-space">
        <div className="container-shell grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-10">
            <SectionHeading
              description="HealtY was created to solve a common problem: many people want to eat healthier, but healthy meals often feel bland, strict, or difficult to prepare. HealtY offers practical healthy meals that are still delicious and suitable for daily life."
              eyebrow="Brand Story"
              title="Healthy eating should feel easier to keep, not harder to tolerate"
            />
            <div className="rounded-lg bg-[#F2EFE7] p-6 md:p-8">
              <h3 className="font-serif text-3xl font-semibold text-[#1F5E3B]">Mission</h3>
              <p className="mt-4 text-base leading-8 text-[#5D5D5D]">
                To make healthy eating easier, more enjoyable, and more accessible through delicious
                daily meals and school lunch catering.
              </p>
            </div>
          </div>

          <div className="panel p-8">
            <h3 className="font-serif text-3xl font-semibold text-[#1F5E3B]">
              Healthy but delicious
            </h3>
            <div className="mt-6 grid gap-4">
              {[
                "Balanced meals",
                "Clean ingredients",
                "Enjoyable flavors",
                "Realistic portions",
                "Practical monthly plans",
              ].map((item) => (
                <div
                  className="rounded-md border border-[#E5E0D6] bg-[#FAF7F0] px-4 py-4 text-sm font-medium text-[#1F5E3B]"
                  key={item}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-[#F2EFE7]">
        <div className="container-shell space-y-10">
          <SectionHeading
            description="A clear food promise helps the site feel like a real service business instead of a vague concept."
            eyebrow="Food Quality Promise"
            title="What the HealtY experience is expected to feel like"
          />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {promises.map((item) => {
              const Icon = item.icon;
              return (
                <article className="panel p-5" key={item.title}>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#F2EFE7] text-[#1F5E3B]">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-[#1F5E3B]">
                    {item.title}
                  </h3>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              description="HealtY is designed for daily routines that need cleaner, more dependable food without extreme diet positioning."
              eyebrow="Who HealtY Is For"
              title="Customers who want practical, repeatable meal support"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {audiences.map((item) => (
              <div
                className="panel flex min-h-20 items-center px-5 py-4 text-base font-medium text-[#1F5E3B]"
                key={item}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-[#F2EFE7]">
        <div className="container-shell">
          <SectionHeading
            description={`HealtY currently serves ${serviceCities.join(", ")}.`}
            eyebrow="Service Coverage"
            title="Multi-city coverage with location confirmation handled through WhatsApp"
          />
        </div>
      </section>

      <FinalCTASection
        buttonText="Ask About HealtY Packages"
        message={whatsappTemplates.recommendation}
        title="Ask about the package that matches your daily routine"
      />
    </>
  );
}

export default About;
