const COMPACT_UNITS = [
  { threshold: 1_000_000_000, suffix: "B" },
  { threshold: 1_000_000, suffix: "M" },
  { threshold: 1_000, suffix: "K" },
] as const

const roundToSingleDecimal = (value: number) => Math.round(value * 10) / 10

export function formatCompactNumber(value: number, locale?: string): string {
  if (!Number.isFinite(value)) return "—"

  const sign = value < 0 ? "-" : ""
  const absolute = Math.abs(value)
  const unitIndex = COMPACT_UNITS.findIndex(
    (unit) => absolute >= unit.threshold,
  )

  if (unitIndex === -1) {
    return `${sign}${new Intl.NumberFormat(locale, {
      maximumFractionDigits: 0,
    }).format(absolute)}`
  }

  let unit = COMPACT_UNITS[unitIndex]
  let scaled = roundToSingleDecimal(absolute / unit.threshold)

  // Rounding can push a value over the next unit (e.g. 999_950 -> 1000K),
  // so promote it to keep the output compact.
  if (scaled >= 1000 && unitIndex > 0) {
    unit = COMPACT_UNITS[unitIndex - 1]
    scaled = roundToSingleDecimal(absolute / unit.threshold)
  }

  const formatted = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 1,
  }).format(scaled)

  return `${sign}${formatted}${unit.suffix}`
}
