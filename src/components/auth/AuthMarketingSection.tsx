"use client"

import { useQuery } from "@apollo/client/react"
import Image from "next/image"
import { useLocale, useTranslations } from "next-intl"

import { AuthMarketingGraph } from "@/components/auth/AuthMarketingGraph"
import { MARKETING_STATS_BASELINE } from "@/constants/marketingStats"
import { GET_PLATFORM_STATS } from "@/graphql/stats/queries"
import { formatCompactNumber } from "@/utils/number"

export function AuthMarketingSection() {
  const t = useTranslations("auth.marketing")
  const locale = useLocale()
  const { data } = useQuery(GET_PLATFORM_STATS)
  const stats = data?.platformStats

  const nodesMapped =
    (stats?.knowledgeCount ?? 0) + MARKETING_STATS_BASELINE.nodesMapped
  const frameworksIndexed =
    (stats?.tagCount ?? 0) + MARKETING_STATS_BASELINE.frameworksIndexed
  const devsOnTechGraph =
    (stats?.userCount ?? 0) + MARKETING_STATS_BASELINE.devsOnTechGraph

  return (
    <div className="mx-auto w-full max-w-160 space-y-6">
      <Image src="/image/brandLogo.png" alt="logo" width={300} height={180} />
      <AuthMarketingGraph
        className="mx-auto border-0"
        width={480}
        height={320}
      />
      <div className="copy relative z-10 mt-6">
        <h1 className="max-w-[16ch] font-[Space_Grotesk] text-[28px] leading-[1.14] font-bold tracking-[-0.015em] sm:text-[34px]">
          {t("titlePrefix")}{" "}
          <em className="from-teal to-blue bg-linear-to-r bg-clip-text text-transparent not-italic">
            {t("titleAccent")}
          </em>
        </h1>
        <p className="text-ink-dim mt-3 max-w-[52ch] text-sm leading-relaxed">
          {t("description")}
        </p>
        <div className="stats mt-6 flex flex-wrap gap-x-8 gap-y-4">
          <div>
            <b className="block font-[Space_Grotesk] text-[17px]">
              {formatCompactNumber(nodesMapped, locale)}
            </b>
            <span className="text-ink-dim block font-[JetBrains_Mono] text-[9px] tracking-[0.09em]">
              {t("nodesMapped")}
            </span>
          </div>
          <div>
            <b className="block font-[Space_Grotesk] text-[17px]">
              {formatCompactNumber(frameworksIndexed, locale)}
            </b>
            <span className="text-ink-dim block font-[JetBrains_Mono] text-[9px] tracking-[0.09em]">
              {t("frameworksIndexed")}
            </span>
          </div>
          <div>
            <b className="block font-[Space_Grotesk] text-[17px]">
              {formatCompactNumber(devsOnTechGraph, locale)}
            </b>
            <span className="text-ink-dim block font-[JetBrains_Mono] text-[9px] tracking-[0.09em]">
              {t("devsOnTechGraph")}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
