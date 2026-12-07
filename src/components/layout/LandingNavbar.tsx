"use client"

import { Menu, X } from "lucide-react"
import Image from "next/image"
import { useTranslations } from "next-intl"
import { useEffect, useState } from "react"

import LocaleSwitcher from "@/components/ui/LocaleSwitcher"
import { useAuth } from "@/context/AuthContext"
import { Link } from "@/i18n/navigation"

const navLinkClass =
  "text-text-secondary hover:text-foreground hover:bg-surface-hover rounded-md px-3 py-2 text-base font-medium transition-colors"

const signInLinkClass =
  "text-text-secondary hover:text-foreground hover:bg-surface-hover hidden rounded-md px-3 py-2 text-sm font-medium transition-colors sm:block"

const getStartedLinkClass =
  "bg-primary hover:bg-primary-hover hidden rounded-md px-4 py-2 text-sm font-medium text-white transition-colors sm:block"

const LandingNavbar = () => {
  const t = useTranslations("nav")
  const { user, refreshUser } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (user) return

    void refreshUser().catch(() => {})
  }, [refreshUser, user])

  return (
    <header className="border-border bg-surface/80 relative z-50 mx-6 my-6 flex h-16 items-center rounded-lg border px-4 backdrop-blur sm:px-6">
      <div className="flex w-full items-center justify-between gap-2 sm:gap-4">
        <Link
          href="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-2"
        >
          <Image
            src="/image/brandLogo.png"
            alt="TechGraph"
            width={120}
            height={40}
            className="h-14 w-auto"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <a href="#features" className={navLinkClass}>
            {t("features")}
          </a>
          <a href="#how-it-works" className={navLinkClass}>
            {t("howItWorks")}
          </a>
          <Link href="/explore" className={navLinkClass}>
            {t("explore")}
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <LocaleSwitcher variant="inline" />

          {user ? (
            <Link href="/dashboard" className={getStartedLinkClass}>
              {t("dashboard")}
            </Link>
          ) : (
            <>
              <Link href="/login" className={signInLinkClass}>
                {t("signIn")}
              </Link>
              <Link href="/signup" className={getStartedLinkClass}>
                {t("getStarted")}
              </Link>
            </>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="landing-mobile-menu"
            aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
            className="text-text-secondary hover:bg-surface-hover rounded-lg p-2 lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="landing-mobile-menu"
          className="border-border bg-surface-elevated absolute top-full right-0 left-0 mt-2 rounded-xl border p-2 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            <a href="#features" onClick={closeMenu} className={navLinkClass}>
              {t("features")}
            </a>
            <a
              href="#how-it-works"
              onClick={closeMenu}
              className={navLinkClass}
            >
              {t("howItWorks")}
            </a>
            <Link href="/explore" onClick={closeMenu} className={navLinkClass}>
              {t("explore")}
            </Link>
          </nav>
          <div className="border-border mt-2 flex gap-2 border-t pt-2">
            {user ? (
              <Link
                href="/dashboard"
                onClick={closeMenu}
                className="bg-primary hover:bg-primary-hover flex-1 rounded-md px-3 py-2 text-center text-sm font-medium text-white transition-colors"
              >
                {t("dashboard")}
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="text-text-secondary hover:bg-surface-hover border-border flex-1 rounded-md border px-3 py-2 text-center text-sm font-medium transition-colors"
                >
                  {t("signIn")}
                </Link>
                <Link
                  href="/signup"
                  onClick={closeMenu}
                  className="bg-primary hover:bg-primary-hover flex-1 rounded-md px-3 py-2 text-center text-sm font-medium text-white transition-colors"
                >
                  {t("getStarted")}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

export default LandingNavbar
