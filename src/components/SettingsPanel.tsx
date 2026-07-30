import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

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

type ToggleProps = {
  id: string
  label: string
  description?: string
  checked: boolean
  onChange: (checked: boolean) => void
}

function Toggle({ id, label, description, checked, onChange }: ToggleProps) {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <div className="min-w-0">
        <label htmlFor={id} className="block text-sm font-semibold text-navy">
          {label}
        </label>
        {description && (
          <p className="mt-0.5 text-xs leading-relaxed text-navy/60">
            {description}
          </p>
        )}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
          checked ? 'bg-navy' : 'bg-navy/20'
        }`}
        onClick={() => onChange(!checked)}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  )
}

type SettingsPanelProps = {
  onBack: () => void
}

export function SettingsPanel({ onBack }: SettingsPanelProps) {
  const { userId, isAuthenticated } = useAuth()

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true)
  const [biometricEnabled, setBiometricEnabled] = useState(false)
  const [accountAlerts, setAccountAlerts] = useState(true)
  const [paymentReminders, setPaymentReminders] = useState(true)
  const [marketingEmails, setMarketingEmails] = useState(false)
  const [paperlessStatements, setPaperlessStatements] = useState(true)

  const profileName = isAuthenticated ? 'Alex Morgan' : 'Guest user'
  const profileEmail = userId ?? 'Not signed in'
  const onlineId = userId ?? '—'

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
            Support
          </p>
          <h3 className="text-base font-semibold text-navy">Settings</h3>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <section className="rounded-xl border border-navy/10 bg-white p-4 shadow-sm">
          <h4 className="text-xs font-bold uppercase tracking-wider text-navy/50">
            Profile info
          </h4>
          <dl className="mt-3 space-y-3 text-sm">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-navy/45">
                Name
              </dt>
              <dd className="mt-0.5 font-semibold text-navy">{profileName}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-navy/45">
                Email / Online ID
              </dt>
              <dd className="mt-0.5 break-all font-semibold text-navy">
                {profileEmail}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-navy/45">
                Member since
              </dt>
              <dd className="mt-0.5 font-semibold text-navy">January 2022</dd>
            </div>
            {isAuthenticated && (
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-navy/45">
                  Online ID
                </dt>
                <dd className="mt-0.5 font-mono text-sm text-navy">{onlineId}</dd>
              </div>
            )}
          </dl>
        </section>

        <section className="mt-4 rounded-xl border border-navy/10 bg-white px-4 shadow-sm">
          <h4 className="border-b border-navy/8 pt-4 pb-2 text-xs font-bold uppercase tracking-wider text-navy/50">
            Security settings
          </h4>
          <Toggle
            id="two-factor"
            label="Two-factor authentication"
            description="Require a one-time code at sign-in for added protection."
            checked={twoFactorEnabled}
            onChange={setTwoFactorEnabled}
          />
          <div className="border-t border-navy/8">
            <Toggle
              id="biometric"
              label="Biometric login"
              description="Use Face ID or fingerprint on supported devices."
              checked={biometricEnabled}
              onChange={setBiometricEnabled}
            />
          </div>
        </section>

        <section className="mt-4 rounded-xl border border-navy/10 bg-white px-4 shadow-sm">
          <h4 className="border-b border-navy/8 pt-4 pb-2 text-xs font-bold uppercase tracking-wider text-navy/50">
            Notifications
          </h4>
          <Toggle
            id="account-alerts"
            label="Account activity alerts"
            description="Get notified about sign-ins, transfers, and large purchases."
            checked={accountAlerts}
            onChange={setAccountAlerts}
          />
          <div className="border-t border-navy/8">
            <Toggle
              id="payment-reminders"
              label="Payment due reminders"
              description="Reminders for credit card and loan payment dates."
              checked={paymentReminders}
              onChange={setPaymentReminders}
            />
          </div>
          <div className="border-t border-navy/8">
            <Toggle
              id="marketing-emails"
              label="Product offers & updates"
              description="Receive personalized offers and banking news by email."
              checked={marketingEmails}
              onChange={setMarketingEmails}
            />
          </div>
        </section>

        <section className="mt-4 rounded-xl border border-navy/10 bg-white px-4 pb-1 shadow-sm">
          <h4 className="border-b border-navy/8 pt-4 pb-2 text-xs font-bold uppercase tracking-wider text-navy/50">
            Statements & documents
          </h4>
          <Toggle
            id="paperless"
            label="Paperless statements"
            description="View statements online instead of receiving paper mail."
            checked={paperlessStatements}
            onChange={setPaperlessStatements}
          />
        </section>
      </div>
    </div>
  )
}
