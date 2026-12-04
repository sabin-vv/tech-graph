import { createAuthClient } from "better-auth/react"

import { env } from "@/config/env"

export const authClient = createAuthClient({
  baseURL: `${env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"}/api/auth`,
  fetchOptions: {
    credentials: "include",
  },
})
