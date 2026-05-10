export default function Input({
  type = "text",
  name,
  value,
  onChange,
  placeholder = "",
  disabled = false,
  className = "",
}) {
  return (
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      className={`w-full rounded-2xl border border-sarthi-700 bg-sarthi-800 px-4 py-4 text-sarthi-200 outline-none placeholder:text-sarthi-400 transition focus:border-sarthi-200 disabled:bg-sarthi-700 disabled:text-sarthi-400 ${className}`}
    />
  );
}