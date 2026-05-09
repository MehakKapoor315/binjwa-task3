export function LoadingSkeleton() {
  return (
    <div className="space-y-2 rounded-2xl bg-white p-4 shadow-premium">
      {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-9 animate-pulse rounded-xl bg-[#FF8C1A]/20" />)}
    </div>
  );
}
