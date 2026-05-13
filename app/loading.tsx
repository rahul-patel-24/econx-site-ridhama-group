export default function Loading() {
  return (
    <div className="container py-24">
      <div className="h-6 w-48 animate-pulse rounded bg-secondary" />
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="h-40 animate-pulse rounded-lg bg-secondary" />
        ))}
      </div>
    </div>
  );
}
