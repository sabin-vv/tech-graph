"use client"

import { useMutation } from "@apollo/client/react"
import { X } from "lucide-react"
import { useTranslations } from "next-intl"
import { useState } from "react"
import { toast } from "sonner"

import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import Select, { SelectOption } from "@/components/ui/Select"
import Textarea from "@/components/ui/Textarea"
import { RESOURCE_MESSAGE } from "@/constants/knowledgeMessages"
import type { ResourceType } from "@/generated/graphql/graphql"
import { CREATE_RESOURCE, UPDATE_RESOURCE } from "@/graphql/resource/mutations"
import { AppError } from "@/lib/error"

import { EditResource } from "./KnowledgeResources"

interface ResourceDrawerProps {
  knowledgeId: string
  open: boolean
  onClose: () => void
  onSuccess: () => void
  editingResource?: EditResource | null
}

type ResourceTypeState = ResourceType | ""

const resourceTypeOptions: SelectOption[] = [
  {
    label: "article",
    value: "article",
  },
  {
    label: "video",
    value: "video",
  },
  {
    label: "documentation",
    value: "documentation",
  },
  {
    label: "course",
    value: "course",
  },
  {
    label: "github",
    value: "github",
  },
  {
    label: "other",
    value: "other",
  },
]

const ResourceDrawerPanel = ({
  knowledgeId,
  onClose,
  onSuccess,
  editingResource,
}: Omit<ResourceDrawerProps, "open">) => {
  const t = useTranslations("drawer.resource")
  const isEditing = Boolean(editingResource)

  const [title, setTitle] = useState(editingResource?.title ?? "")
  const [url, setUrl] = useState(editingResource?.url ?? "")
  const [type, setType] = useState<ResourceTypeState>(
    editingResource?.type ?? "",
  )
  const [description, setDescription] = useState(
    editingResource?.description ?? "",
  )
  const [formError, setFormError] = useState<string | null>(null)

  const [createResource, { loading: creating }] = useMutation(CREATE_RESOURCE)
  const [updateResource, { loading: updating }] = useMutation(UPDATE_RESOURCE)

  const loading = creating || updating

  const handleTypeChange = (value: string) => {
    setType(value as ResourceTypeState)
  }

  const handleClose = () => {
    if (loading) {
      return
    }

    onClose()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError(null)

    const trimmedTitle = title.trim()
    const trimmedUrl = url.trim()
    const trimmedDescription = description.trim()

    if (!trimmedTitle) {
      setFormError(t("titleRequired"))
      return
    }

    if (!trimmedUrl) {
      setFormError(t("urlRequired"))
      return
    }

    if (!type) {
      setFormError(t("typeRequired"))
      return
    }

    if (!trimmedDescription) {
      setFormError(t("descriptionRequired"))
      return
    }

    try {
      new URL(trimmedUrl)
    } catch {
      setFormError(t("urlInvalid"))
      return
    }

    if (isEditing && editingResource) {
      try {
        await updateResource({
          variables: {
            id: editingResource.id,
            input: {
              title: trimmedTitle,
              url: trimmedUrl,
              type,
              description: trimmedDescription,
            },
          },
        })
        toast.success(RESOURCE_MESSAGE.RESOURCE_UPDATED)
        onSuccess()
        handleClose()
      } catch (error) {
        toast.error(AppError(error).message)
      }

      return
    }

    try {
      await createResource({
        variables: {
          input: {
            knowledgeId,
            title: trimmedTitle,
            url: trimmedUrl,
            type,
            description: trimmedDescription,
          },
        },
      })
      toast.success(RESOURCE_MESSAGE.RESOURCE_CREATED)

      onSuccess()
      handleClose()
    } catch (error) {
      toast.error(AppError(error).message)
    }
  }

  const translatedResourceTypeOptions = resourceTypeOptions.map((option) => ({
    ...option,
    label: t(`types.${option.value}` as Parameters<typeof t>[0]),
  }))

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/40" onClick={handleClose} />

      <aside className="bg-surface border-border fixed top-0 right-0 z-50 h-full w-full max-w-md border-l shadow-xl">
        <div className="flex h-full flex-col">
          <div className="border-border flex items-center justify-between border-b p-5">
            <div>
              <h2 className="text-xl font-semibold">
                {isEditing ? t("editTitle") : t("addTitle")}
              </h2>

              <p className="text-text-secondary mt-1 text-sm">
                {isEditing
                  ? t("editDescription")
                  : t("addDescription")}
              </p>
            </div>

            <button
              type="button"
              onClick={handleClose}
              disabled={loading}
              className="text-text-secondary hover:text-foreground rounded-md p-2 transition-colors disabled:opacity-50"
              aria-label={t("close")}
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-1 flex-col">
            <div className="flex-1 space-y-5 overflow-y-auto p-5">
              <Input
                label={t("title")}
                placeholder={t("titlePlaceholder")}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={loading}
              />

              <Input
                label={t("url")}
                placeholder={t("urlPlaceholder")}
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                disabled={loading}
              />

              <Select
                label={t("type")}
                options={translatedResourceTypeOptions}
                placeholder={t("typePlaceholder")}
                value={type}
                onChange={handleTypeChange}
                disabled={loading}
              />

              <Textarea
                label={t("description")}
                placeholder={t("descriptionPlaceholder")}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={loading}
              />

              {formError && (
                <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
                  {formError}
                </div>
              )}
            </div>

            <div className="border-border flex justify-end gap-3 border-t p-5">
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                disabled={loading}
              >
                {t("cancel")}
              </Button>

              <Button type="submit" loading={loading} disabled={loading}>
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

const ResourceDrawer = ({ open, ...props }: ResourceDrawerProps) => {
  if (!open) {
    return null
  }

  return <ResourceDrawerPanel {...props} />
}

export default ResourceDrawer
