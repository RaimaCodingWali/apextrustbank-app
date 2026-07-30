import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

type AuthContextValue = {
  userId: string | null
  isAuthenticated: boolean
  login: (onlineId: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userId, setUserId] = useState<string | null>(null)

  const login = useCallback((onlineId: string) => {
    const trimmed = onlineId.trim()
    if (trimmed) setUserId(trimmed)
  }, [])

  const logout = useCallback(() => {
    setUserId(null)
  }, [])

  const value = useMemo(
    () => ({
      userId,
      isAuthenticated: userId !== null,
      login,
      logout,
    }),
    [userId, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

/** Short label for tight header space; full value stays in `title`. */
export function formatHeaderUserId(userId: string, maxLength = 16) {
  if (userId.length <= maxLength) return userId
  return `${userId.slice(0, maxLength - 1)}…`
}
