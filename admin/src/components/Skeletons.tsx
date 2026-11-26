"use client";

export function SkeletonCard() {
  return (
    <div className="glass-card p-6 animate-pulse space-y-3">
      <div className="h-4 w-24 rounded-full bg-white/70" />
      <div className="h-8 w-16 rounded-lg bg-white/70" />
    </div>
  );
}

export function SkeletonRows({ count = 4 }: { count?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="glass-card p-4 animate-pulse flex items-center justify-between gap-4"
        >
          <div className="space-y-2 flex-1">
            <div className="h-4 w-1/3 rounded-full bg-white/70" />
            <div className="h-3 w-2/3 rounded-full bg-white/60" />
          </div>
          <div className="h-8 w-20 rounded-xl bg-white/70" />
        </div>
      ))}
    </div>
  );
}
