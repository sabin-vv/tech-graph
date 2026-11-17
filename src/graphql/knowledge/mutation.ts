import { graphql } from "@/generated/graphql"

export const DELETE_KNOWLEDGE = graphql(`
  mutation DeleteKnowledge($id: ID!) {
    deleteKnowledge(id: $id)
  }
`)
