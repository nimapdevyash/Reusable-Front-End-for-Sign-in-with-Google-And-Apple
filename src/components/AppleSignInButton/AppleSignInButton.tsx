import { useEffect, useRef, useCallback } from 'react'
import { useAppleAuth } from '../../hooks/useAppleAuth'
import { loadAppleSDK } from '../../utils/appleScriptLoader'
import type { AppleSignInButtonProps } from '../../types/apple'
import type { AppleSignInSuccessResponse, AppleSignInError } from '../../types/apple'

// The Apple SDK renders into the element with this specific ID.
// Apple's JS SDK only supports one sign-in button per page — do not render
// more than one <AppleSignInButton> at a time.
const APPLE_BUTTON_ID = 'appleid-signin'

/**
 * An Apple Sign-In button that renders the official Apple-branded button
 * via the Apple JS SDK.
 *
 * IMPORTANT: Apple Sign-In requires:
 * 1. An Apple Developer account
 * 2. A registered Services ID (clientId)
 * 3. A registered return URL (redirectURI)
 * 4. The page served over HTTPS (localhost is exempt for development)
 *
 * Must be rendered inside <AuthProvider>.
 *
 * @example
 * ```tsx
 * <AppleSignInButton
 *   clientId="com.example.app"
 *   redirectURI="https://example.com/auth/apple/callback"
 *   onSuccess={(user) => console.log(user.email)}
 * />
 * ```
 */
export function AppleSignInButton({
  clientId,
  redirectURI,
  onSuccess,
  onError,
  scope = 'name email',
  responseType = 'code',
  responseMode = 'query',
  type = 'sign-in',
  color = 'black',
  border = false,
  borderRadius = 15,
  width = 200,
  height = 44,
  className,
  style,
}: AppleSignInButtonProps) {
  const buttonRef = useRef<HTMLDivElement>(null)
  const { handleSuccess } = useAppleAuth()

  const handleAppleResponse = useCallback(
    (event: Event) => {
      const customEvent = event as CustomEvent<AppleSignInSuccessResponse>
      const user = handleSuccess(customEvent.detail)
      onSuccess(user, customEvent.detail)
    },
    [handleSuccess, onSuccess]
  )

  const handleAppleError = useCallback(
    (event: Event) => {
      const customEvent = event as CustomEvent<AppleSignInError>
      if (onError) onError(customEvent.detail)
    },
    [onError]
  )

  useEffect(() => {
    let mounted = true

    loadAppleSDK()
      .then(() => {
        if (!mounted || !buttonRef.current) return
        if (!window.AppleID) return

        window.AppleID.auth.init({
          clientId,
          scope,
          redirectURI,
          responseType,
          responseMode,
          usePopup: true,
        })
      })
      .catch((err: unknown) => {
        if (onError) {
          onError({ error: String(err) })
        }
      })

    return () => {
      mounted = false
    }
  }, [clientId, scope, redirectURI, responseType, responseMode, onError])

  useEffect(() => {
    document.addEventListener('AppleIDSignInOnSuccess', handleAppleResponse)
    document.addEventListener('AppleIDSignInOnFailure', handleAppleError)

    return () => {
      document.removeEventListener('AppleIDSignInOnSuccess', handleAppleResponse)
      document.removeEventListener('AppleIDSignInOnFailure', handleAppleError)
    }
  }, [handleAppleResponse, handleAppleError])

  return (
    <div className={className} style={style}>
      <div
        ref={buttonRef}
        id={APPLE_BUTTON_ID}
        data-color={color}
        data-border={String(border)}
        data-border-radius={String(borderRadius)}
        data-width={String(width)}
        data-height={String(height)}
        data-type={type}
        style={{
          width: `${width}px`,
          height: `${height}px`,
          borderRadius: `${borderRadius}px`,
        }}
      />
    </div>
  )
}
