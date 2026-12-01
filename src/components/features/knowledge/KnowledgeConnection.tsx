"use client"

import { useMutation, useQuery } from "@apollo/client/react"
import { Pencil, Trash2, Waypoints } from "lucide-react"
import { useTranslations } from "next-intl"
import { useState } from "react"
import { toast } from "sonner"

import Button from "@/components/ui/Button"
import Modal from "@/components/ui/Modal"
import type { Relation } from "@/generated/graphql/graphql"
import { DELETE_CONNECTION } from "@/graphql/connection/mutations"
import { GET_CONNECTIONS_BY_KNOWLEDGE } from "@/graphql/connection/queries"
import { GET_KNOWLEDGE_FOR_CONNECTION } from "@/graphql/knowledge/queries"
import { AppError } from "@/lib/error"

import ConnectionDrawer from "./ConnectionDrawer"

interface KnowledgeConnectionProps {
  knowledgeId: string
}

interface EditingConnection {
  id: string
  relation: Relation
  sourceTitle: string
  targetTitle: string
}

const KnowledgeConnection = ({ knowledgeId }: KnowledgeConnectionProps) => {
  const t = useTranslations("knowledge.connections")
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false)
  const [editingConnection, setEditingConnection] =
    useState<EditingConnection | null>(null)
  const [deletingConnectionId, setDeletingConnectionId] = useState<
    string | null
  >(null)
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false)
  const [connectionToDelete, setConnectionToDelete] = useState<string | null>(
    null,
  )
  const { data, loading, error, refetch } = useQuery(
    GET_CONNECTIONS_BY_KNOWLEDGE,
    {
      variables: {
        id: knowledgeId,
      },
    },
  )
  const { data: knowledgeData } = useQuery(GET_KNOWLEDGE_FOR_CONNECTION)
  const source =
    knowledgeData?.knowledge.find((k) => k.id === knowledgeId)?.title ??
    t("source")

  const [deleteConnection, { loading: deleting }] =
    useMutation(DELETE_CONNECTION)

  const formatRelation = (relation: Relation, isSource: boolean): string => {
    const relationLabels: Record<Relation, [string, string]> = {
      uses: [t("relations.uses"), t("relations.usedBy")],
      related_to: [t("relations.relatedTo"), t("relations.relatedTo")],
      part_of: [t("relations.partOf"), t("relations.contains")],
      depends_on: [t("relations.dependsOn"), t("relations.requiredBy")],
      built_with: [t("relations.builtWith"), t("relations.usedToBuild")],
      extends: [t("relations.extends"), t("relations.extendedBy")],
    }
    return relationLabels[relation][isSource ? 0 : 1]
  }

  const handleAddConnection = () => {
    setEditingConnection(null)
    setDrawerOpen(true)
  }

  const handleCloseDrawer = () => {
    setDrawerOpen(false)
    setEditingConnection(null)
  }

  const handleEditConnection = (connection: EditingConnection) => {
    setEditingConnection(connection)
    setDrawerOpen(true)
  }

  const handleDelete = (id: string) => {
    setConnectionToDelete(id)
    setShowDeleteModal(true)
  }

  const handleConfirmDelete = async () => {
    if (!connectionToDelete) return

    setShowDeleteModal(false)
    setConnectionToDelete(null)
    setDeletingConnectionId(connectionToDelete)

    try {
      await deleteConnection({
        variables: {
          id: connectionToDelete,
        },
      })
      toast.success(t("deleted"))
      await refetch()
    } catch (error) {
      toast.error(AppError(error).message)
    } finally {
      setDeletingConnectionId(null)
    }
  }

  const connections = data?.connectionsByKnowledge ?? []
  return (
    <div className="border-border rounded-lg border">
      <div className="flex justify-between p-4">
        <h2 className="flex items-center gap-2 text-xl">
          <Waypoints size={20} color="#2698ff" />
          {t("title")}
        </h2>
        <Button variant="secondary" onClick={handleAddConnection}>
          {t("add")}
        </Button>
      </div>

      {loading && (
        <p
          className="text-text-secondary bg-surface px-4 py-4 text-sm"
          role="status"
        >
          {t("loading")}
        </p>
      )}

      {error && (
        <div
          className="bg-surface flex flex-wrap items-center gap-3 px-4 py-4"
          role="alert"
        >
          <p className="text-red-400">
            {t("loadError")}
          </p>
          <Button variant="outline" onClick={() => void refetch()}>
            {t("tryAgain")}
          </Button>
        </div>
      )}

      {!loading && !error && connections.length === 0 && (
        <p className="text-text-secondary bg-surface px-4 py-4 text-sm">
          {t("empty")}
        </p>
      )}
      {!loading && !error && connections.length > 0 && (
        <ol className="bg-surface px-4">
          {connections.map((connection) => {
            const isSource = connection.source.id === knowledgeId
            const connectedKnowledge = isSource
              ? connection.target
              : connection.source
            return (
              <li
                key={connection.id}
                className="border-border flex justify-between border-b-2 py-2 last:border-b-0"
              >
                <h1 className="text-lg">{connectedKnowledge.title}</h1>
                <div className="flex gap-2">
                  <span className="text-text-secondary border-border rounded-md border p-2 text-xs uppercase">
                    {formatRelation(connection.relation, isSource)}
                  </span>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() =>
                      handleEditConnection({
                        id: connection.id,
                        relation: connection.relation,
                        sourceTitle: connection.source.title,
                        targetTitle: connection.target.title,
                      })
                    }
                  >
                    <Pencil size={14} />
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(connection.id)}
                    disabled={deleting}
                    loading={deletingConnectionId === connection.id}
                    aria-label={t("deleteFor", { title: connectedKnowledge.title })}
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </li>
            )
          })}
        </ol>
      )}
      <ConnectionDrawer
        key={`${drawerOpen}-${editingConnection?.id ?? "new"}`}
        source={source}
        knowledgeId={knowledgeId}
        onClose={handleCloseDrawer}
        open={drawerOpen}
        onSuccess={() => refetch()}
        editingConnection={editingConnection}
      />

      <Modal
        open={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false)
          setConnectionToDelete(null)
        }}
        title={t("deleteTitle")}
        size="sm"
      >
        <p className="text-text-secondary text-center text-sm">
          {t("deleteDescription")}
        </p>
        <div className="mt-4 flex justify-center gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setShowDeleteModal(false)
              setConnectionToDelete(null)
            }}
          >
            {t("cancel")}
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleConfirmDelete}
            disabled={deleting}
          >
            {deleting ? t("deleting") : t("delete")}
          </Button>
        </div>
      </Modal>
    </div>
  )
}
export default KnowledgeConnection
