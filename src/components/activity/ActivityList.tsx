import { Clock } from "lucide-react"
import { useTranslations } from "next-intl"

import {
  actionColors,
  actionLabels,
  type ActivityItem,
  entityLabels,
  getActivityIcon,
} from "@/components/activity/activityMeta"
import { formatDate } from "@/utils/date"

interface ActivityListProps {
  activities: ActivityItem[]
}

const ActivityList = ({ activities }: ActivityListProps) => {
  const t = useTranslations("activity")

  return <ol className="@container divide-border divide-y">
    {activities.map((activity) => {
      const Icon = getActivityIcon(activity)
      const actionKey =
        activity.action === "created" && activity.entityType === "connection"
          ? "created"
          : actionLabels[activity.action].toLowerCase()

      return (
        <li
          key={activity.id}
          className="flex items-start gap-3 px-4 py-4 sm:px-5"
        >
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${actionColors[activity.action]}`}
            aria-hidden="true"
          >
            <Icon size={16} />
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-2 @lg:flex-row @lg:items-start @lg:justify-between @lg:gap-6">
            <div className="min-w-0">
              <p className="text-sm font-semibold">
                {t(`actions.${actionKey}` as Parameters<typeof t>[0])} {t(`entities.${entityLabels[activity.entityType]}` as Parameters<typeof t>[0])}
              </p>
              <p className="text-text-secondary mt-0.5 text-sm wrap-break-word">
                {activity.summary}
              </p>
            </div>
            <div className="text-text-muted flex shrink-0 items-center gap-2">
              <Clock size={12} aria-hidden="true" />
              <time
                className="text-xs whitespace-nowrap"
                dateTime={activity.createdAt}
                suppressHydrationWarning
              >
                {formatDate(activity.createdAt, {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </time>
            </div>
          </div>
        </li>
      )
    })}
  </ol>
}

export default ActivityList
