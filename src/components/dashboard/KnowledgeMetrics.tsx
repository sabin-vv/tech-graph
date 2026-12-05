"use client"
import { useQuery } from "@apollo/client/react"
import { BookOpen, Brain, Network, Tags } from "lucide-react"
import { useTranslations } from "next-intl"

import Button from "@/components/ui/Button"
import StatCard from "@/components/ui/StatCard"
import { GET_DASHBOARD_SUMMARY } from "@/graphql/dashboard/queries"

const KnowledgeMetrics = () => {
  const t = useTranslations("dashboard.metrics")
  const { data, loading, error, refetch } = useQuery(GET_DASHBOARD_SUMMARY)

  const metrics = data?.dashboardSummary
  const getValue = (value: number | undefined) => {
    if (error) return "--"
    if (loading && value === undefined) return "..."
    return value ?? "--"
  }

  return (
    <section aria-label={t("ariaLabel")} aria-busy={loading}>
      {error && (
        <div
          className="mb-4 flex flex-wrap items-center gap-3"
          role="alert"
        >
          <p className="text-sm text-red-400">
            {t("loadError")}
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => void refetch()}
          >
            {t("retry")}
          </Button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label={t("knowledge")}
          value={getValue(metrics?.knowledgeCount)}
          icon={<Brain />}
          footer={t("knowledgeFooter")}
        />
        <StatCard
          label={t("connections")}
          value={getValue(metrics?.connectionCount)}
          icon={<Network />}
          footer={t("connectionsFooter")}
        />
        <StatCard
          label={t("resources")}
          value={getValue(metrics?.resourceCount)}
          icon={<BookOpen />}
          footer={t("resourcesFooter")}
        />
        <StatCard
          label={t("tags")}
          value={getValue(metrics?.uniqueTagCount)}
          icon={<Tags />}
          footer={t("tagsFooter")}
        />
      </div>
    </section>
  )
}
export default KnowledgeMetrics
