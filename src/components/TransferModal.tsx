import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react'
import { formatAccountTypeLabel, formatCurrency } from '../data/accounts'
import { useAccounts } from '../context/AccountsContext'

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

type TransferModalProps = {
  open: boolean
  onClose: () => void
  defaultFromAccountId?: string
}

type SuccessDetails = {
  amount: number
  fromAccountId: string
  toAccountId: string
}

export function TransferModal({
  open,
  onClose,
  defaultFromAccountId,
}: TransferModalProps) {
  const titleId = useId()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const { accounts, getAccountById, transferFunds } = useAccounts()
  const [fromAccountId, setFromAccountId] = useState('')
  const [toAccountId, setToAccountId] = useState('')
  const [amount, setAmount] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<SuccessDetails | null>(null)

  useEffect(() => {
    if (!open) {
      setFromAccountId('')
      setToAccountId('')
      setAmount('')
      setError(null)
      setSuccess(null)
      return
    }

    setFromAccountId(defaultFromAccountId ?? accounts[0]?.id ?? '')
    setToAccountId(
      accounts.find((account) => account.id !== defaultFromAccountId)?.id ?? '',
    )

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
  }, [open, onClose, defaultFromAccountId, accounts])

  const destinationOptions = useMemo(
    () => accounts.filter((account) => account.id !== fromAccountId),
    [accounts, fromAccountId],
  )

  const fromAccount = getAccountById(fromAccountId)
  const toAccount = getAccountById(toAccountId)

  const handleFromChange = (nextFromId: string) => {
    setFromAccountId(nextFromId)
    if (nextFromId === toAccountId) {
      const fallback = accounts.find((account) => account.id !== nextFromId)
      setToAccountId(fallback?.id ?? '')
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)

    const parsedAmount = Number.parseFloat(amount)
    const result = transferFunds(fromAccountId, toAccountId, parsedAmount)

    if (!result.success) {
      setError(result.error)
      return
    }

    setSuccess({
      amount: result.amount,
      fromAccountId: result.fromAccountId,
      toAccountId: result.toAccountId,
    })
  }

  const successFrom = success ? getAccountById(success.fromAccountId) : undefined
  const successTo = success ? getAccountById(success.toAccountId) : undefined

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
        aria-label="Close transfer"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />

      <aside
        id="transfer-modal"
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
              Move money
            </p>
            <h2 id={titleId} className="text-lg font-semibold text-white">
              Transfer funds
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
          {success && successFrom && successTo ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 animate-[bounce_0.6s_ease-in-out_1]">
                <CheckIcon className="text-emerald-700" />
              </div>
              <p className="mt-4 text-lg font-semibold text-emerald-900">
                Transfer complete
              </p>
              <p className="mt-2 text-sm leading-relaxed text-emerald-900/75">
                {formatCurrency(success.amount)} sent from {successFrom.name} to{' '}
                {successTo.name}. Balances have been updated.
              </p>
              <dl className="mt-5 space-y-2 rounded-lg bg-white/70 p-4 text-left text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-navy/65">{successFrom.name}</dt>
                  <dd className="font-semibold text-navy">
                    {formatCurrency(successFrom.balance)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-navy/65">{successTo.name}</dt>
                  <dd className="font-semibold text-navy">
                    {formatCurrency(successTo.balance)}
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
                  htmlFor="transfer-from"
                  className="block text-sm font-semibold text-navy"
                >
                  From account
                </label>
                <select
                  id="transfer-from"
                  name="fromAccount"
                  required
                  value={fromAccountId}
                  onChange={(event) => handleFromChange(event.target.value)}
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
                <label
                  htmlFor="transfer-to"
                  className="block text-sm font-semibold text-navy"
                >
                  To account
                </label>
                <select
                  id="transfer-to"
                  name="toAccount"
                  required
                  value={toAccountId}
                  onChange={(event) => setToAccountId(event.target.value)}
                  className={inputClassName}
                >
                  {destinationOptions.map((account) => (
                    <option key={account.id} value={account.id}>
                      {formatAccountTypeLabel(account.type)} · {account.name} (
                      {formatCurrency(account.balance)})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="transfer-amount"
                  className="block text-sm font-semibold text-navy"
                >
                  Amount
                </label>
                <div className="relative mt-2">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base font-semibold text-navy/45">
                    $
                  </span>
                  <input
                    id="transfer-amount"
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
                {fromAccount && (
                  <p className="mt-1.5 text-xs text-navy/55">
                    Available: {formatCurrency(fromAccount.balance)}
                  </p>
                )}
              </div>

              {fromAccount && toAccount && amount && (
                <div className="rounded-xl border border-navy/10 bg-[#f4f6f9] p-4 text-sm text-navy/75">
                  <p>
                    You are sending{' '}
                    <span className="font-semibold text-navy">
                      {formatCurrency(Number.parseFloat(amount) || 0)}
                    </span>{' '}
                    from {fromAccount.name} to {toAccount.name}.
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
                Confirm transfer
              </button>
            </form>
          )}
        </div>
      </aside>
    </div>
  )
}
