import type { ReactNode } from 'react'

function EqualHousingIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Equal Housing Lender"
      role="img"
    >
      <path
        d="M4 10.5 12 4l8 6.5V20H4v-9.5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M8 12h8M8 15h8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function SocialIcon({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <a
      href="#"
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white/90 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      aria-label={label}
    >
      {children}
    </a>
  )
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v3H6v4h3v8h4v-8h3.2L17 12h-4V9c0-.6.4-1 1-1z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="17" cy="7" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6 9h3v9H6V9zm1.5-4.5a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5zM11 9h2.9v1.2h.04c.4-.75 1.4-1.55 2.88-1.55 3.08 0 3.65 2.03 3.65 4.67V18H17v-4.1c0-.98-.02-2.24-1.36-2.24-1.36 0-1.57 1.07-1.57 2.16V18h-3V9z" />
    </svg>
  )
}

function PinterestIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 4a8 8 0 0 0-2.9 15.4c-.04-.7-.08-1.78.02-2.54.09-.6.58-2.52.58-2.52s-.15-.3-.15-.74c0-.7.4-1.22.9-1.22.43 0 .64.32.64.7 0 .43-.27 1.08-.42 1.68-.12.5.26.92.78.92.94 0 1.66-1.2 1.66-2.94 0-1.22-.82-2.14-2.28-2.14-1.67 0-2.7 1.28-2.7 2.72 0 .5.15.9.38 1.18.04.05.05.1.04.15l-.14.58c-.02.1-.08.12-.18.07-.68-.3-1.1-1.26-1.1-2.04 0-1.66 1.38-3.66 4.14-3.66 2.2 0 3.88 1.6 3.88 3.74 0 2.24-1.4 4.04-3.36 4.04-.68 0-1.32-.37-1.54-.8l-.42 1.6c-.15.58-.56 1.3-.84 1.74A8 8 0 1 0 12 4z" />
    </svg>
  )
}

function XTwitterIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16.5 4h3.1l-6.8 7.8L21 20h-6.3l-4.9-6.4L4 20H.9l7.3-8.4L3 4h6.5l4.4 5.8L16.5 4zm-1.1 14.4h1.7L7.8 5.5H6l9.4 12.9z" />
    </svg>
  )
}

function YouTubeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C17.9 5 12 5 12 5s-5.9 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C6.1 19 12 19 12 19s5.9 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15.5v-7l6 3.5-6 3.5z" />
    </svg>
  )
}

const footerLinks = [
  'Locations',
  'Contact Us',
  'Help & Support',
  'Browse with Specialist',
  'Privacy',
  'Security',
  'Site Map',
  'Careers',
]

const investmentWarnings = [
  'Are Not FDIC Insured',
  'Are Not Bank Guaranteed',
  'May Lose Value',
  'Are Not Deposits',
  'Are Not a Condition to Any Banking Service',
]

export function LegalFooter() {
  return (
    <footer>
      <div className="bg-[#e2e5ea] px-4 pb-8 pt-8 text-navy/80">
        <div className="rounded-lg border border-navy/20 bg-[#eceef2] px-4 py-4">
          <p className="text-[11px] font-bold uppercase tracking-wide text-navy/70">
            Investment products:
          </p>
          <ul className="mt-3 space-y-2">
            {investmentWarnings.map((line) => (
              <li
                key={line}
                className="border-b border-navy/10 pb-2 text-sm font-semibold leading-snug text-navy last:border-b-0 last:pb-0"
              >
                {line}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 text-[10px] leading-relaxed text-navy/60 sm:text-[11px]">
          Online Banking Service Agreement: By using ApexTrust Bank digital
          channels, you agree to the terms governing electronic fund transfers,
          account access, security procedures, and applicable fees. This is
          placeholder disclosure text for demonstration purposes only and does
          not constitute a binding agreement.
        </p>
      </div>

      <div className="bg-navy px-4 pb-10 pt-8 text-white">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-4 gap-y-3">
            {footerLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="text-sm font-semibold text-white/95 underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 border-t border-white/15 pt-8">
          <h3 className="text-base font-semibold text-white">Connect with us</h3>
          <div className="mt-4 flex flex-wrap gap-3">
            <SocialIcon label="Facebook">
              <FacebookIcon />
            </SocialIcon>
            <SocialIcon label="Instagram">
              <InstagramIcon />
            </SocialIcon>
            <SocialIcon label="LinkedIn">
              <LinkedInIcon />
            </SocialIcon>
            <SocialIcon label="Pinterest">
              <PinterestIcon />
            </SocialIcon>
            <SocialIcon label="X (Twitter)">
              <XTwitterIcon />
            </SocialIcon>
            <SocialIcon label="YouTube">
              <YouTubeIcon />
            </SocialIcon>
          </div>
        </div>

        <div className="mt-8 space-y-3 border-t border-white/15 pt-8 text-xs leading-relaxed text-white/85 sm:text-[13px]">
          <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
            <span>ApexTrust Bank, N.A. Member FDIC. Equal Housing Lender</span>
            <EqualHousingIcon className="inline-block h-5 w-5 shrink-0 text-white" />
          </p>
          <p className="text-white/70">
            © 2026 ApexTrust Bank. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
