import React, { useState, useCallback, useMemo } from 'react'
import { GoogleOAuthProvider } from '@react-oauth/google'
import { AuthContext } from './AuthContext'
import type { GoogleUser } from '../types/google'
import type { AppleUser } from '../types/apple'
import type { AuthProvider as AuthProviderType } from '../types/auth'

export interface AuthProviderProps {
  /**
   * Your Google OAuth 2.0 Client ID.
   * Omit (or pass an empty string) if you only use Apple Sign-In.
   * Obtain one at https://console.cloud.google.com/
   */
  googleClientId?: string
  /** React children */
  children: React.ReactNode
}

function AuthProviderInner({ children }: { children: React.ReactNode }) {
  const [googleUser, setGoogleUser] = useState<GoogleUser | null>(null)
  const [appleUser, setAppleUser] = useState<AppleUser | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const activeProvider: AuthProviderType | null = googleUser
    ? 'google'
    : appleUser
      ? 'apple'
      : null

  const signOut = useCallback(() => {
    setGoogleUser(null)
    setAppleUser(null)
    setError(null)
  }, [])

  const value = useMemo(
    () => ({
      googleUser,
      appleUser,
      isLoading,
      error,
      activeProvider,
      signOut,
      setGoogleUser,
      setAppleUser,
      setIsLoading,
      setError,
    }),
    [googleUser, appleUser, isLoading, error, activeProvider, signOut]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

/**
 * Top-level provider that must wrap any component using Google or Apple sign-in.
 *
 * @example
 * ```tsx
 * <AuthProvider googleClientId="YOUR_GOOGLE_CLIENT_ID">
 *   <App />
 * </AuthProvider>
 * ```
 */
export function AuthProvider({ googleClientId, children }: AuthProviderProps) {
  if (!googleClientId) {
    return <AuthProviderInner>{children}</AuthProviderInner>
  }

  return (
    <GoogleOAuthProvider clientId={googleClientId}>
      <AuthProviderInner>{children}</AuthProviderInner>
    </GoogleOAuthProvider>
  )
}
