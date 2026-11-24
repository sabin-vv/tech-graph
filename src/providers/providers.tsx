"use client"

import { ApolloProvider } from "@apollo/client/react"

import { ToastProvider } from "@/components/providers/ToastProvider"
import { AuthProvider } from "@/context/AuthContext"
import { client } from "@/lib/apollo"

import GeneralPreferencesSync from "./GeneralPreferencesSync"
import { ThemeProvider } from "./ThemeProvider"

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ApolloProvider client={client}>
      <ToastProvider>
        <AuthProvider>
          <ThemeProvider>
            <GeneralPreferencesSync>{children}</GeneralPreferencesSync>
          </ThemeProvider>
        </AuthProvider>
      </ToastProvider>
    </ApolloProvider>
  )
}
