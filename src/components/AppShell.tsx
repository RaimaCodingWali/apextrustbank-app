import type { ReactNode } from 'react'
import { AccountsProvider } from '../context/AccountsContext'
import { AuthProvider } from '../context/AuthContext'
import { FdicBanner } from './FdicBanner'
import { Header } from './Header'

/** Combined height: FDIC strip + main header (for main content offset). */
export const TOP_CHROME_HEIGHT = 'calc(2.25rem + 3.5rem)'

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <AccountsProvider>
        <div className="min-h-dvh bg-[#eef1f6]">
          <div className="relative mx-auto min-h-dvh max-w-lg bg-white shadow-xl shadow-navy/5">
            <div className="fixed inset-x-0 top-0 z-50 flex justify-center">
              <div className="w-full max-w-lg">
                <FdicBanner />
                <Header />
              </div>
            </div>

            <main className="pb-8" style={{ paddingTop: TOP_CHROME_HEIGHT }}>
              {children}
            </main>
          </div>
        </div>
      </AccountsProvider>
    </AuthProvider>
  )
}
