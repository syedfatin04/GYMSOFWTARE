import React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Toaster } from "sonner"
import { AuthProvider } from "@/lib/auth-context"
import { GymProvider } from "@/lib/gym-context"
import "./globals.css"

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })

export const metadata: Metadata = {
  title: "Saqr Gym Software",
  description: "Enterprise Gym Management Software - Manage members, classes, finances, and more.",
}

export const viewport: Viewport = {
  themeColor: "#3B82F6",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        <AuthProvider>
          <GymProvider>
            {children}
            <Toaster position="top-right" richColors closeButton />
          </GymProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
