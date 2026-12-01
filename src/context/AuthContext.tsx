"use client"

import { useApolloClient } from "@apollo/client/react"
import { useRouter } from "next/navigation"
import { useLocale } from "next-intl"
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react"
import { toast } from "sonner"

import type { MeQuery } from "@/generated/graphql/graphql"
import { ME } from "@/graphql/auth/queries"
import { removeAuthToken } from "@/lib/auth"
import { authClient } from "@/lib/authClient"
import {
  AppError,
  isAuthenticationError,
  type NormalizedAppError,
} from "@/lib/error"

type AuthUser = NonNullable<MeQuery["me"]>

interface AuthContextValue {
  user: AuthUser | null
  loading: boolean
  loggingOut: boolean
  error: NormalizedAppError | null
  refreshUser: () => Promise<AuthUser | null>
  clearSession: () => Promise<void>
  logout: () => Promise<void>
  updateUser: (user: AuthUser) => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const locale = useLocale()
  const client = useApolloClient()
  const router = useRouter()
  const refreshPromise = useRef<Promise<AuthUser | null> | null>(null)
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const [error, setError] = useState<NormalizedAppError | null>(null)

  const refreshUser = useCallback(() => {
    if (refreshPromise.current) return refreshPromise.current

    setLoading(true)
    setError(null)

    const request = client
      .query({ query: ME, fetchPolicy: "network-only" })
      .then(({ data }) => {
        if (!data) throw new Error("Unable to load your account")
        setUser(data.me)
        return data.me
      })
      .catch((cause: unknown) => {
        const appError = AppError(cause)
        setError(appError)
        if (isAuthenticationError(cause)) {
          setUser(null)
        } else {
          toast.error(appError.message)
        }
        throw cause
      })
      .finally(() => {
        setLoading(false)
        refreshPromise.current = null
      })

    refreshPromise.current = request
    return request
  }, [client])

  const clearSession = useCallback(async () => {
    removeAuthToken()
    setUser(null)
    setError(null)
    await client.clearStore()
  }, [client])

  const logout = useCallback(async () => {
    setLoggingOut(true)
    try {
      await authClient.signOut()
    } finally {
      await clearSession().catch(() => {})
      router.replace(locale === "en" ? "/login" : `${locale}/login`)
      setLoggingOut(false)
    }
  }, [clearSession, router, locale])

  const updateUser = useCallback((nextUser: AuthUser) => {
    setUser(nextUser)
    setError(null)
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        loggingOut,
        error,
        refreshUser,
        clearSession,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
