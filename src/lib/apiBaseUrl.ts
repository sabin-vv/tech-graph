import { env } from "@/config/env"

const trimTrailingSlashes = (value: string) => value.replace(/\/+$/, "")

export const apiBaseUrl = trimTrailingSlashes(
  process.env.NODE_ENV === "production"
    ? (env.NEXT_PUBLIC_APP_URL ?? "https://tech-graph-eight.vercel.app")
    : (env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000"),
)
