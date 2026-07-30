import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { ApexTrustWealthBull } from './ApexTrustWealthBull'

const investmentProfiles = [
  {
    id: 'conservative',
    label: 'Conservative',
    description: 'Focus on capital preservation with more bonds and cash.',
  },
  {
    id: 'balanced',
    label: 'Balanced',
    description: 'Blend of stocks and fixed income for steady growth.',
  },
  {
    id: 'growth',
    label: 'Growth',
    description: 'Higher equity exposure for long-term appreciation.',
  },
  {
    id: 'aggressive',
    label: 'Aggressive',
    description: 'Maximum growth potential with higher market volatility.',
  },
]

const riskLevels = [
  { id: 'low', label: 'Low', detail: 'Prefer minimal fluctuations' },
  { id: 'moderate', label: 'Moderate', detail: 'Comfortable with some ups and downs' },
  { id: 'high', label: 'High', detail: 'Willing to accept larger swings for higher returns' },
]

const fundingPresets = [1000, 5000, 10000, 25000]

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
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

type WealthOnboardingModalProps = {
  open: boolean
  onClose: () => void
}

export function WealthOnboardingModal({
  open,
  onClose,
}: WealthOnboardingModalProps) {
  const titleId = useId()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const [selectedProfile, setSelectedProfile] = useState('balanced')
  const [selectedRisk, setSelectedRisk] = useState('moderate')
  const [fundingAmount, setFundingAmount] = useState('5000')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!open) {
      setSubmitted(false)
      return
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
  }, [open, onClose])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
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
        aria-label="Close investment setup"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />

      <aside
        id="wealth-onboarding-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative flex h-full w-full max-w-lg flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-navy/10 bg-navy px-4 py-4">
          <div className="flex items-center gap-3">
            <ApexTrustWealthBull className="h-8 w-11 shrink-0 text-white" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
                ApexTrust Wealth
              </p>
              <h2 id={titleId} className="text-lg font-semibold text-white">
                Start investing
              </h2>
            </div>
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
          {submitted ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
              <p className="text-lg font-semibold text-emerald-900">
                Your investment profile is set
              </p>
              <p className="mt-2 text-sm leading-relaxed text-emerald-900/75">
                We&apos;ve saved your preferences and initial funding amount of{' '}
                {formatCurrency(Number(fundingAmount) || 0)}. An advisor will
                follow up with next steps.
              </p>
              <button
                type="button"
                className="mt-6 w-full rounded-full bg-navy py-3.5 text-base font-semibold text-white transition-colors hover:bg-navy-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
                onClick={onClose}
              >
                Return to dashboard
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <fieldset>
                <legend className="text-sm font-semibold text-navy">
                  Choose an investment profile
                </legend>
                <div className="mt-3 space-y-2">
                  {investmentProfiles.map((profile) => (
                    <label
                      key={profile.id}
                      className={`block cursor-pointer rounded-xl border p-4 transition-colors ${
                        selectedProfile === profile.id
                          ? 'border-navy bg-navy/5 ring-2 ring-navy/15'
                          : 'border-navy/15 hover:border-navy/30'
                      }`}
                    >
                      <input
                        type="radio"
                        name="investmentProfile"
                        value={profile.id}
                        checked={selectedProfile === profile.id}
                        className="sr-only"
                        onChange={() => setSelectedProfile(profile.id)}
                      />
                      <span className="block text-sm font-semibold text-navy">
                        {profile.label}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-navy/65">
                        {profile.description}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-sm font-semibold text-navy">
                  Risk tolerance
                </legend>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {riskLevels.map((risk) => (
                    <label
                      key={risk.id}
                      className={`cursor-pointer rounded-xl border px-2 py-3 text-center transition-colors ${
                        selectedRisk === risk.id
                          ? 'border-crimson bg-crimson/5 ring-2 ring-crimson/15'
                          : 'border-navy/15 hover:border-navy/30'
                      }`}
                    >
                      <input
                        type="radio"
                        name="riskTolerance"
                        value={risk.id}
                        checked={selectedRisk === risk.id}
                        className="sr-only"
                        onChange={() => setSelectedRisk(risk.id)}
                      />
                      <span className="block text-sm font-semibold text-navy">
                        {risk.label}
                      </span>
                    </label>
                  ))}
                </div>
                <p className="mt-2 text-xs text-navy/60">
                  {
                    riskLevels.find((risk) => risk.id === selectedRisk)?.detail
                  }
                </p>
              </fieldset>

              <div>
                <label
                  htmlFor="funding-amount"
                  className="block text-sm font-semibold text-navy"
                >
                  Initial funding amount
                </label>
                <div className="mt-3 flex flex-wrap gap-2">
                  {fundingPresets.map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      className={`rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors ${
                        fundingAmount === String(amount)
                          ? 'border-navy bg-navy text-white'
                          : 'border-navy/20 text-navy hover:border-navy/35'
                      }`}
                      onClick={() => setFundingAmount(String(amount))}
                    >
                      {formatCurrency(amount)}
                    </button>
                  ))}
                </div>
                <input
                  id="funding-amount"
                  name="fundingAmount"
                  type="number"
                  min="500"
                  step="100"
                  required
                  value={fundingAmount}
                  onChange={(event) => setFundingAmount(event.target.value)}
                  className="mt-3 w-full rounded-lg border border-navy/20 bg-white px-3 py-3 text-base text-navy shadow-sm outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
                  placeholder="Enter custom amount"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-navy py-3.5 text-base font-semibold text-white shadow-md transition-colors hover:bg-navy-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
              >
                Complete setup
              </button>
            </form>
          )}
        </div>
      </aside>
    </div>
  )
}
