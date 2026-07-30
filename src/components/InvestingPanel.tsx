type Holding = {
  id: string
  symbol: string
  name: string
  type: 'stock' | 'etf'
  shares: number
  price: number
  dayChange: number
  dayChangePercent: number
}

type InvestmentTransaction = {
  id: string
  description: string
  date: string
  amount: number
  type: 'buy' | 'sell' | 'dividend'
}

const holdings: Holding[] = [
  {
    id: 'h-1',
    symbol: 'AAPL',
    name: 'Apple Inc.',
    type: 'stock',
    shares: 42,
    price: 214.35,
    dayChange: 2.18,
    dayChangePercent: 1.03,
  },
  {
    id: 'h-2',
    symbol: 'MSFT',
    name: 'Microsoft Corp.',
    type: 'stock',
    shares: 18,
    price: 428.9,
    dayChange: -3.42,
    dayChangePercent: -0.79,
  },
  {
    id: 'h-3',
    symbol: 'VTI',
    name: 'Vanguard Total Stock Market ETF',
    type: 'etf',
    shares: 65,
    price: 278.12,
    dayChange: 1.05,
    dayChangePercent: 0.38,
  },
  {
    id: 'h-4',
    symbol: 'QQQ',
    name: 'Invesco QQQ Trust',
    type: 'etf',
    shares: 22,
    price: 482.64,
    dayChange: 4.71,
    dayChangePercent: 0.99,
  },
]

const recentTransactions: InvestmentTransaction[] = [
  {
    id: 'inv-1',
    description: 'Buy VTI — 5 shares',
    date: 'Jul 29, 2026',
    amount: -1390.6,
    type: 'buy',
  },
  {
    id: 'inv-2',
    description: 'Dividend — AAPL',
    date: 'Jul 28, 2026',
    amount: 29.4,
    type: 'dividend',
  },
  {
    id: 'inv-3',
    description: 'Sell MSFT — 2 shares',
    date: 'Jul 25, 2026',
    amount: 854.2,
    type: 'sell',
  },
  {
    id: 'inv-4',
    description: 'Buy QQQ — 3 shares',
    date: 'Jul 22, 2026',
    amount: -1434.81,
    type: 'buy',
  },
]

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

function formatSignedCurrency(amount: number, showPlus = true) {
  const formatted = formatCurrency(Math.abs(amount))
  if (amount > 0 && showPlus) return `+${formatted}`
  if (amount < 0) return `-${formatted}`
  return formatted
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

type InvestingPanelProps = {
  onBack: () => void
}

export function InvestingPanel({ onBack }: InvestingPanelProps) {
  const totalValue = holdings.reduce(
    (sum, holding) => sum + holding.shares * holding.price,
    0,
  )
  const dayGainLoss = holdings.reduce(
    (sum, holding) => sum + holding.shares * holding.dayChange,
    0,
  )
  const dayGainPercent = (dayGainLoss / (totalValue - dayGainLoss)) * 100
  const isDayPositive = dayGainLoss >= 0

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
            Investing
          </p>
          <h3 className="text-base font-semibold text-navy">Portfolio</h3>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="rounded-xl border border-navy/10 bg-navy p-4 text-white shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
            Total portfolio value
          </p>
          <p className="mt-2 text-2xl font-bold">{formatCurrency(totalValue)}</p>
          <p
            className={`mt-2 text-sm font-semibold ${
              isDayPositive ? 'text-emerald-300' : 'text-red-300'
            }`}
          >
            {formatSignedCurrency(dayGainLoss)} today (
            {isDayPositive ? '+' : ''}
            {dayGainPercent.toFixed(2)}%)
          </p>
        </div>

        <div className="mt-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-navy/50">
            Holdings
          </h4>
          <ul className="mt-3 space-y-3">
            {holdings.map((holding) => {
              const marketValue = holding.shares * holding.price
              const isPositive = holding.dayChange >= 0
              const typeLabel = holding.type === 'stock' ? 'Stock' : 'ETF'

              return (
                <li
                  key={holding.id}
                  className="rounded-xl border border-navy/10 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-navy/8 px-2 py-0.5 text-xs font-bold text-navy">
                          {holding.symbol}
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-wide text-navy/45">
                          {typeLabel}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-sm font-semibold text-navy">
                        {holding.name}
                      </p>
                      <p className="mt-0.5 text-xs text-navy/55">
                        {holding.shares} shares · {formatCurrency(holding.price)}{' '}
                        / share
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-base font-bold text-navy">
                        {formatCurrency(marketValue)}
                      </p>
                      <p
                        className={`mt-0.5 text-xs font-semibold ${
                          isPositive ? 'text-emerald-700' : 'text-crimson'
                        }`}
                      >
                        {formatSignedCurrency(holding.dayChange * holding.shares)}{' '}
                        ({isPositive ? '+' : ''}
                        {holding.dayChangePercent.toFixed(2)}%)
                      </p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="mt-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-navy/50">
            Recent investment activity
          </h4>
          <ul className="mt-3 divide-y divide-navy/8 rounded-xl border border-navy/10 bg-white">
            {recentTransactions.map((transaction) => {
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
                    <p className="mt-0.5 text-xs capitalize text-navy/55">
                      {transaction.date} · {transaction.type}
                    </p>
                  </div>
                  <p
                    className={`shrink-0 text-sm font-semibold ${
                      isCredit ? 'text-emerald-700' : 'text-navy'
                    }`}
                  >
                    {formatSignedCurrency(transaction.amount, isCredit)}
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
