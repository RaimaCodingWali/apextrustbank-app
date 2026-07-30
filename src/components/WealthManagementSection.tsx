import { useState } from 'react'
import { ApexTrustWealthBull } from './ApexTrustWealthBull'
import { WealthOnboardingModal } from './WealthOnboardingModal'

export function WealthManagementSection() {
  const [onboardingOpen, setOnboardingOpen] = useState(false)

  return (
    <>
      <section
        className="border-t border-navy/8 bg-white px-4 py-9"
        aria-labelledby="wealth-heading"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-14 shrink-0 items-center justify-center text-navy">
            <ApexTrustWealthBull className="h-10 w-14" />
          </span>
          <p className="text-sm font-bold tracking-wide text-navy uppercase">
            ApexTrust Wealth
          </p>
        </div>

        <h2
          id="wealth-heading"
          className="mt-5 text-[1.65rem] font-semibold leading-tight tracking-tight text-navy"
        >
          Invest the way you want
        </h2>

        <button
          type="button"
          className="mt-4 inline-flex items-center gap-1 text-base font-semibold text-crimson underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
          onClick={() => setOnboardingOpen(true)}
        >
          Get started
          <span aria-hidden="true">→</span>
        </button>
      </section>

      <WealthOnboardingModal
        open={onboardingOpen}
        onClose={() => setOnboardingOpen(false)}
      />
    </>
  )
}
