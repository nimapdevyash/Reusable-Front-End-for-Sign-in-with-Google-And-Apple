import { useCallback } from 'react'
import { GoogleLogin } from '@react-oauth/google'
import { useGoogleAuth } from '../../hooks/useGoogleAuth'
import type { GoogleSignInButtonProps } from '../../types/google'
import type { GoogleCredentialResponse } from '../../types/google'

/**
 * A Google Sign-In button powered by Google Identity Services.
 *
 * Renders the official Google-branded button. The button appearance is
 * controlled by Google's SDK — use `theme`, `size`, `shape`, and `width`
 * to customise it within Google's guidelines.
 *
 * Must be rendered inside <AuthProvider> with a valid `googleClientId`.
 *
 * @example
 * ```tsx
 * <GoogleSignInButton
 *   clientId="YOUR_CLIENT_ID"
 *   onSuccess={(user) => console.log(user.email)}
 * />
 * ```
 */
export function GoogleSignInButton({
  clientId: _clientId, // consumed by parent AuthProvider, kept in props for co-location
  onSuccess,
  onError,
  text = 'signin_with',
  theme = 'outline',
  size = 'large',
  shape = 'rectangular',
  width,
  locale,
  useOneTap = false,
  className,
  style,
}: GoogleSignInButtonProps) {
  const { handleCredentialResponse } = useGoogleAuth()

  const handleSuccess = useCallback(
    (response: GoogleCredentialResponse) => {
      if (!response.credential) return
      const user = handleCredentialResponse(response)
      onSuccess(user, response)
    },
    [handleCredentialResponse, onSuccess]
  )

  return (
    <div className={className} style={style}>
      <GoogleLogin
        onSuccess={handleSuccess as Parameters<typeof GoogleLogin>[0]['onSuccess']}
        onError={onError}
        text={text}
        theme={theme}
        size={size}
        shape={shape}
        width={width}
        locale={locale}
        useOneTap={useOneTap}
        auto_select={false}
      />
    </div>
  )
}
