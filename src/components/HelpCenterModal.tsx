import { useEffect, useId, useMemo, useRef, useState } from 'react'

type SupportTopic = {
  id: string
  title: string
  description: string
}

type Faq = {
  id: string
  topicId: string
  question: string
  answer: string
}

const supportTopics: SupportTopic[] = [
  {
    id: 'accounts',
    title: 'Accounts & transfers',
    description: 'Balances, routing numbers, and moving money',
  },
  {
    id: 'cards',
    title: 'Credit & debit cards',
    description: 'Activation, limits, disputes, and lost cards',
  },
  {
    id: 'loans',
    title: 'Loans & mortgages',
    description: 'Applications, payments, and refinancing',
  },
  {
    id: 'investing',
    title: 'Investing & wealth',
    description: 'Brokerage accounts and advisory services',
  },
  {
    id: 'security',
    title: 'Security & fraud',
    description: 'Protecting your identity and reporting fraud',
  },
  {
    id: 'digital',
    title: 'Mobile app & online banking',
    description: 'Sign-in, alerts, and troubleshooting',
  },
]

const faqs: Faq[] = [
  {
    id: 'faq-accounts-1',
    topicId: 'accounts',
    question: 'Where can I find my routing and account numbers?',
    answer:
      'Open Accounts in the menu to view masked account numbers, or use the search bar and select Routing number.',
  },
  {
    id: 'faq-accounts-2',
    topicId: 'accounts',
    question: 'How do I set up direct deposit?',
    answer:
      'Sign in, open your checking account details, and download a pre-filled direct deposit form with your routing and account numbers.',
  },
  {
    id: 'faq-accounts-3',
    topicId: 'accounts',
    question: 'What are the daily transfer limits?',
    answer:
      'Standard limits are $25,000 per day for external transfers and $100,000 for internal transfers between ApexTrust accounts.',
  },
  {
    id: 'faq-cards-1',
    topicId: 'cards',
    question: 'How do I report a lost or stolen card?',
    answer:
      'Use Credit card assistance for immediate card blocking, or sign in and navigate to Credit Cards to lock your card.',
  },
  {
    id: 'faq-cards-2',
    topicId: 'cards',
    question: 'How do I dispute a transaction?',
    answer:
      'Open the transaction in your account activity, select Report a problem, and follow the guided dispute flow.',
  },
  {
    id: 'faq-loans-1',
    topicId: 'loans',
    question: 'How do I make an extra mortgage payment?',
    answer:
      'Sign in, open Home Loans, and choose Make a payment. You can apply additional amounts to principal at any time.',
  },
  {
    id: 'faq-loans-2',
    topicId: 'loans',
    question: 'Can I check my pre-approval status online?',
    answer:
      'Yes. Open Loans in the menu and select Application status to view updates on mortgage and auto loan requests.',
  },
  {
    id: 'faq-investing-1',
    topicId: 'investing',
    question: 'How do I open a brokerage account?',
    answer:
      'Select Investing from the menu or dashboard, then choose Open account to start a guided application.',
  },
  {
    id: 'faq-security-1',
    topicId: 'security',
    question: 'How do I reset my Online ID or passcode?',
    answer:
      'Select Forgot ID/Passcode on the login screen or call general banking support for secure identity verification.',
  },
  {
    id: 'faq-security-2',
    topicId: 'security',
    question: 'How secure is ApexTrust messaging?',
    answer:
      'Secure messaging uses bank-grade encryption and is available only after you sign in to your profile.',
  },
  {
    id: 'faq-digital-1',
    topicId: 'digital',
    question: 'How do I turn on account alerts?',
    answer:
      'Open Settings in the menu, select Alerts & notifications, and choose the balance, payment, and security alerts you want.',
  },
  {
    id: 'faq-digital-2',
    topicId: 'digital',
    question: 'Why am I locked out of mobile banking?',
    answer:
      'Multiple failed sign-in attempts can trigger a temporary lock. Wait 30 minutes or call general banking support to restore access.',
  },
]

const searchInputClassName =
  'w-full rounded-lg border border-navy/20 bg-white px-3 py-3 pl-10 text-base text-navy shadow-sm outline-none transition-[border-color,box-shadow] focus:border-navy focus:ring-2 focus:ring-navy/15'

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6 6l12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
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

function SearchIcon({ className }: { className?: string }) {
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
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <path
        d="M16 16l5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function matchesQuery(faq: Faq, topicTitle: string, query: string) {
  return [faq.question, faq.answer, topicTitle].join(' ').toLowerCase().includes(query)
}

type HelpCenterModalProps = {
  open: boolean
  onClose: () => void
}

export function HelpCenterModal({ open, onClose }: HelpCenterModalProps) {
  const titleId = useId()
  const searchId = useId()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const [query, setQuery] = useState('')
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null)
  const [openFaqId, setOpenFaqId] = useState<string | null>(null)

  useEffect(() => {
    if (!open) {
      setQuery('')
      setSelectedTopicId(null)
      setOpenFaqId(null)
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  const normalizedQuery = query.trim().toLowerCase()
  const selectedTopic = supportTopics.find((topic) => topic.id === selectedTopicId)

  const filteredFaqs = useMemo(() => {
    return faqs.filter((faq) => {
      const topicTitle =
        supportTopics.find((topic) => topic.id === faq.topicId)?.title ?? ''

      if (selectedTopicId && faq.topicId !== selectedTopicId) return false
      if (normalizedQuery && !matchesQuery(faq, topicTitle, normalizedQuery)) {
        return false
      }

      return true
    })
  }, [normalizedQuery, selectedTopicId])

  const filteredTopics = useMemo(() => {
    if (!normalizedQuery) return supportTopics

    return supportTopics.filter((topic) => {
      const topicFaqs = faqs.filter((faq) => faq.topicId === topic.id)
      const topicMatches = [topic.title, topic.description]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery)

      if (topicMatches) return true

      return topicFaqs.some((faq) => matchesQuery(faq, topic.title, normalizedQuery))
    })
  }, [normalizedQuery])

  const selectTopic = (topicId: string) => {
    setSelectedTopicId(topicId)
    setOpenFaqId(null)
  }

  const clearTopic = () => {
    setSelectedTopicId(null)
    setOpenFaqId(null)
  }

  return (
    <div
      className={`fixed inset-0 z-[60] flex justify-center transition-opacity duration-300 ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!open}
    >
      <button
        type="button"
        className="absolute inset-0 bg-navy/60 backdrop-blur-[2px]"
        aria-label="Close help center"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />

      <aside
        id="help-center-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative flex h-full w-full max-w-lg flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-navy/10 bg-navy px-4 py-4">
          <div className="flex items-center gap-2">
            {selectedTopic && (
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                aria-label="Back to all topics"
                onClick={clearTopic}
              >
                <BackIcon />
              </button>
            )}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
                Self-service support
              </p>
              <h2 id={titleId} className="text-lg font-semibold text-white">
                {selectedTopic ? selectedTopic.title : 'Help center'}
              </h2>
            </div>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="Close"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6">
          <label htmlFor={searchId} className="block text-sm font-semibold text-navy">
            Search help articles
          </label>
          <div className="relative mt-2">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-navy/45" />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search FAQs and topics"
              className={searchInputClassName}
              autoComplete="off"
            />
          </div>

          {!selectedTopic && (
            <section className="mt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-navy/50">
                Support topics
              </h3>
              <ul className="mt-3 grid grid-cols-1 gap-3">
                {filteredTopics.map((topic) => {
                  const articleCount = faqs.filter(
                    (faq) => faq.topicId === topic.id,
                  ).length

                  return (
                    <li key={topic.id}>
                      <button
                        type="button"
                        className="flex w-full items-start gap-3 rounded-xl border border-navy/10 bg-white p-4 text-left shadow-sm transition-colors hover:border-navy/20 hover:bg-navy/[0.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                        onClick={() => selectTopic(topic.id)}
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eef1f7] text-sm font-bold text-navy">
                          {articleCount}
                        </span>
                        <span>
                          <span className="block text-base font-semibold text-navy">
                            {topic.title}
                          </span>
                          <span className="mt-0.5 block text-sm text-navy/65">
                            {topic.description}
                          </span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </section>
          )}

          {selectedTopic && (
            <p className="mt-4 text-sm leading-relaxed text-navy/70">
              {selectedTopic.description}
            </p>
          )}

          <section className="mt-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-navy/50">
              {selectedTopic ? 'Articles in this topic' : 'Popular questions'}
            </h3>

            {filteredFaqs.length === 0 ? (
              <p className="mt-3 rounded-xl border border-navy/10 bg-[#f4f6f9] p-4 text-sm text-navy/70">
                No articles match your search. Try a different keyword or browse
                another support topic.
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {filteredFaqs.map((faq) => {
                  const isOpen = openFaqId === faq.id
                  const topicTitle =
                    supportTopics.find((topic) => topic.id === faq.topicId)?.title ??
                    ''

                  return (
                    <li
                      key={faq.id}
                      className="overflow-hidden rounded-xl border border-navy/10 bg-white"
                    >
                      <button
                        type="button"
                        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-navy transition-colors hover:bg-navy/[0.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      >
                        <span>{faq.question}</span>
                        <span className="shrink-0 text-navy/45">
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>
                      {isOpen && (
                        <div className="border-t border-navy/8 px-4 py-3">
                          {!selectedTopic && (
                            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-navy/45">
                              {topicTitle}
                            </p>
                          )}
                          <p className="text-sm leading-relaxed text-navy/75">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </li>
                  )
                })}
              </ul>
            )}
          </section>
        </div>
      </aside>
    </div>
  )
}
