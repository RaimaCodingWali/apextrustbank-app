import { CardChip } from './CardChip'

type CardVariant = 'red' | 'silver' | 'blue'

const variantStyles: Record<
  CardVariant,
  { gradient: string; accent: string; label: string }
> = {
  red: {
    gradient:
      'from-crimson/90 via-[#e8223f]/75 to-[#8b0a22]/85',
    accent: 'text-white/90',
    label: 'Cash Rewards',
  },
  silver: {
    gradient:
      'from-white/50 via-slate-300/45 to-slate-500/55',
    accent: 'text-navy/80',
    label: 'Unlimited Cash',
  },
  blue: {
    gradient:
      'from-[#1e4db7]/80 via-navy/75 to-[#001440]/90',
    accent: 'text-white/90',
    label: 'Travel Points',
  },
}

export function CardMockup({
  variant,
  productLabel,
  className,
}: {
  variant: CardVariant
  productLabel?: string
  className?: string
}) {
  const styles = variantStyles[variant]
  const label = productLabel ?? styles.label

  return (
    <div
      className={`relative aspect-[1.586/1] w-[9.25rem] shrink-0 overflow-hidden rounded-2xl border border-white/25 bg-linear-to-br ${styles.gradient} p-3 shadow-[0_8px_32px_rgba(0,0,0,0.25)] backdrop-blur-md sm:w-[10.5rem] ${className ?? ''}`}
    >
      <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/15 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-8 -left-4 h-20 w-28 rounded-full bg-white/10 blur-xl" />

      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <CardChip className="h-6 w-8 sm:h-7 sm:w-9" />
          <span
            className={`text-[9px] font-semibold uppercase tracking-wider sm:text-[10px] ${styles.accent}`}
          >
            {label}
          </span>
        </div>

        <div>
          <p
            className={`font-semibold tracking-tight ${styles.accent} text-[11px] sm:text-xs`}
          >
            ApexTrust
          </p>
          <p
            className={`mt-1 font-mono text-[10px] tracking-widest sm:text-[11px] ${variant === 'silver' ? 'text-navy/55' : 'text-white/55'}`}
          >
            •••• 4821
          </p>
        </div>
      </div>
    </div>
  )
}
