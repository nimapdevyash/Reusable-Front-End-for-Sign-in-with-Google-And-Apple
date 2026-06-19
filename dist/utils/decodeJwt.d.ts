/**
 * Decodes the payload of a JWT without verifying its signature.
 *
 * SECURITY NOTE: This is CLIENT-SIDE ONLY and for reading display data.
 * Always verify the token signature on your server before trusting any claims.
 */
export declare function decodeJwtPayload<T = Record<string, unknown>>(token: string): T;
/** Claims present in a Google Identity Services identity token */
export interface GoogleJwtClaims {
    iss: string;
    nbf: number;
    aud: string;
    sub: string;
    hd?: string;
    email: string;
    email_verified: boolean;
    azp: string;
    name: string;
    picture: string;
    given_name: string;
    family_name: string;
    iat: number;
    exp: number;
    jti: string;
}
/** Claims present in an Apple identity token */
export interface AppleJwtClaims {
    iss: string;
    aud: string;
    exp: number;
    iat: number;
    sub: string;
    nonce?: string;
    nonce_supported: boolean;
    email?: string;
    email_verified?: boolean | string;
    is_private_email?: boolean | string;
    real_user_status?: number;
    transfer_sub?: string;
}
