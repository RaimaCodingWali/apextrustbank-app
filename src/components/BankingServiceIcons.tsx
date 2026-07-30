import type { ReactNode, SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

function IconBase({
  children,
  ...props
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

export function CheckingIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect
        x="3"
        y="6"
        width="18"
        height="12"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M7 10h10M7 14h6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </IconBase>
  )
}

export function SavingsIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path
        d="M12 3v18M8 7c0-2 8-2 8 0s-8 2-8 5 8 2 8 5-8 2-8-2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </IconBase>
  )
}

export function CreditCardsIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect
        x="2"
        y="5"
        width="20"
        height="14"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path d="M2 10h20" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M6 15h4"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </IconBase>
  )
}

export function HomeLoansIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path
        d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </IconBase>
  )
}

export function AutoLoansIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path
        d="M5 16h14l-1.2-4.5a2 2 0 0 0-1.9-1.5H8.1a2 2 0 0 0-1.9 1.5L5 16z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="17.5" r="1.25" fill="currentColor" />
      <circle cx="16" cy="17.5" r="1.25" fill="currentColor" />
      <path
        d="M3 16h18"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </IconBase>
  )
}

export function SmallBusinessIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path
        d="M4 20V8l8-4 8 4v12"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M9 20v-5h6v5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M9 10h6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </IconBase>
  )
}

export function InvestingIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path
        d="M4 18V6M4 18h16"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M8 14l3-4 3 2 4-6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </IconBase>
  )
}

export function StudentBankingIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path
        d="M12 4 3 9l9 5 9-5-9-5z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </IconBase>
  )
}

export function MobileAppIcon(props: IconProps) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <rect
        x="7"
        y="2"
        width="10"
        height="20"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M11 18h2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <rect
        x="4"
        y="5"
        width="16"
        height="16"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path d="M4 9h16M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M8 13h2v2H8v-2z"
        fill="currentColor"
      />
    </svg>
  )
}

export function LocationPinIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path
        d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11" r="2.25" stroke="currentColor" strokeWidth="1.75" />
    </IconBase>
  )
}

export function ContactIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path
        d="M4 6.5h16v11H4v-11z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="m4 7 8 6 8-6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </IconBase>
  )
}

export function HelpCenterIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M9.5 9.25a2.75 2.75 0 0 1 5 1.5c0 2-2.75 2.25-2.75 4"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="12" cy="17.25" r="0.75" fill="currentColor" />
    </IconBase>
  )
}
