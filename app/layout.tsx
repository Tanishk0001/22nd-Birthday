import { Analytics } from "@vercel/analytics/next"
import type { Metadata } from "next"
import { Great_Vibes, Playfair_Display, Poppins } from "next/font/google"
import type React from "react"
import "./globals.css"

const _playfairDisplay = Playfair_Display({ subsets: ["latin"], weight: ["700", "800"] })
const _poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600"] })
const _greatVibes = Great_Vibes({ subsets: ["latin"], weight: ["400"] })

export const metadata: Metadata = {
  title: "meri- batakhhh",
  description: "A romantic birthday surprise filled with love and magic",
  generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
