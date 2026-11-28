"use client"

import { Check, ChevronDown, Globe2 } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { useEffect, useRef, useState } from "react"

import { ALL_LANGUAGES, type AppLocale } from "@/i18n/config"
import { usePathname, useRouter } from "@/i18n/navigation"

const languageNames: Record<AppLocale, string> = {
  en: "English",
  es: "Español",
  ko: "한국어",
  ja: "日本語",
  hi: "हिन्दी",
  fr: "Français",
  de: "Deutsch",
}

type LocaleSwitcherProps = {
  variant?: "floating" | "inline"
}

const LocaleSwitcher = ({ variant = "floating" }: LocaleSwitcherProps) => {
  const locale = useLocale() as AppLocale
  const t = useTranslations("common")
  const router = useRouter()
  const pathname = usePathname()

  const [open, setOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleEscape)

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleEscape)
    }
  }, [])

  const handleLanguageChange = (newLocale: AppLocale) => {
    setOpen(false)

    if (newLocale !== locale) {
      router.replace(pathname, { locale: newLocale })
    }
  }

  return (
    <div
      ref={dropdownRef}
      className={variant === "floating" ? "fixed top-4 right-4 z-50" : "relative"}
    >
      <button
        type="button"
        aria-label={t("language")}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="border-border bg-surface/90 text-text-secondary hover:border-primary hover:text-primary flex items-center gap-2 rounded-xl border px-3 py-2 text-sm shadow-lg shadow-black/10 backdrop-blur-md transition-all duration-200"
      >
        <Globe2 size={16} />

        <span
          className={variant === "floating" ? "font-medium" : "hidden font-medium sm:inline"}
        >
          {languageNames[locale]}
        </span>

        <ChevronDown
          size={14}
          className={`transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        role="menu"
        aria-label={t("language")}
        aria-hidden={!open}
        inert={!open}
        className={`border-border bg-surface absolute top-full right-0 mt-2 w-48 origin-top-right rounded-xl border p-1.5 shadow-2xl shadow-black/30 backdrop-blur-xl transition-all duration-200 ${
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible -translate-y-2 scale-95 opacity-0"
        }`}
      >
        <div className="text-text-muted px-3 py-2 text-[10px] font-semibold tracking-wider uppercase">
          {t("language")}
        </div>

        {ALL_LANGUAGES.map((item) => {
          const selected = locale === item

          return (
            <button
              key={item}
              type="button"
              role="menuitemradio"
              aria-checked={selected}
              onClick={() => handleLanguageChange(item)}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors ${
                selected
                  ? "bg-primary/10 text-primary"
                  : "text-text-secondary hover:bg-surface-hover hover:text-foreground"
              }`}
            >
              <span className="font-medium">{languageNames[item]}</span>

              {selected && <Check size={15} className="text-primary" />}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default LocaleSwitcher
