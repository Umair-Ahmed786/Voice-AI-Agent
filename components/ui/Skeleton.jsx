import clsx from 'clsx';

export function Skeleton({ className }) {
  return (
    <div
      className={clsx('animate-pulse rounded bg-slate-200', className)}
      aria-hidden="true"
    />
  );
}

export function TableSkeleton({ rows = 6, cols = 5 }) {
  return (
    <div role="status" aria-label="Loading patients" className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <div className="grid grid-cols-[repeat(var(--cols),minmax(0,1fr))] gap-4 border-b border-slate-200 bg-slate-50 px-4 py-3" style={{ '--cols': cols }}>
        {Array.from({ length: cols }).map((_, i) => (
          <Skeleton key={`h-${i}`} className="h-3 w-20" />
        ))}
      </div>
      <div className="divide-y divide-slate-100">
        {Array.from({ length: rows }).map((_, r) => (
          <div key={r} className="grid grid-cols-[repeat(var(--cols),minmax(0,1fr))] gap-4 px-4 py-3" style={{ '--cols': cols }}>
            {Array.from({ length: cols }).map((__, c) => (
              <Skeleton key={c} className="h-4 w-full" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
