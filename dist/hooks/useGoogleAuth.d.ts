import type { GoogleUser, GoogleCredentialResponse } from '../types/google';
export interface UseGoogleAuthReturn {
    /** The currently signed-in Google user, or null */
    googleUser: GoogleUser | null;
    /** True while a Google sign-in operation is in progress */
    isLoading: boolean;
    /** Last error from a Google sign-in attempt, or null */
    error: Error | null;
    /**
     * Process a Google credential response (from GoogleSignInButton or One Tap).
     * Decodes the JWT and updates context state.
     */
    handleCredentialResponse: (response: GoogleCredentialResponse) => GoogleUser;
    /** Clear the Google user from state */
    signOut: () => void;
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
export declare function useGoogleAuth(): UseGoogleAuthReturn;
/** Options for useGoogleOneTap */
export interface UseGoogleOneTapOptions {
    /**
     * Called when One Tap sign-in succeeds.
     */
    onSuccess: (user: GoogleUser, raw: GoogleCredentialResponse) => void;
    /**
     * Called when One Tap sign-in fails.
     */
    onError?: () => void;
    /**
     * Whether to automatically sign in the user without a prompt.
     * @default false
     */
    autoSelect?: boolean;
    /**
     * Cancel One Tap if the user clicks outside the prompt.
     * @default false
     */
    cancelOnTapOutside?: boolean;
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
export declare function useGoogleOneTap({ onSuccess, onError, autoSelect, cancelOnTapOutside, }: UseGoogleOneTapOptions): void;
