import { useState } from 'react'
import { FundAccountModal } from './FundAccountModal'
import { CardMockup } from './CardMockup'

export function NewCustomerPromo() {
  const [fundOpen, setFundOpen] = useState(false)

  return (
    <>
      <section className="px-4 pb-10" aria-labelledby="promo-heading">
        <div className="overflow-hidden rounded-2xl border border-[#c5d9f0] bg-[#e8f2fb] px-4 py-6 sm:px-5">
          <p
            id="promo-heading"
            className="text-[2rem] font-bold leading-none tracking-tight text-navy sm:text-[2.25rem]"
          >
            $100, $300, $500
          </p>

          <div className="mt-5 flex flex-col items-center gap-5 sm:flex-row sm:items-center">
            <CardMockup
              variant="red"
              productLabel="Debit"
              className="w-[11rem] shadow-[0_12px_28px_rgba(1,33,105,0.18)] sm:w-[12rem]"
            />

            <p className="text-center text-sm leading-relaxed text-navy/85 sm:text-left sm:text-[15px]">
              <span className="block font-bold uppercase tracking-wide text-navy">
                New checking customers:
              </span>
              Cash offer up to $500. Start by opening a new eligible checking
              account.
            </p>
          </div>
        </div>

        <button
          type="button"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-navy py-3.5 text-base font-semibold text-white shadow-md transition-colors hover:bg-navy-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
          onClick={() => setFundOpen(true)}
        >
          Fund account
        </button>
      </section>

      <FundAccountModal open={fundOpen} onClose={() => setFundOpen(false)} />
    </>
  )
}
