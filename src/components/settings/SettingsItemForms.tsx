"use client"

import { useTranslations } from "next-intl"
import { useState, useSyncExternalStore } from "react"

import Button from "@/components/ui/Button"

import AppearanceForm from "./forms/AppearanceForm"
import GeneralForm from "./forms/GeneralForm"
import NotificationForm from "./forms/NotificationForm"
import PrivacyAndDataForm from "./forms/PrivacyAndDataForm"
import { settingsNavItems } from "./settings.constants"

const SETTINGS_SECTION_KEY = "tech-graph-settings-section"

const formMap: Record<string, React.ComponentType> = {
  General: GeneralForm,
  Appearance: AppearanceForm,
  Notifications: NotificationForm,
  "Privacy & Data": PrivacyAndDataForm,
}

const subscribe = () => () => {}

const getSavedSection = () => {
  const savedSection = window.sessionStorage.getItem(SETTINGS_SECTION_KEY)
  return savedSection && formMap[savedSection] ? savedSection : null
}

const SettingsItemForms = () => {
  const t = useTranslations("settings")
  const savedSection = useSyncExternalStore(subscribe, getSavedSection, () => null)
  const [selectedSection, setSelectedSection] = useState<string | null>(null)
  const activeSection = selectedSection ?? savedSection ?? "General"
  const ActiveForm = formMap[activeSection]

  const selectSection = (section: string) => {
    setSelectedSection(section)
    window.sessionStorage.setItem(SETTINGS_SECTION_KEY, section)
  }

  return (
    <section className="min-w-0">
      <nav
        aria-label={t("sectionsLabel")}
        className="border-border flex gap-1 overflow-x-auto border-b px-2"
      >
        {settingsNavItems.map((item) => (
          <Button
            variant="ghost"
            size="md"
            type="button"
            key={item.title}
            aria-pressed={activeSection === item.title}
            onClick={() => selectSection(item.title)}
            className={`inline-flex shrink-0 items-center gap-2 rounded-t-none border-x-0 border-t-0 border-b-2 px-4 text-sm font-medium transition-colors ${
              activeSection === item.title
                ? "border-b-primary text-foreground rounded-b-md"
                : "text-text-secondary hover:bg-surface-hover hover:text-foreground rounded-b-none border-b-transparent"
            }`}
          >
            <item.icon size={18} aria-hidden="true" />
            {t(`nav.${item.title}` as Parameters<typeof t>[0])}
          </Button>
        ))}
      </nav>

      <div className="mt-6 min-w-0">{ActiveForm ? <ActiveForm /> : null}</div>
    </section>
  )
}
export default SettingsItemForms
