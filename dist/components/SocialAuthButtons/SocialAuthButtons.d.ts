import React from 'react';
import type { SocialAuthButtonsProps } from '../../types/auth';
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
export declare function SocialAuthButtons({ googleClientId, appleClientId, appleRedirectURI, onSuccess, onError, layout, gap, googleButtonProps, appleButtonProps, className, style, }: SocialAuthButtonsProps): React.JSX.Element;
