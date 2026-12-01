"use client"

import { ArrowRight, ExternalLink, X } from "lucide-react"
import { useTranslations } from "next-intl"

import Button from "@/components/ui/Button"
import type { GetConnectionsQuery } from "@/generated/graphql/graphql"

export type GraphKnowledge = {
  id: string
  title: string
  description: string
  type: "algorithm" | "concept" | "database" | "technology"
  tags: string[]
}

interface GraphDetailsPanelProps {
  knowledge: GraphKnowledge | null
  connections: GetConnectionsQuery["connections"]
  onClose: () => void
  onViewKnowledge: (id: string) => void
}

const GraphDetailsPanel = ({
  knowledge,
  connections,
  onClose,
  onViewKnowledge,
}: GraphDetailsPanelProps) => {
  const t = useTranslations("graph")

  if (!knowledge) {
    return (
      <aside className="bg-surface border-border flex min-h-64 w-full flex-1 items-center justify-center rounded-lg border p-6 text-center">
        <p className="text-text-secondary text-sm">
          {t("selectNode")}
        </p>
      </aside>
    )
  }

  const relatedConnections = connections.filter(
    (connection) =>
      connection.source.id === knowledge.id ||
      connection.target.id === knowledge.id,
  )

  const incomingConnections = relatedConnections.filter(
    (connection) => connection.target.id === knowledge.id,
  )

  const outgoingConnections = relatedConnections.filter(
    (connection) => connection.source.id === knowledge.id,
  )

  const primaryTags =
    knowledge.tags.length > 0 ? knowledge.tags : [t(`types.${knowledge.type}`)]

  return (
    <aside className="bg-surface border-border flex w-full flex-col rounded-md border-l shadow-xl">
      <div className="border-border flex items-start justify-between border-b px-4 py-5">
        <div className="min-w-0 space-y-3">
          <div className="text-text-secondary flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase">
            <span className="bg-primary inline-block h-2 w-2 rounded-full" />
            {t(`types.${knowledge.type}`)}
          </div>

          <div>
            <h2 className="text-foreground truncate text-xl font-semibold">
              {knowledge.title}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {primaryTags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="border-primary/30 bg-primary/10 text-primary rounded-md border px-2 py-1 text-[10px] font-medium tracking-[0.08em] uppercase"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="text-text-secondary hover:text-foreground rounded-md p-1"
          aria-label={t("closeInfo")}
        >
          <X size={18} />
        </button>
      </div>

      <div className="min-h-0 flex-1 space-y-5 p-4">
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-background-secondary border-border rounded-md border p-3">
            <p className="text-text-secondary text-[10px] font-medium tracking-[0.08em] uppercase">
              {t("incoming")}
            </p>
            <p className="text-foreground mt-1 text-lg font-semibold">
              {incomingConnections.length}
            </p>
          </div>

          <div className="bg-background-secondary border-border rounded-md border p-3">
            <p className="text-text-secondary text-[10px] font-medium tracking-[0.08em] uppercase">
              {t("outgoing")}
            </p>
            <p className="text-foreground mt-1 text-lg font-semibold">
              {outgoingConnections.length}
            </p>
          </div>
        </div>

        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-foreground text-sm font-semibold">
              {t("overview")}
            </h3>
          </div>

          <p className="text-text-secondary text-sm leading-6">
            {knowledge.description || t("noDescription")}
          </p>
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-foreground text-sm font-semibold">
              {t("relatedKnowledge")}
            </h3>
            <button
              type="button"
              onClick={() => onViewKnowledge(knowledge.id)}
              className="text-primary text-xs hover:underline"
            >
              {t("viewAll")}
            </button>
          </div>

          {relatedConnections.length === 0 ? (
            <div className="border-border bg-background-secondary text-text-secondary rounded-md border p-3 text-sm">
              {t("noRelatedKnowledge")}
            </div>
          ) : (
            <div className="space-y-2">
              {relatedConnections.map((connection) => {
                const isSource = connection.source.id === knowledge.id
                const connectedKnowledge = isSource
                  ? connection.target
                  : connection.source

                return (
                  <button
                    key={connection.id}
                    type="button"
                    onClick={() => onViewKnowledge(connectedKnowledge.id)}
                    className="border-border bg-background-secondary hover:border-primary/50 flex w-full items-center justify-between rounded-md border px-3 py-2.5 text-left transition-colors"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="border-primary/70 text-primary flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-xs">
                        ◇
                      </span>

                      <span className="min-w-0">
                        <span className="text-foreground block truncate text-sm font-medium">
                          {connectedKnowledge.title}
                        </span>
                        <span className="text-text-secondary mt-0.5 block text-[10px] tracking-[0.08em] uppercase">
                          {t(`relations.${connection.relation}`)}
                        </span>
                      </span>
                    </span>

                    <ArrowRight
                      size={16}
                      className="text-text-secondary shrink-0"
                    />
                  </button>
                )
              })}
            </div>
          )}
        </section>

        <div className="space-y-2 pt-1">
          <Button
            variant="secondary"
            onClick={() => onViewKnowledge(knowledge.id)}
            className="w-full"
          >
            {t("addConnection")}
          </Button>
          <Button
            onClick={() => onViewKnowledge(knowledge.id)}
            className="flex w-full items-center justify-center gap-2"
          >
            {t("openKnowledge")}
            <ExternalLink size={15} />
          </Button>
        </div>
      </div>
    </aside>
  )
}

export default GraphDetailsPanel
