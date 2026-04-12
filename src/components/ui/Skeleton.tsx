export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden bg-lm-surface rounded ${className}`}
    >
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-lm-border/60 to-transparent" />
    </div>
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-card border border-lm-border overflow-hidden">
      {/* Image Area */}
      <Skeleton className="aspect-square w-full rounded-none" />
      <div className="p-[14px]">
        {/* Brand + rating row */}
        <div className="flex justify-between mb-2">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-3 w-12" />
        </div>
        {/* Product name — 2 lines */}
        <Skeleton className="h-4 w-full mb-1" />
        <Skeleton className="h-4 w-3/4 mb-2" />
        {/* Color swatches */}
        <div className="flex gap-1.5 mb-2">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="w-4 h-4 rounded-full" />
          ))}
        </div>
        {/* Price */}
        <Skeleton className="h-5 w-28 mb-1" />
        {/* EMI line */}
        <Skeleton className="h-3 w-36 mb-3" />
        {/* Button */}
        <Skeleton className="h-9 w-full rounded-[8px]" />
      </div>
    </div>
  )
}
