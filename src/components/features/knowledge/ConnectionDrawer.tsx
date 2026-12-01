"use client"

import { useMutation, useQuery } from "@apollo/client/react"
import { X } from "lucide-react"
import { useTranslations } from "next-intl"
import { useState } from "react"
import { toast } from "sonner"

import Button from "@/components/ui/Button"
import Select, { SelectOption } from "@/components/ui/Select"
import { CONNECTION_MESSAGE } from "@/constants/knowledgeMessages"
import type { Relation } from "@/generated/graphql/graphql"
import {
  CREATE_CONNECTION,
  UPDATE_CONNECTION,
} from "@/graphql/connection/mutations"
import { GET_KNOWLEDGE_FOR_CONNECTION } from "@/graphql/knowledge/queries"
import { AppError } from "@/lib/error"

interface EditingConnection {
  id: string
  relation: Relation
  sourceTitle: string
  targetTitle: string
}
interface ConnectionDrawerProps {
  source: string
  knowledgeId: string
  open: boolean
  onClose: () => void
  onSuccess: () => void
  editingConnection?: EditingConnection | null
}

const relationOptions = [
  { label: "uses", value: "uses" },
  { label: "related_to", value: "related_to" },
  { label: "part_of", value: "part_of" },
  { label: "depends_on", value: "depends_on" },
  { label: "built_with", value: "built_with" },
  { label: "extends", value: "extends" },
]

type RelationState = Relation | ""

const ConnectionDrawer = ({
  source,
  knowledgeId,
  open,
  onClose,
  onSuccess,
  editingConnection,
}: ConnectionDrawerProps) => {
  const t = useTranslations("drawer.connection")
  const isEditing = Boolean(editingConnection)
  const [targetId, setTargetId] = useState("")
  const [relation, setRelation] = useState<RelationState>(
    editingConnection?.relation ?? "",
  )
  const [formError, setFormError] = useState<string | null>(null)
  const handleRelationChange = (value: string) => {
    setRelation(value as RelationState)
  }

  const { data, loading: knowledgeLoading } = useQuery(
    GET_KNOWLEDGE_FOR_CONNECTION,
    {
      skip: !open,
    },
  )

  const [createConnection, { loading: creating }] =
    useMutation(CREATE_CONNECTION)
  const [updateConnection, { loading: updating }] =
    useMutation(UPDATE_CONNECTION)

  const loading = creating || updating

  const handleClose = () => {
    if (loading) return
    onClose()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError(null)

    if (isEditing) {
      if (!relation) {
        setFormError(t("selectRelationError"))
        return
      }

      try {
        await updateConnection({
          variables: {
            id: editingConnection!.id,
            input: {
              relation,
            },
          },
        })
        toast.success(CONNECTION_MESSAGE.CONNECTION_UPDATED)
        onSuccess()
        handleClose()
      } catch (error) {
        toast.error(AppError(error).message)
      }

      return
    }

    if (!targetId) {
      setFormError(t("selectKnowledgeError"))
      return
    }

    if (!relation) {
      setFormError(t("selectRelationError"))
      return
    }

    try {
      await createConnection({
        variables: {
          input: {
            sourceId: knowledgeId,
            targetId,
            relation,
          },
        },
      })
      toast.success(CONNECTION_MESSAGE.CONNECTION_CREATED)
      onSuccess()
      onClose()
    } catch (error) {
      toast.error(AppError(error).message)
    }
  }

  const availableKnowledge =
    data?.knowledge.filter((knowledge) => knowledge.id !== knowledgeId) ?? []
  const knowledgeOptions: SelectOption[] = availableKnowledge.map((o) => ({
    label: o.title,
    value: o.id,
  }))
  const translatedRelationOptions = relationOptions.map((option) => ({
    ...option,
    label: t(`relations.${option.value}` as Parameters<typeof t>[0]),
  }))

  if (!open) {
    return null
  }

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/40" onClick={onClose} />

      <aside className="bg-surface border-border fixed top-0 right-0 z-50 h-full w-full max-w-md border-l shadow-xl">
        <div className="flex h-full flex-col">
          <div className="border-border flex items-center justify-between border-b p-5">
            <div>
              <h2 className="text-xl font-semibold">
                {isEditing ? t("editTitle") : t("addTitle")}
              </h2>

              <p className="text-text-secondary mt-1 text-sm">
                {t("description")}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="text-text-secondary hover:text-foreground rounded-md p-2 transition-colors"
              aria-label={t("close")}
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-1 flex-col">
            <div className="flex-1 space-y-5 p-5">
              {!isEditing && (
                <Select
                  label={t("knowledge")}
                  options={knowledgeOptions}
                  placeholder={
                    knowledgeLoading
                      ? t("loadingKnowledge")
                      : t("selectKnowledge")
                  }
                  value={targetId}
                  onChange={setTargetId}
                  disabled={knowledgeLoading}
                />
              )}
              <Select
                label={t("relation")}
                options={translatedRelationOptions}
                value={relation}
                onChange={handleRelationChange}
              />

              {isEditing && editingConnection && (
                <div className="border-border bg-background-secondary rounded-lg border p-4">
                  <p className="text-text-secondary mb-2 text-xs uppercase">
                    {t("preview")}
                  </p>
                  <p className="text-sm">
                    {editingConnection.sourceTitle}
                    <span className="text-primary mx-2">→</span>
                    {
                      relationOptions.find((item) => item.value === relation)
                        ? t(`relations.${relation}` as Parameters<typeof t>[0])
                        : null
                    }
                    <span className="text-primary mx-2">→</span>
                    {editingConnection.targetTitle}
                  </p>
                </div>
              )}

              {!isEditing && targetId && relation && (
                <div className="border-border bg-background-secondary rounded-lg border p-4">
                  <p className="text-text-secondary mb-2 text-xs uppercase">
                    {t("preview")}
                  </p>

                  <p className="text-sm">
                    {source}
                    <span className="text-primary mx-2">→</span>
                    {
                      relationOptions.find((item) => item.value === relation)
                        ? t(`relations.${relation}` as Parameters<typeof t>[0])
                        : null
                    }
                    <span className="text-primary mx-2">→</span>
                    {
                      availableKnowledge.find(
                        (knowledge) => knowledge.id === targetId,
                      )?.title
                    }
                  </p>
                </div>
              )}

              {formError && (
                <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
                  {formError}
                </div>
              )}
            </div>

            <div className="border-border flex justify-end gap-3 border-t p-5">
              <Button variant="secondary" onClick={onClose} disabled={loading}>
                {t("cancel")}
              </Button>
              <Button type="submit">
                {loading
                  ? isEditing
                    ? t("updating")
                    : t("adding")
                  : isEditing
                    ? t("update")
                    : t("add")}
              </Button>
            </div>
          </form>
        </div>
      </aside>
    </>
  )
}

export default ConnectionDrawer
