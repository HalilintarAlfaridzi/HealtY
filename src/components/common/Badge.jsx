function Badge({ children, tone = "default" }) {
  const tones = {
    default: "bg-[#F2EFE7] text-[#1F5E3B]",
    accent: "bg-[#F8EBC1] text-[#8B6A10]",
    solid: "bg-[#2F8F5B] text-[#FAF7F0]",
    fresh: "bg-[#EAF6EE] text-[#1F5E3B]",
  };

  return (
    <span
      className={`inline-flex w-fit items-center rounded-md px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export default Badge;
