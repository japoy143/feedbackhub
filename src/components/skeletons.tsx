//src/components/skeletons.tsx
/**
 * Grey placeholder boxes shown while data streams in.
 */
export function CardListSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="flex flex-col gap-3" aria-busy="true" aria-label="Loading">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-20 animate-pulse rounded-xl bg-zinc-200/70" />
      ))}
    </div>
  );
}
