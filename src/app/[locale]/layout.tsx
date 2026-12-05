import "./../globals.css"

import type { Metadata, Viewport } from "next"
import { notFound } from "next/navigation"
import { NextIntlClientProvider } from "next-intl"
import type { ReactNode } from "react"

import { isAppLocale } from "@/i18n/config"
import Providers from "@/providers/providers"

export const metadata: Metadata = {
  title: "TechGraph",
  description: "Explore how your technology stack connects.",
}

export const viewport: Viewport = {
  viewportFit: "cover",
}

interface RootLayoutProps {
  children: ReactNode
  params: Promise<{ locale: string }>
}

export default async function RootLayout({
  children,
  params,
}: RootLayoutProps) {
  const { locale } = await params

  if (!isAppLocale(locale)) {
    notFound()
  }

  const messages = (await import(`../../i18n/messages/${locale}.json`)).default

  return (
    <html lang={locale} className="h-full antialiased">
      <body className="flex min-h-full flex-col overflow-hidden">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Providers>{children}</Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
