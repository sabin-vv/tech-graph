"use client"

import { useQuery } from "@apollo/client/react"
import { useTranslations } from "next-intl"
import { useState } from "react"

import ActivityList from "@/components/features/activity/ActivityList"
import DashboardLayout from "@/components/layout/DashboardLayout"
import PageHeader from "@/components/layout/PageHeader"
import Button from "@/components/ui/Button"
import { GET_RECENT_ACTIVITY } from "@/graphql/activity/queries"

const PAGE_SIZE = 20

const ActivityPage = () => {
  const t = useTranslations("activity")
  const [loadingMore, setLoadingMore] = useState(false)
  const [loadMoreError, setLoadMoreError] = useState("")
  const { data, loading, error, refetch, fetchMore } = useQuery(
    GET_RECENT_ACTIVITY,
    {
      variables: { limit: PAGE_SIZE, cursor: null },
    },
  )

  const activityPage = data?.recentActivity

  const handleLoadMore = async () => {
    if (!activityPage?.hasMore || !activityPage.nextCursor || loadingMore)
      return

    setLoadingMore(true)
    setLoadMoreError("")
    try {
      await fetchMore({
        variables: {
          limit: PAGE_SIZE,
          cursor: activityPage.nextCursor,
        },
        updateQuery: (previous, { fetchMoreResult }) => {
          if (!fetchMoreResult) return previous

          return {
            recentActivity: {
              ...fetchMoreResult.recentActivity,
              items: [
                ...previous.recentActivity.items,
                ...fetchMoreResult.recentActivity.items,
              ],
            },
          }
        },
      })
    } catch (loadError) {
      console.error("Unable to load more activity", loadError)
      setLoadMoreError(t("loadMoreError"))
    } finally {
      setLoadingMore(false)
    }
  }

  return (
    <DashboardLayout>
      <PageHeader
        title={t("title")}
        description={t("description")}
      />

      <section className="border-border bg-surface overflow-hidden rounded-xl border">
        {loading && !data && (
          <p className="text-text-secondary px-5 py-8 text-sm" role="status">
            {t("loading")}
          </p>
        )}

        {error && (
          <div
            className="flex flex-col items-start gap-3 px-5 py-8"
            role="alert"
          >
            <p className="text-sm text-red-400">
              {t("loadError")}
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={() => void refetch()}
            >
              {t("retry")}
            </Button>
          </div>
        )}

        {!loading && !error && activityPage?.items.length === 0 && (
          <p className="text-text-secondary px-5 py-8 text-sm">
            {t("empty")}
          </p>
        )}

        {!error && activityPage && activityPage.items.length > 0 && (
          <ActivityList activities={activityPage.items} />
        )}
      </section>

      {loadMoreError && (
        <p className="text-sm text-red-400" role="alert">
          {loadMoreError}
        </p>
      )}

      {activityPage?.hasMore && (
        <div className="flex justify-center">
          <Button
            type="button"
            variant="outline"
            onClick={() => void handleLoadMore()}
            loading={loadingMore}
            disabled={loadingMore}
          >
            {t("loadMore")}
          </Button>
        </div>
      )}
    </DashboardLayout>
  )
}

export default ActivityPage
