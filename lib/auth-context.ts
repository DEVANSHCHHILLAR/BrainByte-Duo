"use client"

import { createContext, useContext } from "react"

interface AuthContextType {
  userId?: string
  email?: string
  isLoaded: boolean
  isSignedIn: boolean
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
