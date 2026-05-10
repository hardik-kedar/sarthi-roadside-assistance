export default function PageHeader({
  title,
  subtitle = "",
  rightAction = null,
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-2 text-sarthi-400">
            {subtitle}
          </p>
        )}
      </div>

      {rightAction && <div>{rightAction}</div>}
    </div>
  );
}