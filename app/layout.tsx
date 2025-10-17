import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { ReduxProvider } from "@/components/providers/redux-provider"
import { Toaster } from "@/components/ui/toaster"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Products CRUD - Bitechx",
  description: "Full-stack products management application",
  icons: {
    icon: "https://www.bitechx.com/icons/logo.svg",
    shortcut: "https://www.bitechx.com/icons/logo.svg",
    apple: "https://www.bitechx.com/icons/logo.svg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <ReduxProvider>
          {children}
          <Toaster />
        </ReduxProvider>
        <Analytics />
      </body>
    </html>
  )
}
