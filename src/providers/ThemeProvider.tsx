"use client"
import { useQuery } from "@apollo/client/react"
import { ThemeProvider as NextThemeProvider, useTheme } from "next-themes"
import { ReactNode, useEffect } from "react"

import { useAuth } from "@/context/AuthContext"
import { USER_SETTINGS } from "@/graphql/settings/queries"

const ACCENT_COLORS = ["violet", "blue", "teal", "amber"] as const
type AccentColor = (typeof ACCENT_COLORS)[number]

function isAccentColor(value: string | null | undefined): value is AccentColor {
  return (
    typeof value === "string" && ACCENT_COLORS.includes(value as AccentColor)
  )
}

function AppearanceSync() {
  const { user, loading: authLoading, loggingOut } = useAuth()
  const { setTheme } = useTheme()

  const { data, loading: settingsLoading } = useQuery(USER_SETTINGS, {
    skip: !user || authLoading || loggingOut,
    fetchPolicy: "network-only",
  })

  const settings = data?.userSettings
  const theme = settings?.theme
  const accentColor = settings?.accentColor

  useEffect(() => {
    if (!user || authLoading || loggingOut || settingsLoading || !settings) {
      return
    }

    if (theme === "dark" || theme === "light") {
      setTheme(theme)
    }

    const accent = isAccentColor(accentColor) ? accentColor : "violet"

    document.documentElement.dataset.accent = accent
  }, [
    user,
    authLoading,
    loggingOut,
    settingsLoading,
    settings,
    theme,
    accentColor,
    setTheme,
  ])

  return null
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      storageKey="tech-graph-theme"
      disableTransitionOnChange
    >
      <AppearanceSync />
      {children}
    </NextThemeProvider>
  )
}
