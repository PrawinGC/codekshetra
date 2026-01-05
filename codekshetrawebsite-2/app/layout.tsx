import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Code Kshetra Solutions - Building Digital Solutions for a Smarter Future",
  description:
    "Leading Nepal-based IT company specializing in software development, web & app development, and digital programs. Empowering startups, SMEs, and enterprises with innovative technology solutions.",
  keywords:
    "software development, web development, app development, IT solutions, Nepal, digital programs, custom software",
  authors: [{ name: "Code Kshetra Solutions" }],
  creator: "Code Kshetra Solutions",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://codekshetra.com",
    title: "Code Kshetra Solutions - Building Digital Solutions for a Smarter Future",
    description:
      "Leading Nepal-based IT company specializing in software development, web & app development, and digital programs.",
    siteName: "Code Kshetra Solutions",
  },
  twitter: {
    card: "summary_large_image",
    title: "Code Kshetra Solutions",
    description: "Building Digital Solutions for a Smarter Future",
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
      <body className={inter.className + " font-sans antialiased"}>
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
