import { useState } from 'react'
import { formatHeaderUserId, useAuth } from '../context/AuthContext'
import { LoginDrawer } from './LoginDrawer'
import { NavDrawer } from './NavDrawer'
import { SearchOverlay } from './SearchOverlay'

function MenuIcon({ className }: { className?: string }) {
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
        d="M4 7h16M4 12h16M4 17h16"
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
      width="22"
      height="22"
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

function LogOutIcon({ className }: { className?: string }) {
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
        d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Header() {
  const [loginOpen, setLoginOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { userId, isAuthenticated, login, logout } = useAuth()

  return (
    <>
      <header className="border-b border-white/10 bg-navy shadow-sm">
        <div className="grid h-14 grid-cols-[auto_1fr_auto] items-center gap-2 px-3 sm:px-4">
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="nav-drawer"
            onClick={() => setMenuOpen(true)}
          >
            <MenuIcon />
          </button>

          <div className="flex min-w-0 justify-center">
            <a
              href="/"
              className="truncate text-center font-semibold tracking-tight text-white"
            >
              <span className="text-[17px] sm:text-lg">
                Apex<span className="text-crimson">Trust</span> Bank
              </span>
            </a>
          </div>

          <div className="flex min-w-0 items-center justify-end gap-0.5 sm:gap-1">
            <button
              type="button"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
              aria-label="Search"
              aria-expanded={searchOpen}
              aria-controls="search-overlay"
              onClick={() => setSearchOpen(true)}
            >
              <SearchIcon />
            </button>

            {isAuthenticated && userId ? (
              <div className="flex max-w-[9.5rem] items-center gap-0.5 rounded-full border border-white/25 bg-white/95 py-1 pl-2.5 pr-1 shadow-sm sm:max-w-[11rem]">
                <span
                  className="min-w-0 truncate text-xs font-semibold text-navy sm:text-sm"
                  title={userId}
                >
                  {formatHeaderUserId(userId)}
                </span>
                <button
                  type="button"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-navy/70 transition-colors hover:bg-navy/8 hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson"
                  aria-label="Log out"
                  onClick={logout}
                >
                  <LogOutIcon />
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="shrink-0 rounded-full border border-white/25 bg-white px-3.5 py-1.5 text-sm font-semibold text-navy shadow-sm transition-colors hover:bg-white/95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson sm:px-4"
                aria-expanded={loginOpen}
                aria-controls="login-drawer"
                onClick={() => setLoginOpen(true)}
              >
                Log In
              </button>
            )}
          </div>
        </div>
      </header>

      <NavDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />

      <LoginDrawer
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onLogin={login}
      />
    </>
  )
}
