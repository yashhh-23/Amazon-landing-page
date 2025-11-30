import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "ShopHub - Your One-Stop Shop for Everything",
  description:
    "Discover millions of products at unbeatable prices. Fast delivery, secure shopping, and 24/7 customer support.",
  keywords: "online shopping, ecommerce, fast delivery, best prices, secure shopping",
  openGraph: {
    title: "ShopHub - Your One-Stop Shop for Everything",
    description: "Discover millions of products at unbeatable prices",
    type: "website",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
    themeColor: "#146EB4",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
