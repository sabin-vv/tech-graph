"use client"
import { useQuery } from "@apollo/client/react"
import { Camera, Mail, MapPin, Pen } from "lucide-react"
import Image from "next/image"
import { useTranslations } from "next-intl"
import { useState } from "react"

import Button from "@/components/ui/Button"
import { useAuth } from "@/context/AuthContext"
import { GET_KNOWLEDGE } from "@/graphql/knowledge/queries"
import { GET_RESOURCES } from "@/graphql/resource/queries"

import EditProfile from "./EditProfile"

const SKILL_CHIP_CLASS =
  "border-border text-primary bg-primary/10 rounded-md border px-3 py-1 text-sm"

interface StatCardProps {
  label: string
  value: number
  loading: boolean
}

const StatCard = ({ label, value, loading }: StatCardProps) => (
  <div className="border-border bg-surface flex flex-col gap-1.5 rounded-lg border p-5">
    <span className="text-text-secondary text-sm font-medium tracking-wider uppercase">
      {label}
    </span>
    <span className="text-3xl leading-none font-bold tabular-nums sm:text-4xl">
      {loading ? "—" : value}
    </span>
  </div>
)

const ProfileDetails = () => {
  const t = useTranslations("profile")
  const [editForm, setEditForm] = useState<boolean>(false)
  const {
    user,
    loading: userLoading,
    error: userError,
    refreshUser,
  } = useAuth()

  const { data: knowledgeData, loading: knowledgeLoading } =
    useQuery(GET_KNOWLEDGE)

  const { data: resourceData, loading: resourceLoading } =
    useQuery(GET_RESOURCES)

  if (userLoading) {
    return <p className="text-text-secondary text-sm">{t("loading")}</p>
  }

  if (userError || !user) {
    return (
      <div className="flex items-center gap-3">
        <p className="text-danger text-sm">
          {t("loadError")}
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => void refreshUser().catch(() => {})}
        >
          {t("retry")}
        </Button>
      </div>
    )
  }

  const knowledgeCount = knowledgeData?.knowledge.length ?? 0
  const resourceCount = resourceData?.resources.length ?? 0
  const avatarInitials =
    user.name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "TG"

  return (
    <div className="space-y-5">
      <div className="border-border bg-surface flex flex-col gap-5 rounded-lg border p-5 sm:flex-row sm:items-start sm:gap-8 sm:p-6">
        <div className="relative shrink-0">
          {user.avatarUrl ? (
            <Image
              className="border-border bg-surface-elevated shrink-0 rounded-full border object-cover"
              src={user.avatarUrl}
              alt={t("avatarAlt", { name: user.name })}
              width={96}
              height={96}
              sizes="96px"
              unoptimized
              preload
            />
          ) : (
            <div
              className="border-border bg-primary-muted text-primary flex h-24 w-24 shrink-0 items-center justify-center rounded-full border text-2xl font-semibold"
              aria-label={t("initialsAlt", { name: user.name })}
              role="img"
            >
              {avatarInitials}
            </div>
          )}

          <label
            htmlFor="avatar"
            aria-label={t("changePicture")}
            title={t("changePicture")}
            className="border-border bg-surface-elevated text-text-secondary hover:border-primary hover:text-primary absolute right-0 bottom-0 z-10 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border transition-colors"
          >
            <Camera size={14} aria-hidden="true" />
          </label>
        </div>

        {editForm ? (
          <EditProfile editStatus={setEditForm} userData={user} />
        ) : (
          <>
            <div className="flex w-full justify-between gap-5">
              <div className="min-w-0 flex-1 space-y-4">
                <div className="space-y-1.5">
                  <h1 className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
                    {user.name}
                  </h1>

                  <p className="text-text-secondary text-base">
                    {user.jobTitle}
                  </p>

                  <div className="text-text-muted flex flex-wrap items-center gap-x-5 gap-y-1 text-base">
                    {user.location && (
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} aria-hidden="true" />
                        {user.location}
                      </span>
                    )}
                    <span className="flex items-center gap-1.5">
                      <Mail size={14} aria-hidden="true" />
                      {user.email}
                    </span>
                  </div>
                </div>

                <p className="text-text-secondary max-w-prose text-base leading-relaxed">
                  {user.bio}
                </p>

                <ul className="flex flex-wrap gap-2">
                  {user.skills.map((skill) => (
                    <li key={skill} className={SKILL_CHIP_CLASS}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                variant="primary"
                onClick={() => setEditForm(true)}
                className="gap-2 self-start text-base"
              >
                <Pen size={16} aria-hidden="true" />
                {t("edit")}
              </Button>
            </div>
          </>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        <StatCard
          label={t("knowledgeItems")}
          value={knowledgeCount}
          loading={knowledgeLoading}
        />
        <StatCard
          label={t("resources")}
          value={resourceCount}
          loading={resourceLoading}
        />
      </div>
    </div>
  )
}
export default ProfileDetails
