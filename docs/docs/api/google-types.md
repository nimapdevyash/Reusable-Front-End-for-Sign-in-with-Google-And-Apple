---
id: google-types
title: Google Types Reference
---

# Google Types Reference

## `GoogleUser`

The decoded and normalised user object returned from a Google sign-in.

```ts
interface GoogleUser {
  /** Unique Google user ID. Stable across sign-ins. Use as primary key. */
  id: string
  /** Full display name, e.g. "Jane Smith" */
  name: string | null
  /** Given / first name */
  givenName: string | null
  /** Family / last name */
  familyName: string | null
  /** Verified email address */
  email: string | null
  /** Always true for Google accounts */
  emailVerified: boolean
  /** URL of the Google profile picture */
  picture: string | null
  /** Raw JWT credential. Send to your server for verification. */
  credential: string
}
```

## `GoogleCredentialResponse`

The raw response from the Google Identity Services SDK.

```ts
interface GoogleCredentialResponse {
  /** JWT identity token */
  credential: string
  /** The Client ID used for this sign-in */
  clientId: string
  /**
   * How the credential was selected:
   * - 'auto': automatic sign-in
   * - 'user': user tapped the One Tap prompt
   * - 'btn': user clicked the button
   */
  select_by: 'auto' | 'user' | 'user_1tap' | 'user_2tap' | 'btn' | 'btn_confirm' | 'btn_add_session' | 'btn_confirm_add_session'
}
```

## `GoogleJwtClaims`

The claims inside the Google identity token (JWT payload). Exposed for advanced use — you normally use `GoogleUser` instead.

```ts
interface GoogleJwtClaims {
  iss: string          // Issuer: "https://accounts.google.com"
  nbf: number          // Not before (Unix timestamp)
  aud: string          // Audience: your Client ID
  sub: string          // Subject: stable unique user ID
  hd?: string          // Hosted domain (G Suite)
  email: string
  email_verified: boolean
  azp: string          // Authorized party
  name: string
  picture: string
  given_name: string
  family_name: string
  iat: number          // Issued at (Unix timestamp)
  exp: number          // Expires at (Unix timestamp)
  jti: string          // JWT ID (unique per token)
}
```

## `GoogleSignInButtonProps`

All props accepted by `<GoogleSignInButton>`. See the [component docs →](/docs/components/google-sign-in-button) for usage.

```ts
interface GoogleSignInButtonProps {
  clientId: string
  onSuccess: (user: GoogleUser, raw: GoogleCredentialResponse) => void
  onError?: () => void
  text?: 'signin_with' | 'signup_with' | 'continue_with' | 'signin'
  theme?: 'outline' | 'filled_blue' | 'filled_black'
  size?: 'large' | 'medium' | 'small'
  shape?: 'rectangular' | 'pill' | 'circle' | 'square'
  width?: number
  locale?: string
  useOneTap?: boolean
  className?: string
  style?: React.CSSProperties
}
```
