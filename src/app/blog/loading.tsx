export default function BlogLoading() {
  return (
    <main className="min-h-screen bg-secondary pb-24 pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header skeleton */}
        <div className="mb-16 text-center space-y-4">
          <div className="mx-auto h-8 w-48 rounded-full bg-text-main/5 animate-pulse" />
          <div className="mx-auto h-12 w-32 rounded-lg bg-text-main/5 animate-pulse" />
          <div className="mx-auto h-6 w-96 max-w-full rounded-lg bg-text-main/5 animate-pulse" />
        </div>

        {/* Featured hero post skeleton */}
        <div className="mb-16 h-64 rounded-3xl bg-text-main/5 animate-pulse" />

        {/* Tag cloud skeleton */}
        <div className="mb-10 flex flex-wrap gap-2">
          {[80, 64, 96, 72, 56, 88, 68].map((w, i) => (
            <div
              key={i}
              className="h-7 rounded-full bg-text-main/5 animate-pulse"
              style={{ width: `${w}px` }}
            />
          ))}
        </div>

        {/* Grid skeleton */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-64 rounded-2xl bg-text-main/5 animate-pulse" />
          ))}
        </div>
      </div>
    </main>
  );
}
