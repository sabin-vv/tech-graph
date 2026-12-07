"use client"

import {
  BaseEdge,
  EdgeLabelRenderer,
  type EdgeProps,
  getSmoothStepPath,
  useNodes,
} from "@xyflow/react"

const RelationEdge = ({
  id,
  source,
  target,
  sourceX,
  sourceY,
  sourcePosition,
  targetX,
  targetY,
  targetPosition,
  markerStart,
  markerEnd,
  interactionWidth,
  style,
  label,
  labelStyle,
  labelBgStyle,
  labelBgPadding = [4, 2],
  labelBgBorderRadius = 4,
  pathOptions,
}: EdgeProps) => {
  const nodes = useNodes()
  const [path, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: pathOptions?.borderRadius ?? 16,
    offset: pathOptions?.offset,
    stepPosition: pathOptions?.stepPosition,
  })

  const labelText = typeof label === "string" ? label : ""
  const labelWidth = labelText.length * 7 + labelBgPadding[0] * 2
  const collidesWithNode = (x: number, y: number) =>
    nodes.some((node) => {
      if (node.id === source || node.id === target) return false
      const width = node.measured?.width ?? node.width ?? 160
      const height = node.measured?.height ?? node.height ?? 44
      const left = node.position.x - labelWidth / 2 - 8
      const right = node.position.x + width + labelWidth / 2 + 8
      const top = node.position.y - labelBgPadding[1] - 8
      const bottom = node.position.y + height + labelBgPadding[1] + 8
      return x > left && x < right && y > top && y < bottom
    })

  const labelOffsets = [
    [0, 0],
    [0, -28],
    [0, 28],
    [0, -48],
    [0, 48],
    [-labelWidth / 2 - 14, 0],
    [labelWidth / 2 + 14, 0],
  ]
  const [offsetX, offsetY] = labelOffsets.find(
    ([x, y]) => !collidesWithNode(labelX + x, labelY + y),
  ) ?? [0, -48]

  return (
    <>
      <BaseEdge
        id={id}
        path={path}
        markerStart={markerStart}
        markerEnd={markerEnd}
        interactionWidth={interactionWidth}
        style={style}
      />
      {labelText && (
        <EdgeLabelRenderer>
          <div
            className="nodrag nopan"
            style={{
              position: "absolute",
              transform: "translate(-50%, -50%)",
              left: labelX + offsetX,
              top: labelY + offsetY,
              pointerEvents: "none",
              whiteSpace: "nowrap",
              color: labelStyle?.fill as string | undefined,
              backgroundColor: labelBgStyle?.fill as string | undefined,
              opacity: labelBgStyle?.fillOpacity ?? 1,
              border: "1px solid var(--border-hover)",
              borderRadius: labelBgBorderRadius,
              padding: `${labelBgPadding[1]}px ${labelBgPadding[0]}px`,
              fontSize: labelStyle?.fontSize ?? 11,
              fontWeight: labelStyle?.fontWeight ?? 500,
              textTransform: labelStyle?.textTransform,
              lineHeight: 1.2,
              zIndex: 10,
            }}
          >
            {labelText}
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  )
}

export default RelationEdge
