"use client"

import { ArrowDownWideNarrow } from "lucide-react"
import { useTranslations } from "next-intl"

import Input from "@/components/ui/Input"
import Select, { type SelectOption } from "@/components/ui/Select"

export type KnowledgeSort = "updated" | "title-asc" | "title-desc"

interface KnowledgeSearchProps {
  search: string
  onSearchChange: (value: string) => void
  sort: KnowledgeSort
  onSortChange: (value: KnowledgeSort) => void
}

const KnowledgeSearch = ({
  search,
  onSearchChange,
  sort,
  onSortChange,
}: KnowledgeSearchProps) => {
  const t = useTranslations("explore")
  const sortOptions: SelectOption[] = [
    { label: t("sort.recentlyUpdated"), value: "updated" },
    { label: t("sort.titleAsc"), value: "title-asc" },
    { label: t("sort.titleDesc"), value: "title-desc" },
  ]

  return (
    <div className="flex flex-col items-end gap-3 sm:flex-row">
      <div className="w-full flex-1">
        <Input
          label={t("searchLabel")}
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={t("searchPlaceholder")}
          className="bg-background-secondary text-foreground placeholder:text-text-muted"
        />
      </div>
      <div className="w-full sm:w-56">
        <Select
          label={t("sortLabel")}
          options={sortOptions}
          value={sort}
          onChange={(value) => onSortChange(value as KnowledgeSort)}
          leftIcon={<ArrowDownWideNarrow size={16} aria-hidden="true" />}
        />
      </div>
    </div>
  )
}
export default KnowledgeSearch
