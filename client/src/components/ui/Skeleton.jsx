export function Skeleton({ className = '' }) {
  return (
    <div className={`animate-pulse bg-white/5 rounded-lg ${className}`} />
  )
}

export function ResultsSkeleton() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      {/* Header skeleton */}
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-9 w-80" />
          <Skeleton className="h-4 w-60" />
        </div>
        <div className="flex gap-3">
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-10 w-32" />
        </div>
      </div>

      {/* Score row */}
      <div className="grid sm:grid-cols-3 gap-6">
        {[1,2,3].map(i => (
          <div key={i} className="card p-6 space-y-4">
            <Skeleton className="h-4 w-32 mx-auto" />
            <Skeleton className="h-40 w-40 rounded-full mx-auto" />
            <Skeleton className="h-8 w-36 mx-auto rounded-full" />
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-6 space-y-4">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-52 w-full" />
        </div>
        <div className="card p-6 space-y-4">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-52 w-full" />
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-white/5 space-y-2">
          <Skeleton className="h-5 w-64" />
          <Skeleton className="h-4 w-48" />
        </div>
        {[1,2,3,4,5,6].map(i => (
          <div key={i} className="px-6 py-4 border-b border-white/5 flex gap-6">
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-4 w-12" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-8" />
            <Skeleton className="h-4 w-8" />
            <Skeleton className="h-5 w-16 rounded-full" />
            <Skeleton className="h-4 w-10" />
          </div>
        ))}
      </div>
    </div>
  )
}
