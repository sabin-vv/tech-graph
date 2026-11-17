"use client"

import { useMutation, useQuery } from "@apollo/client/react"
import { ExternalLink, FileText, Pencil, Plus, Trash2 } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

import Button from "@/components/ui/Button"
import Modal from "@/components/ui/Modal"
import { RESOURCE_MESSAGE } from "@/constants/knowledgeMessages"
import { DELETE_RESOURCE } from "@/graphql/resource/mutations"
import { GET_RESOURCE_BY_KNOWLEDGE } from "@/graphql/resource/queries"
import { AppError } from "@/lib/error"

import ResourceDrawer from "./ResourceDrawer"

interface KnowledgeResourcesProps {
  knowledgeId: string
}

type ResourceType =
  "article" | "video" | "documentation" | "course" | "github" | "other"
export interface EditResource {
  id: string
  title: string
  url: string
  type: ResourceType
  description: string
}

const KnowledgeResources = ({ knowledgeId }: KnowledgeResourcesProps) => {
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false)
  const [editResource, setEditResource] = useState<EditResource | null>(null)
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false)
  const [resourceToDelete, setResourceToDelete] = useState<string | null>(null)
  const { data, loading, error, refetch } = useQuery(
    GET_RESOURCE_BY_KNOWLEDGE,
    {
      variables: {
        id: knowledgeId,
      },
    },
  )

  const [deleteResorce, { loading: deleting }] = useMutation(DELETE_RESOURCE)

  const resources = data?.resourcesByKnowledge ?? []

  const handleEditResource = (data: EditResource) => {
    setEditResource(data)
    setDrawerOpen(true)
  }

  const handleAddResource = () => {
    setEditResource(null)
    setDrawerOpen(true)
  }
  const handleDeleteResource = (id: string) => {
    setResourceToDelete(id)
    setShowDeleteModal(true)
  }

  const handleConfirmDeleteResource = async () => {
    if (!resourceToDelete) return

    setShowDeleteModal(false)
    setResourceToDelete(null)

    try {
      await deleteResorce({ variables: { id: resourceToDelete } })
      toast.success(RESOURCE_MESSAGE.RESOURCE_DELETED)
      await refetch()
    } catch (error) {
      toast.error(AppError(error).message)
    }
  }

  return (
    <section className="border-border rounded-lg border">
      <div className="border-border flex items-center justify-between border-b p-4">
        <div className="flex items-center gap-2">
          <FileText size={20} className="text-primary" />

          <h2 className="text-xl">Resources</h2>
        </div>

        <Button variant="secondary" onClick={handleAddResource}>
          <Plus size={15} />
          Add Resource
        </Button>
      </div>

      {loading && (
        <div className="bg-surface px-4 py-4">
          <p className="text-text-secondary text-sm">Loading resources...</p>
        </div>
      )}

      {error && (
        <div className="bg-surface px-4 py-4">
          <p className="text-sm text-red-400">Failed to load resources.</p>
        </div>
      )}

      {!loading && !error && resources.length === 0 && (
        <div className="bg-surface px-4 py-6 text-center">
          <p className="text-text-secondary text-sm">No resources added yet.</p>

          <p className="text-text-muted mt-1 text-xs">
            Add documentation, articles, videos, and other useful references.
          </p>
        </div>
      )}

      {!loading && !error && resources.length > 0 && (
        <div className="bg-surface px-4">
          {resources.map((resource) => (
            <div
              key={resource.id}
              className="border-border flex items-center justify-between border-b py-4 last:border-b-0"
            >
              <div className="min-w-0">
                <h3 className="truncate text-base font-medium">
                  {resource.title}
                </h3>

                {resource.description && (
                  <p className="text-text-secondary mt-1 line-clamp-2 text-sm">
                    {resource.description}
                  </p>
                )}

                <div className="mt-2 flex items-center gap-2">
                  <span className="text-text-secondary border-border rounded-md border px-2 py-1 text-[10px] uppercase">
                    {resource.type.replaceAll("_", " ")}
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-primary ml-4 shrink-0 rounded-md p-2 transition-colors"
                  aria-label={`Open ${resource.title}`}
                >
                  <ExternalLink size={17} />
                </a>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    handleEditResource({
                      id: resource.id,
                      title: resource.title,
                      type: resource.type,
                      url: resource.url,
                      description: resource.description,
                    })
                  }
                >
                  <Pencil size={14} />
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  disabled={deleting}
                  onClick={() => handleDeleteResource(resource.id)}
                >
                  <Trash2 size={14} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
      <ResourceDrawer
        knowledgeId={knowledgeId}
        onClose={() => setDrawerOpen(false)}
        onSuccess={() => refetch()}
        open={drawerOpen}
        editingResource={editResource}
      />

      <Modal
        open={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false)
          setResourceToDelete(null)
        }}
        title="Delete resource"
        size="sm"
      >
        <p className="text-text-secondary text-center align-middle text-sm">
          Are you sure you want to delete this resource?
        </p>
        <div className="mt-4 flex justify-center gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setShowDeleteModal(false)
              setResourceToDelete(null)
            }}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleConfirmDeleteResource}
            disabled={deleting}
          >
            {deleting ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </Modal>
    </section>
  )
}

export default KnowledgeResources
