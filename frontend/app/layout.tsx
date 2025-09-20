import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import ResQLinkSidebar from "@/components/resqlink-sidebar"
import { ApolloProviderWrapper } from "@/components/providers/apollo-provider"
import "./globals.css"

export const metadata: Metadata = {
  title: "ResQLink - Connecting travelers to safety instantly",
  description:
    "Emergency travel safety application that connects travelers to safety resources, emergency contacts, and real-time alerts.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <ApolloProviderWrapper>
          <ResQLinkSidebar>
            <Suspense fallback={null}>{children}</Suspense>
          </ResQLinkSidebar>
        </ApolloProviderWrapper>
        <Analytics />
      </body>
    </html>
  )
}
