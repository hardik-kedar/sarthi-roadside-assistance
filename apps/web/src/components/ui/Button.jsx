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
    "rounded-2xl px-6 py-4 font-bold transition focus:outline-none disabled:cursor-not-allowed disabled:opacity-70";

  const widthStyles = fullWidth ? "w-full" : "";

  const variants = {
    primary:
      "bg-sarthi-200 text-sarthi-900 hover:scale-[1.01]",

    secondary:
      "bg-sarthi-800 border border-sarthi-700 text-sarthi-200 hover:bg-sarthi-700",

    danger:
      "bg-red-600 text-white hover:bg-red-700",

    outline:
      "border border-sarthi-600 text-sarthi-200 hover:bg-sarthi-700",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${widthStyles} ${
        variants[variant]
      } ${className}`}
    >
      {children}
    </button>
  );
}