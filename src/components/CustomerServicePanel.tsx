import { useState } from 'react'

const phoneLines = [
  {
    label: 'General banking support',
    number: '(800) 555-0142',
    hours: '24/7',
  },
  {
    label: 'Credit card assistance',
    number: '(800) 555-0177',
    hours: '24/7',
  },
  {
    label: 'Wealth & investing',
    number: '(800) 555-0198',
    hours: 'Mon–Fri, 8 AM – 8 PM ET',
  },
]

const faqs = [
  {
    id: 'faq-1',
    question: 'How do I reset my Online ID or passcode?',
    answer:
      'Select Forgot ID/Passcode on the login screen or call general banking support for secure identity verification.',
  },
  {
    id: 'faq-2',
    question: 'How do I report a lost or stolen card?',
    answer:
      'Use Credit card assistance for immediate card blocking, or sign in and navigate to Credit Cards to lock your card.',
  },
  {
    id: 'faq-3',
    question: 'Where can I find my routing and account numbers?',
    answer:
      'Open Accounts in the menu to view masked account numbers, or use the search bar and select Routing number.',
  },
  {
    id: 'faq-4',
    question: 'How secure is ApexTrust messaging?',
    answer:
      'Secure messaging uses bank-grade encryption and is available only after you sign in to your profile.',
  },
]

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

function ChatIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 5h16v11H8l-4 4V5z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MessageIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M3 9l9 5 9-5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6.5 4h3l1.5 5-2.2 1.2a11 11 0 0 0 5 5L14 17l5 1.5v3a1.5 1.5 0 0 1-1.5 1.5A15 15 0 0 1 4 6.5 1.5 1.5 0 0 1 5.5 4z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  )
}

type CustomerServicePanelProps = {
  onBack: () => void
}

export function CustomerServicePanel({ onBack }: CustomerServicePanelProps) {
  const [chatStarted, setChatStarted] = useState(false)
  const [openFaq, setOpenFaq] = useState<string | null>(faqs[0]?.id ?? null)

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
          <h3 className="text-base font-semibold text-navy">Customer Service</h3>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <button
          type="button"
          className="flex w-full items-center gap-4 rounded-xl border border-navy/10 bg-navy p-4 text-left text-white shadow-sm transition-colors hover:bg-navy-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
          onClick={() => setChatStarted(true)}
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15">
            <ChatIcon />
          </span>
          <span>
            <span className="block text-base font-semibold">Live chat</span>
            <span className="mt-0.5 block text-sm text-white/75">
              {chatStarted
                ? 'Connecting you to the next available specialist…'
                : 'Average wait time: under 2 minutes'}
            </span>
          </span>
        </button>

        <section className="mt-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-navy/50">
            Phone support
          </h4>
          <ul className="mt-3 space-y-3">
            {phoneLines.map((line) => (
              <li
                key={line.label}
                className="flex items-start gap-3 rounded-xl border border-navy/10 bg-white p-4 shadow-sm"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eef1f7] text-navy">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy">{line.label}</p>
                  <a
                    href={`tel:${line.number.replace(/\D/g, '')}`}
                    className="mt-1 block text-base font-bold text-crimson underline-offset-2 hover:underline"
                  >
                    {line.number}
                  </a>
                  <p className="mt-0.5 text-xs text-navy/55">{line.hours}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <button
          type="button"
          className="mt-5 flex w-full items-center gap-4 rounded-xl border border-navy/10 bg-white p-4 text-left shadow-sm transition-colors hover:border-navy/20 hover:bg-navy/[0.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#eef1f7] text-navy">
            <MessageIcon />
          </span>
          <span>
            <span className="block text-base font-semibold text-navy">
              Secure messaging
            </span>
            <span className="mt-0.5 block text-sm text-navy/65">
              Send an encrypted message to your support team after sign-in.
            </span>
          </span>
        </button>

        <section className="mt-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-navy/50">
            FAQs
          </h4>
          <ul className="mt-3 space-y-2">
            {faqs.map((faq) => {
              const isOpen = openFaq === faq.id

              return (
                <li
                  key={faq.id}
                  className="overflow-hidden rounded-xl border border-navy/10 bg-white"
                >
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-navy transition-colors hover:bg-navy/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                  >
                    {faq.question}
                    <span className="shrink-0 text-navy/45">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <p className="border-t border-navy/8 px-4 py-3 text-sm leading-relaxed text-navy/75">
                      {faq.answer}
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </div>
  )
}
