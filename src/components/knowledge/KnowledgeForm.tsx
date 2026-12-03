"use client"

/* eslint-disable react-hooks/set-state-in-effect */

import { gql } from "@apollo/client"
import { useMutation, useQuery } from "@apollo/client/react"
import { X } from "lucide-react"
import { useTranslations } from "next-intl"
import { useEffect, useState } from "react"
import { toast } from "sonner"

import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import Select, { SelectOption } from "@/components/ui/Select"
import Textarea from "@/components/ui/Textarea"
import type { KnowledgeType } from "@/generated/graphql/graphql"
import { GET_KNOWLEDGE_BY_ID } from "@/graphql/knowledge/queries"
import { useRouter } from "@/i18n/navigation"
import { AppError } from "@/lib/error"

import KnowledgePreview from "./KnowledgePreview"

const CREATE_KNOWLEDGE = gql`
  mutation CreateKnowledge($input: CreateKnowledgeInput!) {
    createKnowledge(input: $input) {
      id
      title
    }
  }
`

const UPDATE_KNOWLEDGE = gql`
  mutation UpdateKnowledge($id: ID!, $input: UpdateKnowledgeInput!) {
    updateKnowledge(id: $id, input: $input) {
      id
      title
    }
  }
`

interface CreateKnowledgeData {
  createKnowledge: {
    id: string
    title: string
  }
}

interface UpdateKnowledgeData {
  updateKnowledge: {
    id: string
    title: string
  }
}

interface KnowledgeFormProps {
  knowledgeId?: string
}

const KnowledgeForm = ({ knowledgeId }: KnowledgeFormProps) => {
  const t = useTranslations("knowledge.form")
  const router = useRouter()
  const isEditing = Boolean(knowledgeId)
  const [title, setTitle] = useState("")
  const [type, setType] = useState<KnowledgeType | "">("")
  const [description, setDescription] = useState("")
  const [tags, setTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState("")
  const [tagError, setTagError] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const MAX_TAG_LENGTH = 30
  const MAX_TAG_COUNT = 10

  const { data: existingData, loading: loadingKnowledge } = useQuery(
    GET_KNOWLEDGE_BY_ID,
    { variables: { id: knowledgeId ?? "" }, skip: !knowledgeId },
  )
  const [createKnowledge] = useMutation<CreateKnowledgeData>(CREATE_KNOWLEDGE)
  const [updateKnowledge] = useMutation<UpdateKnowledgeData>(UPDATE_KNOWLEDGE)

  useEffect(() => {
    const existing = existingData?.knowledgeById
    if (!existing) return

    setTitle(existing.title)
    setType(existing.type)
    setDescription(existing.description)
    setTags(existing.tags)
  }, [existingData])

  const typeOptions: SelectOption[] = [
    { label: t("types.technology"), value: "technology" },
    { label: t("types.concept"), value: "concept" },
    { label: t("types.algorithm"), value: "algorithm" },
    { label: t("types.database"), value: "database" },
  ]

  const handleTypeChange = (value: string) => {
    setType(value as KnowledgeType | "")
  }

  const handleAddTag = (value: string) => {
    setTagError(null)
    const trimmed = value.trim()

    if (!trimmed) {
      setTagInput("")
      return
    }

    if (trimmed.length > MAX_TAG_LENGTH) {
      setTagError(t("tagTooLong", { max: MAX_TAG_LENGTH }))
      return
    }

    if (tags.length >= MAX_TAG_COUNT) {
      setTagError(t("maxTags", { max: MAX_TAG_COUNT }))
      return
    }

    if (tags.some((t) => t.toLowerCase() === trimmed.toLowerCase())) {
      setTagError(t("tagExists"))
      return
    }

    setTags([...tags, trimmed])
    setTagInput("")
  }

  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!title || !type || !description) {
      setError(t("requiredFields"))
      return
    }

    setLoading(true)
    try {
      let resultId: string | undefined

      if (isEditing) {
        const { data } = await updateKnowledge({
          variables: {
            id: knowledgeId,
            input: { title, description, type, tags },
          },
        })
        toast.success(t("updated"))
        resultId = data?.updateKnowledge.id
      } else {
        const { data } = await createKnowledge({
          variables: {
            input: { title, description, type, tags },
          },
        })
        toast.success(t("created"))
        resultId = data?.createKnowledge?.id
      }

      if (resultId) {
        router.push(`/knowledge/${resultId}`)
      }
    } catch (err) {
      toast.error(AppError(err).message)
    } finally {
      setLoading(false)
    }
  }

  if (loadingKnowledge) {
    return <p className="text-text-secondary">{t("loading")}</p>
  }

  return (
    <div className="grid w-full grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(300px,0.8fr)]">
      <form onSubmit={handleSubmit} className="min-w-0 space-y-5">
        {error && (
          <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <div className="border-border bg-surface rounded-lg border p-4">
          <h1 className="border-border mb-7 border-b-2 py-4 text-2xl">
            {t("basicInformation")}
          </h1>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Input
              className="bg-background-secondary"
              label={t("knowledgeName")}
              placeholder={t("knowledgeNamePlaceholder")}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <Select
              label={t("type")}
              options={typeOptions}
              value={type}
              onChange={handleTypeChange}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="border-border bg-surface rounded-lg border p-4">
            <h1 className="border-border mb-7 border-b-2 py-4 text-2xl">
              {t("description")}
            </h1>
            <Textarea
              className="bg-background-secondary"
              placeholder={t("descriptionPlaceholder")}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className="border-border bg-surface rounded-lg border p-4">
            <h1 className="border-border mb-7 border-b-2 py-4 text-2xl">
              {t("tags")}
            </h1>

            <div>
              <div>
                <Input
                  className="bg-background-secondary"
                  placeholder={t("tagPlaceholder")}
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  disabled={tags.length >= MAX_TAG_COUNT}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      handleAddTag(tagInput)
                    }
                  }}
                />
                <div className="mt-1 flex items-center justify-between text-sm">
                  {tagError ? (
                    <span className="text-red-500">{tagError}</span>
                  ) : (
                    <span />
                  )}
                  <span className="text-text-muted">
                    {t("tagCount", { count: tags.length, max: MAX_TAG_COUNT })}
                  </span>
                </div>
              </div>

              {tags.length > 0 && (
                <div className="flex flex-wrap items-baseline gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-primary/10 text-primary inline-flex max-h-fit items-center gap-1 rounded-md px-2 py-1 text-sm"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(tag)}
                        className="text-text-secondary hover:text-foreground cursor-pointer rounded p-0.5 transition-colors"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-7 mb-7 flex flex-row-reverse gap-3">
          <Button type="submit" loading={loading} disabled={loading}>
            {isEditing ? t("saveChanges") : t("createKnowledge")}
          </Button>
          <Button type="button" variant="outline" onClick={() => router.back()}>
            {t("cancel")}
          </Button>
        </div>
      </form>
      <div className="min-w-0 xl:sticky xl:top-6">
        <KnowledgePreview
          knowledgeId={knowledgeId}
          title={title}
          type={type}
          tags={tags}
        />
      </div>
    </div>
  )
}

export default KnowledgeForm
