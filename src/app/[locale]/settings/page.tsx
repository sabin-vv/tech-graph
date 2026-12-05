import { useTranslations } from "next-intl"

import DashboardLayout from "@/components/layout/DashboardLayout"
import PageHeading from "@/components/layout/PageHeading"
import SettingsItemForms from "@/components/settings/SettingsItemForms"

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
