import Badge from "./Badge";

function SectionHeading({
  eyebrow,
  title,
  description,
  alignment = "left",
  variant = "default",
}) {
  const alignClass = alignment === "center" ? "items-center text-center" : "items-start";
  const titleClass =
    variant === "inverse" ? "text-[#FAF7F0]" : "text-[#1F5E3B]";
  const descriptionClass =
    variant === "inverse" ? "text-[#E6DDC7]" : "text-[#6B6B6B]";
  const badgeTone = variant === "inverse" ? "fresh" : "accent";

  return (
    <div className={`flex max-w-3xl flex-col gap-3 ${alignClass}`}>
      {eyebrow ? <Badge tone={badgeTone}>{eyebrow}</Badge> : null}
      <div className="space-y-3">
        <h2 className={`font-serif text-3xl leading-tight font-semibold md:text-4xl ${titleClass}`}>
          {title}
        </h2>
        {description ? (
          <p className={`text-base leading-7 md:text-lg ${descriptionClass}`}>{description}</p>
        ) : null}
      </div>
    </div>
  );
}

export default SectionHeading;
