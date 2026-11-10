"use client"

import { ApolloProvider } from "@apollo/client/react"
import { client } from "@/lib/apollo"
import { AuthProvider } from "@/components/auth/AuthContext"
import { ToastProvider } from "@/components/providers/ToastProvider"

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ApolloProvider client={client}>
      <ToastProvider>
        <AuthProvider>{children}</AuthProvider>
      </ToastProvider>
    </ApolloProvider>
  )
}
