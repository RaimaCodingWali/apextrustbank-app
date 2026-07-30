import { useEffect, useId, useRef } from 'react'

const mortgage = {
  name: 'Primary Residence Mortgage',
  accountNumber: '****3398',
  propertyAddress: '1248 Oakwood Lane, Charlotte, NC 28202',
  remainingPrincipal: 248750.0,
  originalAmount: 320000,
  monthlyPayment: 1896.42,
  interestRate: 5.875,
  dueDate: 'Aug 1, 2026',
  loanTerm: '30-year fixed',
  escrowIncluded: true,
}

const recentPayments = [
  {
    id: 'mp-1',
    description: 'Monthly mortgage payment',
    date: 'Jul 1, 2026',
    amount: -1896.42,
  },
  {
    id: 'mp-2',
    description: 'Monthly mortgage payment',
    date: 'Jun 1, 2026',
    amount: -1896.42,
  },
  {
    id: 'mp-3',
    description: 'Extra principal payment',
    date: 'May 15, 2026',
    amount: -500.0,
  },
]

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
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

type HomeLoansModalProps = {
  open: boolean
  onClose: () => void
}

export function HomeLoansModal({ open, onClose }: HomeLoansModalProps) {
  const titleId = useId()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const paidPercent = Math.round(
    ((mortgage.originalAmount - mortgage.remainingPrincipal) /
      mortgage.originalAmount) *
      100,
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
        aria-label="Close home loan view"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />

      <aside
        id="home-loans-modal"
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
              Home loan
            </p>
            <h2 id={titleId} className="text-lg font-semibold text-white">
              {mortgage.name}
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
          <div className="rounded-xl border border-navy/10 bg-[#f4f6f9] p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-navy/50">
              Remaining principal balance
            </p>
            <p className="mt-2 text-3xl font-bold text-navy">
              {formatCurrency(mortgage.remainingPrincipal)}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-navy/65">
              {mortgage.propertyAddress}
            </p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-navy/10 bg-white p-3 shadow-sm">
              <p className="text-[11px] font-bold uppercase tracking-wide text-navy/50">
                Monthly payment
              </p>
              <p className="mt-1 text-lg font-bold text-navy">
                {formatCurrency(mortgage.monthlyPayment)}
              </p>
              {mortgage.escrowIncluded && (
                <p className="mt-0.5 text-xs text-navy/55">Includes escrow</p>
              )}
            </div>
            <div className="rounded-xl border border-navy/10 bg-white p-3 shadow-sm">
              <p className="text-[11px] font-bold uppercase tracking-wide text-navy/50">
                Interest rate
              </p>
              <p className="mt-1 text-lg font-bold text-navy">
                {mortgage.interestRate}%
              </p>
              <p className="mt-0.5 text-xs text-navy/55">{mortgage.loanTerm}</p>
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-crimson/15 bg-[#fff8f9] p-4">
            <p className="text-[11px] font-bold uppercase tracking-wide text-crimson/80">
              Payment due date
            </p>
            <p className="mt-1 text-xl font-bold text-navy">{mortgage.dueDate}</p>
            <p className="mt-0.5 text-sm text-navy/65">
              Next payment of {formatCurrency(mortgage.monthlyPayment)} is scheduled
            </p>
          </div>

          <section className="mt-5 rounded-xl border border-navy/10 bg-white p-4 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-navy/50">
              Mortgage details
            </h3>
            <dl className="mt-3 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-navy/65">Loan account</dt>
                <dd className="font-mono font-semibold text-navy">
                  {mortgage.accountNumber}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-navy/65">Original loan amount</dt>
                <dd className="font-semibold text-navy">
                  {formatCurrency(mortgage.originalAmount)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-navy/65">Principal paid</dt>
                <dd className="font-semibold text-emerald-700">
                  {formatCurrency(mortgage.originalAmount - mortgage.remainingPrincipal)}
                </dd>
              </div>
            </dl>
            <div className="mt-4">
              <div className="flex justify-between text-xs text-navy/55">
                <span>{paidPercent}% paid off</span>
                <span>{100 - paidPercent}% remaining</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-navy/10">
                <div
                  className="h-full rounded-full bg-navy"
                  style={{ width: `${paidPercent}%` }}
                />
              </div>
            </div>
          </section>

          <section className="mt-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-navy/50">
              Recent payments
            </h3>
            <ul className="mt-3 divide-y divide-navy/8 rounded-xl border border-navy/10 bg-white">
              {recentPayments.map((payment) => (
                <li
                  key={payment.id}
                  className="flex items-start justify-between gap-3 px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-navy">
                      {payment.description}
                    </p>
                    <p className="mt-0.5 text-xs text-navy/55">{payment.date}</p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold text-navy">
                    {formatCurrency(Math.abs(payment.amount))}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </aside>
    </div>
  )
}
