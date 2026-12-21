import type { Metadata, Viewport } from "next"
import { Host_Grotesk } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const host = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-host",
  display: "swap",
})

const description =
  "Lucentir builds tools that show where AI systems fail: vision models, agents, and the apps built with them."

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lucentir.com"),
  title: {
    default: "Lucentir",
    template: "%s | Lucentir",
  },
  description,
  openGraph: {
    title: "Lucentir",
    description,
    url: "https://www.lucentir.com",
    siteName: "Lucentir",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lucentir",
    description,
  },
}

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={host.variable}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
