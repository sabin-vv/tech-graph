"use client"

import {
  ArrowUpRight,
  BookOpen,
  FileText,
  GitBranch,
  Loader2,
  Search,
  X,
} from "lucide-react"
import { useTranslations } from "next-intl"
import { useEffect, useRef, useState } from "react"

export interface GlobalSearchResult {
  id: string
  category: string
  title: string
  subtitle: string
  href: string
}

export interface GlobalSearchPage {
  items: GlobalSearchResult[]
  nextCursor: string | null
  hasMore: boolean
}

interface GlobalSearchInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  fetchResults: (
    query: string,
    signal: AbortSignal,
  ) => Promise<GlobalSearchPage>
  fetchMoreResults: (
    query: string,
    cursor: string,
    signal: AbortSignal,
  ) => Promise<GlobalSearchPage>
  onResultSelect: (result: GlobalSearchResult) => void
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void
  className?: string
  autoFocus?: boolean
}

const categoryIcons = {
  knowledge: BookOpen,
  connection: GitBranch,
  resource: FileText,
} as const

const GlobalSearchInput = ({
  value,
  onChange,
  placeholder,
  fetchResults,
  fetchMoreResults,
  onResultSelect,
  onKeyDown,
  className = "",
  autoFocus,
}: GlobalSearchInputProps) => {
  const t = useTranslations("common.ui")
  const [results, setResults] = useState<GlobalSearchResult[]>([])
  const [nextCursor, setNextCursor] = useState<string | null>(null)
  const [hasMore, setHasMore] = useState(false)
  const [loading, setLoading] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [open, setOpen] = useState(false)
  const [error, setError] = useState("")
  const containerRef = useRef<HTMLDivElement>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    abortRef.current?.abort()

    if (value.trim().length < 2) {
      const resetId = window.setTimeout(() => {
        setResults([])
        setNextCursor(null)
        setHasMore(false)
        setLoading(false)
        setError("")
        setOpen(false)
      }, 0)
      return () => window.clearTimeout(resetId)
    }

    debounceRef.current = setTimeout(async () => {
      setLoading(true)
      setError("")
      const controller = new AbortController()
      abortRef.current = controller
      try {
        const page = await fetchResults(value, controller.signal)
        if (controller.signal.aborted) return
        setResults(page.items)
        setNextCursor(page.nextCursor)
        setHasMore(page.hasMore)
        setOpen(true)
      } catch {
        if (!controller.signal.aborted) {
          setError(t("suggestionsError"))
          setResults([])
          setOpen(true)
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }, 300)

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [fetchResults, t, value])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const loadMore = async () => {
    if (!nextCursor || !hasMore || loadingMore) return
    setLoadingMore(true)
    try {
      const page = await fetchMoreResults(
        value,
        nextCursor,
        new AbortController().signal,
      )
      setResults((current) => [...current, ...page.items])
      setNextCursor(page.nextCursor)
      setHasMore(page.hasMore)
    } catch {
      setError(t("suggestionsError"))
    } finally {
      setLoadingMore(false)
    }
  }

  const handleClear = () => {
    onChange("")
    setOpen(false)
    setResults([])
  }

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <Search className="text-text-muted pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onFocus={() => results.length > 0 && setOpen(true)}
        onKeyDown={onKeyDown}
        placeholder={placeholder ?? t("search")}
        autoFocus={autoFocus}
        className="border-border bg-background-secondary text-foreground placeholder:text-text-muted focus:border-primary h-8 w-full rounded-md border py-1 pr-10 pl-10 text-sm shadow-sm transition-colors focus:ring-0 focus:outline-none"
      />
      {loading ? (
        <Loader2 className="text-text-muted absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 animate-spin" />
      ) : value ? (
        <button
          type="button"
          onClick={handleClear}
          aria-label={t("clearSearch")}
          className="text-text-secondary hover:text-foreground absolute top-1/2 right-2 -translate-y-1/2 rounded p-1"
        >
          <X className="h-4 w-4" />
        </button>
      ) : null}

      {open && (loading || error || results.length > 0) && (
        <div
          role="listbox"
          onScroll={(event) => {
            const element = event.currentTarget
            if (
              element.scrollTop + element.clientHeight >=
              element.scrollHeight - 24
            ) {
              void loadMore()
            }
          }}
          className="bg-surface-elevated border-border absolute top-full left-0 z-50 mt-1 max-h-80 w-full overflow-auto rounded-md border py-1 shadow-lg"
        >
          {loading && results.length === 0 ? (
            <p className="text-text-muted px-3 py-2 text-sm">{t("loading")}</p>
          ) : error ? (
            <p className="text-danger px-3 py-2 text-sm">{error}</p>
          ) : results.length === 0 ? (
            <p className="text-text-muted px-3 py-2 text-sm">
              {t("noSuggestions")}
            </p>
          ) : (
            <>
              {results.map((result) => {
                const Icon =
                  categoryIcons[
                    result.category as keyof typeof categoryIcons
                  ] ?? FileText
                return (
                  <button
                    key={`${result.category}-${result.id}`}
                    type="button"
                    role="option"
                    aria-selected="false"
                    onClick={() => onResultSelect(result)}
                    className="text-foreground hover:bg-surface-hover flex w-full cursor-pointer items-center gap-3 px-3 py-2 text-left transition-colors"
                  >
                    <span className="bg-surface flex h-8 w-8 shrink-0 items-center justify-center rounded-lg">
                      <Icon className="text-text-secondary h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">
                        {result.title}
                      </span>
                      <span className="text-text-secondary block truncate text-xs">
                        {result.subtitle}
                      </span>
                    </span>
                    <ArrowUpRight className="text-text-secondary h-4 w-4 shrink-0" />
                  </button>
                )
              })}
              {loadingMore && (
                <p className="text-text-muted px-3 py-2 text-xs">
                  {t("loading")}
                </p>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default GlobalSearchInput
