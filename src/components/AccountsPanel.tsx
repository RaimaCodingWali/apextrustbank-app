import { useState } from 'react'
import { formatAccountTypeLabel, formatCurrency } from '../data/accounts'
import { useAccounts } from '../context/AccountsContext'
import { TransferModal } from './TransferModal'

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

type AccountsPanelProps = {
  onBack: () => void
}

export function AccountsPanel({ onBack }: AccountsPanelProps) {
  const { accounts, transactions } = useAccounts()
  const [transferOpen, setTransferOpen] = useState(false)

  return (
    <>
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
          <div className="flex-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-navy/50">
              Banking
            </p>
            <h3 className="text-base font-semibold text-navy">Accounts</h3>
          </div>
          <button
            type="button"
            className="rounded-full bg-crimson px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-crimson/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            onClick={() => setTransferOpen(true)}
          >
            Transfer
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          <div className="space-y-3">
            {accounts.map((account) => (
              <article
                key={account.id}
                className="rounded-xl border border-navy/10 bg-white p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-navy/50">
                      {formatAccountTypeLabel(account.type)}
                    </p>
                    <h4 className="mt-0.5 text-sm font-semibold text-navy">
                      {account.name}
                    </h4>
                    <p className="mt-1 font-mono text-xs text-navy/55">
                      {account.accountNumber}
                    </p>
                  </div>
                  <p className="text-lg font-bold text-navy transition-all duration-300">
                    {formatCurrency(account.balance)}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-navy/50">
              Recent transactions
            </h4>
            <ul className="mt-3 divide-y divide-navy/8 rounded-xl border border-navy/10 bg-white">
              {transactions.slice(0, 8).map((transaction) => {
                const account = accounts.find((a) => a.id === transaction.accountId)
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
                        {account ? ` · ${account.accountNumber}` : ''}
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

      <TransferModal open={transferOpen} onClose={() => setTransferOpen(false)} />
    </>
  )
}
