export default function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
  fullWidth = false,
  className = "",
}) {
  const baseStyles =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-black transition duration-200 focus:outline-none focus:ring-2 focus:ring-[#FF9F0A]/50 disabled:cursor-not-allowed disabled:opacity-60";
  const widthStyles = fullWidth ? "w-full" : "";
  const variants = {
    primary: "bg-[#FF9F0A] text-black shadow-[0_0_28px_rgba(255,159,10,0.22)] hover:translate-y-[-1px]",
    secondary: "border border-white/10 bg-white/[0.06] text-white hover:bg-white/[0.1]",
    success: "bg-[#30D158] text-black hover:brightness-110",
    danger: "bg-red-600 text-white hover:bg-red-500",
    outline: "border border-white/15 bg-transparent text-white hover:bg-white/[0.06]",
    ghost: "bg-transparent text-white/70 hover:bg-white/[0.05] hover:text-white",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${widthStyles} ${variants[variant] || variants.primary} ${className}`}
    >
      {children}
    </button>
  );
}
