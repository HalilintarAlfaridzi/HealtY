import { ArrowUpRight, MapPin } from "lucide-react";
import Badge from "../common/Badge";
import WhatsAppButton from "../common/WhatsAppButton";

function ServiceAreaCard({ item, message }) {
  return (
    <article className="panel flex h-full flex-col gap-5 p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#F2EFE7] text-[#1F5E3B]">
          <MapPin size={20} />
        </div>
        <Badge tone="fresh">{item.availability}</Badge>
      </div>
      <div className="space-y-3">
        <h3 className="font-serif text-xl font-semibold text-[#1F5E3B]">{item.city}</h3>
        <p className="text-sm leading-6 text-[#6B6B6B]">{item.description}</p>
      </div>
      <WhatsAppButton
        className="mt-auto w-full"
        message={`${message} My city is ${item.city}.`}
        text="Check Availability"
        variant="secondary"
      />
      <div className="inline-flex items-center gap-2 text-sm font-medium text-[#58B76A]">
        <ArrowUpRight size={16} />
        <span>Delivery details confirmed through WhatsApp</span>
      </div>
    </article>
  );
}

export default ServiceAreaCard;
