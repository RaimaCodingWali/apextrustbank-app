import { ImageCarousel } from './ImageCarousel'

export function FinancialGoalsSection() {
  return (
    <section
      className="bg-[#f4f6f9] px-4 pb-12 pt-2"
      aria-labelledby="goals-heading"
    >
      <h2
        id="goals-heading"
        className="text-[1.65rem] font-semibold leading-tight tracking-tight text-navy"
      >
        Your financial goals matter
      </h2>
      <p className="mt-3 text-[15px] leading-relaxed text-navy/70">
        Explore our financial education programs designed to help you plan,
        save, and build confidence at every stage of life.
      </p>

      <div className="relative mt-7">
        <ImageCarousel>
          <div className="relative z-10 -mt-10 mx-2">
            <div className="rounded-xl border border-navy/8 bg-white p-4 shadow-lg shadow-navy/10">
              <p className="text-[15px] leading-snug text-navy">
                <span className="font-semibold">Money Confessions</span>
                {' — '}
                real people share their experiences and get helpful guidance
              </p>
            </div>
          </div>
        </ImageCarousel>
      </div>
    </section>
  )
}
