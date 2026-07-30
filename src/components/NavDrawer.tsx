import { useEffect, useId, useRef, useState } from 'react'
import { AccountsPanel } from './AccountsPanel'
import { CreditCardsPanel } from './CreditCardsPanel'
import { CustomerServicePanel } from './CustomerServicePanel'
import { InvestingPanel } from './InvestingPanel'
import { LoansPanel } from './LoansPanel'
import { SettingsPanel } from './SettingsPanel'
import { WealthManagementPanel } from './WealthManagementPanel'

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

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M9 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

type DrawerView =
  | 'menu'
  | 'accounts'
  | 'credit-cards'
  | 'loans'
  | 'investing'
  | 'wealth-management'
  | 'customer-service'
  | 'settings'

type NavLink = {
  label: string
  href: string
  subView?: Exclude<DrawerView, 'menu'>
}

type NavCategory = {
  title: string
  links: NavLink[]
}

const navCategories: NavCategory[] = [
  {
    title: 'Banking',
    links: [
      { label: 'Accounts', href: '#accounts', subView: 'accounts' },
      { label: 'Credit Cards', href: '#credit-cards', subView: 'credit-cards' },
      { label: 'Loans', href: '#loans', subView: 'loans' },
    ],
  },
  {
    title: 'Investing',
    links: [
      { label: 'Investing', href: '#investing', subView: 'investing' },
      {
        label: 'Wealth Management',
        href: '#wealth-management',
        subView: 'wealth-management',
      },
    ],
  },
  {
    title: 'Support',
    links: [
      {
        label: 'Customer Service',
        href: '#customer-service',
        subView: 'customer-service',
      },
      { label: 'Settings', href: '#settings', subView: 'settings' },
    ],
  },
]

type NavDrawerProps = {
  open: boolean
  onClose: () => void
}

export function NavDrawer({ open, onClose }: NavDrawerProps) {
  const titleId = useId()
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const [activeView, setActiveView] = useState<DrawerView>('menu')
  const [activeNavItem, setActiveNavItem] = useState<string | null>(null)

  const isSubViewOpen = activeView !== 'menu'

  const handleClose = () => {
    setActiveView('menu')
    setActiveNavItem(null)
    onClose()
  }

  const handleBackToMenu = () => {
    setActiveView('menu')
  }

  useEffect(() => {
    if (!open) {
      setActiveView('menu')
      setActiveNavItem(null)
    }
  }, [open])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (isSubViewOpen) {
          setActiveView('menu')
        } else {
          setActiveView('menu')
          setActiveNavItem(null)
          onClose()
        }
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, isSubViewOpen, onClose])

  const handleNavClick = (link: NavLink) => {
    if (link.subView) {
      setActiveNavItem(link.label)
      setActiveView(link.subView)
      return
    }

    setActiveNavItem(link.label)
    handleClose()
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
        aria-label="Close navigation menu"
        tabIndex={open ? 0 : -1}
        onClick={handleClose}
      />

      <div className="relative h-full w-full max-w-lg">
        <aside
          id="nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className={`absolute left-0 top-0 flex h-full w-[min(88%,19rem)] flex-col overflow-hidden bg-white shadow-2xl transition-transform duration-300 ease-out ${
            open ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div
            className={`flex h-full w-[200%] transition-transform duration-300 ease-out ${
              isSubViewOpen ? '-translate-x-1/2' : 'translate-x-0'
            }`}
          >
            <div className="flex w-1/2 flex-col">
              <div className="flex items-center justify-between border-b border-navy/10 bg-navy px-4 py-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
                    Menu
                  </p>
                  <h2 id={titleId} className="text-lg font-semibold text-white">
                    ApexTrust Bank
                  </h2>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  aria-label="Close menu"
                  onClick={handleClose}
                >
                  <CloseIcon />
                </button>
              </div>

              <nav
                className="flex-1 overflow-y-auto px-2 py-4"
                aria-label="Main navigation"
              >
                {navCategories.map((category) => (
                  <div key={category.title} className="mb-6 last:mb-0">
                    <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-navy/50">
                      {category.title}
                    </p>
                    <ul className="space-y-1">
                      {category.links.map((link) => {
                        const isActive = activeNavItem === link.label

                        return (
                          <li key={link.label}>
                            <button
                              type="button"
                              className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-base font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                                isActive
                                  ? 'border-l-4 border-crimson bg-navy/8 text-navy'
                                  : 'border-l-4 border-transparent text-navy hover:bg-navy/5'
                              }`}
                              aria-current={isActive ? 'page' : undefined}
                              onClick={() => handleNavClick(link)}
                            >
                              {link.label}
                              <ChevronIcon
                                className={isActive ? 'text-crimson' : 'text-navy/35'}
                              />
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                ))}
              </nav>
            </div>

            <div className="w-1/2">
              {activeView === 'accounts' && (
                <AccountsPanel onBack={handleBackToMenu} />
              )}
              {activeView === 'credit-cards' && (
                <CreditCardsPanel onBack={handleBackToMenu} />
              )}
              {activeView === 'loans' && (
                <LoansPanel onBack={handleBackToMenu} />
              )}
              {activeView === 'investing' && (
                <InvestingPanel onBack={handleBackToMenu} />
              )}
              {activeView === 'wealth-management' && (
                <WealthManagementPanel onBack={handleBackToMenu} />
              )}
              {activeView === 'customer-service' && (
                <CustomerServicePanel onBack={handleBackToMenu} />
              )}
              {activeView === 'settings' && (
                <SettingsPanel onBack={handleBackToMenu} />
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
