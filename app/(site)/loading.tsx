export default function SiteLoading() {
  return (
    <div className="animate-pulse">
      <div className="border-b border-cream-200/70 bg-cream-100/40">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="h-4 w-32 rounded bg-cream-200/70" />
          <div className="mt-5 h-10 w-full max-w-2xl rounded-xl bg-cream-200/70" />
          <div className="mt-3 h-10 w-full max-w-xl rounded-xl bg-cream-200/60" />
          <div className="mt-6 h-12 w-40 rounded-xl bg-cream-200/60" />
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((key) => (
            <div key={key} className="h-40 rounded-2xl bg-cream-200/50" />
          ))}
        </div>
      </div>
    </div>
  );
}