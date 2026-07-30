import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react'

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

const messageTopics = [
  'Account question',
  'Card or payment issue',
  'Loan or mortgage inquiry',
  'Technical support',
  'Feedback or complaint',
]

const inputClassName =
  'mt-2 w-full rounded-lg border border-navy/20 bg-white px-3 py-3 text-base text-navy shadow-sm outline-none transition-[border-color,box-shadow] focus:border-navy focus:ring-2 focus:ring-navy/15'

type ChatMessage = {
  id: string
  from: 'user' | 'agent'
  text: string
}

type View = 'home' | 'chat'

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

type ContactSupportModalProps = {
  open: boolean
  onClose: () => void
}

export function ContactSupportModal({ open, onClose }: ContactSupportModalProps) {
  const titleId = useId()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const chatEndRef = useRef<HTMLDivElement>(null)
  const [view, setView] = useState<View>('home')
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([])
  const [chatInput, setChatInput] = useState('')
  const [messageSubmitted, setMessageSubmitted] = useState(false)

  useEffect(() => {
    if (!open) {
      setView('home')
      setChatMessages([])
      setChatInput('')
      setMessageSubmitted(false)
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

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMessages, view])

  const startChat = () => {
    setView('chat')
    setChatMessages([
      {
        id: 'agent-welcome',
        from: 'agent',
        text: "Hi, I'm Alex from ApexTrust support. How can I help you today?",
      },
    ])
  }

  const sendChatMessage = () => {
    const trimmed = chatInput.trim()
    if (!trimmed) return

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      from: 'user',
      text: trimmed,
    }

    setChatMessages((current) => [...current, userMessage])
    setChatInput('')

    window.setTimeout(() => {
      setChatMessages((current) => [
        ...current,
        {
          id: `agent-${Date.now()}`,
          from: 'agent',
          text: 'Thanks for your message. A specialist is reviewing your request and will respond shortly.',
        },
      ])
    }, 900)
  }

  const handleChatKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      sendChatMessage()
    }
  }

  const handleMessageSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessageSubmitted(true)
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
        aria-label="Close contact support"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />

      <aside
        id="contact-support-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative flex h-full w-full max-w-lg flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-navy/10 bg-navy px-4 py-4">
          <div className="flex items-center gap-2">
            {view === 'chat' && (
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                aria-label="Back to contact options"
                onClick={() => setView('home')}
              >
                <BackIcon />
              </button>
            )}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
                We're here to help
              </p>
              <h2 id={titleId} className="text-lg font-semibold text-white">
                {view === 'chat' ? 'Live chat' : 'Contact us'}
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

        {view === 'chat' ? (
          <div className="flex flex-1 flex-col bg-[#f4f6f9]">
            <div className="flex-1 overflow-y-auto px-4 py-4">
              <ul className="space-y-3">
                {chatMessages.map((message) => (
                  <li
                    key={message.id}
                    className={`flex ${message.from === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <p
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                        message.from === 'user'
                          ? 'rounded-br-md bg-navy text-white'
                          : 'rounded-bl-md border border-navy/10 bg-white text-navy'
                      }`}
                    >
                      {message.text}
                    </p>
                  </li>
                ))}
              </ul>
              <div ref={chatEndRef} />
            </div>

            <div className="border-t border-navy/10 bg-white px-4 py-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(event) => setChatInput(event.target.value)}
                  onKeyDown={handleChatKeyDown}
                  placeholder="Type your message…"
                  className="flex-1 rounded-full border border-navy/20 px-4 py-2.5 text-base text-navy outline-none focus:border-navy focus:ring-2 focus:ring-navy/15"
                  aria-label="Chat message"
                />
                <button
                  type="button"
                  className="shrink-0 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
                  onClick={sendChatMessage}
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-4 py-6">
            <button
              type="button"
              className="flex w-full items-center gap-4 rounded-xl border border-navy/10 bg-navy p-4 text-left text-white shadow-sm transition-colors hover:bg-navy-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
              onClick={startChat}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15">
                <ChatIcon />
              </span>
              <span>
                <span className="block text-base font-semibold">Start live chat</span>
                <span className="mt-0.5 block text-sm text-white/75">
                  Average wait time: under 2 minutes
                </span>
              </span>
            </button>

            <section className="mt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-navy/50">
                Phone support
              </h3>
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

            <section className="mt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-navy/50">
                Send a message
              </h3>

              {messageSubmitted ? (
                <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
                  <p className="text-base font-semibold text-emerald-900">
                    Message sent successfully
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-900/75">
                    Our team will respond within one business day. For urgent matters,
                    please call general banking support.
                  </p>
                  <button
                    type="button"
                    className="mt-4 w-full rounded-full bg-navy py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
                    onClick={onClose}
                  >
                    Return to dashboard
                  </button>
                </div>
              ) : (
                <form onSubmit={handleMessageSubmit} className="mt-3 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-sm font-semibold text-navy"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      name="topic"
                      required
                      className={inputClassName}
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select a topic
                      </option>
                      {messageTopics.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-navy"
                    >
                      Full name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      className={inputClassName}
                      placeholder="Jane Doe"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-navy"
                    >
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className={inputClassName}
                      placeholder="jane@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-navy"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      className={`${inputClassName} resize-y min-h-[6rem]`}
                      placeholder="Tell us how we can help…"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-navy py-3.5 text-base font-semibold text-white shadow-md transition-colors hover:bg-navy-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
                  >
                    Send message
                  </button>
                </form>
              )}
            </section>
          </div>
        )}
      </aside>
    </div>
  )
}
