import { CheckCircle2 } from "lucide-react";
import Badge from "../common/Badge";
import WhatsAppButton from "../common/WhatsAppButton";

function PackageCard({ item, message, featured = false }) {
  return (
    <article
      className={`panel flex h-full flex-col gap-6 p-5 md:p-6 ${
        featured ? "border-[#C9A227] bg-[#fffdf8]" : ""
      }`}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Badge tone={featured ? "accent" : "default"}>{item.label}</Badge>
          <span className="text-sm font-medium text-[#6B6B6B]">{item.highlight}</span>
        </div>
        <div>
          <h3 className="font-serif text-3xl font-semibold text-[#1F5E3B]">{item.name}</h3>
          <p className="mt-3 text-base leading-7 text-[#6B6B6B]">{item.description}</p>
        </div>
      </div>

      <div className="grid gap-3">
        <div className="rounded-md bg-[#F2EFE7] p-4">
          <div className="text-xs font-semibold text-[#6B6B6B]">Monthly</div>
          <div className="mt-1 text-xl font-semibold text-[#1F5E3B]">{item.monthlyPrice}</div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="text-sm font-semibold text-[#6B6B6B]">
          Best For
        </div>
        <div className="flex flex-wrap gap-2">
          {item.bestFor.map((target) => (
            <span
              className="rounded-md border border-[#E5E0D6] px-2.5 py-1 text-sm text-[#1F5E3B]"
              key={target}
            >
              {target}
            </span>
          ))}
        </div>
      </div>

      <ul className="grid gap-3 text-sm leading-6 text-[#4f4f4f]">
        {item.features.map((feature) => (
          <li className="flex items-start gap-3" key={feature}>
            <CheckCircle2 className="mt-0.5 shrink-0 text-[#58B76A]" size={18} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <WhatsAppButton className="mt-auto w-full" message={message} text={item.ctaText} />
    </article>
  );
}

export default PackageCard;
