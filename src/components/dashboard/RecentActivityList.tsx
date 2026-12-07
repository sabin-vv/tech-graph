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

interface RecentActivityListProps {
  activities: ActivityItem[]
}

const RecentActivityList = ({ activities }: RecentActivityListProps) => {
  const t = useTranslations("activity")

  return (
    <ol className="divide-border divide-y">
      {activities.map((activity) => {
        const Icon = getActivityIcon(activity)
        const actionKey =
          activity.action === "created" && activity.entityType === "connection"
            ? "created"
            : actionLabels[activity.action].toLowerCase()

        return (
          <li key={activity.id} className="px-4 py-2 sm:px-5">
            <div className="flex items-center gap-2">
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${actionColors[activity.action]}`}
                aria-hidden="true"
              >
                <Icon size={12} />
              </span>
              <p className="min-w-0 flex-1 truncate text-sm font-semibold">
                {t(`actions.${actionKey}` as Parameters<typeof t>[0])}{" "}
                {t(
                  `entities.${entityLabels[activity.entityType]}` as Parameters<
                    typeof t
                  >[0],
                )}
              </p>
            </div>
            <p
              className="text-text-secondary mt-1 truncate pl-8 text-sm"
              title={activity.summary}
            >
              {activity.summary}
            </p>
            <div className="text-text-muted mt-0.5 flex items-center justify-end gap-1">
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
          </li>
        )
      })}
    </ol>
  )
}

export default RecentActivityList
