"use client"

import { useTranslations } from "next-intl"

import Select, { type SelectOption } from "@/components/ui/Select"
import type { KnowledgeType } from "@/generated/graphql/graphql"

export type KnowledgeTypeFilter = "all" | KnowledgeType

interface KnowledgeFiltersProps {
  type: KnowledgeTypeFilter
  tag: string
  tags: string[]
  onTypeChange: (type: KnowledgeTypeFilter) => void
  onTagChange: (tag: string) => void
}

const KnowledgeFilters = ({
  type,
  tag,
  tags,
  onTypeChange,
  onTagChange,
}: KnowledgeFiltersProps) => {
  const t = useTranslations("explore")
  const typeOptions: SelectOption[] = [
    { label: t("types.all"), value: "all" },
    { label: t("types.technology"), value: "technology" },
    { label: t("types.concept"), value: "concept" },
    { label: t("types.algorithm"), value: "algorithm" },
    { label: t("types.database"), value: "database" },
  ]
  const tagOptions: SelectOption[] = [
    { label: t("allTags"), value: "" },
    ...tags.map((value) => ({ label: value, value })),
  ]

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <div className="w-full sm:w-48">
        <Select
          label={t("typeLabel")}
          options={typeOptions}
          value={type}
          onChange={(value) => onTypeChange(value as KnowledgeTypeFilter)}
        />
      </div>
      <div className="w-full sm:w-56">
        <Select
          label={t("tagLabel")}
          options={tagOptions}
          value={tag}
          onChange={onTagChange}
        />
      </div>
    </div>
  )
}

export default KnowledgeFilters
