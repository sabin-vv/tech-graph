"use client"

import { Network } from "lucide-react"
import { useTranslations } from "next-intl"
import { useSyncExternalStore } from "react"

import GraphPreview from "@/components/dashboard/GraphPreview"
import KnowledgeMetrics from "@/components/dashboard/KnowledgeMetrics"
import RecentActivity from "@/components/dashboard/RecentActivity"
import RecentKnowledge from "@/components/dashboard/RecentKnowledge"
import DashboardLayout from "@/components/layout/DashboardLayout"
import PageHeader from "@/components/layout/PageHeader"
import Button from "@/components/ui/Button"
import { useAuth } from "@/context/AuthContext"
import { useRouter } from "@/i18n/navigation"

const getGreeting = () => {
  const hour = new Date().getHours()

  if (hour < 12) return "morning"
  if (hour < 18) return "afternoon"
  return "evening"
}

const subscribeToGreeting = (callback: () => void) => {
  const intervalId = window.setInterval(callback, 60_000)
  return () => window.clearInterval(intervalId)
}

const getServerGreeting = () => "welcome"

const DashboardPage = () => {
  const t = useTranslations("dashboard")
  const router = useRouter()
  const { user } = useAuth()
  const greeting = useSyncExternalStore(
    subscribeToGreeting,
    getGreeting,
    getServerGreeting,
  )
  const greetingText = t(`greeting.${greeting}` as Parameters<typeof t>[0])
  const name = user?.name.trim()

  return (
    <DashboardLayout>
      <PageHeader
        title={`${greetingText}${name ? `, ${name}` : ""}`}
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
