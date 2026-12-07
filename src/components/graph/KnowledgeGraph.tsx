"use client"

import "@xyflow/react/dist/style.css"

import {
  Background,
  BackgroundVariant,
  type Edge,
  MarkerType,
  type Node,
  type NodeMouseHandler,
  Position,
  ReactFlow,
  type ReactFlowInstance,
  useEdgesState,
  useNodesState,
} from "@xyflow/react"
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
} from "react"

import RelationEdge from "@/components/graph/RelationEdge"
import type {
  GetConnectionsQuery,
  GetKnowledgeQuery,
} from "@/generated/graphql/graphql"

type KnowledgeNode = Node<{
  label: string
  type: GetKnowledgeQuery["knowledge"][number]["type"]
}>

const HORIZONTAL_GAP = 320
const VERTICAL_GAP = 170
const edgeTypes = { relation: RelationEdge }

const hiddenHandleStyle = `
  .knowledge-graph-canvas .react-flow__handle {
    opacity: 0;
    pointer-events: none;
  }
`

function buildLayeredLayout(
  knowledge: GetKnowledgeQuery["knowledge"],
  connections: GetConnectionsQuery["connections"],
) {
  const incoming = new Map<string, number>()
  const outgoing = new Map<string, string[]>()
  const predecessors = new Map<string, string[]>()

  for (const item of knowledge) {
    incoming.set(item.id, 0)
    outgoing.set(item.id, [])
    predecessors.set(item.id, [])
  }

  for (const connection of connections) {
    if (
      !incoming.has(connection.source.id) ||
      !incoming.has(connection.target.id)
    ) {
      continue
    }

    incoming.set(
      connection.target.id,
      (incoming.get(connection.target.id) ?? 0) + 1,
    )
    outgoing.get(connection.source.id)?.push(connection.target.id)
    predecessors.get(connection.target.id)?.push(connection.source.id)
  }

  const roots = knowledge
    .filter((item) => incoming.get(item.id) === 0)
    .map((item) => item.id)

  const queue =
    roots.length > 0 ? [...roots] : knowledge.slice(0, 1).map((item) => item.id)
  const depth = new Map<string, number>(queue.map((id) => [id, 0]))

  while (queue.length > 0) {
    const current = queue.shift()!
    const currentDepth = depth.get(current) ?? 0

    for (const child of outgoing.get(current) ?? []) {
      if (!depth.has(child)) {
        depth.set(child, currentDepth + 1)
        queue.push(child)
      }
    }
  }

  for (const item of knowledge) {
    if (!depth.has(item.id)) {
      depth.set(item.id, 0)
    }
  }

  const layers = new Map<number, string[]>()
  for (const item of knowledge) {
    const layer = depth.get(item.id) ?? 0
    layers.set(layer, [...(layers.get(layer) ?? []), item.id])
  }

  // Reorder each layer by the average position of its connected nodes. Repeated
  // sweeps reduce crossings while keeping the left-to-right layer structure.
  const layerNumbers = [...layers.keys()].sort((a, b) => a - b)
  const originalOrder = new Map(knowledge.map((item, index) => [item.id, index]))
  const order = new Map<string, number>()
  const refreshOrder = () => {
    for (const ids of layers.values()) {
      ids.forEach((id, index) => order.set(id, index))
    }
  }
  refreshOrder()

  const reorderLayer = (layer: number, neighborMap: Map<string, string[]>) => {
    const ids = layers.get(layer)
    if (!ids || ids.length < 2) return

    ids.sort((a, b) => {
      const average = (id: string) => {
        const neighbors = neighborMap.get(id) ?? []
        const placed = neighbors
          .map((neighbor) => order.get(neighbor))
          .filter((position): position is number => position !== undefined)
        return placed.length
          ? placed.reduce((sum, position) => sum + position, 0) / placed.length
          : Number.POSITIVE_INFINITY
      }
      return (
        average(a) - average(b) ||
        (originalOrder.get(a) ?? 0) - (originalOrder.get(b) ?? 0)
      )
    })
    refreshOrder()
  }

  for (let pass = 0; pass < 6; pass += 1) {
    for (const layer of layerNumbers.slice(1)) {
      reorderLayer(layer, predecessors)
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

  return positions
}

interface KnowledgeGraphProps {
  knowledge: GetKnowledgeQuery["knowledge"]
  connections: GetConnectionsQuery["connections"]
  search: string
  selectedNodeId: string | null
  onNodeSelect: (knowledgeId: string) => void
}

export interface KnowledgeGraphRef {
  fitView: () => void
  reset: () => void
  zoomIn: () => void
  zoomOut: () => void
}

const KnowledgeGraph = forwardRef<KnowledgeGraphRef, KnowledgeGraphProps>(
  ({ knowledge, connections, search, selectedNodeId, onNodeSelect }, ref) => {
    const reactFlowRef = useRef<ReactFlowInstance<KnowledgeNode, Edge> | null>(
      null,
    )

    const initialNodes = useMemo<KnowledgeNode[]>(() => {
      const normalizedSearch = search.trim().toLowerCase()
      const positions = buildLayeredLayout(knowledge, connections)
      const relatedNodeIds = new Set<string>(
        selectedNodeId ? [selectedNodeId] : [],
      )

      if (selectedNodeId) {
        for (const connection of connections) {
          if (connection.source.id === selectedNodeId) {
            relatedNodeIds.add(connection.target.id)
          }
          if (connection.target.id === selectedNodeId) {
            relatedNodeIds.add(connection.source.id)
          }
        }
      }

      return knowledge.map((item) => ({
        id: item.id,
        position: positions.get(item.id) ?? { x: 0, y: 0 },
        sourcePosition: Position.Right,
        targetPosition: Position.Left,
        data: {
          label: item.title,
          type: item.type,
        },
        style: {
          background: "var(--surface)",
          color: "var(--foreground)",
          border: "1px solid var(--border-hover)",
          borderRadius: "999px",
          padding: "8px 14px",
          fontSize: "12px",
          cursor: "pointer",
          borderColor:
            item.id === selectedNodeId
              ? "var(--primary)"
              : "var(--border-hover)",
          boxShadow:
            item.id === selectedNodeId
              ? "0 0 0 2px var(--primary), 0 0 18px var(--primary)"
              : normalizedSearch.length > 0 &&
                  item.title.toLowerCase().includes(normalizedSearch)
                ? "0 0 0 2px var(--primary)"
                : undefined,
          opacity:
            selectedNodeId && !relatedNodeIds.has(item.id) ? 0.28 : 1,
        },
      }))
    }, [connections, knowledge, search, selectedNodeId])

    const initialEdges = useMemo<Edge[]>(
      () =>
        connections.map((connection) => ({
          id: connection.id,
          source: connection.source.id,
          target: connection.target.id,
          type: "relation",
          pathOptions: { borderRadius: 16 },
          interactionWidth: 24,
          label:
            selectedNodeId &&
            connection.source.id !== selectedNodeId &&
            connection.target.id !== selectedNodeId
              ? undefined
              : connection.relation.replaceAll("_", " "),
          labelStyle: {
            fill:
              connection.source.id === selectedNodeId ||
              connection.target.id === selectedNodeId
                ? "var(--background)"
                : "var(--foreground)",
            fontSize: 11,
            fontWeight: 500,
            textTransform: "capitalize",
          },
          labelBgStyle: {
            fill:
              connection.source.id === selectedNodeId ||
              connection.target.id === selectedNodeId
                ? "var(--primary)"
                : "var(--surface-elevated)",
            fillOpacity:
              connection.source.id === selectedNodeId ||
              connection.target.id === selectedNodeId
                ? 0.96
                : 1,
          },
          labelBgPadding: [4, 2] as [number, number],
          labelBgBorderRadius: 4,
          style: {
            stroke:
              connection.source.id === selectedNodeId ||
              connection.target.id === selectedNodeId
                ? "var(--primary)"
                : "var(--border-hover)",
            strokeWidth:
              connection.source.id === selectedNodeId ||
              connection.target.id === selectedNodeId
                ? 2.75
                : 1.5,
            opacity:
              selectedNodeId &&
              connection.source.id !== selectedNodeId &&
              connection.target.id !== selectedNodeId
                ? 0.14
                : 1,
          },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color:
              connection.source.id === selectedNodeId ||
              connection.target.id === selectedNodeId
                ? "var(--primary)"
                : "var(--border-hover)",
          },
        })),
      [connections, selectedNodeId],
    )

    const [nodes, setNodes, onNodesChange] =
      useNodesState<KnowledgeNode>(initialNodes)

    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)

    useEffect(() => {
      setNodes(initialNodes)
    }, [initialNodes, setNodes])

    useEffect(() => {
      setEdges(initialEdges)
    }, [initialEdges, setEdges])

    useImperativeHandle(
      ref,
      () => ({
        fitView: () => {
          reactFlowRef.current?.fitView({
            padding: 0.2,
            duration: 400,
          })
        },

        reset: () => {
          reactFlowRef.current?.fitView({
            padding: 0.2,
            duration: 400,
          })
        },

        zoomIn: () => {
          reactFlowRef.current?.zoomIn({ duration: 200 })
        },

        zoomOut: () => {
          reactFlowRef.current?.zoomOut({ duration: 200 })
        },
      }),
      [],
    )

    const handleNodeClick: NodeMouseHandler<KnowledgeNode> = (_, node) => {
      onNodeSelect(node.id)
    }

    return (
      <div className="knowledge-graph-canvas border-border bg-surface h-full overflow-hidden rounded-lg border">
        <style>{hiddenHandleStyle}</style>
        <ReactFlow<KnowledgeNode, Edge>
          edgeTypes={edgeTypes}
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={handleNodeClick}
          onInit={(instance) => {
            reactFlowRef.current = instance
          }}
          fitView
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          zoomOnScroll
          panOnScroll={false}
          panOnDrag={false}
          minZoom={0.2}
          maxZoom={2}
          proOptions={{
            hideAttribution: true,
          }}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={18}
            size={1}
            color="var(--border)"
          />
        </ReactFlow>
      </div>
    )
  },
)

KnowledgeGraph.displayName = "KnowledgeGraph"

export default KnowledgeGraph
