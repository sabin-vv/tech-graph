"use client"

import { useQuery } from "@apollo/client/react"
import { ChevronDown, ChevronRight, Home, LogOut, Search } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import { useEffect, useRef, useState } from "react"

import { useAuth } from "@/context/AuthContext"
import { GET_KNOWLEDGE_FOR_EXPLORE } from "@/graphql/knowledge/queries"

import SearchInput from "../ui/SearchInput"

const Navbar = () => {
  const t = useTranslations("layout")
  const [profileOpen, setProfileOpen] = useState(false)
  const profileMenuRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const router = useRouter()
  const { user, loggingOut, logout } = useAuth()
  const [search, setSearch] = useState("")
  const { data: knowledgeData } = useQuery(GET_KNOWLEDGE_FOR_EXPLORE)
  const segments = pathname.split("/").filter(Boolean)
  const displayName = user?.name.trim() || t("account")
  const initials = displayName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase()

  const knowledge = knowledgeData?.knowledge ?? []

  useEffect(() => {
    if (!profileOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !profileMenuRef.current?.contains(event.target)
      ) {
        setProfileOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProfileOpen(false)
    }

    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [profileOpen])

  return (
    <header className="border-border bg-surface/80 sticky top-0 z-50 flex w-full flex-col rounded-lg border-b px-2 py-1.5 backdrop-blur sm:min-h-14 sm:flex-row sm:items-center sm:py-0">
      <div className="flex w-full min-w-0 flex-wrap items-center justify-between gap-2 sm:flex-nowrap sm:gap-4">
        <div className="contents sm:flex sm:min-w-0 sm:flex-1 sm:items-center sm:gap-2">
          <Image
            src="/image/brandLogo.png"
            alt="Logo"
            width={160}
            height={56}
            className="h-auto w-full max-w-32 sm:max-w-40"
          />

          <nav
            aria-label={t("breadcrumb")}
            className="text-text-secondary order-3 -mx-3 mt-1 flex min-w-0 basis-full items-center gap-1 overflow-hidden px-3 py-1 text-xs sm:order-0 sm:m-0 sm:flex-none sm:basis-auto sm:p-0 sm:text-sm"
          >
            <Link
              href="/"
              className="text-text-muted hover:text-foreground shrink-0 transition-colors"
            >
              <Home size={18} />
            </Link>
            {segments.map((segment, index) => {
              const href = "/" + segments.slice(0, index + 1).join("/")
              const isLast = index === segments.length - 1
              const label = segment
                .replace(/[-_]/g, " ")
                .replace(/\b\w/g, (c) => c.toUpperCase())

              return (
                <span
                  key={href}
                  className="flex min-w-0 items-center gap-1 truncate"
                >
                  <ChevronRight className="text-text-muted h-3.5 w-3.5 shrink-0" />
                  {isLast ? (
                    <span className="text-primary truncate rounded-md px-1.5 py-0.5 font-medium">
                      {label}
                    </span>
                  ) : (
                    <Link
                      href={href}
                      className="text-text-muted hover:text-foreground hover:bg-surface-hover truncate rounded-md px-1.5 py-0.5 transition-colors"
                    >
                      {label}
                    </Link>
                  )}
                </span>
              )
            })}
          </nav>
        </div>

        <div className="mx-2 hidden w-full max-w-md min-w-0 flex-1 items-center lg:flex">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder={t("searchPlaceholder")}
            fetchSuggestions={async (query, signal) => {
              if (signal.aborted) return []

              const normalizedQuery = query.trim().toLocaleLowerCase()
              return knowledge
                .filter(
                  (item) =>
                    item.title.toLocaleLowerCase().includes(normalizedQuery) ||
                    item.description
                      .toLocaleLowerCase()
                      .includes(normalizedQuery) ||
                    item.tags.some((tag) =>
                      tag.toLocaleLowerCase().includes(normalizedQuery),
                    ),
                )
                .slice(0, 8)
                .map((item) => item.title)
            }}
            onItemSelect={(title) => {
              const item = knowledge.find((entry) => entry.title === title)
              if (item) router.push(`/knowledge/${item.id}`)
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter" && search.trim()) {
                event.preventDefault()
                const normalizedSearch = search.trim().toLocaleLowerCase()
                const exactMatch = knowledge.find(
                  (item) => item.title.toLocaleLowerCase() === normalizedSearch,
                )

                router.push(
                  exactMatch ? `/knowledge/${exactMatch.id}` : "/explore",
                )
              }
            }}
          />
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <Link
            href="/explore"
            aria-label={t("searchKnowledge")}
            className="hover:bg-surface-hover rounded-lg p-2 lg:hidden"
          >
            <Search className="text-text-muted h-5 w-5" />
          </Link>

          <div className="relative" ref={profileMenuRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((value) => !value)}
              aria-expanded={profileOpen}
              aria-controls={profileOpen ? "navbar-profile-menu" : undefined}
              aria-label={t("openProfileMenu")}
              className="hover:bg-surface-hover flex items-center gap-2 rounded-lg p-1.5"
            >
              <div className="bg-primary text-background flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold">
                {initials}
              </div>
              <span className="text-foreground hidden max-w-40 truncate text-sm font-medium sm:inline">
                {displayName}
              </span>
              <ChevronDown
                className={`text-text-muted hidden h-4 w-4 transition-transform sm:block ${
                  profileOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {profileOpen && (
              <div
                id="navbar-profile-menu"
                className="border-border bg-surface-elevated absolute top-12 right-0 z-50 w-56 rounded-xl border p-1.5 shadow-lg"
              >
                <div className="border-border border-b px-3 py-2">
                  <p className="text-foreground text-sm font-medium">
                    {displayName}
                  </p>
                  <p className="text-text-muted truncate text-xs">
                    {user?.email}
                  </p>
                </div>
                <nav aria-label={t("account")}>
                  <Link
                    href="/profile"
                    onClick={() => setProfileOpen(false)}
                    className="text-text-secondary hover:bg-surface-hover mt-1 block w-full rounded-lg px-3 py-2 text-sm"
                  >
                    {t("profile")}
                  </Link>
                  <Link
                    href="/settings"
                    onClick={() => setProfileOpen(false)}
                    className="text-text-secondary hover:bg-surface-hover block w-full rounded-lg px-3 py-2 text-sm"
                  >
                    {t("settings")}
                  </Link>
                </nav>
                <button
                  type="button"
                  disabled={loggingOut}
                  onClick={() => void logout()}
                  className="text-danger hover:bg-danger/10 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm disabled:opacity-50"
                >
                  <LogOut size={15} aria-hidden="true" />
                  {loggingOut ? t("loggingOut") : t("logout")}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
export default Navbar
