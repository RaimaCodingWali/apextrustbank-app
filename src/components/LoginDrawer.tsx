import { useEffect, useId, useRef, type FormEvent } from 'react'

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

type LoginDrawerProps = {
  open: boolean
  onClose: () => void
  onLogin: (onlineId: string) => void
}

export function LoginDrawer({ open, onClose, onLogin }: LoginDrawerProps) {
  const titleId = useId()
  const panelRef = useRef<HTMLElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const onlineId = String(data.get('onlineId') ?? '').trim()
    if (onlineId) {
      onLogin(onlineId)
      onClose()
    }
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
        aria-label="Close login panel"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />

      <aside
        ref={panelRef}
        id="login-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative flex h-full w-full max-w-lg flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-navy/10 bg-navy px-4 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
              Secure sign in
            </p>
            <h2 id={titleId} className="text-lg font-semibold text-white">
              Log in to ApexTrust
            </h2>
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

        <form
          onSubmit={handleSubmit}
          className="flex flex-1 flex-col overflow-y-auto px-4 py-6"
        >
          <div className="space-y-5">
            <div>
              <label
                htmlFor="online-id"
                className="block text-sm font-semibold text-navy"
              >
                User ID / Online ID
              </label>
              <input
                id="online-id"
                name="onlineId"
                type="text"
                autoComplete="username"
                required
                className="mt-2 w-full rounded-lg border border-navy/20 bg-white px-3 py-3 text-base text-navy shadow-sm outline-none transition-[border-color,box-shadow] placeholder:text-navy/40 focus:border-navy focus:ring-2 focus:ring-navy/15"
                placeholder="Enter your Online ID"
              />
            </div>

            <div>
              <label
                htmlFor="passcode"
                className="block text-sm font-semibold text-navy"
              >
                Passcode
              </label>
              <input
                id="passcode"
                name="passcode"
                type="password"
                autoComplete="current-password"
                required
                className="mt-2 w-full rounded-lg border border-navy/20 bg-white px-3 py-3 text-base text-navy shadow-sm outline-none transition-[border-color,box-shadow] placeholder:text-navy/40 focus:border-navy focus:ring-2 focus:ring-navy/15"
                placeholder="Enter your passcode"
              />
            </div>

            <label className="flex cursor-pointer items-center gap-2.5">
              <input
                type="checkbox"
                name="rememberId"
                className="h-4 w-4 rounded border-navy/30 text-navy focus:ring-navy/30"
              />
              <span className="text-sm font-medium text-navy/85">
                Remember ID
              </span>
            </label>
          </div>

          <button
            type="submit"
            className="mt-8 w-full rounded-full bg-navy py-3.5 text-base font-semibold text-white shadow-md transition-colors hover:bg-navy-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
          >
            Log In
          </button>

          <div className="mt-6 flex flex-col gap-3 border-t border-navy/10 pt-6 text-center text-sm font-semibold">
            <a
              href="#forgot"
              className="text-crimson underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
              onClick={(event) => event.preventDefault()}
            >
              Forgot ID/Passcode?
            </a>
            <a
              href="#enroll"
              className="text-navy underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
              onClick={(event) => event.preventDefault()}
            >
              Enroll Now
            </a>
          </div>

          <p className="mt-auto pt-8 text-center text-[11px] leading-relaxed text-navy/55">
            Your connection is protected with industry-standard encryption.
          </p>
        </form>
      </aside>
    </div>
  )
}
