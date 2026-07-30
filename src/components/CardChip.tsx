export function CardChip({ className }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[4px] bg-linear-to-br from-amber-200/90 via-amber-400/80 to-amber-600/70 shadow-inner ${className ?? ''}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 opacity-40">
        <div className="absolute left-[18%] top-0 h-full w-px bg-amber-900/30" />
        <div className="absolute left-[38%] top-0 h-full w-px bg-amber-900/30" />
        <div className="absolute left-[58%] top-0 h-full w-px bg-amber-900/30" />
        <div className="absolute left-[78%] top-0 h-full w-px bg-amber-900/30" />
        <div className="absolute left-0 top-[35%] h-px w-full bg-amber-900/25" />
        <div className="absolute left-0 top-[65%] h-px w-full bg-amber-900/25" />
      </div>
    </div>
  )
}
