"use client"

import { useQuery } from "@apollo/client/react"
import { useTranslations } from "next-intl"

import RecentActivityList from "@/components/dashboard/RecentActivityList"
import SectionHeader from "@/components/layout/SectionHeader"
import Button from "@/components/ui/Button"
import { GET_RECENT_ACTIVITY } from "@/graphql/activity/queries"
import { Link } from "@/i18n/navigation"

const RecentActivity = () => {
  const t = useTranslations("dashboard.activity")
  const { data, loading, error, refetch } = useQuery(GET_RECENT_ACTIVITY, {
    variables: { limit: 5, cursor: null },
  })

  const activityPage = data?.recentActivity

  return (
    <section className="border-border flex h-full flex-col overflow-hidden rounded-lg border">
      <SectionHeader
        title={t("title")}
        description={t("description")}
        action={
          <Link
            href="/activity"
            className="border-border text-foreground hover:bg-surface inline-flex h-8 items-center rounded-md border px-3 text-sm font-medium transition-colors"
          >
            {t("viewAll")}
          </Link>
        }
      />

      {loading && !data && (
        <p
          className="text-text-secondary flex flex-1 items-center justify-center px-4 py-6 text-center text-sm"
          role="status"
        >
          {t("loading")}
        </p>
      )}

      {error && (
        <div
          className="flex flex-1 flex-col items-center justify-center gap-3 px-4 py-6 text-center"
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

      {!loading && !error && activityPage?.items.length === 0 && (
        <p className="text-text-secondary flex flex-1 items-center justify-center px-4 py-6 text-center text-sm">
          {t("empty")}
        </p>
      )}

      {!error && activityPage && activityPage.items.length > 0 && (
        <RecentActivityList activities={activityPage.items} />
      )}
    </section>
  )
}

export default RecentActivity
