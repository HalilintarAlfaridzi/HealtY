import { ArrowRight } from "lucide-react";
import { testimonialsData } from "../../data/testimonialsData";
import SectionHeading from "../common/SectionHeading";
import TestimonialCard from "../cards/TestimonialCard";

function TestimonialsPreviewSection() {
  return (
    <section className="section-space">
      <div className="container-shell space-y-10">
        <SectionHeading
          description="Trusted by people who want healthy meals that are still enjoyable."
          eyebrow="Testimonials"
          title="Useful proof from customers with different routines"
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonialsData.slice(0, 3).map((item) => (
            <TestimonialCard item={item} key={item.id} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsPreviewSection;
