---
id: apple-types
title: Apple Types Reference
---

# Apple Types Reference

## `AppleUser`

The decoded and normalised user object from an Apple sign-in.

```ts
interface AppleUser {
  /** Stable Apple user ID (sub claim). Use as primary key. */
  id: string
  /**
   * Email address.
   * ⚠️ Only present on the FIRST sign-in. Null on subsequent sign-ins.
   * May be a private relay address (abc@privaterelay.appleid.com).
   */
  email: string | null
  /**
   * First name.
   * ⚠️ Only present on the FIRST sign-in.
   */
  firstName: string | null
  /**
   * Last name.
   * ⚠️ Only present on the FIRST sign-in.
   */
  lastName: string | null
  /** JWT identity token. Send to your server for verification. */
  identityToken: string
  /** Auth code for server-side token exchange. */
  authorizationCode: string
  /**
   * True when the user chose "Hide My Email".
   * The email will be a relay address — configure your mail infrastructure
   * to support Apple's private email relay.
   */
  isPrivateEmail: boolean
}
```

## `AppleSignInSuccessResponse`

The raw response from the Apple Sign-In JS SDK.

```ts
interface AppleSignInSuccessResponse {
  authorization: {
    code: string          // Authorization code
    id_token: string      // JWT identity token
    state?: string        // Your state parameter, if provided
  }
  user?: {
    email: string         // Only on first sign-in
    name?: {
      firstName?: string  // Only on first sign-in
      lastName?: string   // Only on first sign-in
    }
  }
}
```

## `AppleSignInError`

```ts
interface AppleSignInError {
  error: string   // e.g. "popup_closed_by_user", "user_cancelled_authorize"
}
```

## `AppleJwtClaims`

The claims inside the Apple identity token (JWT payload). Exposed for advanced use.

```ts
interface AppleJwtClaims {
  iss: string                        // Issuer: "https://appleid.apple.com"
  aud: string                        // Audience: your Services ID
  exp: number
  iat: number
  sub: string                        // Stable unique user ID
  nonce?: string
  nonce_supported: boolean
  email?: string
  email_verified?: boolean | string  // May be the string "true" or "false"
  is_private_email?: boolean | string
  real_user_status?: number          // 0=unsupported, 1=unknown, 2=likelyReal
  transfer_sub?: string
}
```

## `AppleSignInButtonProps`

```ts
interface AppleSignInButtonProps {
  clientId: string
  redirectURI: string
  onSuccess: (user: AppleUser, raw: AppleSignInSuccessResponse) => void
  onError?: (error: AppleSignInError) => void
  scope?: 'name email' | 'email' | 'name'
  responseType?: 'code' | 'id_token' | 'code id_token'
  responseMode?: 'query' | 'fragment' | 'form_post'
  type?: 'sign-in' | 'continue' | 'sign-up'
  color?: 'black' | 'white'
  border?: boolean
  borderRadius?: number
  width?: number
  height?: number
  className?: string
  style?: React.CSSProperties
}
```
