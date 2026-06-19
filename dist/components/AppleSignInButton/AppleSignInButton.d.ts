import type { AppleSignInButtonProps } from '../../types/apple';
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
export declare function AppleSignInButton({ clientId, redirectURI, onSuccess, onError, scope, responseType, responseMode, type, color, border, borderRadius, width, height, className, style, }: AppleSignInButtonProps): import("react").JSX.Element;
