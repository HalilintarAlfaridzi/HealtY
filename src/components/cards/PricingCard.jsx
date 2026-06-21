import { CheckCircle2 } from "lucide-react";
import Badge from "../common/Badge";
import WhatsAppButton from "../common/WhatsAppButton";

function PricingCard({ item, message }) {
  return (
    <article className="panel flex h-full flex-col gap-5 p-5">
      <div className="flex items-center justify-between gap-3">
        <Badge tone={item.packageType === "Premium" ? "accent" : "default"}>
          {item.packageType}
        </Badge>
        <span className="text-sm font-medium text-[#6B6B6B]">{item.duration}</span>
      </div>
      <div>
        <h3 className="font-serif text-xl font-semibold text-[#1F5E3B]">{item.name}</h3>
        <p className="mt-2 text-sm leading-6 text-[#6B6B6B]">{item.bestFor}</p>
      </div>
      <div className="rounded-md bg-[#F2EFE7] p-4">
        <div className="text-xs font-semibold text-[#6B6B6B]">Package reference</div>
        <div className="mt-1 text-2xl font-semibold text-[#1F5E3B]">{item.priceLabel}</div>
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

export default PricingCard;
