"use client"

import { useMutation, useQuery } from "@apollo/client/react"
import { useLocale, useTranslations } from "next-intl"
import type { SubmitEvent } from "react"
import { useState } from "react"
import { toast } from "sonner"

import Button from "@/components/ui/Button"
import Select from "@/components/ui/Select"
import { SETTINGS_MESSAGE } from "@/constants/settingsMessage"
import { UPDATE_USER_SETTINGS } from "@/graphql/settings/mutations"
import { USER_SETTINGS } from "@/graphql/settings/queries"
import type { AppLocale } from "@/i18n/config"
import { usePathname, useRouter } from "@/i18n/navigation"
import { AppError } from "@/lib/error"

const languageOptions = [
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
  { value: "ko", label: "한국어" },
  { value: "ja", label: "日本語" },
  { value: "hi", label: "हिन्दी" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
]

const timeZoneOptions = [
  { value: "local", label: "Use device time zone" },
  { value: "Asia/Kolkata", label: "India Standard Time (IST)" },
  { value: "UTC", label: "Coordinated Universal Time (UTC)" },
  { value: "America/New_York", label: "Eastern Time (US)" },
  { value: "America/Los_Angeles", label: "Pacific Time (US)" },
  { value: "Europe/London", label: "United Kingdom" },
  { value: "Europe/Berlin", label: "Central European Time" },
  { value: "Asia/Tokyo", label: "Japan Standard Time" },
]

const dateFormatOptions = [
  { value: "yyyy-MM-dd", label: "YYYY-MM-DD (2026-11-06)" },
  { value: "MM/dd/yyyy", label: "MM/DD/YYYY (11/06/2026)" },
  { value: "dd/MM/yyyy", label: "DD/MM/YYYY (06/11/2026)" },
  { value: "dd MMM yyyy", label: "DD MMM YYYY (06 Nov 2026)" },
]

interface GeneralPreferences {
  language: string
  timeZone: string
  dateFormat: string
}

const DEFAULT_PREFERENCES: GeneralPreferences = {
  language: "en",
  timeZone: "local",
  dateFormat: "yyyy-MM-dd",
}

const GeneralForm = () => {
  const t = useTranslations("settings.general")
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const { data, loading, error: queryError } = useQuery(USER_SETTINGS)
  const [updateUserSettings, { loading: saving }] =
    useMutation(UPDATE_USER_SETTINGS)
  const [draftPreferences, setDraftPreferences] =
    useState<GeneralPreferences | null>(null)
  const [storageError, setStorageError] = useState("")
  const savedPreferences = data?.userSettings
  const preferences =
    draftPreferences ??
    (savedPreferences
      ? {
          language: savedPreferences.language,
          timeZone: savedPreferences.timeZone,
          dateFormat: savedPreferences.dateFormat,
        }
      : DEFAULT_PREFERENCES)
  const accountError = queryError ? AppError(queryError).message : ""
  const translatedLanguageOptions = languageOptions
  const translatedTimeZoneOptions = timeZoneOptions.map((option) => ({
    ...option,
    label: t(`timeZones.${option.value}` as Parameters<typeof t>[0]),
  }))
  const translatedDateFormatOptions = dateFormatOptions.map((option) => ({
    ...option,
    label: t(`dateFormats.${option.value}` as Parameters<typeof t>[0]),
  }))

  const handleSave = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStorageError("")

    try {
      await updateUserSettings({
        variables: { input: preferences },
        refetchQueries: [{ query: USER_SETTINGS }],
      })

      toast.success(SETTINGS_MESSAGE.GENERAL_SAVED)
      setDraftPreferences(null)

      const nextLocale = preferences.language as AppLocale
      if (nextLocale !== locale) {
        router.replace(pathname, { locale: nextLocale })
      }
    } catch (error) {
      const message = AppError(error).message
      toast.error(message)
    }
  }

  const handleCancel = () => {
    setDraftPreferences(null)
    setStorageError("")
  }

  const hasChanges = draftPreferences !== null

  return (
    <section className="border-border bg-surface rounded-xl border p-5 sm:p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold">{t("title")}</h2>
        <p className="text-text-secondary mt-1 text-sm">{t("description")}</p>
      </div>

      <form onSubmit={handleSave} className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label={t("language")}
            options={translatedLanguageOptions}
            value={preferences.language}
            onChange={(language) => {
              setDraftPreferences((current) => ({
                ...(current ?? preferences),
                language,
              }))
            }}
          />

          <Select
            label={t("timeZone")}
            options={translatedTimeZoneOptions}
            value={preferences.timeZone}
            onChange={(timeZone) => {
              setDraftPreferences((current) => ({
                ...(current ?? preferences),
                timeZone,
              }))
            }}
          />

          <div className="sm:col-span-2 sm:max-w-md">
            <Select
              label={t("dateFormat")}
              options={translatedDateFormatOptions}
              value={preferences.dateFormat}
              onChange={(dateFormat) => {
                setDraftPreferences((current) => ({
                  ...(current ?? preferences),
                  dateFormat,
                }))
              }}
            />
          </div>
        </div>

        <div className="border-border flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div aria-live="polite">
            {accountError ? (
              <p className="text-sm text-red-400" role="alert">
                {accountError}
              </p>
            ) : storageError ? (
              <p className="text-sm text-yellow-400" role="alert">
                {storageError}
              </p>
            ) : (
              <p className="text-text-muted text-xs">
                {loading ? t("loading") : t("saved")}
              </p>
            )}
          </div>
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
              disabled={!hasChanges}
            >
              {t("reset")}
            </Button>
            <Button type="submit" disabled={!hasChanges || saving}>
              {saving ? t("saving") : t("save")}
            </Button>
          </div>
        </div>
      </form>
    </section>
  )
}

export default GeneralForm
