type Loan = {
  id: string
  type: 'auto' | 'mortgage'
  name: string
  accountNumber: string
  remainingBalance: number
  originalAmount: number
  monthlyPayment: number
  dueDate: string
  interestRate: number
}

const loans: Loan[] = [
  {
    id: 'auto-1',
    type: 'auto',
    name: '2024 Toyota Camry Auto Loan',
    accountNumber: '****7712',
    remainingBalance: 18420.55,
    originalAmount: 28500,
    monthlyPayment: 412.38,
    dueDate: 'Aug 12, 2026',
    interestRate: 4.29,
  },
  {
    id: 'mortgage-1',
    type: 'mortgage',
    name: 'Primary Residence Mortgage',
    accountNumber: '****3398',
    remainingBalance: 248750.0,
    originalAmount: 320000,
    monthlyPayment: 1896.42,
    dueDate: 'Aug 1, 2026',
    interestRate: 5.875,
  },
]

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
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

function AutoIcon({ className }: { className?: string }) {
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
        d="M5 16h14l-1.2-4.5a2 2 0 0 0-1.9-1.5H8.1a2 2 0 0 0-1.9 1.5L5 16z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="17.5" r="1.25" fill="currentColor" />
      <circle cx="16" cy="17.5" r="1.25" fill="currentColor" />
    </svg>
  )
}

function HomeIcon({ className }: { className?: string }) {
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
        d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  )
}

type LoansPanelProps = {
  onBack: () => void
}

export function LoansPanel({ onBack }: LoansPanelProps) {
  const totalRemaining = loans.reduce(
    (sum, loan) => sum + loan.remainingBalance,
    0,
  )
  const totalMonthly = loans.reduce(
    (sum, loan) => sum + loan.monthlyPayment,
    0,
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
          <h3 className="text-base font-semibold text-navy">Loans</h3>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="rounded-xl border border-navy/10 bg-navy p-4 text-white shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
            Loan portfolio
          </p>
          <p className="mt-2 text-2xl font-bold">
            {formatCurrency(totalRemaining)}
          </p>
          <p className="mt-1 text-sm text-white/75">Total remaining balance</p>
          <p className="mt-3 border-t border-white/15 pt-3 text-sm text-white/85">
            Combined monthly payment:{' '}
            <span className="font-semibold">{formatCurrency(totalMonthly)}</span>
          </p>
        </div>

        <div className="mt-5 space-y-4">
          {loans.map((loan) => {
            const paidPercent = Math.round(
              ((loan.originalAmount - loan.remainingBalance) /
                loan.originalAmount) *
                100,
            )
            const Icon = loan.type === 'auto' ? AutoIcon : HomeIcon
            const typeLabel =
              loan.type === 'auto' ? 'Auto loan' : 'Home mortgage'

            return (
              <article
                key={loan.id}
                className="rounded-xl border border-navy/10 bg-white p-4 shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eef1f7] text-navy">
                    <Icon />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-navy/50">
                      {typeLabel}
                    </p>
                    <h4 className="mt-0.5 text-sm font-semibold text-navy">
                      {loan.name}
                    </h4>
                    <p className="mt-0.5 font-mono text-xs text-navy/55">
                      {loan.accountNumber}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wide text-navy/50">
                      Remaining balance
                    </p>
                    <p className="mt-1 text-base font-bold text-navy">
                      {formatCurrency(loan.remainingBalance)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wide text-navy/50">
                      Monthly payment
                    </p>
                    <p className="mt-1 text-base font-bold text-navy">
                      {formatCurrency(loan.monthlyPayment)}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between rounded-lg bg-[#f4f6f9] px-3 py-2.5">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wide text-navy/50">
                      Payment due
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-navy">
                      {loan.dueDate}
                    </p>
                  </div>
                  <p className="text-xs font-medium text-navy/60">
                    {loan.interestRate}% APR
                  </p>
                </div>

                <div className="mt-3">
                  <div className="flex justify-between text-xs text-navy/55">
                    <span>{paidPercent}% paid off</span>
                    <span>
                      {formatCurrency(loan.originalAmount - loan.remainingBalance)}{' '}
                      of {formatCurrency(loan.originalAmount)}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-navy/10">
                    <div
                      className="h-full rounded-full bg-navy"
                      style={{ width: `${paidPercent}%` }}
                    />
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </div>
  )
}
