export interface AppleUser {
    /** Unique Apple user ID — stable per app, but changes if user revokes and re-authorizes */
    id: string;
    /** Email address — only provided on the FIRST sign-in; null on subsequent sign-ins */
    email: string | null;
    /** First name — only provided on the FIRST sign-in; null on subsequent sign-ins */
    firstName: string | null;
    /** Last name — only provided on the FIRST sign-in; null on subsequent sign-ins */
    lastName: string | null;
    /** Raw identity token (JWT) for server-side verification */
    identityToken: string;
    /** Authorization code for server-side token exchange */
    authorizationCode: string;
    /** Whether the email is relayed through Apple's private relay */
    isPrivateEmail: boolean;
}
export interface AppleSignInSuccessResponse {
    authorization: {
        code: string;
        id_token: string;
        state?: string;
    };
    user?: {
        email: string;
        name?: {
            firstName?: string;
            lastName?: string;
        };
    };
}
export interface AppleSignInError {
    error: string;
}
/** Props for the AppleSignInButton component */
export interface AppleSignInButtonProps {
    /**
     * Your Apple Services ID (different from your App ID).
     * Configured at https://developer.apple.com/account/resources/identifiers
     */
    clientId: string;
    /**
     * The URI Apple will redirect back to after sign-in.
     * Must be registered in your Apple developer account.
     */
    redirectURI: string;
    /**
     * Called with a decoded AppleUser on successful sign-in.
     */
    onSuccess: (user: AppleUser, rawResponse: AppleSignInSuccessResponse) => void;
    /**
     * Called when sign-in fails or is cancelled.
     */
    onError?: (error: AppleSignInError) => void;
    /**
     * Scopes to request.
     * Apple only surfaces user info on the FIRST sign-in.
     * @default 'name email'
     */
    scope?: 'name email' | 'email' | 'name';
    /**
     * OAuth response type.
     * @default 'code'
     */
    responseType?: 'code' | 'id_token' | 'code id_token';
    /**
     * How the authorization response is returned.
     * @default 'query'
     */
    responseMode?: 'query' | 'fragment' | 'form_post';
    /**
     * Button label type.
     * @default 'sign-in'
     */
    type?: 'sign-in' | 'continue' | 'sign-up';
    /**
     * Button color scheme.
     * @default 'black'
     */
    color?: 'black' | 'white';
    /**
     * Show a border around the white button.
     * @default false
     */
    border?: boolean;
    /**
     * Border radius in pixels (0–50).
     * @default 15
     */
    borderRadius?: number;
    /**
     * Button width in pixels.
     * @default 200
     */
    width?: number;
    /**
     * Button height in pixels.
     * @default 44
     */
    height?: number;
    /**
     * Additional CSS class names applied to the wrapper div.
     */
    className?: string;
    /**
     * Inline styles applied to the wrapper div.
     */
    style?: React.CSSProperties;
}
