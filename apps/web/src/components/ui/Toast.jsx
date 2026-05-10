import { useEffect } from "react";

export default function Toast({
  message,
  type = "info",
  onClose,
  duration = 3000,
}) {
  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      onClose?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  if (!message) return null;

  const variants = {
    success:
      "bg-green-600 text-white",

    error:
      "bg-red-600 text-white",

    warning:
      "bg-yellow-500 text-black",

    info:
      "bg-sarthi-200 text-sarthi-900",
  };

  return (
    <div className="fixed left-1/2 top-6 z-[100] w-[90%] max-w-md -translate-x-1/2">
      <div
        className={`rounded-2xl px-4 py-4 text-center font-semibold shadow-2xl ${variants[type]}`}
      >
        {message}
      </div>
    </div>
  );
}