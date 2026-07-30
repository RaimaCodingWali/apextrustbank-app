import { useEffect, useId, useMemo, useRef, useState } from 'react'

type Branch = {
  id: string
  name: string
  address: string
  city: string
  state: string
  zip: string
  distance: string
  lobbyHours: string
  driveThruHours: string
  services: string[]
}

const branches: Branch[] = [
  {
    id: 'uptown-charlotte',
    name: 'Uptown Charlotte Financial Center',
    address: '100 N Tryon St',
    city: 'Charlotte',
    state: 'NC',
    zip: '28202',
    distance: '0.4 mi',
    lobbyHours: 'Mon–Fri 9:00 AM – 5:00 PM · Sat 9:00 AM – 1:00 PM',
    driveThruHours: 'Mon–Fri 8:00 AM – 6:00 PM · Sat 9:00 AM – 2:00 PM',
    services: ['Full-service branch', 'Safe deposit boxes', 'Notary'],
  },
  {
    id: 'south-end',
    name: 'South End Community Branch',
    address: '2100 South Blvd',
    city: 'Charlotte',
    state: 'NC',
    zip: '28203',
    distance: '1.2 mi',
    lobbyHours: 'Mon–Fri 9:00 AM – 5:00 PM · Sat 9:00 AM – 12:00 PM',
    driveThruHours: 'Mon–Fri 8:30 AM – 5:30 PM',
    services: ['Personal banking', 'Small business support', 'Coin counter'],
  },
  {
    id: 'ballantyne',
    name: 'Ballantyne Village Branch',
    address: '7824 Rea Rd',
    city: 'Charlotte',
    state: 'NC',
    zip: '28277',
    distance: '8.6 mi',
    lobbyHours: 'Mon–Fri 9:00 AM – 5:00 PM',
    driveThruHours: 'Mon–Fri 8:00 AM – 6:00 PM · Sat 9:00 AM – 1:00 PM',
    services: ['Wealth advisory desk', 'Mortgage specialist on-site'],
  },
  {
    id: 'university',
    name: 'University City Branch',
    address: '8620 University Executive Park Dr',
    city: 'Charlotte',
    state: 'NC',
    zip: '28262',
    distance: '11.3 mi',
    lobbyHours: 'Mon–Fri 9:00 AM – 5:00 PM · Sat 10:00 AM – 2:00 PM',
    driveThruHours: 'Mon–Fri 8:00 AM – 6:00 PM',
    services: ['Student banking', 'Bilingual services'],
  },
  {
    id: 'davidson',
    name: 'Davidson Lake Norman Branch',
    address: '215 S Main St',
    city: 'Davidson',
    state: 'NC',
    zip: '28036',
    distance: '19.8 mi',
    lobbyHours: 'Mon–Thu 9:00 AM – 4:30 PM · Fri 9:00 AM – 5:00 PM',
    driveThruHours: 'Mon–Fri 8:30 AM – 5:30 PM',
    services: ['Community events', 'Safe deposit boxes'],
  },
]

const inputClassName =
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

function matchesQuery(branch: Branch, query: string) {
  const haystack = [
    branch.name,
    branch.address,
    branch.city,
    branch.state,
    branch.zip,
    ...branch.services,
  ]
    .join(' ')
    .toLowerCase()

  return haystack.includes(query)
}

type BranchLocatorModalProps = {
  open: boolean
  onClose: () => void
}

export function BranchLocatorModal({ open, onClose }: BranchLocatorModalProps) {
  const titleId = useId()
  const searchId = useId()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!open) {
      setQuery('')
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

  const filteredBranches = useMemo(() => {
    if (!normalizedQuery) return branches
    return branches.filter((branch) => matchesQuery(branch, normalizedQuery))
  }, [normalizedQuery])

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
        aria-label="Close branch locator"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />

      <aside
        id="branch-locator-modal"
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
              Visit us
            </p>
            <h2 id={titleId} className="text-lg font-semibold text-white">
              Find a location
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

        <div className="flex-1 overflow-y-auto px-4 py-6">
          <label htmlFor={searchId} className="block text-sm font-semibold text-navy">
            Search nearby branches
          </label>
          <div className="relative mt-2">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-navy/45" />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="City, ZIP, or street address"
              className={inputClassName}
              autoComplete="off"
            />
          </div>

          <p className="mt-4 text-sm text-navy/65">
            {filteredBranches.length === 0
              ? 'No branches match your search.'
              : `${filteredBranches.length} branch${filteredBranches.length === 1 ? '' : 'es'} near Charlotte, NC`}
          </p>

          <ul className="mt-4 flex flex-col gap-4">
            {filteredBranches.map((branch) => (
              <li
                key={branch.id}
                className="rounded-xl border border-navy/10 bg-white p-4 shadow-[0_2px_12px_rgba(1,33,105,0.06)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-navy">{branch.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-navy/75">
                      {branch.address}
                      <br />
                      {branch.city}, {branch.state} {branch.zip}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#eef1f7] px-2.5 py-1 text-xs font-semibold text-navy">
                    {branch.distance}
                  </span>
                </div>

                <dl className="mt-4 space-y-2 text-sm">
                  <div>
                    <dt className="font-semibold text-navy">Lobby hours</dt>
                    <dd className="mt-0.5 text-navy/75">{branch.lobbyHours}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-navy">Drive-thru hours</dt>
                    <dd className="mt-0.5 text-navy/75">{branch.driveThruHours}</dd>
                  </div>
                </dl>

                <ul className="mt-3 flex flex-wrap gap-2">
                  {branch.services.map((service) => (
                    <li
                      key={service}
                      className="rounded-full bg-navy/[0.06] px-2.5 py-1 text-xs font-medium text-navy/80"
                    >
                      {service}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  )
}
