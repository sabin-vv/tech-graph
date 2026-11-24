import { getDatePreferences } from "@/lib/datePreferences"

export function formatDate(
  value: string,
  options: Intl.DateTimeFormatOptions = {},
): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return "Unknown date"

  const { timeZone, dateFormat } = getDatePreferences()

  const monthStyle = dateFormat.includes("MMM") ? "short" : "2-digit"

  const dateParts = new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: monthStyle,
    day: "2-digit",
    timeZone: timeZone === "local" ? undefined : timeZone,
  }).formatToParts(date)

  const parts = Object.fromEntries(
    dateParts.map(({ type, value }) => [type, value]),
  )
  const formattedDate = dateFormat.replace(/yyyy|MMM|MM|dd/g, (token) => {
    const part = token === "yyyy" ? "year" : token === "dd" ? "day" : "month"
    return parts[part] ?? token
  })

  const timeOptions: Intl.DateTimeFormatOptions = {}
  if (options.timeStyle) timeOptions.timeStyle = options.timeStyle
  if (options.hour) timeOptions.hour = options.hour
  if (options.minute) timeOptions.minute = options.minute
  if (options.second) timeOptions.second = options.second
  if (options.hour12 !== undefined) timeOptions.hour12 = options.hour12
  if (options.hourCycle) timeOptions.hourCycle = options.hourCycle
  if (options.timeZoneName) timeOptions.timeZoneName = options.timeZoneName

  if (Object.keys(timeOptions).length === 0) return formattedDate

  const formattedTime = new Intl.DateTimeFormat(undefined, {
    ...timeOptions,
    timeZone: timeZone === "local" ? undefined : timeZone,
  }).format(date)

  return `${formattedDate}, ${formattedTime}`
}
