"use client"
import { useQuery } from "@apollo/client/react"
import { ThemeProvider as NextThemeProvider, useTheme } from "next-themes"
import { ReactNode, useEffect } from "react"

import { useAuth } from "@/context/AuthContext"
import { USER_SETTINGS } from "@/graphql/settings/queries"

const ACCENT_COLORS = ["violet", "blue", "teal", "amber"] as const
type AccentColor = (typeof ACCENT_COLORS)[number]

const ACCENT_TOKENS: Record<
  AccentColor,
  {
    light: { primary: string; hover: string; muted: string }
    dark: { primary: string; hover: string; muted: string }
  }
> = {
  violet: {
    light: { primary: "#8b5cf6", hover: "#7c3aed", muted: "#ede9fe" },
    dark: { primary: "#a78bfa", hover: "#8b5cf6", muted: "#2e1065" },
  },
  blue: {
    light: { primary: "#3b82f6", hover: "#2563eb", muted: "#dbeafe" },
    dark: { primary: "#60a5fa", hover: "#3b82f6", muted: "#172554" },
  },
  teal: {
    light: { primary: "#14b8a6", hover: "#0d9488", muted: "#ccfbf1" },
    dark: { primary: "#2dd4bf", hover: "#14b8a6", muted: "#042f2e" },
  },
  amber: {
    light: { primary: "#f59e0b", hover: "#d97706", muted: "#fef3c7" },
    dark: { primary: "#fbbf24", hover: "#f59e0b", muted: "#451a03" },
  },
}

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
    const tokens = ACCENT_TOKENS[accent][theme === "light" ? "light" : "dark"]

    document.documentElement.dataset.accent = accent
    document.documentElement.style.setProperty("--primary", tokens.primary)
    document.documentElement.style.setProperty("--primary-hover", tokens.hover)
    document.documentElement.style.setProperty("--primary-muted", tokens.muted)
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
