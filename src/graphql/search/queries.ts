import { graphql } from "@/generated/graphql"

export const GLOBAL_SEARCH = graphql(`
  query GlobalSearch($query: String!, $limit: Int, $cursor: String) {
    globalSearch(query: $query, limit: $limit, cursor: $cursor) {
      items {
        id
        category
        title
        subtitle
        href
      }
      nextCursor
      hasMore
    }
  }
`)
