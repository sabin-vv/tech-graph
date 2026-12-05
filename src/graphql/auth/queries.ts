import { graphql } from "@/generated/graphql"

export const ME = graphql(`
  query ME {
    me {
      id
      name
      email
      jobTitle
      location
      bio
      skills
      avatarUrl
    }
  }
`)

export const ACCOUNT_PASSWORD_STATUS = graphql(`
  query AccountPasswordStatus {
    me {
      hasPassword
    }
  }
`)
