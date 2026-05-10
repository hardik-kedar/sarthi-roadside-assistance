export default function Badge({
  children,
  variant = "default",
}) {
  const variants = {
    default:
      "bg-sarthi-700 text-sarthi-200",

    success:
      "bg-green-600 text-white",

    warning:
      "bg-yellow-500 text-black",

    danger:
      "bg-red-600 text-white",

    info:
      "bg-sarthi-200 text-sarthi-900",
  };

  return (
    <span
      className={`inline-flex rounded-xl px-3 py-1 text-xs font-bold ${variants[variant]}`}
    >
      {children}
    </span>
  );
}