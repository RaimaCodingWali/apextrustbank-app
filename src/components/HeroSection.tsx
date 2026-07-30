import { CardMockup } from './CardMockup'

const cardOffers = [
  {
    variant: 'red' as const,
    copy: '6% choice category cash back offer',
  },
  {
    variant: 'silver' as const,
    copy: '2% unlimited cash back offer',
  },
  {
    variant: 'blue' as const,
    copy: 'Unlimited 1.5 points for every $1 spent on all purchases',
  },
]

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden bg-linear-to-b from-[#001440] via-navy to-[#012169] px-4 pb-10 pt-8"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        aria-hidden="true"
      >
        <div className="absolute -left-20 top-0 h-56 w-56 rounded-full bg-crimson/40 blur-3xl" />
        <div className="absolute -right-16 bottom-0 h-48 w-48 rounded-full bg-white/20 blur-3xl" />
      </div>

      <div className="relative">
        <h1
          id="hero-heading"
          className="text-balance text-[1.65rem] font-semibold leading-tight tracking-tight text-white sm:text-[1.85rem]"
        >
          Choose the card that works for you
        </h1>

        <ul className="mt-8 flex flex-col gap-7">
          {cardOffers.map((offer) => (
            <li key={offer.variant} className="flex items-center gap-4">
              <CardMockup variant={offer.variant} />
              <p className="text-sm leading-snug text-white/90 sm:text-[15px]">
                {offer.copy}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
