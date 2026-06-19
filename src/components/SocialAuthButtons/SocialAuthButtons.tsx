import React from 'react'
import { GoogleSignInButton } from '../GoogleSignInButton'
import { AppleSignInButton } from '../AppleSignInButton'
import type { SocialAuthButtonsProps } from '../../types/auth'
import type { GoogleUser, GoogleCredentialResponse } from '../../types/google'
import type { AppleUser, AppleSignInSuccessResponse, AppleSignInError } from '../../types/apple'

/**
 * A convenience component that renders both Google and Apple sign-in buttons
 * in a single layout-managed container.
 *
 * Use this when you want both buttons with minimal wiring. For more control,
 * use GoogleSignInButton and AppleSignInButton individually.
 *
 * Must be rendered inside <AuthProvider>.
 *
 * @example
 * ```tsx
 * <SocialAuthButtons
 *   googleClientId="YOUR_GOOGLE_CLIENT_ID"
 *   appleClientId="com.example.app"
 *   appleRedirectURI="https://example.com/auth/apple"
 *   onSuccess={(provider, user) => {
 *     console.log(`Signed in via ${provider}:`, user)
 *   }}
 * />
 * ```
 */
export function SocialAuthButtons({
  googleClientId,
  appleClientId,
  appleRedirectURI,
  onSuccess,
  onError,
  layout = 'vertical',
  gap = 12,
  googleButtonProps,
  appleButtonProps,
  className,
  style,
}: SocialAuthButtonsProps) {
  const handleGoogleSuccess = (user: GoogleUser, _raw: GoogleCredentialResponse) => {
    onSuccess('google', user)
  }

  const handleGoogleError = () => {
    if (onError) onError('google')
  }

  const handleAppleSuccess = (user: AppleUser, _raw: AppleSignInSuccessResponse) => {
    onSuccess('apple', user)
  }

  const handleAppleError = (err: AppleSignInError) => {
    if (onError) onError('apple', new Error(err.error))
  }

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: layout === 'vertical' ? 'column' : 'row',
    alignItems: layout === 'vertical' ? 'flex-start' : 'center',
    gap: `${gap}px`,
    ...style,
  }

  return (
    <div className={className} style={containerStyle}>
      <GoogleSignInButton
        clientId={googleClientId}
        onSuccess={handleGoogleSuccess}
        onError={handleGoogleError}
        {...googleButtonProps}
      />
      <AppleSignInButton
        clientId={appleClientId}
        redirectURI={appleRedirectURI}
        onSuccess={handleAppleSuccess}
        onError={handleAppleError}
        {...appleButtonProps}
      />
    </div>
  )
}
