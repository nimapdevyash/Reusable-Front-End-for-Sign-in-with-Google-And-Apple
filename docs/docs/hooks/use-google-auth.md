---
id: use-google-auth
title: useGoogleAuth
---

# `useGoogleAuth()`

Provides access to the current Google authentication state and a helper to process credential responses.

Must be called inside a component that is a descendant of `<AuthProvider>`.

## Import

```tsx
import { useGoogleAuth } from '@social-auth/react'
```

## Usage

```tsx
function ProfileCard() {
  const { googleUser, isLoading, error, signOut } = useGoogleAuth()

  if (isLoading) return <p>Signing in...</p>
  if (error) return <p>Error: {error.message}</p>
  if (!googleUser) return <p>Not signed in</p>

  return (
    <div>
      <img src={googleUser.picture ?? ''} alt="" />
      <p>{googleUser.name}</p>
      <p>{googleUser.email}</p>
      <button onClick={signOut}>Sign out</button>
    </div>
  )
}
```

## Return value

```ts
interface UseGoogleAuthReturn {
  googleUser: GoogleUser | null
  isLoading: boolean
  error: Error | null
  handleCredentialResponse: (response: GoogleCredentialResponse) => GoogleUser
  signOut: () => void
}
```

### `googleUser`
The currently signed-in Google user, or `null` if not signed in via Google.

### `isLoading`
`true` while a sign-in operation is being processed (JWT decoding). This resolves quickly — the main latency is in the Google button interaction itself.

### `error`
The last error from a sign-in attempt. Reset to `null` at the start of each new sign-in.

### `handleCredentialResponse(response)`
Processes a raw `GoogleCredentialResponse` (from `@react-oauth/google`). Decodes the JWT, updates context state, and returns the decoded `GoogleUser`. Throws if the JWT is malformed.

You normally don't call this directly — `<GoogleSignInButton>` calls it internally. Use it when you're building a custom Google sign-in flow.

```tsx
import { useGoogleLogin } from '@react-oauth/google'
import { useGoogleAuth } from '@social-auth/react'

function CustomGoogleButton() {
  const { handleCredentialResponse } = useGoogleAuth()

  const login = useGoogleLogin({
    onSuccess: (response) => {
      // Note: this is a token response, not a credential response
      // For full profile data, use the implicit flow or fetch userinfo
    },
  })

  return <button onClick={() => login()}>Custom Google Button</button>
}
```

### `signOut()`
Clears `googleUser` (and `appleUser`) from context. Also resets `error` to `null`.

## Error cases

| Situation | `error` value |
|---|---|
| Malformed JWT in credential | `Error('Invalid JWT format...')` |
| JWT payload is not valid JSON | `Error('Failed to decode JWT...')` |
| Called outside `<AuthProvider>` | Throws immediately with a descriptive message |

## TypeScript

```ts
import type { GoogleUser, UseGoogleAuthReturn } from '@social-auth/react'

const { googleUser }: UseGoogleAuthReturn = useGoogleAuth()
// googleUser is GoogleUser | null
```
