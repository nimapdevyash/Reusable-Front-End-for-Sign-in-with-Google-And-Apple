// Provider
export { AuthProvider } from './context/AuthProvider'
export type { AuthProviderProps } from './context/AuthProvider'

// Components
export { GoogleSignInButton } from './components/GoogleSignInButton'
export { AppleSignInButton } from './components/AppleSignInButton'
export { SocialAuthButtons } from './components/SocialAuthButtons'

// Hooks
export { useGoogleAuth, useGoogleOneTap } from './hooks/useGoogleAuth'
export type { UseGoogleAuthReturn, UseGoogleOneTapOptions } from './hooks/useGoogleAuth'

export { useAppleAuth, useAppleSignInTrigger } from './hooks/useAppleAuth'
export type { UseAppleAuthReturn, UseAppleAuthReturn as UseAppleSignInReturn, AppleSignInConfig } from './hooks/useAppleAuth'

// Convenience hook — access both auth states from any component inside AuthProvider
export { useAuthContext as useAuth } from './context/AuthContext'

// Types
export type {
  GoogleUser,
  GoogleCredentialResponse,
  GoogleSignInButtonProps,
  AppleUser,
  AppleSignInError,
  AppleSignInSuccessResponse,
  AppleSignInButtonProps,
  AuthState,
  AuthProvider as AuthProviderType,
  SocialAuthButtonsProps,
} from './types/auth'

// Utilities (advanced use)
export { decodeJwtPayload } from './utils/decodeJwt'
export type { GoogleJwtClaims, AppleJwtClaims } from './utils/decodeJwt'
export { loadAppleSDK, isAppleSDKLoaded } from './utils/appleScriptLoader'
