import type { Metadata } from "next"
import { Cormorant_Garamond, Space_Mono } from "next/font/google"
import "./globals.css"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-display",
})

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Jessica Nhu — Creative Developer",
  description: "Portfolio of Jessica Nhu, creative developer and designer.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${spaceMono.variable}`}>
      <body className="bg-[#080810] text-white antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}