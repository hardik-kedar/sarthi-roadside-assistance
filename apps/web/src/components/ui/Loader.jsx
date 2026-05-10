export default function Loader({
  text = "Loading...",
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-sarthi-900 text-sarthi-200">
      
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-sarthi-700 border-t-sarthi-200" />

      <p className="mt-4 text-sarthi-400">
        {text}
      </p>
    </div>
  );
}