export default function Card({ children, className = "", bordered = true }) {
  return (
    <section
      className={`rounded-[28px] bg-white/[0.04] p-5 shadow-[0_18px_80px_rgba(0,0,0,0.22)] backdrop-blur-2xl ${
        bordered ? "border border-white/10" : ""
      } ${className}`}
    >
      {children}
    </section>
  );
}
