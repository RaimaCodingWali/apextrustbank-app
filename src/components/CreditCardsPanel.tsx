type CardTransaction = {
  id: string
  description: string
  date: string
  amount: number
}

const cardDetails = {
  name: 'ApexTrust Cash Rewards',
  cardNumber: '****4821',
  creditLimit: 10000,
  currentBalance: 1842.67,
  availableCredit: 8157.33,
  rewardsBalance: 24580,
  rewardsValue: 245.8,
}

const cardTransactions: CardTransaction[] = [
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

function BackIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M15 6l-6 6 6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

type CreditCardsPanelProps = {
  onBack: () => void
}

export function CreditCardsPanel({ onBack }: CreditCardsPanelProps) {
  const usagePercent = Math.round(
    (cardDetails.currentBalance / cardDetails.creditLimit) * 100,
  )

  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex items-center gap-2 border-b border-navy/10 bg-[#f4f6f9] px-3 py-3">
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-navy transition-colors hover:bg-navy/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          aria-label="Back to menu"
          onClick={onBack}
        >
          <BackIcon />
        </button>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-navy/50">
            Banking
          </p>
          <h3 className="text-base font-semibold text-navy">Credit Cards</h3>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <article className="overflow-hidden rounded-xl border border-navy/10 bg-linear-to-br from-crimson/90 via-[#e8223f]/80 to-[#8b0a22]/90 p-4 text-white shadow-md">
          <p className="text-xs font-semibold uppercase tracking-wide text-white/75">
            Cash Rewards
          </p>
          <h4 className="mt-1 text-base font-semibold">{cardDetails.name}</h4>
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

        <div className="mt-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-navy/50">
            Recent card transactions
          </h4>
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
        </div>
      </div>
    </div>
  )
}
