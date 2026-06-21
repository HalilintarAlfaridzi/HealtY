import { CalendarRange, MessageCircleMore, Sandwich, UtensilsCrossed } from "lucide-react";
import SectionHeading from "../common/SectionHeading";

const benefits = [
  {
    title: "Delicious Healthy Meals",
    description: "Healthy food that still feels enjoyable and flavorful.",
    icon: UtensilsCrossed,
  },
  {
    title: "Monthly Meal Plans",
    description: "Practical monthly catering for daily routines.",
    icon: CalendarRange,
  },
  {
    title: "School Lunch Ready",
    description: "Balanced meals suitable for students and schools.",
    icon: Sandwich,
  },
  {
    title: "WhatsApp Easy Order",
    description: "No complicated checkout, just simple WhatsApp ordering.",
    icon: MessageCircleMore,
  },
];

function WhyChooseSection() {
  return (
    <section className="section-space">
      <div className="container-shell space-y-10">
        <SectionHeading
          description="Healthy eating should feel simple, enjoyable, and realistic. HealtY provides balanced meals with clean presentation, practical package options, and easy WhatsApp ordering."
          eyebrow="Why Choose HealtY"
          title="Built for routines that need better food without extra friction"
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article className="panel p-5" key={benefit.title}>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#F2EFE7] text-[#1F5E3B]">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-[#1F5E3B]">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#6B6B6B]">{benefit.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseSection;
