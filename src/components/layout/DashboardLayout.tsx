"use client"

import { Loader } from "lucide-react"
import { type ReactNode, useEffect } from "react"

import { useAuth } from "@/context/AuthContext"
import { isAuthenticationError } from "@/lib/error"

import BottomNav from "./BottomNav"
import Navbar from "./Navbar"
import Sidebar from "./Sidebar"

interface DashBoardProps {
  children: ReactNode
}

const DashboardLayout = ({ children }: DashBoardProps) => {
  const { user, loading, error, refreshUser, logout } = useAuth()

  useEffect(() => {
    let active = true
    void refreshUser()
      .then((authenticatedUser) => {
        if (active && !authenticatedUser) void logout()
      })
      .catch((requestError: unknown) => {
        if (active && isAuthenticationError(requestError)) void logout()
      })

    return () => {
      active = false
    }
  }, [refreshUser, logout])

  if (error && !isAuthenticationError(error)) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4">
        <p className="text-text-secondary">
          Unable to verify your session. Check your connection and try again.
        </p>

        <button
          type="button"
          onClick={() => void refreshUser().catch(() => {})}
          className="text-primary hover:underline"
        >
          Try again
        </button>
      </div>
    )
  }

  if (loading || !user) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <p className="text-text-secondary flex items-center gap-1">
          Verifying your identity...
          <Loader />
        </p>
      </div>
    )
  }

  return (
    <div className="m-3 flex h-[calc(100dvh-1.5rem)] min-h-0 flex-col gap-3 sm:m-4 sm:h-[calc(100dvh-2rem)] sm:gap-4 lg:m-6 lg:h-[calc(100dvh-3rem)] lg:gap-6">
      <Navbar />

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <aside className="hidden min-h-0 overflow-y-auto lg:block">
          <Sidebar />
        </aside>

        <main className="flex min-h-0 min-w-0 flex-1 flex-col space-y-5 overflow-y-auto pb-24 lg:pb-0 lg:pl-8">
          {children}
        </main>
      </div>

      <BottomNav />
    </div>
  )
}
export default DashboardLayout
