import { useState, useCallback, useEffect } from 'react'
import { useAuthContext } from '../context/AuthContext'
import { loadAppleSDK } from '../utils/appleScriptLoader'
import { decodeJwtPayload, type AppleJwtClaims } from '../utils/decodeJwt'
import type { AppleUser, AppleSignInSuccessResponse, AppleSignInError } from '../types/apple'

export interface UseAppleAuthReturn {
  /** The currently signed-in Apple user, or null */
  appleUser: AppleUser | null
  /** True while the Apple SDK is loading or a sign-in is in progress */
  isLoading: boolean
  /** Last error from an Apple operation, or null */
  error: Error | null
  /** True once the Apple SDK has loaded successfully */
  isSDKReady: boolean
  /**
   * Process an Apple sign-in success response.
   * Decodes the identity token and updates context state.
   */
  handleSuccess: (response: AppleSignInSuccessResponse) => AppleUser
  /** Clear the Apple user from state */
  signOut: () => void
}

/**
 * Hook for managing Apple authentication state.
 *
 * Must be used inside <AuthProvider>.
 * Automatically loads the Apple JS SDK on mount.
 *
 * @example
 * ```tsx
 * const { appleUser, isSDKReady, signOut } = useAppleAuth()
 * ```
 */
export function useAppleAuth(): UseAppleAuthReturn {
  const { appleUser, isLoading, error, setAppleUser, setIsLoading, setError, signOut } =
    useAuthContext()

  const [isSDKReady, setIsSDKReady] = useState(false)

  useEffect(() => {
    // Use local state for SDK loading — it's not a user-visible "auth in progress" event
    // and must not overwrite Google's isLoading state.
    loadAppleSDK()
      .then(() => setIsSDKReady(true))
      .catch((err: unknown) => {
        setError(err instanceof Error ? err : new Error(String(err)))
      })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleSuccess = useCallback(
    (response: AppleSignInSuccessResponse): AppleUser => {
      setIsLoading(true)
      setError(null)
      try {
        const claims = decodeJwtPayload<AppleJwtClaims>(response.authorization.id_token)

        const isPrivateEmail =
          claims.is_private_email === true ||
          claims.is_private_email === 'true'

        const user: AppleUser = {
          id: claims.sub,
          email: response.user?.email ?? claims.email ?? null,
          firstName: response.user?.name?.firstName ?? null,
          lastName: response.user?.name?.lastName ?? null,
          identityToken: response.authorization.id_token,
          authorizationCode: response.authorization.code,
          isPrivateEmail,
        }
        setAppleUser(user)
        return user
      } catch (err) {
        const e = err instanceof Error ? err : new Error(String(err))
        setError(e)
        throw e
      } finally {
        setIsLoading(false)
      }
    },
    [setAppleUser, setIsLoading, setError]
  )

  return {
    appleUser,
    isLoading,
    error,
    isSDKReady,
    handleSuccess,
    signOut,
  }
}

export interface AppleSignInConfig {
  clientId: string
  redirectURI: string
  scope?: string
  responseType?: string
  responseMode?: string
  state?: string
  nonce?: string
}

/**
 * Programmatically trigger Apple Sign-In without rendering the SDK button.
 * Useful when you want a fully custom button that calls Apple auth on click.
 *
 * @example
 * ```tsx
 * const triggerAppleSignIn = useAppleSignInTrigger(config)
 * <button onClick={triggerAppleSignIn}>Sign in with Apple</button>
 * ```
 */
export function useAppleSignInTrigger(
  config: AppleSignInConfig,
  onSuccess: (user: AppleUser, raw: AppleSignInSuccessResponse) => void,
  onError?: (error: AppleSignInError) => void
) {
  const { handleSuccess, isSDKReady } = useAppleAuth()

  return useCallback(async () => {
    if (!isSDKReady || !window.AppleID) {
      throw new Error('Apple SDK is not ready yet. Wait for isSDKReady to be true.')
    }

    window.AppleID.auth.init({
      clientId: config.clientId,
      scope: config.scope ?? 'name email',
      redirectURI: config.redirectURI,
      responseType: config.responseType ?? 'code',
      responseMode: config.responseMode ?? 'query',
      state: config.state,
      nonce: config.nonce,
      usePopup: true,
    })

    try {
      const response = await window.AppleID.auth.signIn()
      const user = handleSuccess(response as AppleSignInSuccessResponse)
      onSuccess(user, response as AppleSignInSuccessResponse)
    } catch (err) {
      const appleError = err as AppleSignInError
      if (onError) onError(appleError)
    }
  }, [isSDKReady, config, handleSuccess, onSuccess, onError])
}
