import { ApexTrustWealthBull } from './ApexTrustWealthBull'

const advisor = {
  name: 'Sarah Mitchell, CFP®',
  title: 'Senior Wealth Advisor',
  phone: '(800) 555-0198',
  email: 'sarah.mitchell@apextrustwealth.com',
  officeHours: 'Mon–Fri, 8:30 AM – 6:00 PM ET',
}

const estatePlanning = {
  status: 'Active plan in review',
  summary:
    'Your trust & estate plan includes a revocable living trust, updated beneficiary designations, and a charitable giving strategy aligned with long-term family goals.',
  lastReview: 'Mar 14, 2026',
  nextReview: 'Sep 2026',
}

const assetAllocation = [
  { label: 'Equities', percent: 52, color: 'bg-navy' },
  { label: 'Fixed income', percent: 28, color: 'bg-[#4a6fa5]' },
  { label: 'Alternatives', percent: 12, color: 'bg-crimson' },
  { label: 'Cash & equivalents', percent: 8, color: 'bg-[#9aa8bc]' },
]

const consultation = {
  title: 'Portfolio Strategy Review',
  date: 'Aug 8, 2026',
  time: '2:00 PM ET',
  format: 'Video conference',
  location: 'ApexTrust Wealth Client Portal',
  notes: 'Quarterly review of asset allocation, tax planning, and estate updates.',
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

type WealthManagementPanelProps = {
  onBack: () => void
}

export function WealthManagementPanel({ onBack }: WealthManagementPanelProps) {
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
            Investing
          </p>
          <h3 className="text-base font-semibold text-navy">Wealth Management</h3>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="flex items-center gap-3 rounded-xl border border-navy/10 bg-navy p-4 text-white shadow-sm">
          <ApexTrustWealthBull className="h-9 w-12 shrink-0 text-white" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
              ApexTrust Wealth
            </p>
            <p className="text-sm font-semibold">Personal advisory services</p>
          </div>
        </div>

        <section className="mt-5 rounded-xl border border-navy/10 bg-white p-4 shadow-sm">
          <h4 className="text-xs font-bold uppercase tracking-wider text-navy/50">
            Your dedicated advisor
          </h4>
          <p className="mt-2 text-base font-semibold text-navy">{advisor.name}</p>
          <p className="text-sm text-navy/65">{advisor.title}</p>
          <ul className="mt-3 space-y-1.5 text-sm text-navy/80">
            <li>
              <span className="font-semibold text-navy">Phone:</span>{' '}
              <a
                href={`tel:${advisor.phone.replace(/\D/g, '')}`}
                className="text-crimson underline-offset-2 hover:underline"
              >
                {advisor.phone}
              </a>
            </li>
            <li>
              <span className="font-semibold text-navy">Email:</span>{' '}
              <a
                href={`mailto:${advisor.email}`}
                className="break-all text-crimson underline-offset-2 hover:underline"
              >
                {advisor.email}
              </a>
            </li>
            <li>
              <span className="font-semibold text-navy">Hours:</span>{' '}
              {advisor.officeHours}
            </li>
          </ul>
        </section>

        <section className="mt-4 rounded-xl border border-navy/10 bg-white p-4 shadow-sm">
          <h4 className="text-xs font-bold uppercase tracking-wider text-navy/50">
            Trust & estate planning
          </h4>
          <p className="mt-2 inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
            {estatePlanning.status}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-navy/80">
            {estatePlanning.summary}
          </p>
          <div className="mt-3 flex flex-wrap gap-4 text-xs text-navy/60">
            <p>
              <span className="font-semibold text-navy">Last review:</span>{' '}
              {estatePlanning.lastReview}
            </p>
            <p>
              <span className="font-semibold text-navy">Next review:</span>{' '}
              {estatePlanning.nextReview}
            </p>
          </div>
        </section>

        <section className="mt-4 rounded-xl border border-navy/10 bg-white p-4 shadow-sm">
          <h4 className="text-xs font-bold uppercase tracking-wider text-navy/50">
            Asset allocation summary
          </h4>
          <div className="mt-3 flex h-3 overflow-hidden rounded-full">
            {assetAllocation.map((slice) => (
              <div
                key={slice.label}
                className={slice.color}
                style={{ width: `${slice.percent}%` }}
                title={`${slice.label}: ${slice.percent}%`}
              />
            ))}
          </div>
          <ul className="mt-4 space-y-2">
            {assetAllocation.map((slice) => (
              <li
                key={slice.label}
                className="flex items-center justify-between text-sm"
              >
                <span className="flex items-center gap-2 text-navy">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${slice.color}`}
                    aria-hidden="true"
                  />
                  {slice.label}
                </span>
                <span className="font-semibold text-navy">{slice.percent}%</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-4 rounded-xl border border-crimson/15 bg-[#fff8f9] p-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-crimson/80">
            Scheduled consultation
          </h4>
          <p className="mt-2 text-base font-semibold text-navy">
            {consultation.title}
          </p>
          <ul className="mt-3 space-y-2 text-sm text-navy/80">
            <li>
              <span className="font-semibold text-navy">Date:</span>{' '}
              {consultation.date}
            </li>
            <li>
              <span className="font-semibold text-navy">Time:</span>{' '}
              {consultation.time}
            </li>
            <li>
              <span className="font-semibold text-navy">Format:</span>{' '}
              {consultation.format}
            </li>
            <li>
              <span className="font-semibold text-navy">Location:</span>{' '}
              {consultation.location}
            </li>
          </ul>
          <p className="mt-3 border-t border-crimson/10 pt-3 text-xs leading-relaxed text-navy/65">
            {consultation.notes}
          </p>
        </section>
      </div>
    </div>
  )
}
