"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTranslations } from "next-intl"
import { useEffect, useState } from "react"

import { mainNavigation } from "./navLinks"

const BottomNav = () => {
  const t = useTranslations("layout")
  const pathname = usePathname()
  const [tabletBottomOffset, setTabletBottomOffset] = useState(0)

  useEffect(() => {
    const tabletQuery = window.matchMedia(
      "(min-width: 768px) and (max-width: 1023px)",
    )
    const viewport = window.visualViewport

    if (!viewport) return

    const updateOffset = () => {
      if (!tabletQuery.matches) {
        setTabletBottomOffset(0)
        return
      }

      const obscuredBottom = Math.max(
        0,
        document.documentElement.clientHeight -
          viewport.height -
          viewport.offsetTop,
      )
      setTabletBottomOffset(obscuredBottom)
    }

    updateOffset()
    viewport.addEventListener("resize", updateOffset)
    viewport.addEventListener("scroll", updateOffset)
    tabletQuery.addEventListener("change", updateOffset)

    return () => {
      viewport.removeEventListener("resize", updateOffset)
      viewport.removeEventListener("scroll", updateOffset)
      tabletQuery.removeEventListener("change", updateOffset)
    }
  }, [])

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`)

  return (
    <nav
      aria-label={t("main")}
      style={{ bottom: tabletBottomOffset }}
      className="border-border bg-surface/95 fixed inset-x-0 bottom-0 z-50 min-h-16 transform-gpu rounded-lg border pb-[env(safe-area-inset-bottom)] backdrop-blur will-change-transform lg:hidden"
    >
      <ul className="flex items-stretch justify-around">
        {mainNavigation.map(({ label, href, icon: Icon }) => {
          const active = isActive(href)
          const mobileLabelKey =
            label === "My Knowledge"
              ? "nav.knowledgeShort"
              : label === "Graph view"
                ? "nav.graphShort"
                : `nav.${label}`
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`mx-1 flex flex-col items-center justify-center gap-1 rounded-md py-2 text-[11px] font-medium transition-colors ${
                  active
                    ? "bg-primary-muted text-primary"
                    : "text-text-secondary hover:bg-surface-hover hover:text-foreground"
                }`}
              >
                <Icon
                  size={20}
                  className={active ? "text-primary" : "text-text-secondary"}
                />
                <span className="truncate px-1">
                  {t(mobileLabelKey as Parameters<typeof t>[0])}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default BottomNav
