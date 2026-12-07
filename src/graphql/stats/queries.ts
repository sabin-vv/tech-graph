import { graphql } from "@/generated/graphql"

export const GET_PLATFORM_STATS = graphql(`
  query GetPlatformStats {
    platformStats {
      knowledgeCount
      connectionCount
      tagCount
      userCount
    }
  }
`)
