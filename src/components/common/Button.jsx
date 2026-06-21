import { Link } from "react-router-dom";

function Button({
  children,
  to,
  href,
  icon: Icon,
  variant = "primary",
  className = "",
  ...props
}) {
  const baseClassName =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition duration-200";
  const variants = {
    primary:
      "bg-[#2F8F5B] text-[#FAF7F0] hover:bg-[#27784B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F8F5B]",
    secondary:
      "border border-[#2F8F5B] bg-transparent text-[#1F5E3B] hover:bg-[#2F8F5B] hover:text-[#FAF7F0]",
    accent: "bg-[#C9A227] text-[#15361F] hover:bg-[#b48f20]",
    ghost: "bg-white text-[#1F5E3B] hover:bg-[#F2EFE7]",
  };

  const content = (
    <>
      {Icon ? <Icon size={18} strokeWidth={2} /> : null}
      <span>{children}</span>
    </>
  );

  if (to) {
    return (
      <Link className={`${baseClassName} ${variants[variant]} ${className}`} to={to}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        className={`${baseClassName} ${variants[variant]} ${className}`}
        href={href}
        rel="noreferrer"
        target="_blank"
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button className={`${baseClassName} ${variants[variant]} ${className}`} {...props}>
      {content}
    </button>
  );
}

export default Button;
