import { useEffect, useId, useRef, useState } from 'react'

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

function SearchGlyph({ className }: { className?: string }) {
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
        d="M20 20l-3.5-3.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

const quickSuggestions = [
  'Checking account',
  'Credit cards',
  'Routing number',
  'Investment options',
]

type SearchOverlayProps = {
  open: boolean
  onClose: () => void
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const titleId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    inputRef.current?.focus()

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
    if (!open) setQuery('')
  }, [open])

  return (
    <div
      className={`fixed inset-0 z-[60] flex justify-center transition-opacity duration-300 ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!open}
    >
      <button
        type="button"
        className="absolute inset-0 bg-navy/55 backdrop-blur-[2px]"
        aria-label="Close search"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />

      <div
        id="search-overlay"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative w-full max-w-lg px-3 pt-3 transition-transform duration-300 ease-out sm:px-4 sm:pt-4 ${
          open ? 'translate-y-0' : '-translate-y-4'
        }`}
      >
        <div className="overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-2xl shadow-navy/20">
          <div className="flex items-center gap-2 border-b border-navy/8 px-3 py-3 sm:px-4">
            <SearchGlyph className="shrink-0 text-navy/50" />
            <label htmlFor="site-search" className="sr-only">
              Search ApexTrust Bank
            </label>
            <input
              ref={inputRef}
              id="site-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search for products, services, or help..."
              className="min-w-0 flex-1 bg-transparent py-1 text-base text-navy outline-none placeholder:text-navy/40"
              autoComplete="off"
            />
            <button
              ref={closeButtonRef}
              type="button"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-navy/70 transition-colors hover:bg-navy/5 hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
              aria-label="Close search"
              onClick={onClose}
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          <div className="px-4 py-5">
            <h2
              id={titleId}
              className="text-xs font-bold uppercase tracking-wide text-navy/55"
            >
              Popular searches
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {quickSuggestions.map((term) => (
                <button
                  key={term}
                  type="button"
                  className="rounded-full border border-navy/15 bg-[#eef1f7] px-3.5 py-2 text-sm font-semibold text-navy transition-colors hover:border-navy/25 hover:bg-navy/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                  onClick={() => {
                    setQuery(term)
                    inputRef.current?.focus()
                  }}
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
