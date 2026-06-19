/**
 * Decodes the payload of a JWT without verifying its signature.
 *
 * SECURITY NOTE: This is CLIENT-SIDE ONLY and for reading display data.
 * Always verify the token signature on your server before trusting any claims.
 */
export function decodeJwtPayload<T = Record<string, unknown>>(token: string): T {
  const parts = token.split('.')
  if (parts.length !== 3) {
    throw new Error('Invalid JWT format: expected 3 parts separated by dots')
  }

  const payload = parts[1]
  // Base64url → base64 → decode
  const base64 = payload.replace(/-/g, '+').replace(/_/g, '/')
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=')

  try {
    const jsonString = atob(padded)
    return JSON.parse(jsonString) as T
  } catch {
    throw new Error('Failed to decode JWT payload: invalid base64 or JSON')
  }
}

/** Claims present in a Google Identity Services identity token */
export interface GoogleJwtClaims {
  iss: string
  nbf: number
  aud: string
  sub: string
  hd?: string
  email: string
  email_verified: boolean
  azp: string
  name: string
  picture: string
  given_name: string
  family_name: string
  iat: number
  exp: number
  jti: string
}

/** Claims present in an Apple identity token */
export interface AppleJwtClaims {
  iss: string
  aud: string
  exp: number
  iat: number
  sub: string
  nonce?: string
  nonce_supported: boolean
  email?: string
  email_verified?: boolean | string
  is_private_email?: boolean | string
  real_user_status?: number
  transfer_sub?: string
}
