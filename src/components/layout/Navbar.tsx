"use client"

import { useApolloClient } from "@apollo/client/react"
import { ChevronDown, ChevronRight, Home, LogOut, Search } from "lucide-react"
import Image from "next/image"
import { useTranslations } from "next-intl"
import { useEffect, useRef, useState } from "react"

import GlobalSearchInput, {
  type GlobalSearchPage,
  type GlobalSearchResult,
} from "@/components/search/GlobalSearchInput"
import { useAuth } from "@/context/AuthContext"
import { GLOBAL_SEARCH } from "@/graphql/search/queries"
import { Link, usePathname, useRouter } from "@/i18n/navigation"

const Navbar = () => {
  const t = useTranslations("layout")
  const [profileOpen, setProfileOpen] = useState(false)
  const profileMenuRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const router = useRouter()
  const client = useApolloClient()
  const { user, loggingOut, logout } = useAuth()
  const [search, setSearch] = useState("")
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const segments = pathname.split("/").filter(Boolean)
  const displayName = user?.name.trim() || t("account")
  const initials = displayName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase()

  const fetchGlobalSearch = async (
    query: string,
    signal: AbortSignal,
  ): Promise<GlobalSearchPage> => {
    if (signal.aborted) return { items: [], nextCursor: null, hasMore: false }

    const { data } = await client.query({
      query: GLOBAL_SEARCH,
      variables: { query, limit: 20, cursor: null },
      fetchPolicy: "no-cache",
    })
    return data?.globalSearch ?? { items: [], nextCursor: null, hasMore: false }
  }

  const fetchMoreGlobalSearch = async (
    query: string,
    cursor: string,
    signal: AbortSignal,
  ): Promise<GlobalSearchPage> => {
    if (signal.aborted) return { items: [], nextCursor: null, hasMore: false }

    const { data } = await client.query({
      query: GLOBAL_SEARCH,
      variables: { query, limit: 20, cursor },
      fetchPolicy: "no-cache",
    })
    return data?.globalSearch ?? { items: [], nextCursor: null, hasMore: false }
  }

  const handleSearchItemSelect = (result: GlobalSearchResult) => {
    setMobileSearchOpen(false)
    router.push(result.href)
  }

  const handleSearchKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key !== "Enter" || !search.trim()) return

    event.preventDefault()
    setMobileSearchOpen(false)
    router.push(`/explore?search=${encodeURIComponent(search.trim())}`)
  }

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

  const breadcrumb = (
    <nav
      aria-label={t("breadcrumb")}
      className="text-text-secondary flex min-w-0 items-center gap-1 overflow-hidden text-xs sm:text-sm"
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
  )

  return (
    <header className="border-border bg-surface/80 sticky top-0 z-50 flex w-full flex-col rounded-lg border-b px-2 backdrop-blur">
      <div className="flex h-14 w-full min-w-0 items-center gap-2 sm:gap-4">
        <Image
          src="/image/brandLogo.png"
          alt="Logo"
          width={160}
          height={56}
          className="h-auto w-full max-w-32 sm:max-w-40"
        />
        <div className="hidden min-w-0 md:flex lg:ml-16">{breadcrumb}</div>

        <div className="mr-2 hidden min-w-0 max-w-full flex-none items-center md:ml-auto md:flex md:w-96">
          <GlobalSearchInput
            value={search}
            onChange={setSearch}
            placeholder={t("searchPlaceholder")}
            fetchResults={fetchGlobalSearch}
            fetchMoreResults={fetchMoreGlobalSearch}
            onResultSelect={handleSearchItemSelect}
            onKeyDown={handleSearchKeyDown}
          />
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2 md:ml-0">
          <button
            type="button"
            onClick={() => setMobileSearchOpen((open) => !open)}
            aria-expanded={mobileSearchOpen}
            aria-label={t("searchKnowledge")}
            className="hover:bg-surface-hover rounded-lg p-2 md:hidden"
          >
            <Search className="text-text-muted h-5 w-5" />
          </button>

          <div className="relative" ref={profileMenuRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((value) => !value)}
              aria-expanded={profileOpen}
              aria-controls={profileOpen ? "navbar-profile-menu" : undefined}
              aria-label={t("openProfileMenu")}
              className="hover:bg-surface-hover flex items-center gap-2 rounded-lg p-1.5"
            >
              {user?.avatarUrl ? (
                <Image
                  src={user.avatarUrl}
                  alt={displayName}
                  width={32}
                  height={32}
                  sizes="32px"
                  unoptimized
                  className="h-8 w-8 rounded-full object-cover"
                />
              ) : (
                <div className="bg-primary text-background flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold">
                  {initials}
                </div>
              )}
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

      <div className="border-border flex h-9 w-full min-w-0 items-center border-t md:hidden">
        {mobileSearchOpen ? (
          <div className="w-full md:hidden">
            <GlobalSearchInput
              value={search}
              onChange={setSearch}
              placeholder={t("searchPlaceholder")}
              fetchResults={fetchGlobalSearch}
              fetchMoreResults={fetchMoreGlobalSearch}
              onResultSelect={handleSearchItemSelect}
              onKeyDown={handleSearchKeyDown}
              autoFocus
            />
          </div>
        ) : (
          breadcrumb
        )}
      </div>
    </header>
  )
}
export default Navbar
