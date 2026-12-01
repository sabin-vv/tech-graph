"use client"
import { LogOut, Plus, Settings } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTranslations } from "next-intl"

import { useAuth } from "@/context/AuthContext"

import Button from "../ui/Button"
import { mainNavigation } from "./navLinks"

const Sidebar = () => {
  const t = useTranslations("layout")
  const pathname = usePathname()
  const { loggingOut, logout } = useAuth()

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`)

  const navLinkClass = (href: string) => {
    return `flex items-center gap-2 rounded-md px-2 py-1.5 text-base transition-colors ${
      isActive(href)
        ? "bg-primary-muted text-primary "
        : "text-text-secondary hover:bg-surface-hover hover:text-foreground"
    }`
  }

  return (
    <div className="bg-surface border-border flex h-full max-h-full min-h-0 w-[min(13rem,calc(100vw-3rem))] flex-col overflow-hidden rounded-lg border">
      <div className="flex-1 min-h-0 space-y-2 overflow-y-auto p-2">
        <Link href="/knowledge/new" className="my-4 flex justify-center">
          <Button>
            <Plus size={16} />
            {t("addKnowledge")}
          </Button>
        </Link>

        <h4 className="text-text-muted text-xs tracking-wide">{t("main")}</h4>
        {mainNavigation.map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={navLinkClass(href)}
            aria-current={isActive(href) ? "page" : undefined}
          >
            <Icon size={16} />
            {t(`nav.${label}` as Parameters<typeof t>[0])}
          </Link>
        ))}
      </div>
      <div className="border-border shrink-0 border-t p-2">
        <Link
          href="/settings"
          className={navLinkClass("/settings")}
          aria-current={pathname.startsWith("/settings") ? "page" : undefined}
        >
          <Settings size={16} /> {t("settings")}
        </Link>
        <Button
          variant="ghost"
          loading={loggingOut}
          onClick={() => void logout()}
          className="text-danger hover:bg-surface-hover w-full justify-start gap-2 rounded-md px-2 py-1.5 text-base hover:cursor-pointer"
        >
          <LogOut size={16} /> {loggingOut ? t("loggingOut") : t("logout")}
        </Button>
      </div>
    </div>
  )
}
export default Sidebar
