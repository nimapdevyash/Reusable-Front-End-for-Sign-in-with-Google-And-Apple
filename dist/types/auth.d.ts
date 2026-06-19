import type { GoogleUser, GoogleSignInButtonProps } from './google';
import type { AppleUser, AppleSignInButtonProps } from './apple';
export type { GoogleUser, GoogleCredentialResponse, GoogleSignInButtonProps } from './google';
export type { AppleUser, AppleSignInError, AppleSignInSuccessResponse, AppleSignInButtonProps } from './apple';
export type AuthProvider = 'google' | 'apple';
export interface AuthState {
    /** Currently signed-in Google user, or null if not signed in via Google */
    googleUser: GoogleUser | null;
    /** Currently signed-in Apple user, or null if not signed in via Apple */
    appleUser: AppleUser | null;
    /** True while any auth operation is in progress */
    isLoading: boolean;
    /** Last error from any auth operation, or null */
    error: Error | null;
    /** Which provider is currently active, or null if signed out */
    activeProvider: AuthProvider | null;
    /** Sign out the currently active user */
    signOut: () => void;
    /** Set the Google user (called internally by useGoogleAuth) */
    setGoogleUser: (user: GoogleUser | null) => void;
    /** Set the Apple user (called internally by useAppleAuth) */
    setAppleUser: (user: AppleUser | null) => void;
    /** Set the loading state */
    setIsLoading: (loading: boolean) => void;
    /** Set the error state */
    setError: (error: Error | null) => void;
}
/** Props for the SocialAuthButtons combined component */
export interface SocialAuthButtonsProps {
    /** Your Google OAuth 2.0 Client ID. */
    googleClientId: string;
    /** Your Apple Services ID. */
    appleClientId: string;
    /** The URI Apple will redirect back to after sign-in. */
    appleRedirectURI: string;
    /** Called when either Google or Apple sign-in succeeds. */
    onSuccess: (provider: AuthProvider, user: GoogleUser | AppleUser) => void;
    /** Called when either sign-in fails. */
    onError?: (provider: AuthProvider, error?: Error) => void;
    /**
     * Layout of the two buttons.
     * @default 'vertical'
     */
    layout?: 'vertical' | 'horizontal';
    /**
     * Gap between the two buttons in pixels.
     * @default 12
     */
    gap?: number;
    /**
     * Pass-through props for the Google button (theme, size, shape, width, locale, useOneTap…).
     * Omit `clientId`, `onSuccess`, and `onError` — those are wired automatically.
     */
    googleButtonProps?: Omit<GoogleSignInButtonProps, 'clientId' | 'onSuccess' | 'onError'>;
    /**
     * Pass-through props for the Apple button (scope, color, width, height, borderRadius…).
     * Omit `clientId`, `redirectURI`, `onSuccess`, and `onError` — those are wired automatically.
     */
    appleButtonProps?: Omit<AppleSignInButtonProps, 'clientId' | 'redirectURI' | 'onSuccess' | 'onError'>;
    /** Additional CSS class names applied to the container div. */
    className?: string;
    /** Inline styles applied to the container div. */
    style?: React.CSSProperties;
}
