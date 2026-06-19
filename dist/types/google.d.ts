export interface GoogleCredentialResponse {
    /** JWT identity token issued by Google */
    credential: string;
    /** The client ID associated with this sign-in */
    clientId: string;
    /** How the credential was selected */
    select_by: 'auto' | 'user' | 'user_1tap' | 'user_2tap' | 'btn' | 'btn_confirm' | 'btn_add_session' | 'btn_confirm_add_session';
}
export interface GoogleUser {
    /** Unique Google user ID (sub claim from JWT) */
    id: string;
    /** Full display name */
    name: string | null;
    /** Given / first name */
    givenName: string | null;
    /** Family / last name */
    familyName: string | null;
    /** Email address */
    email: string | null;
    /** Whether the email has been verified by Google */
    emailVerified: boolean;
    /** URL of the user's profile picture */
    picture: string | null;
    /** Raw JWT credential string */
    credential: string;
}
/** Props for the GoogleSignInButton component */
export interface GoogleSignInButtonProps {
    /**
     * Your Google OAuth 2.0 Client ID.
     * Obtain one from https://console.cloud.google.com/
     */
    clientId: string;
    /**
     * Called with a decoded GoogleUser on successful sign-in.
     */
    onSuccess: (user: GoogleUser, rawResponse: GoogleCredentialResponse) => void;
    /**
     * Called when sign-in fails or is cancelled.
     */
    onError?: () => void;
    /**
     * Text displayed inside the button.
     * @default 'signin_with'
     */
    text?: 'signin_with' | 'signup_with' | 'continue_with' | 'signin';
    /**
     * Visual theme of the button.
     * @default 'outline'
     */
    theme?: 'outline' | 'filled_blue' | 'filled_black';
    /**
     * Button size.
     * @default 'large'
     */
    size?: 'large' | 'medium' | 'small';
    /**
     * Button shape.
     * @default 'rectangular'
     */
    shape?: 'rectangular' | 'pill' | 'circle' | 'square';
    /**
     * Button width in pixels (200–400).
     */
    width?: number;
    /**
     * BCP 47 locale string, e.g. 'en', 'fr', 'de'.
     */
    locale?: string;
    /**
     * Enable Google One Tap prompt in addition to the button.
     * @default false
     */
    useOneTap?: boolean;
    /**
     * Additional CSS class names applied to the wrapper div.
     */
    className?: string;
    /**
     * Inline styles applied to the wrapper div.
     */
    style?: React.CSSProperties;
}
