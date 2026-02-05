"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export type UserRole = "owner" | "admin" | "trainer" | "receptionist"

export interface AuthUser {
  name: string
  email: string
  role: UserRole
  avatar: string
}

interface AuthContextType {
  user: AuthUser | null
  isAuthenticated: boolean
  login: (email: string, password: string, role: UserRole) => void
  signup: (name: string, email: string, password: string, role: UserRole) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)

  const login = useCallback((_email: string, _password: string, role: UserRole) => {
    setUser({
      name: role === "owner" ? "Saqr Admin" : role === "trainer" ? "Coach Faris" : "Staff User",
      email: _email || "admin@saqrgym.com",
      role,
      avatar: "",
    })
  }, [])

  const signup = useCallback((name: string, email: string, _password: string, role: UserRole) => {
    setUser({ name, email, role, avatar: "" })
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used within AuthProvider")
  return context
}
