const GENERAL_PREFERENCES_KEY = "techgraph.generalPreferences"
export const DATE_PREFERENCES_EVENT = "techgraph-general-preferences-change"

const allowedFormats = ["yyyy-MM-dd", "MM/dd/yyyy", "dd/MM/yyyy", "dd MMM yyyy"]

export interface DatePreference {
  timeZone: string
  dateFormat: string
}

const DEFAULT_DATE_PREFERENCES: DatePreference = {
  timeZone: "local",
  dateFormat: "yyyy-MM-dd",
}

export function saveDatePreference(preferences: DatePreference): void {
  window.localStorage.setItem(
    GENERAL_PREFERENCES_KEY,
    JSON.stringify(preferences),
  )
  window.dispatchEvent(new Event(DATE_PREFERENCES_EVENT))
}

export function getDatePreferences(): DatePreference {
  if (typeof window === "undefined") {
    return DEFAULT_DATE_PREFERENCES
  }
  try {
    const stored = window.localStorage.getItem(GENERAL_PREFERENCES_KEY)
    if (!stored) {
      return DEFAULT_DATE_PREFERENCES
    }
    const value: unknown = JSON.parse(stored)

    if (typeof value !== "object" || value === null)
      return DEFAULT_DATE_PREFERENCES

    const preference = value as Record<string, unknown>
    const timeZone =
      typeof preference.timeZone === "string" &&
      isValidTimeZone(preference.timeZone)
        ? preference.timeZone
        : "local"

    const dateFormat =
      typeof preference.dateFormat === "string" &&
      allowedFormats.includes(preference.dateFormat)
        ? preference.dateFormat
        : "yyyy-MM-dd"
    return { timeZone, dateFormat }
  } catch {
    return DEFAULT_DATE_PREFERENCES
  }
}

function isValidTimeZone(value: string): boolean {
  if (value === "local") return true
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: value })
    return true
  } catch {
    return false
  }
}

export function clearDatePreferences(): void {
  window.localStorage.removeItem(GENERAL_PREFERENCES_KEY)
  window.dispatchEvent(new Event(DATE_PREFERENCES_EVENT))
}
