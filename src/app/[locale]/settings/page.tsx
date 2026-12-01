import { useTranslations } from "next-intl"

import SettingsItemForms from "@/components/features/settings/SettingsItemForms"
import DashboardLayout from "@/components/layout/DashboardLayout"
import PageHeading from "@/components/layout/PageHeading"

const SettingsPage = () => {
  const t = useTranslations("settings")
  return (
    <DashboardLayout>
      <PageHeading title={t("title")} description={t("description")} />
      <SettingsItemForms />
    </DashboardLayout>
  )
}
export default SettingsPage
