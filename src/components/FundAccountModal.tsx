import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { formatAccountTypeLabel, formatCurrency } from '../data/accounts'
import { useAccounts } from '../context/AccountsContext'

const depositPresets = [100, 300, 500]

const fundingSources = [
  {
    id: 'external-chase',
    label: 'Chase Total Checking',
    detail: 'External bank · ···8834',
    type: 'External bank',
  },
  {
    id: 'external-wells',
    label: 'Wells Fargo Everyday Checking',
    detail: 'External bank · ···1209',
    type: 'External bank',
  },
  {
    id: 'debit-visa',
    label: 'ApexTrust Visa Debit',
    detail: 'Debit card · ···4821',
    type: 'Debit card',
  },
]

const inputClassName =
  'mt-2 w-full rounded-lg border border-navy/20 bg-white px-3 py-3 text-base text-navy shadow-sm outline-none transition-[border-color,box-shadow] focus:border-navy focus:ring-2 focus:ring-navy/15'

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

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M5 12l5 5L19 7"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

type FundAccountModalProps = {
  open: boolean
  onClose: () => void
  defaultAmount?: number
}

type SuccessDetails = {
  amount: number
  accountId: string
  fundingSourceLabel: string
}

export function FundAccountModal({
  open,
  onClose,
  defaultAmount,
}: FundAccountModalProps) {
  const titleId = useId()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const { accounts, getAccountById, depositFunds } = useAccounts()
  const [accountId, setAccountId] = useState('')
  const [fundingSourceId, setFundingSourceId] = useState(fundingSources[0]?.id ?? '')
  const [amount, setAmount] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<SuccessDetails | null>(null)

  useEffect(() => {
    if (!open) {
      setAccountId('')
      setFundingSourceId(fundingSources[0]?.id ?? '')
      setAmount('')
      setError(null)
      setSuccess(null)
      return
    }

    setAccountId(accounts[0]?.id ?? '')
    if (defaultAmount) {
      setAmount(String(defaultAmount))
    }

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
  }, [open, onClose, defaultAmount, accounts])

  const selectedFundingSource = fundingSources.find(
    (source) => source.id === fundingSourceId,
  )
  const selectedAccount = getAccountById(accountId)
  const successAccount = success ? getAccountById(success.accountId) : undefined

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)

    if (!selectedFundingSource) {
      setError('Select a funding source.')
      return
    }

    const parsedAmount = Number.parseFloat(amount)
    const result = depositFunds(
      accountId,
      parsedAmount,
      selectedFundingSource.label,
    )

    if (!result.success) {
      setError(result.error)
      return
    }

    setSuccess({
      amount: result.amount,
      accountId: result.accountId,
      fundingSourceLabel: result.fundingSourceLabel,
    })
  }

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
        aria-label="Close fund account"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />

      <aside
        id="fund-account-modal"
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
              Add money
            </p>
            <h2 id={titleId} className="text-lg font-semibold text-white">
              Fund account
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
          {success && successAccount ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 animate-[bounce_0.6s_ease-in-out_1]">
                <CheckIcon className="text-emerald-700" />
              </div>
              <p className="mt-4 text-lg font-semibold text-emerald-900">
                Deposit complete
              </p>
              <p className="mt-2 text-sm leading-relaxed text-emerald-900/75">
                {formatCurrency(success.amount)} from {success.fundingSourceLabel}{' '}
                has been added to {successAccount.name}.
              </p>
              <dl className="mt-5 rounded-lg bg-white/70 p-4 text-left text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-navy/65">New balance</dt>
                  <dd className="font-semibold text-navy">
                    {formatCurrency(successAccount.balance)}
                  </dd>
                </div>
              </dl>
              <button
                type="button"
                className="mt-6 w-full rounded-full bg-navy py-3.5 text-base font-semibold text-white transition-colors hover:bg-navy-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
                onClick={onClose}
              >
                Return to dashboard
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="fund-account"
                  className="block text-sm font-semibold text-navy"
                >
                  Deposit to
                </label>
                <select
                  id="fund-account"
                  name="account"
                  required
                  value={accountId}
                  onChange={(event) => setAccountId(event.target.value)}
                  className={inputClassName}
                >
                  {accounts.map((account) => (
                    <option key={account.id} value={account.id}>
                      {formatAccountTypeLabel(account.type)} · {account.name} (
                      {formatCurrency(account.balance)})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <p className="text-sm font-semibold text-navy">Deposit amount</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {depositPresets.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                        amount === String(preset)
                          ? 'bg-navy text-white'
                          : 'border border-navy/20 bg-white text-navy hover:border-navy/35 hover:bg-navy/[0.03]'
                      }`}
                      onClick={() => setAmount(String(preset))}
                    >
                      {formatCurrency(preset)}
                    </button>
                  ))}
                </div>
                <div className="relative mt-3">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base font-semibold text-navy/45">
                    $
                  </span>
                  <input
                    id="fund-amount"
                    name="amount"
                    type="number"
                    inputMode="decimal"
                    min="0.01"
                    step="0.01"
                    required
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                    placeholder="0.00"
                    className={`${inputClassName} pl-7`}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="fund-source"
                  className="block text-sm font-semibold text-navy"
                >
                  Funding source
                </label>
                <select
                  id="fund-source"
                  name="fundingSource"
                  required
                  value={fundingSourceId}
                  onChange={(event) => setFundingSourceId(event.target.value)}
                  className={inputClassName}
                >
                  {fundingSources.map((source) => (
                    <option key={source.id} value={source.id}>
                      {source.label} ({source.type})
                    </option>
                  ))}
                </select>
                {selectedFundingSource && (
                  <p className="mt-1.5 text-xs text-navy/55">
                    {selectedFundingSource.detail}
                  </p>
                )}
              </div>

              {selectedAccount && amount && (
                <div className="rounded-xl border border-navy/10 bg-[#f4f6f9] p-4 text-sm text-navy/75">
                  <p>
                    You are depositing{' '}
                    <span className="font-semibold text-navy">
                      {formatCurrency(Number.parseFloat(amount) || 0)}
                    </span>{' '}
                    into {selectedAccount.name}
                    {selectedFundingSource
                      ? ` from ${selectedFundingSource.label}.`
                      : '.'}
                  </p>
                </div>
              )}

              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-crimson/20 bg-crimson/5 px-3 py-2.5 text-sm font-medium text-crimson"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-navy py-3.5 text-base font-semibold text-white shadow-md transition-colors hover:bg-navy-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
              >
                Confirm deposit
              </button>
            </form>
          )}
        </div>
      </aside>
    </div>
  )
}
