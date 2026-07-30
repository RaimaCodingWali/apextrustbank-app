import { useEffect, useId, useRef } from 'react'

const cardDetails = {
  name: 'ApexTrust Cash Rewards',
  cardNumber: '****4821',
  creditLimit: 10000,
  currentBalance: 1842.67,
  availableCredit: 8157.33,
  rewardsBalance: 24580,
  rewardsValue: 245.8,
}

const cardTransactions = [
  {
    id: 'cc-1',
    description: 'Amazon.com',
    date: 'Jul 29, 2026',
    amount: -129.99,
  },
  {
    id: 'cc-2',
    description: 'Payment Received',
    date: 'Jul 26, 2026',
    amount: 500.0,
  },
  {
    id: 'cc-3',
    description: 'Shell Gas Station',
    date: 'Jul 24, 2026',
    amount: -45.2,
  },
  {
    id: 'cc-4',
    description: '3% Category Cash Back',
    date: 'Jul 23, 2026',
    amount: 3.87,
  },
  {
    id: 'cc-5',
    description: 'Target Store',
    date: 'Jul 22, 2026',
    amount: -67.14,
  },
]

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

function formatPoints(points: number) {
  return new Intl.NumberFormat('en-US').format(points)
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6 6l12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

type CreditCardsModalProps = {
  open: boolean
  onClose: () => void
}

export function CreditCardsModal({ open, onClose }: CreditCardsModalProps) {
  const titleId = useId()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const usagePercent = Math.round(
    (cardDetails.currentBalance / cardDetails.creditLimit) * 100,
  )

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  return (
    <div
      className={`fixed inset-0 z-[60] flex justify-center transition-opacity duration-300 ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!open}
    >
      <button
        type="button"
        className="absolute inset-0 bg-navy/60 backdrop-blur-[2px]"
        aria-label="Close credit card view"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />

      <aside
        id="credit-cards-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative flex h-full w-full max-w-lg flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-navy/10 bg-navy px-4 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
              Credit card
            </p>
            <h2 id={titleId} className="text-lg font-semibold text-white">
              {cardDetails.name}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="Close"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6">
          <article className="overflow-hidden rounded-xl border border-navy/10 bg-linear-to-br from-crimson/90 via-[#e8223f]/80 to-[#8b0a22]/90 p-4 text-white shadow-md">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/75">
              Cash Rewards
            </p>
            <h3 className="mt-1 text-base font-semibold">{cardDetails.name}</h3>
            <p className="mt-1 font-mono text-sm text-white/70">
              {cardDetails.cardNumber}
            </p>
            <div className="mt-4">
              <div className="flex justify-between text-xs text-white/75">
                <span>{usagePercent}% used</span>
                <span>{formatCurrency(cardDetails.availableCredit)} available</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-white/90"
                  style={{ width: `${usagePercent}%` }}
                />
              </div>
            </div>
          </article>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-navy/10 bg-white p-3 shadow-sm">
              <p className="text-[11px] font-bold uppercase tracking-wide text-navy/50">
                Current balance
              </p>
              <p className="mt-1 text-lg font-bold text-navy">
                {formatCurrency(cardDetails.currentBalance)}
              </p>
            </div>
            <div className="rounded-xl border border-navy/10 bg-white p-3 shadow-sm">
              <p className="text-[11px] font-bold uppercase tracking-wide text-navy/50">
                Available credit
              </p>
              <p className="mt-1 text-lg font-bold text-emerald-700">
                {formatCurrency(cardDetails.availableCredit)}
              </p>
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-crimson/15 bg-[#fff5f7] p-4">
            <p className="text-[11px] font-bold uppercase tracking-wide text-crimson/80">
              Rewards balance
            </p>
            <p className="mt-1 text-xl font-bold text-navy">
              {formatPoints(cardDetails.rewardsBalance)} pts
            </p>
            <p className="mt-0.5 text-sm text-navy/65">
              Redeemable value: {formatCurrency(cardDetails.rewardsValue)}
            </p>
          </div>

          <section className="mt-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-navy/50">
              Recent card transactions
            </h3>
            <ul className="mt-3 divide-y divide-navy/8 rounded-xl border border-navy/10 bg-white">
              {cardTransactions.map((transaction) => {
                const isCredit = transaction.amount >= 0

                return (
                  <li
                    key={transaction.id}
                    className="flex items-start justify-between gap-3 px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-navy">
                        {transaction.description}
                      </p>
                      <p className="mt-0.5 text-xs text-navy/55">
                        {transaction.date}
                      </p>
                    </div>
                    <p
                      className={`shrink-0 text-sm font-semibold ${
                        isCredit ? 'text-emerald-700' : 'text-navy'
                      }`}
                    >
                      {isCredit ? '+' : '-'}
                      {formatCurrency(Math.abs(transaction.amount))}
                    </p>
                  </li>
                )
              })}
            </ul>
          </section>
        </div>
      </aside>
    </div>
  )
}
