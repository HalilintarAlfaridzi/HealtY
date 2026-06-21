import { Star } from "lucide-react";
import Badge from "../common/Badge";

function TestimonialCard({ item }) {
  return (
    <article className="panel flex h-full flex-col gap-5 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Badge tone="fresh">{item.type}</Badge>
        <div className="flex items-center gap-1 text-[#C9A227]">
          {Array.from({ length: item.rating }).map((_, index) => (
            <Star fill="currentColor" key={`${item.id}-${index}`} size={16} />
          ))}
        </div>
      </div>
      <p className="text-base leading-7 text-[#3f3f3f]">"{item.text}"</p>
      <div className="mt-auto">
        <div className="font-semibold text-[#1F5E3B]">{item.name}</div>
        <div className="text-sm text-[#6B6B6B]">{item.city}</div>
      </div>
    </article>
  );
}

export default TestimonialCard;
