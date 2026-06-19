import type { GoogleSignInButtonProps } from '../../types/google';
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
export declare function GoogleSignInButton({ clientId: _clientId, // consumed by parent AuthProvider, kept in props for co-location
onSuccess, onError, text, theme, size, shape, width, locale, useOneTap, className, style, }: GoogleSignInButtonProps): import("react").JSX.Element;
