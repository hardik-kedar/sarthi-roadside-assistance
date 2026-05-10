export default function Card({
  children,
  className = "",
  bordered = true,
}) {
  return (
    <div
      className={`rounded-3xl bg-sarthi-800 p-6 shadow-xl ${
        bordered ? "border border-sarthi-700" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}