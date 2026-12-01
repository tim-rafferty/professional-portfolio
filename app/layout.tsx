import type React from "react"
import type { Metadata } from "next"
import "@fontsource-variable/jost"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { AnimationProvider } from "@/contexts/animation-context"
import { Toaster } from "@/components/ui/toaster"

export const metadata: Metadata = {
  title: "Timothy Rafferty",
  description: "Strategic technical leader with expertise in DevOps, observability, and API-driven systems",
  keywords: ["Timothy Rafferty", "DevOps", "Technical Leadership", "Observability", "API Integration"],
  authors: [{ name: "Timothy Rafferty" }],
  creator: "Timothy Rafferty",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "timothyrafferty.com",
    title: "Timothy Rafferty",
    description: "Strategic technical leader with expertise in DevOps, observability, and API-driven systems",
    siteName: "Timothy Rafferty",
  },
  twitter: {
    card: "summary_large_image",
    title: "Timothy Rafferty",
    description: "Strategic technical leader with expertise in DevOps, observability, and API-driven systems",
    creator: "@tim_rafferty",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" forcedTheme="light" enableSystem={false} disableTransitionOnChange>
          <AnimationProvider>
            {children}
            <Toaster />
          </AnimationProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
