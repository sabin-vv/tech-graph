import { defineRouting } from "next-intl/routing"

import { ALL_LANGUAGES, DEFAULT_LANGUAGE } from "./config"

export const routing = defineRouting({
  locales: ALL_LANGUAGES,
  defaultLocale: DEFAULT_LANGUAGE,
  localePrefix: "as-needed",
})
