import { useState } from 'react'
import { formatAccountTypeLabel, formatCurrency } from '../data/accounts'
import { useAccounts } from '../context/AccountsContext'
import { TransferModal } from './TransferModal'

function TransferIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M7 7h11M14 4l4 3-4 3M17 17H6M10 20l-4-3 4-3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function AccountDashboardSection() {
  const { accounts } = useAccounts()
  const [transferOpen, setTransferOpen] = useState(false)

  return (
    <>
      <section
        className="border-b border-navy/8 bg-[#f4f6f9] px-4 py-8"
        aria-labelledby="accounts-dashboard-heading"
      >
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-navy/50">
              Your accounts
            </p>
            <h2
              id="accounts-dashboard-heading"
              className="mt-1 text-[1.65rem] font-semibold leading-tight tracking-tight text-navy"
            >
              Account overview
            </h2>
          </div>
        </div>

        <ul className="mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {accounts.map((account) => (
            <li
              key={account.id}
              className="min-w-[14.5rem] flex-1 snap-start rounded-xl border border-navy/10 bg-white p-4 shadow-[0_2px_12px_rgba(1,33,105,0.08)]"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-navy/50">
                {formatAccountTypeLabel(account.type)}
              </p>
              <p className="mt-2 text-2xl font-bold text-navy transition-all duration-300">
                {formatCurrency(account.balance)}
              </p>
              <p className="mt-1 text-sm font-semibold text-navy/80">{account.name}</p>
              <p className="mt-0.5 font-mono text-xs text-navy/55">
                {account.accountNumber}
              </p>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-full bg-crimson py-4 text-base font-semibold text-white shadow-[0_4px_16px_rgba(220,20,60,0.35)] transition-colors hover:bg-crimson/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          onClick={() => setTransferOpen(true)}
        >
          <TransferIcon />
          Transfer
        </button>
      </section>

      <TransferModal open={transferOpen} onClose={() => setTransferOpen(false)} />
    </>
  )
}
