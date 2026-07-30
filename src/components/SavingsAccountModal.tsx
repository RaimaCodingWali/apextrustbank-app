import { useEffect, useId, useRef } from 'react'
import { formatCurrency } from '../data/accounts'
import { useAccounts } from '../context/AccountsContext'

const SAVINGS_ACCOUNT_ID = 'savings-1'

const savingsMeta = {
  apy: 4.25,
  interestEarnedYtd: 312.48,
  nextInterestDate: 'Aug 31, 2026',
}

const cdAccounts = [
  {
    id: 'cd-1',
    name: '12-Month CD',
    balance: 10000,
    accountNumber: '****6612',
    apy: 4.75,
    maturityDate: 'Mar 15, 2027',
    daysToMaturity: 228,
  },
  {
    id: 'cd-2',
    name: '6-Month CD',
    balance: 5000,
    accountNumber: '****7789',
    apy: 4.5,
    maturityDate: 'Nov 10, 2026',
    daysToMaturity: 103,
  },
]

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

type SavingsAccountModalProps = {
  open: boolean
  onClose: () => void
}

export function SavingsAccountModal({ open, onClose }: SavingsAccountModalProps) {
  const titleId = useId()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const { getAccountById, getTransactionsForAccount } = useAccounts()
  const savingsAccount = getAccountById(SAVINGS_ACCOUNT_ID)
  const savingsTransactions = getTransactionsForAccount(SAVINGS_ACCOUNT_ID)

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

  const totalCdBalance = cdAccounts.reduce((sum, cd) => sum + cd.balance, 0)

  if (!savingsAccount) return null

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
        aria-label="Close savings account view"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />

      <aside
        id="savings-account-modal"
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
              Savings & CDs
            </p>
            <h2 id={titleId} className="text-lg font-semibold text-white">
              {savingsAccount.name}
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
              Savings balance
            </p>
            <p className="mt-2 text-3xl font-bold text-navy transition-all duration-300">
              {formatCurrency(savingsAccount.balance)}
            </p>
            <p className="mt-1 text-sm text-navy/60">{savingsAccount.name}</p>
          </div>

          <section className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800/70">
              High-yield interest
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-emerald-900/65">Current APY</p>
                <p className="mt-0.5 text-xl font-bold text-emerald-900">
                  {savingsMeta.apy}%
                </p>
              </div>
              <div>
                <p className="text-emerald-900/65">Interest earned YTD</p>
                <p className="mt-0.5 text-base font-bold text-emerald-900">
                  {formatCurrency(savingsMeta.interestEarnedYtd)}
                </p>
              </div>
            </div>
            <p className="mt-3 border-t border-emerald-200/80 pt-3 text-xs text-emerald-900/70">
              Next interest payment: {savingsMeta.nextInterestDate}
            </p>
          </section>

          <section className="mt-4 rounded-xl border border-navy/10 bg-white p-4 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-navy/50">
              Account details
            </h3>
            <dl className="mt-3 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-navy/65">Account number</dt>
                <dd className="font-mono font-semibold text-navy">
                  {savingsAccount.accountNumber}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-navy/65">Routing number</dt>
                <dd className="font-mono font-semibold text-navy">
                  {savingsAccount.routingNumber}
                </dd>
              </div>
            </dl>
          </section>

          <section className="mt-6">
            <div className="flex items-end justify-between gap-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-navy/50">
                CD maturities
              </h3>
              <p className="text-xs font-semibold text-navy/55">
                Total CDs: {formatCurrency(totalCdBalance)}
              </p>
            </div>
            <ul className="mt-3 space-y-3">
              {cdAccounts.map((cd) => (
                <li
                  key={cd.id}
                  className="rounded-xl border border-navy/10 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-navy">{cd.name}</p>
                      <p className="mt-0.5 font-mono text-xs text-navy/55">
                        {cd.accountNumber}
                      </p>
                    </div>
                    <p className="text-base font-bold text-navy">
                      {formatCurrency(cd.balance)}
                    </p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-navy/65">
                    <span>
                      <span className="font-semibold text-navy">APY:</span> {cd.apy}%
                    </span>
                    <span>
                      <span className="font-semibold text-navy">Matures:</span>{' '}
                      {cd.maturityDate}
                    </span>
                    <span>
                      <span className="font-semibold text-navy">Days left:</span>{' '}
                      {cd.daysToMaturity}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-navy/50">
              Recent savings activity
            </h3>
            <ul className="mt-3 divide-y divide-navy/8 rounded-xl border border-navy/10 bg-white">
              {savingsTransactions.map((transaction) => {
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
