"use client"

import { useAuth } from "@/lib/auth-context"
import { AuthScreen } from "@/components/auth-screen"
import { AppShell } from "@/components/app-shell"

export default function Home() {
  const { isAuthenticated } = useAuth()
  if (!isAuthenticated) return <AuthScreen />
  return <AppShell />
}
