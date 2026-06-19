import { createContext, useContext } from 'react'
import type { AuthState } from '../types/auth'

export const AuthContext = createContext<AuthState | null>(null)

export function useAuthContext(): AuthState {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error(
      'useAuthContext must be used within <AuthProvider>. ' +
        'Wrap your app (or the component tree that uses social auth) with <AuthProvider>.'
    )
  }
  return ctx
}
