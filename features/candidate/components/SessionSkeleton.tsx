export function SessionSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-live="polite">
      <div className="space-y-2">
        <div className="h-6 w-2/5 animate-pulse rounded-md bg-neutral-200 dark:bg-neutral-800" />
        <div className="h-4 w-4/5 animate-pulse rounded-md bg-neutral-200 dark:bg-neutral-800" />
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {[0, 1, 2].map((key) => (
          <div
            key={key}
            className="h-16 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-800"
          />
        ))}
      </div>

      <div className="h-10 w-64 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-800" />
    </div>
  );
}
