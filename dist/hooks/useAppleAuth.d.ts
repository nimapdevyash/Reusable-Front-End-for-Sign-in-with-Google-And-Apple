import type { AppleUser, AppleSignInSuccessResponse, AppleSignInError } from '../types/apple';
export interface UseAppleAuthReturn {
    /** The currently signed-in Apple user, or null */
    appleUser: AppleUser | null;
    /** True while the Apple SDK is loading or a sign-in is in progress */
    isLoading: boolean;
    /** Last error from an Apple operation, or null */
    error: Error | null;
    /** True once the Apple SDK has loaded successfully */
    isSDKReady: boolean;
    /**
     * Process an Apple sign-in success response.
     * Decodes the identity token and updates context state.
     */
    handleSuccess: (response: AppleSignInSuccessResponse) => AppleUser;
    /** Clear the Apple user from state */
    signOut: () => void;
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
export declare function useAppleAuth(): UseAppleAuthReturn;
export interface AppleSignInConfig {
    clientId: string;
    redirectURI: string;
    scope?: string;
    responseType?: string;
    responseMode?: string;
    state?: string;
    nonce?: string;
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
export declare function useAppleSignInTrigger(config: AppleSignInConfig, onSuccess: (user: AppleUser, raw: AppleSignInSuccessResponse) => void, onError?: (error: AppleSignInError) => void): () => Promise<void>;
