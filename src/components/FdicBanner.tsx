export function FdicBanner() {
  return (
    <div
      className="border-b border-navy/10 bg-[#f4f6f9] px-4 py-1.5 text-center"
      role="note"
      aria-label="FDIC insurance disclosure"
    >
      <p className="text-[10px] leading-snug tracking-wide text-navy/70 sm:text-[11px]">
        <span className="font-semibold text-navy/85">FDIC-Insured</span>
        <span className="mx-1.5 text-navy/35" aria-hidden="true">
          ·
        </span>
        Deposits insured up to $250,000 per depositor
      </p>
    </div>
  )
}
