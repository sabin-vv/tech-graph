"use client"

import "@xyflow/react/dist/style.css"

import { useQuery } from "@apollo/client/react"
import {
  Background,
  type Edge,
  MarkerType,
  type Node,
  Position,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
} from "@xyflow/react"
import { Maximize, MoveRight } from "lucide-react"
import { useTranslations } from "next-intl"
import { useEffect, useMemo, useState } from "react"

import SectionHeader from "@/components/layout/SectionHeader"
import type {
  GetConnectionsQuery,
  GetKnowledgeQuery,
} from "@/generated/graphql/graphql"
import { GET_CONNECTIONS } from "@/graphql/connection/queries"
import { GET_KNOWLEDGE } from "@/graphql/knowledge/queries"
import { Link } from "@/i18n/navigation"

const hiddenHandleStyle = `
  .react-flow__node .react-flow__handle {
    opacity: 0;
    pointer-events: none;
  }
`

type PreviewNode = Omit<Node, "position" | "sourcePosition" | "targetPosition">
type KnowledgeItem = GetKnowledgeQuery["knowledge"][number]
type ConnectionItem = GetConnectionsQuery["connections"][number]

const HORIZONTAL_GAP = 300
const VERTICAL_GAP = 90

function createNode(id: string, label: string): PreviewNode {
  return {
    id,
    data: { label },
    style: {
      background: "var(--surface)",
      color: "var(--foreground)",
      border: "1px solid var(--border-hover)",
      borderRadius: "999px",
      padding: "8px 14px",
      fontSize: "12px",
      cursor: "pointer",
    },
  }
}

function buildPreviewGraph(
  knowledge: KnowledgeItem[],
  connections: ConnectionItem[],
  selectedId: string | null,
) {
  const nodeIds = new Set(knowledge.map((item) => item.id))
  const incoming = new Map<string, string[]>()
  const outgoing = new Map<string, string[]>()

  for (const item of knowledge) {
    incoming.set(item.id, [])
    outgoing.set(item.id, [])
  }

  const allEdges: Edge[] = connections
    .filter(
      (connection) =>
        nodeIds.has(connection.source.id) && nodeIds.has(connection.target.id),
    )
    .map((connection) => {
      outgoing.get(connection.source.id)?.push(connection.target.id)
      incoming.get(connection.target.id)?.push(connection.source.id)

      return {
        id: connection.id,
        source: connection.source.id,
        target: connection.target.id,
        type: "smoothstep",
        pathOptions: { borderRadius: 12 },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: "var(--primary)",
        },
        style: {
          stroke: "var(--primary)",
          strokeWidth: 1.5,
        },
      }
    })

  const roots = knowledge
    .filter((item) => incoming.get(item.id)?.length === 0)
    .map((item) => item.id)
  const layoutRoots =
    roots.length > 0 ? roots : knowledge.slice(0, 1).map((item) => item.id)
  const depth = new Map<string, number>(layoutRoots.map((id) => [id, 0]))
  const queue = [...layoutRoots]

  while (queue.length > 0) {
    const id = queue.shift()!
    for (const childId of outgoing.get(id) ?? []) {
      if (!depth.has(childId)) {
        depth.set(childId, (depth.get(id) ?? 0) + 1)
        queue.push(childId)
      }
    }
  }

  for (const item of knowledge) {
    if (!depth.has(item.id)) depth.set(item.id, 0)
  }

  const layers = new Map<number, string[]>()
  for (const item of knowledge) {
    const layer = depth.get(item.id) ?? 0
    layers.set(layer, [...(layers.get(layer) ?? []), item.id])
  }

  const layerNumbers = [...layers.keys()].sort((a, b) => a - b)
  const originalOrder = new Map(knowledge.map((item, index) => [item.id, index]))
  const order = new Map<string, number>()
  const refreshOrder = () => {
    for (const ids of layers.values()) {
      ids.forEach((id, index) => order.set(id, index))
    }
  }
  refreshOrder()

  const reorderLayer = (
    layer: number,
    neighborsByNode: Map<string, string[]>,
  ) => {
    const ids = layers.get(layer)
    if (!ids || ids.length < 2) return

    const averageNeighborPosition = (id: string) => {
      const positions = (neighborsByNode.get(id) ?? [])
        .map((neighborId) => order.get(neighborId))
        .filter((position): position is number => position !== undefined)
      return positions.length > 0
        ? positions.reduce((sum, position) => sum + position, 0) /
            positions.length
        : Number.POSITIVE_INFINITY
    }

    ids.sort(
      (a, b) =>
        averageNeighborPosition(a) - averageNeighborPosition(b) ||
        (originalOrder.get(a) ?? 0) - (originalOrder.get(b) ?? 0),
    )
    refreshOrder()
  }

  for (let pass = 0; pass < 6; pass += 1) {
    for (const layer of layerNumbers.slice(1)) {
      reorderLayer(layer, incoming)
    }
    for (const layer of layerNumbers.slice(0, -1).reverse()) {
      reorderLayer(layer, outgoing)
    }
  }

  const positions = new Map<string, { x: number; y: number }>()
  const maxLayerSize = Math.max(
    ...Array.from(layers.values()).map((ids) => ids.length),
    1,
  )
  for (const [layer, ids] of layers) {
    const offset = (maxLayerSize - ids.length) / 2
    ids.forEach((id, index) => {
      positions.set(id, {
        x: layer * HORIZONTAL_GAP,
        y: (index + offset) * VERTICAL_GAP,
      })
    })
  }

  const connectedIds = new Set<string>()
  if (selectedId && nodeIds.has(selectedId)) {
    connectedIds.add(selectedId)
    for (const id of outgoing.get(selectedId) ?? []) connectedIds.add(id)
    for (const id of incoming.get(selectedId) ?? []) connectedIds.add(id)
  }

  const nodes = knowledge.map((item) => {
    const node = createNode(item.id, item.title)
    return {
      ...node,
      position: positions.get(item.id) ?? { x: 0, y: 0 },
      sourcePosition: Position.Right,
      targetPosition: Position.Left,
      style: {
        ...node.style,
        borderColor:
          item.id === selectedId
            ? "var(--primary)"
            : "var(--border-hover)",
        boxShadow:
          item.id === selectedId ? "0 0 0 2px var(--primary)" : undefined,
        opacity: selectedId && !connectedIds.has(item.id) ? 0.32 : 1,
      },
    }
  })

  const edges = allEdges.map((edge) => {
    const isConnected =
      selectedId !== null &&
      (edge.source === selectedId || edge.target === selectedId)

    return {
      ...edge,
      style: {
        ...edge.style,
        stroke: isConnected
          ? "var(--primary)"
          : "var(--border-hover)",
        strokeWidth: isConnected ? 2.5 : 1.5,
        opacity: selectedId ? (isConnected ? 1 : 0.12) : 0.5,
      },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: isConnected ? "var(--primary)" : "var(--border-hover)",
      },
    }
  })

  return { nodes, edges }
}

function GraphPreviewCanvas({
  knowledge,
  connections,
}: {
  knowledge: KnowledgeItem[]
  connections: ConnectionItem[]
}) {
  const t = useTranslations("dashboard.graph")
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const { fitView, zoomIn, zoomOut } = useReactFlow()
  const { nodes, edges } = useMemo(
    () => buildPreviewGraph(knowledge, connections, selectedId),
    [connections, knowledge, selectedId],
  )

  function handleNodeClick(_event: React.MouseEvent, node: Node) {
    setSelectedId((current) => (current === node.id ? null : node.id))
  }

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      void fitView({ padding: 0.2, duration: 250 })
    }, 30)

    return () => window.clearTimeout(timeout)
  }, [fitView, nodes])

  return (
    <div className="bg-background relative h-105 w-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodeClick={handleNodeClick}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        zoomOnScroll
        panOnScroll={false}
        panOnDrag={false}
        zoomOnPinch={false}
        proOptions={{ hideAttribution: true }}
      >
        <Background />
      </ReactFlow>

      <div className="absolute right-3 bottom-3 z-10 flex flex-col gap-1">
        <button
          type="button"
          onClick={() => void zoomIn({ duration: 200 })}
          aria-label={t("zoomIn")}
          title={t("zoomIn")}
          className="border-border bg-surface text-foreground hover:bg-background flex h-8 w-8 items-center justify-center rounded-md border shadow-sm transition"
        >
          +
        </button>
        <button
          type="button"
          onClick={() => void zoomOut({ duration: 200 })}
          aria-label={t("zoomOut")}
          title={t("zoomOut")}
          className="border-border bg-surface text-foreground hover:bg-background flex h-8 w-8 items-center justify-center rounded-md border shadow-sm transition"
        >
          −
        </button>
        <button
          type="button"
          onClick={() => void fitView({ padding: 0.2, duration: 250 })}
          aria-label={t("fit")}
          title={t("fit")}
          className="border-border bg-surface text-foreground hover:bg-background flex h-8 w-8 items-center justify-center rounded-md border shadow-sm transition"
        >
          <Maximize size={14} />
        </button>
      </div>
    </div>
  )
}

export default function GraphPreview() {
  const t = useTranslations("dashboard.graph")
  const {
    data: knowledgeData,
    loading: knowledgeLoading,
    error: knowledgeError,
  } = useQuery(GET_KNOWLEDGE, { fetchPolicy: "cache-and-network" })
  const {
    data: connectionData,
    loading: connectionLoading,
    error: connectionError,
  } = useQuery(GET_CONNECTIONS, { fetchPolicy: "cache-and-network" })

  const knowledge = knowledgeData?.knowledge ?? []
  const connections = connectionData?.connections ?? []
  const loading = knowledgeLoading || connectionLoading
  const error = knowledgeError || connectionError

  return (
    <section className="border-border bg-surface h-full overflow-hidden rounded-xl border">
      <style>{hiddenHandleStyle}</style>
      <SectionHeader
        title={t("title")}
        description={t("description")}
        action={
          <Link
            href="/graph"
            className="border-border text-primary hover:bg-surface-hover inline-flex h-10 items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors"
          >
            {t("openGraph")} <MoveRight size={16} />
          </Link>
        }
      />

      {loading && (
        <div className="bg-background flex h-105 items-center justify-center">
          <p className="text-text-secondary text-sm">
            {t("loading")}
          </p>
        </div>
      )}

      {error && (
        <div className="bg-background flex h-105 items-center justify-center">
          <p className="text-danger text-sm">{t("loadError")}</p>
        </div>
      )}

      {!loading && !error && knowledge.length === 0 && (
        <div className="bg-background flex h-105 items-center justify-center">
          <p className="text-text-secondary text-sm">
            {t("empty")}
          </p>
        </div>
      )}

      {!loading && !error && knowledge.length > 0 && (
        <ReactFlowProvider>
          <GraphPreviewCanvas knowledge={knowledge} connections={connections} />
        </ReactFlowProvider>
      )}
    </section>
  )
}
