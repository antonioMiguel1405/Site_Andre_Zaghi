function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-md">
      {/* Image skeleton */}
      <div className="aspect-[4/3] w-full animate-pulse bg-brand-dark/5" />

      {/* Content skeleton */}
      <div className="p-5">
        <div className="mb-2 h-3 w-20 animate-pulse rounded bg-brand-dark/5" />
        <div className="mb-1 h-5 w-3/4 animate-pulse rounded bg-brand-dark/8" />
        <div className="mb-4 h-3 w-full animate-pulse rounded bg-brand-dark/5" />
        <div className="mb-1 h-7 w-1/2 animate-pulse rounded bg-brand-dark/8" />
        <div className="mb-4 h-3 w-24 animate-pulse rounded bg-brand-dark/5" />
        <div className="flex gap-4 border-t border-brand-dark/5 pt-4">
          <div className="h-4 w-10 animate-pulse rounded bg-brand-dark/5" />
          <div className="h-4 w-10 animate-pulse rounded bg-brand-dark/5" />
          <div className="h-4 w-16 animate-pulse rounded bg-brand-dark/5" />
        </div>
      </div>
    </div>
  )
}

export default function Loading() {
  return (
    <div className="min-h-screen bg-brand-bg">
      {/* Navbar skeleton */}
      <div className="fixed left-0 right-0 top-0 z-50 bg-white shadow-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="h-5 w-28 animate-pulse rounded bg-brand-dark/8" />
          <div className="hidden gap-8 md:flex">
            <div className="h-4 w-16 animate-pulse rounded bg-brand-dark/5" />
            <div className="h-4 w-24 animate-pulse rounded bg-brand-dark/5" />
            <div className="h-8 w-28 animate-pulse rounded bg-brand-accent/20" />
          </div>
        </div>
      </div>

      {/* Hero skeleton */}
      <div className="h-screen w-full animate-pulse bg-brand-dark/10" />

      {/* Cards skeleton */}
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 h-10 w-2/3 animate-pulse rounded bg-brand-dark/5" />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </div>
    </div>
  )
}
