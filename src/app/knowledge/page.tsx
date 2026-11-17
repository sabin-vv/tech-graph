"use client"

import { useMutation, useQuery } from "@apollo/client/react"
import { Plus } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { toast } from "sonner"

import KnowledgeCardGrid from "@/components/features/knowledge/KnowledgeCardGrid"
import DashboardLayout from "@/components/layout/DashboardLayout"
import PageHeader from "@/components/layout/PageHeader"
import Button from "@/components/ui/Button"
import Modal from "@/components/ui/Modal"
import { KNOWLEDGE_MESSAGE } from "@/constants/knowledgeMessages"
import { DELETE_KNOWLEDGE } from "@/graphql/knowledge/mutation"
import { GET_KNOWLEDGE } from "@/graphql/knowledge/queries"
import { AppError } from "@/lib/error"

const KnowledgePage = () => {
  const { data, loading, error, refetch } = useQuery(GET_KNOWLEDGE)
  const [deleteKnowledge, { loading: deleting }] = useMutation(DELETE_KNOWLEDGE)
  const knowledge = data?.knowledge ?? []
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [knowledgeToDelete, setKnowledgeToDelete] = useState<string | null>(
    null,
  )

  const handleDelete = (id: string) => {
    setKnowledgeToDelete(id)
    setShowDeleteModal(true)
  }

  const handleConfirmDelete = async () => {
    if (!knowledgeToDelete) return

    setShowDeleteModal(false)
    setKnowledgeToDelete(null)

    try {
      await deleteKnowledge({ variables: { id: knowledgeToDelete } })
      toast.success(KNOWLEDGE_MESSAGE.KNOWLEDGE_DELETED)
      await refetch()
    } catch (deleteError) {
      toast.error(AppError(deleteError).message)
    }
  }

  return (
    <DashboardLayout>
      <PageHeader
        title="My Knowledge"
        description="Manage the concepts, technologies, and ideas in your collection."
        actions={
          <Link
            href="/knowledge/new"
            className="bg-primary hover:bg-primary-hover inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium text-white transition-colors"
          >
            <Plus size={16} aria-hidden="true" />
            Add knowledge
          </Link>
        }
      />

      {loading && (
        <p className="text-text-secondary" role="status">
          Loading your knowledge...
        </p>
      )}

      {error && (
        <div className="flex flex-wrap items-center gap-3" role="alert">
          <p className="text-red-400">
            Unable to load your knowledge. Please try again.
          </p>
          <Button variant="outline" onClick={() => void refetch()}>
            Try again
          </Button>
        </div>
      )}

      {!loading && !error && knowledge.length === 0 && (
        <section className="border-border bg-surface rounded-xl border p-8 text-center">
          <h2 className="text-lg font-semibold">Your collection is empty</h2>
          <p className="text-text-secondary mt-2 text-sm">
            Add your first concept, technology, or idea to get started.
          </p>
          <Link
            href="/knowledge/new"
            className="bg-primary hover:bg-primary-hover mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium text-white transition-colors"
          >
            <Plus size={16} aria-hidden="true" />
            Add knowledge
          </Link>
        </section>
      )}

      {!loading && !error && knowledge.length > 0 && (
        <>
          <p className="text-text-secondary text-sm" aria-live="polite">
            {knowledge.length} {knowledge.length === 1 ? "item" : "items"}
          </p>
          <KnowledgeCardGrid
            knowledge={knowledge}
            management
            onDelete={deleting ? undefined : handleDelete}
          />
        </>
      )}

      <Modal
        open={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false)
          setKnowledgeToDelete(null)
        }}
        title="Delete knowledge"
        size="sm"
      >
        <p className="text-text-secondary text-center align-middle text-sm">
          Are you sure you want to delete this knowledge item?
        </p>
        <div className="mt-4 flex justify-center gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setShowDeleteModal(false)
              setKnowledgeToDelete(null)
            }}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleConfirmDelete}
            disabled={deleting}
          >
            {deleting ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </Modal>
    </DashboardLayout>
  )
}

export default KnowledgePage
