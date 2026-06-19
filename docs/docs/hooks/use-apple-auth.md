---
id: use-apple-auth
title: useAppleAuth
---

# `useAppleAuth()`

Provides access to the current Apple authentication state and helpers. Also loads the Apple JS SDK on first call.

Must be called inside a component that is a descendant of `<AuthProvider>`.

## Import

```tsx
import { useAppleAuth } from '@social-auth/react'
```

## Usage

```tsx
function ProfileCard() {
  const { appleUser, isSDKReady, isLoading, error, signOut } = useAppleAuth()

  if (isLoading) return <p>Loading Apple Sign-In...</p>
  if (error) return <p>Error: {error.message}</p>
  if (!appleUser) return <p>Not signed in with Apple</p>

  return (
    <div>
      <p>{appleUser.firstName} {appleUser.lastName}</p>
      <p>{appleUser.email ?? 'Email hidden (private relay)'}</p>
      <button onClick={signOut}>Sign out</button>
    </div>
  )
}
```

## Return value

```ts
interface UseAppleAuthReturn {
  appleUser: AppleUser | null
  isLoading: boolean
  error: Error | null
  isSDKReady: boolean
  handleSuccess: (response: AppleSignInSuccessResponse) => AppleUser
  signOut: () => void
}
```

### `appleUser`
The currently signed-in Apple user, or `null` if not signed in via Apple.

### `isLoading`
`true` while the Apple SDK script is being fetched, or while a sign-in response is being processed.

### `error`
The last error. This can be an SDK load failure (network error) or a JWT decoding failure.

### `isSDKReady`
`true` once the Apple JS SDK has loaded and `window.AppleID` is available. The `<AppleSignInButton>` will render but the button will not be interactive until this is `true`.

### `handleSuccess(response)`
Processes a raw `AppleSignInSuccessResponse`. Decodes the identity token JWT, constructs an `AppleUser`, updates context, and returns the user. You normally don't call this directly — `<AppleSignInButton>` calls it via the `AppleIDSignInOnSuccess` DOM event.

### `signOut()`
Clears `appleUser` (and `googleUser`) from context.

## Apple-specific notes

**`email` and `firstName`/`lastName` may be `null`** after the first sign-in. Apple only sends user info on initial authorization. Your app must persist these immediately.

**`isPrivateEmail`** is `true` when the user chose "Hide My Email" — the email will be a relay address like `abc123@privaterelay.appleid.com`. Your email infrastructure must support sending to these addresses.

## SDK lifecycle

`useAppleAuth()` calls `loadAppleSDK()` on mount. The SDK loader is a singleton — the script tag is only inserted once regardless of how many times `useAppleAuth()` is called.

```tsx
// Safe: both hooks share the same SDK instance
function App() {
  const { isSDKReady } = useAppleAuth() // loads SDK once
  return (
    <>
      <AppleSignInButton ... />  {/* also calls useAppleAuth internally */}
    </>
  )
}
```

## TypeScript

```ts
import type { AppleUser, UseAppleAuthReturn } from '@social-auth/react'

const { appleUser }: UseAppleAuthReturn = useAppleAuth()
```
