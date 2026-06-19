import React from 'react';
export interface AuthProviderProps {
    /**
     * Your Google OAuth 2.0 Client ID.
     * Omit (or pass an empty string) if you only use Apple Sign-In.
     * Obtain one at https://console.cloud.google.com/
     */
    googleClientId?: string;
    /** React children */
    children: React.ReactNode;
}
/**
 * Top-level provider that must wrap any component using Google or Apple sign-in.
 *
 * @example
 * ```tsx
 * <AuthProvider googleClientId="YOUR_GOOGLE_CLIENT_ID">
 *   <App />
 * </AuthProvider>
 * ```
 */
export declare function AuthProvider({ googleClientId, children }: AuthProviderProps): React.JSX.Element;
