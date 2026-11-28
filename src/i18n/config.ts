export const ALL_LANGUAGES = ["en", "es", "ko", "ja", "hi", "fr", "de"] as const

export type AppLocale = (typeof ALL_LANGUAGES)[number]

export const DEFAULT_LANGUAGE: AppLocale = "en"

export const isAppLocale = (value: string): value is AppLocale =>
  ALL_LANGUAGES.includes(value as AppLocale)
