import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { faqData } from "../../data/faqData";
import SectionHeading from "../common/SectionHeading";

function FAQSection() {
  const [openId, setOpenId] = useState(faqData[0]?.id ?? null);

  return (
    <section className="section-space">
      <div className="container-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          description="Straight answers for ordering, plans, availability, and WhatsApp-only ordering."
          eyebrow="FAQ"
          title="Common questions before ordering"
        />
        <div className="grid gap-4">
          {faqData.map((item) => {
            const isOpen = item.id === openId;

            return (
              <article className="panel overflow-hidden" key={item.id}>
                <button
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  type="button"
                >
                  <span className="text-base font-semibold text-[#1F5E3B]">{item.question}</span>
                  <ChevronDown
                    className={`shrink-0 text-[#1F5E3B] transition ${isOpen ? "rotate-180" : ""}`}
                    size={18}
                  />
                </button>
                {isOpen ? (
                  <div className="border-t border-[#E5E0D6] px-5 py-4 text-sm leading-7 text-[#6B6B6B]">
                    {item.answer}
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQSection;
