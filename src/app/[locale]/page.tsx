import { Compass, Layers, Link as LinkIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { AuthMarketingGraph } from "@/components/auth/AuthMarketingGraph"
import LandingLayout from "@/components/layout/LandingLayout"
import Button from "@/components/ui/Button"
import { Link } from "@/i18n/navigation"

export default function Home() {
  const t = useTranslations("home")

  return (
    <LandingLayout>
      <div className="mx-auto max-w-6xl space-y-16 px-6 py-10 md:px-10 md:py-14">
        <section className="border-border grid grid-cols-1 items-center gap-10 border-b-2 pb-14 md:grid-cols-2 md:gap-14">
          <div className="flex flex-col items-start gap-6">
            <span className="border-border bg-surface text-primary rounded-full border px-3 py-1.5 text-xs font-semibold tracking-widest uppercase">
              {t("hero.badge")}
            </span>
            <h2 className="text-foreground text-4xl leading-tight font-bold tracking-tight md:text-5xl">
              {t("hero.titlePrefix")}
              <em className="text-primary">{t("hero.titleAccent")}</em>
            </h2>
            <p className="text-text-secondary max-w-md text-base leading-relaxed md:text-lg">
              {t("hero.description")}
            </p>
            <div className="flex w-full flex-col gap-3 sm:flex-row">
              <Link href="/signup">
                <Button size="lg" className="w-full sm:w-auto">
                  {t("hero.getStarted")}
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                {t("hero.exploreDemo")}
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <AuthMarketingGraph className="border-0" />
          </div>
        </section>

        <section id="features" className="space-y-8">
          <div className="max-w-2xl space-y-4">
            <h3 className="text-foreground text-2xl font-bold tracking-tight md:text-3xl">
              {t("features.title")}
            </h3>
            <p className="text-text-secondary text-base leading-relaxed md:text-lg">
              {t("features.description")}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="border-border bg-surface hover:border-border-hover hover:bg-surface-hover flex flex-col gap-3 rounded-xl border p-6 transition-colors">
              <Layers size={40} />

              <h4 className="text-foreground text-2xl font-semibold">
                {t("features.organizeTitle")}
              </h4>
              <p className="text-text-secondary text-sm leading-relaxed">
                {t("features.organizeDescription")}
              </p>
            </div>
            <div className="border-border bg-surface hover:border-border-hover hover:bg-surface-hover flex flex-col gap-3 rounded-xl border p-6 transition-colors">
              <LinkIcon size={40} />
              <h4 className="text-foreground text-2xl font-semibold">
                {t("features.connectionsTitle")}
              </h4>
              <p className="text-text-secondary text-sm leading-relaxed">
                {t("features.connectionsDescription")}
              </p>
            </div>
            <div className="border-border bg-surface hover:border-border-hover hover:bg-surface-hover flex flex-col gap-3 rounded-xl border p-6 transition-colors">
              <Compass size={40} />
              <h4 className="text-foreground text-2xl font-semibold">
                {t("features.discoverTitle")}
              </h4>
              <p className="text-text-secondary text-sm leading-relaxed">
                {t("features.discoverDescription")}
              </p>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="space-y-10">
          <h3 className="text-foreground text-center text-3xl font-bold tracking-tight md:text-3xl">
            {t("steps.titlePrefix")}
            <em className="text-primary">{t("steps.titleAccent")}</em>
          </h3>
          <div className="relative space-y-8">
            <span className="border-border absolute top-5 right-[16%] left-[16%] hidden h-0.5 -translate-y-1/2 border-t-4 md:block" />
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
              <div className="flex flex-col items-center gap-4 text-center">
                <span className="bg-primary relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-base font-bold text-white">
                  1
                </span>
                <div className="space-y-2">
                  <h4 className="text-foreground text-lg font-semibold">
                    {t("steps.addTitle")}
                  </h4>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {t("steps.addDescription")}
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-4 text-center">
                <span className="bg-primary relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-base font-bold text-white">
                  2
                </span>
                <div className="space-y-2">
                  <h4 className="text-foreground text-lg font-semibold">
                    {t("steps.connectTitle")}
                  </h4>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {t("steps.connectDescription")}
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-4 text-center">
                <span className="bg-primary relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-base font-bold text-white">
                  3
                </span>
                <div className="space-y-2">
                  <h4 className="text-foreground text-lg font-semibold">
                    {t("steps.exploreTitle")}
                  </h4>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {t("steps.exploreDescription")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-border bg-surface flex flex-col items-start gap-6 rounded-2xl border p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <svg
            width="0"
            height="0"
            aria-hidden="true"
            className="pointer-events-none absolute"
          >
            <defs>
              <linearGradient
                id="ctaGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#8b7bf6" />
                <stop offset="100%" stopColor="#2be0c4" />
              </linearGradient>
            </defs>
          </svg>
          <div className="flex items-center gap-5">
            <div className="flex flex-none items-center justify-center">
              <Layers size={60} stroke="url(#ctaGradient)" />
            </div>
            <div className="space-y-2">
              <h3 className="text-foreground text-xl font-bold tracking-tight md:text-2xl">
                {t("cta.title")}
              </h3>
              <p className="text-text-secondary max-w-xl text-sm leading-relaxed md:text-base">
                {t("cta.description")}
              </p>
            </div>
          </div>
          <Link href="/signup">
            <Button size="lg" className="w-full flex-none md:w-auto">
              {t("cta.getStarted")}
            </Button>
          </Link>
        </section>
      </div>
    </LandingLayout>
  )
}
