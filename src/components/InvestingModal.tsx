import { useEffect, useId, useRef } from 'react'

const holdings = [
  {
    id: 'h-1',
    symbol: 'AAPL',
    name: 'Apple Inc.',
    type: 'stock' as const,
    shares: 42,
    price: 214.35,
    dayChange: 2.18,
    dayChangePercent: 1.03,
  },
  {
    id: 'h-2',
    symbol: 'MSFT',
    name: 'Microsoft Corp.',
    type: 'stock' as const,
    shares: 18,
    price: 428.9,
    dayChange: -3.42,
    dayChangePercent: -0.79,
  },
  {
    id: 'h-3',
    symbol: 'VTI',
    name: 'Vanguard Total Stock Market ETF',
    type: 'etf' as const,
    shares: 65,
    price: 278.12,
    dayChange: 1.05,
    dayChangePercent: 0.38,
  },
  {
    id: 'h-4',
    symbol: 'QQQ',
    name: 'Invesco QQQ Trust',
    type: 'etf' as const,
    shares: 22,
    price: 482.64,
    dayChange: 4.71,
    dayChangePercent: 0.99,
  },
]

const assetAllocation = [
  { label: 'US stocks', percent: 48, color: 'bg-navy' },
  { label: 'ETFs & index funds', percent: 32, color: 'bg-[#4a6fa5]' },
  { label: 'Cash & money market', percent: 12, color: 'bg-[#9aa8bc]' },
  { label: 'Bonds', percent: 8, color: 'bg-crimson' },
]

const recentActivities = [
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

type InvestingModalProps = {
  open: boolean
  onClose: () => void
}

export function InvestingModal({ open, onClose }: InvestingModalProps) {
  const titleId = useId()
  const closeButtonRef = useRef<HTMLButtonElement>(null)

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
  const totalGainLoss = 8426.35
  const totalGainPercent = 12.4
  const isTotalPositive = totalGainLoss >= 0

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
        aria-label="Close investment portfolio view"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />

      <aside
        id="investing-modal"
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
              Investing
            </p>
            <h2 id={titleId} className="text-lg font-semibold text-white">
              Investment portfolio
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
          <div className="rounded-xl border border-navy/10 bg-navy p-5 text-white shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
              Portfolio balance
            </p>
            <p className="mt-2 text-3xl font-bold">{formatCurrency(totalValue)}</p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <p
                className={`font-semibold ${
                  isDayPositive ? 'text-emerald-300' : 'text-red-300'
                }`}
              >
                {formatSignedCurrency(dayGainLoss)} today (
                {isDayPositive ? '+' : ''}
                {dayGainPercent.toFixed(2)}%)
              </p>
              <p
                className={`font-semibold ${
                  isTotalPositive ? 'text-emerald-300' : 'text-red-300'
                }`}
              >
                {formatSignedCurrency(totalGainLoss)} all time (+
                {totalGainPercent.toFixed(1)}%)
              </p>
            </div>
          </div>

          <section className="mt-5 rounded-xl border border-navy/10 bg-white p-4 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-navy/50">
              Asset allocation
            </h3>
            <div className="mt-3 flex h-3 overflow-hidden rounded-full">
              {assetAllocation.map((slice) => (
                <div
                  key={slice.label}
                  className={slice.color}
                  style={{ width: `${slice.percent}%` }}
                  title={`${slice.label}: ${slice.percent}%`}
                />
              ))}
            </div>
            <ul className="mt-4 space-y-2">
              {assetAllocation.map((slice) => (
                <li
                  key={slice.label}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="flex items-center gap-2 text-navy">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${slice.color}`}
                      aria-hidden="true"
                    />
                    {slice.label}
                  </span>
                  <span className="font-semibold text-navy">{slice.percent}%</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-navy/50">
              Top holdings
            </h3>
            <ul className="mt-3 space-y-3">
              {holdings.map((holding) => {
                const marketValue = holding.shares * holding.price
                const isPositive = holding.dayChange >= 0

                return (
                  <li
                    key={holding.id}
                    className="rounded-xl border border-navy/10 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <span className="rounded-md bg-navy/8 px-2 py-0.5 text-xs font-bold text-navy">
                          {holding.symbol}
                        </span>
                        <p className="mt-1 truncate text-sm font-semibold text-navy">
                          {holding.name}
                        </p>
                        <p className="mt-0.5 text-xs text-navy/55">
                          {holding.shares} shares · {formatCurrency(holding.price)}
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
                          today
                        </p>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>

          <section className="mt-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-navy/50">
              Recent investment activity
            </h3>
            <ul className="mt-3 divide-y divide-navy/8 rounded-xl border border-navy/10 bg-white">
              {recentActivities.map((activity) => {
                const isCredit = activity.amount >= 0

                return (
                  <li
                    key={activity.id}
                    className="flex items-start justify-between gap-3 px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-navy">
                        {activity.description}
                      </p>
                      <p className="mt-0.5 text-xs capitalize text-navy/55">
                        {activity.date} · {activity.type}
                      </p>
                    </div>
                    <p
                      className={`shrink-0 text-sm font-semibold ${
                        isCredit ? 'text-emerald-700' : 'text-navy'
                      }`}
                    >
                      {formatSignedCurrency(activity.amount, isCredit)}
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
