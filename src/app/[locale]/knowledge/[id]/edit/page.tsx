"use client"

import { useParams } from "next/navigation"
import { useTranslations } from "next-intl"

import KnowledgeForm from "@/components/features/knowledge/KnowledgeForm"
import DashboardLayout from "@/components/layout/DashboardLayout"
import PageHeader from "@/components/layout/PageHeader"

const Editknowledge = () => {
  const t = useTranslations("knowledge.form")
  const { id } = useParams<{ id: string }>()

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-4">
        <PageHeader
          title={t("editPageTitle")}
          description={t("pageDescription")}
        />

        <KnowledgeForm knowledgeId={id} />
      </div>
    </DashboardLayout>
  )
}
export default Editknowledge
