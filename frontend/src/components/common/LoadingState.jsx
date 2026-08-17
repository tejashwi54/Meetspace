export function Spinner({ className = '' }) {
  return (
    <svg
      className={`animate-spin ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
      <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function LoadingState({ label = 'Loading…' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-ink-faint" role="status">
      <Spinner className="h-7 w-7 text-brand-500" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  )
}

export function RoomCardSkeleton() {
  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-card">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <div className="h-4 w-20 animate-pulse rounded bg-canvas" />
          <div className="h-3 w-28 animate-pulse rounded bg-canvas" />
        </div>
        <div className="h-9 w-9 animate-pulse rounded-xl bg-canvas" />
      </div>
      <div className="mt-5 h-6 w-24 animate-pulse rounded-full bg-canvas" />
      <div className="mt-4 h-3 w-full animate-pulse rounded bg-canvas" />
    </div>
  )
}

export function ScheduleSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="flex gap-3">
          <div className="h-10 w-14 animate-pulse rounded-lg bg-canvas" />
          <div className="h-10 flex-1 animate-pulse rounded-lg bg-canvas" />
          <div className="h-10 flex-1 animate-pulse rounded-lg bg-canvas" />
          <div className="h-10 flex-1 animate-pulse rounded-lg bg-canvas" />
        </div>
      ))}
    </div>
  )
}

export function BookingCardSkeleton() {
  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-card">
      <div className="h-3 w-16 animate-pulse rounded bg-canvas" />
      <div className="mt-2 h-4 w-40 animate-pulse rounded bg-canvas" />
      <div className="mt-4 h-3 w-32 animate-pulse rounded bg-canvas" />
    </div>
  )
}
