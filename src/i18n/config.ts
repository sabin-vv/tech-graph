export const ALL_LANGUAGES = ["en", "es", "ko", "ja", "hi", "fr", "de"] as const

export type AppLocale = (typeof ALL_LANGUAGES)[number]

export const DEFAULT_LANGUAGE: AppLocale = "en"
