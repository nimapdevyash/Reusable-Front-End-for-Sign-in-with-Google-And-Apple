import { useCallback } from 'react'
import { useGoogleOneTapLogin } from '@react-oauth/google'
import { useAuthContext } from '../context/AuthContext'
import { decodeJwtPayload, type GoogleJwtClaims } from '../utils/decodeJwt'
import type { GoogleUser, GoogleCredentialResponse } from '../types/google'

export interface UseGoogleAuthReturn {
  /** The currently signed-in Google user, or null */
  googleUser: GoogleUser | null
  /** True while a Google sign-in operation is in progress */
  isLoading: boolean
  /** Last error from a Google sign-in attempt, or null */
  error: Error | null
  /**
   * Process a Google credential response (from GoogleSignInButton or One Tap).
   * Decodes the JWT and updates context state.
   */
  handleCredentialResponse: (response: GoogleCredentialResponse) => GoogleUser
  /** Clear the Google user from state */
  signOut: () => void
}

/**
 * Hook for managing Google authentication state.
 *
 * Must be used inside <AuthProvider>.
 *
 * @example
 * ```tsx
 * const { googleUser, signOut } = useGoogleAuth()
 * ```
 */
export function useGoogleAuth(): UseGoogleAuthReturn {
  const { googleUser, isLoading, error, setGoogleUser, setIsLoading, setError, signOut } =
    useAuthContext()

  const handleCredentialResponse = useCallback(
    (response: GoogleCredentialResponse): GoogleUser => {
      setIsLoading(true)
      setError(null)
      try {
        const claims = decodeJwtPayload<GoogleJwtClaims>(response.credential)
        const user: GoogleUser = {
          id: claims.sub,
          name: claims.name ?? null,
          givenName: claims.given_name ?? null,
          familyName: claims.family_name ?? null,
          email: claims.email ?? null,
          emailVerified: claims.email_verified ?? false,
          picture: claims.picture ?? null,
          credential: response.credential,
        }
        setGoogleUser(user)
        return user
      } catch (err) {
        const e = err instanceof Error ? err : new Error(String(err))
        setError(e)
        throw e
      } finally {
        setIsLoading(false)
      }
    },
    [setGoogleUser, setIsLoading, setError]
  )

  return {
    googleUser,
    isLoading,
    error,
    handleCredentialResponse,
    signOut,
  }
}

/** Options for useGoogleOneTap */
export interface UseGoogleOneTapOptions {
  /**
   * Called when One Tap sign-in succeeds.
   */
  onSuccess: (user: GoogleUser, raw: GoogleCredentialResponse) => void
  /**
   * Called when One Tap sign-in fails.
   */
  onError?: () => void
  /**
   * Whether to automatically sign in the user without a prompt.
   * @default false
   */
  autoSelect?: boolean
  /**
   * Cancel One Tap if the user clicks outside the prompt.
   * @default false
   */
  cancelOnTapOutside?: boolean
}

/**
 * Activates the Google One Tap prompt.
 * The user sees a floating overlay prompting them to sign in.
 *
 * Must be used inside <AuthProvider> with a valid googleClientId.
 *
 * @example
 * ```tsx
 * useGoogleOneTap({
 *   onSuccess: (user) => console.log(user),
 * })
 * ```
 */
export function useGoogleOneTap({
  onSuccess,
  onError,
  autoSelect = false,
  cancelOnTapOutside = false,
}: UseGoogleOneTapOptions): void {
  const { handleCredentialResponse } = useGoogleAuth()

  useGoogleOneTapLogin({
    onSuccess: (response) => {
      const user = handleCredentialResponse(response as GoogleCredentialResponse)
      onSuccess(user, response as GoogleCredentialResponse)
    },
    onError,
    auto_select: autoSelect,
    cancel_on_tap_outside: cancelOnTapOutside,
  })
}
