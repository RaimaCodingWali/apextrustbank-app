import { useEffect, useId, useRef } from 'react'
import { formatCurrency } from '../data/accounts'
import { useAccounts } from '../context/AccountsContext'

const STUDENT_ACCOUNT_ID = 'student-1'

const studentMeta = {
  studentName: 'Jordan Lee',
  school: 'State University',
  graduationYear: 2028,
}

const feeWaivers = [
  {
    id: 'fw-1',
    label: 'Monthly maintenance fee',
    status: 'Waived',
    detail: 'Waived with valid student ID through May 2028',
  },
  {
    id: 'fw-2',
    label: 'Out-of-network ATM fees',
    status: 'Waived',
    detail: 'Up to 4 reimbursements per statement cycle',
  },
  {
    id: 'fw-3',
    label: 'Overdraft protection transfer fee',
    status: 'Waived',
    detail: 'Applies to linked ApexTrust savings account',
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

type StudentBankingModalProps = {
  open: boolean
  onClose: () => void
}

export function StudentBankingModal({ open, onClose }: StudentBankingModalProps) {
  const titleId = useId()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const { getAccountById, getTransactionsForAccount } = useAccounts()
  const studentAccount = getAccountById(STUDENT_ACCOUNT_ID)
  const studentTransactions = getTransactionsForAccount(STUDENT_ACCOUNT_ID)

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

  if (!studentAccount) return null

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
        aria-label="Close student banking view"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />

      <aside
        id="student-banking-modal"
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
              Student banking
            </p>
            <h2 id={titleId} className="text-lg font-semibold text-white">
              {studentAccount.name}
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
              Student account balance
            </p>
            <p className="mt-2 text-3xl font-bold text-navy transition-all duration-300">
              {formatCurrency(studentAccount.balance)}
            </p>
            <p className="mt-2 text-sm text-navy/65">
              {studentMeta.studentName} · {studentMeta.school} · Class of{' '}
              {studentMeta.graduationYear}
            </p>
          </div>

          <section className="mt-5 rounded-xl border border-navy/10 bg-white p-4 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-navy/50">
              Account details
            </h3>
            <dl className="mt-3 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-navy/65">Account number</dt>
                <dd className="font-mono font-semibold text-navy">
                  {studentAccount.accountNumber}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-navy/65">Routing number</dt>
                <dd className="font-mono font-semibold text-navy">
                  {studentAccount.routingNumber}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-navy/65">Available balance</dt>
                <dd className="font-semibold text-navy">
                  {formatCurrency(studentAccount.balance)}
                </dd>
              </div>
            </dl>
          </section>

          <section className="mt-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-navy/50">
              Monthly fee waivers
            </h3>
            <ul className="mt-3 space-y-3">
              {feeWaivers.map((waiver) => (
                <li
                  key={waiver.id}
                  className="rounded-xl border border-emerald-200 bg-emerald-50 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold text-navy">
                      {waiver.label}
                    </p>
                    <span className="shrink-0 rounded-full bg-emerald-700 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
                      {waiver.status}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-navy/65">
                    {waiver.detail}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-navy/50">
              Recent student account transactions
            </h3>
            <ul className="mt-3 divide-y divide-navy/8 rounded-xl border border-navy/10 bg-white">
              {studentTransactions.map((transaction) => {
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
