import { useTranslations } from "next-intl"

import KnowledgeForm from "@/components/features/knowledge/KnowledgeForm"
import DashboardLayout from "@/components/layout/DashboardLayout"
import PageHeading from "@/components/layout/PageHeading"

const NewKnowledge = () => {
  const t = useTranslations("knowledge.form")

  return (
    <DashboardLayout>
      <PageHeading
        title={t("pageTitle")}
        description={t("pageDescription")}
      />
      <KnowledgeForm />
    </DashboardLayout>
  )
}
export default NewKnowledge
