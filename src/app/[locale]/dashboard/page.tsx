"use client"

import { Network } from "lucide-react"
import { useTranslations } from "next-intl"
import { useSyncExternalStore } from "react"

import GraphPreview from "@/components/features/dashboard/GraphPreview"
import KnowledgeMetrics from "@/components/features/dashboard/KnowledgeMetrics"
import RecentActivity from "@/components/features/dashboard/RecentActivity"
import RecentKnowledge from "@/components/features/dashboard/RecentKnowledge"
import DashboardLayout from "@/components/layout/DashboardLayout"
import PageHeader from "@/components/layout/PageHeader"
import Button from "@/components/ui/Button"
import { useAuth } from "@/context/AuthContext"
import { useRouter } from "@/i18n/navigation"

const getGreeting = () => {
  const hour = new Date().getHours()

  if (hour < 12) return "Good morning"
  if (hour < 18) return "Good afternoon"
  return "Good evening"
}

const subscribeToGreeting = (callback: () => void) => {
  const intervalId = window.setInterval(callback, 60_000)
  return () => window.clearInterval(intervalId)
}

const getServerGreeting = () => "Welcome"

const DashboardPage = () => {
  const t = useTranslations("dashboard")
  const router = useRouter()
  const { user } = useAuth()
  const greeting = useSyncExternalStore(
    subscribeToGreeting,
    getGreeting,
    getServerGreeting,
  )
  const name = user?.name.trim()

  return (
    <DashboardLayout>
      <PageHeader
        title={`${greeting}${name ? `, ${name}` : ""}`}
        description={t("description")}
        actions={
          <Button
            className="flex items-center justify-center gap-2"
            variant="outline"
            onClick={() => router.replace("/graph")}
          >
            <Network size={18} />
            {t("exploreGraph")}
          </Button>
        }
      />

      <KnowledgeMetrics />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-10">
        <div className="min-w-0 lg:col-span-7">
          <GraphPreview />
        </div>
        <div className="min-w-0 lg:col-span-3">
          <RecentActivity />
        </div>
      </div>
      <RecentKnowledge />
    </DashboardLayout>
  )
}
export default DashboardPage
