"use client"

import { Toaster, toast as sonnerToast } from "sonner"
import { createContext, useContext, type ReactNode } from "react"

const ToastContext = createContext<typeof sonnerToast | null>(null)

export function ToastProvider({ children }: { children: ReactNode }) {
  return (
    <ToastContext.Provider value={sonnerToast}>
      {children}
      <Toaster position="bottom-right" richColors />
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider")
  }
  return context
}
