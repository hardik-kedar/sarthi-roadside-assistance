export default function EmptyState({
  title,
  subtitle,
  action = null,
}) {
  return (
    <div className="rounded-3xl border border-sarthi-700 bg-sarthi-800 p-8 text-center">
      
      <h2 className="text-2xl font-bold text-sarthi-200">
        {title}
      </h2>

      <p className="mt-3 text-sarthi-400">
        {subtitle}
      </p>

      {action && (
        <div className="mt-6">
          {action}
        </div>
      )}
    </div>
  );
}