import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client"

import { apiBaseUrl } from "@/lib/apiBaseUrl"

const httpLink = new HttpLink({
  uri: `${apiBaseUrl}/graphql`,
  credentials: "include",
})

export const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
})
