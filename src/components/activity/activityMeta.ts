import { BookOpen, Edit, GitBranch, Plus, Trash2 } from "lucide-react"

import type { GetRecentActivityQuery } from "@/generated/graphql/graphql"

export type ActivityItem =
  GetRecentActivityQuery["recentActivity"]["items"][number]

export const actionLabels: Record<ActivityItem["action"], string> = {
  created: "Added",
  updated: "Updated",
  deleted: "Deleted",
}

export const entityLabels: Record<ActivityItem["entityType"], string> = {
  knowledge: "knowledge",
  connection: "connection",
  resource: "resource",
  profile: "profile",
}

export const actionColors: Record<ActivityItem["action"], string> = {
  created: "text-green-400 bg-green-400/10",
  updated: "text-blue bg-blue/10",
  deleted: "text-red bg-red/10",
}

export function getActivityIcon(activity: ActivityItem) {
  if (activity.action === "created" && activity.entityType === "connection") {
    return GitBranch
  }
  if (activity.action === "created" && activity.entityType === "resource") {
    return BookOpen
  }

  return {
    created: Plus,
    updated: Edit,
    deleted: Trash2,
  }[activity.action]
}
