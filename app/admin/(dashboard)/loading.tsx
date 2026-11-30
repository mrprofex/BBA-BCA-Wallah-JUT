export default function AdminLoading() {
  return (
    <div className="animate-pulse">
      <div className="mb-8 space-y-3">
        <div className="h-7 w-48 rounded-lg bg-cream-200/80" />
        <div className="h-4 w-full max-w-xl rounded bg-cream-200/60" />
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[0, 1, 2, 3].map((key) => (
          <div key={key} className="h-24 rounded-2xl bg-cream-200/60" />
        ))}
      </div>
      <div className="mt-8 h-64 rounded-2xl bg-cream-200/50" />
    </div>
  );
}