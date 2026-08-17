import type { Metadata } from "next"
import { ClerkProvider } from "@clerk/nextjs"
import { shadcn } from "@clerk/ui/themes"
import { Geist, Geist_Mono } from "next/font/google"

export const metadata: Metadata = {
  title: {
    default: "Operon — AI-Powered Browser Automation Platform",
    template: "%s | Operon",
  },
  description:
    "Design visual browser automation workflows in real time. Execute in cloud browsers with Stagehand and Browserbase. Replay every run.",
  keywords: [
    "Operon",
    "browser automation",
    "Stagehand",
    "Browserbase",
    "Trigger.dev",
    "Liveblocks",
    "React Flow",
    "AI agents",
    "SaaS",
  ],
  authors: [{ name: "Waqar Ahmed", url: "https://github.com/waqarahmedcc" }],
  creator: "Waqar Ahmed",
  openGraph: {
    title: "Operon — AI-Powered Browser Automation Platform",
    description:
      "Collaborative visual workflow canvas for AI browser automations. Powered by Stagehand, Browserbase, Trigger.dev, and Liveblocks.",
    type: "website",
    siteName: "Operon",
  },
  twitter: {
    card: "summary_large_image",
    title: "Operon — AI Browser Automation Platform",
    description:
      "Design and execute AI-powered browser workflows collaboratively in real-time.",
    creator: "@waqarahmedcc",
  },
}

import "@clerk/ui/themes/shadcn.css"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        geist.variable
      )}
    >
      <body>
        <ClerkProvider
          appearance={{ theme: shadcn }}
          taskUrls={{ "choose-organization": "/choose-organization" }}
        >
          <ThemeProvider>
            <TooltipProvider>
              {children}
              <Toaster />
            </TooltipProvider>
          </ThemeProvider>
        </ClerkProvider>
      </body>
    </html>
  )
}
