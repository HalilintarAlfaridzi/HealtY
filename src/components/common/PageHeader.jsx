import Badge from "./Badge";

function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <section className="border-b border-[#E5E0D6] bg-[#FFFDF8]">
      <div className="container-shell py-12 md:py-16">
        <div className="max-w-4xl space-y-5">
          {eyebrow ? <Badge tone="accent">{eyebrow}</Badge> : null}
          <h1 className="font-serif text-4xl leading-tight font-semibold text-[#1F5E3B] md:text-5xl">
            {title}
          </h1>
          <p className="max-w-3xl text-base leading-7 text-[#5d5d5d] md:text-lg">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}

export default PageHeader;
