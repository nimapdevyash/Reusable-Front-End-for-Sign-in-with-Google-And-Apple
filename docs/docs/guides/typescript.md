---
id: typescript
title: TypeScript Guide
---

# TypeScript Guide

`@social-auth/react` is written in TypeScript and ships its own type declarations. No `@types/*` package needed.

## All exported types

```ts
import type {
  // Google
  GoogleUser,
  GoogleCredentialResponse,
  GoogleSignInButtonProps,

  // Apple
  AppleUser,
  AppleSignInError,
  AppleSignInSuccessResponse,
  AppleSignInButtonProps,

  // Shared / combined
  AuthState,
  AuthProviderType,      // 'google' | 'apple'
  SocialAuthButtonsProps,

  // Hooks
  UseGoogleAuthReturn,
  UseGoogleOneTapOptions,
  UseAppleAuthReturn,
  AppleSignInConfig,

  // JWT utilities
  GoogleJwtClaims,
  AppleJwtClaims,
} from '@social-auth/react'
```

## Working with the `onSuccess` callback

### Google

```ts
import type { GoogleUser, GoogleCredentialResponse } from '@social-auth/react'

function handleGoogleSuccess(user: GoogleUser, raw: GoogleCredentialResponse) {
  // user.credential is the raw JWT string
  // raw.select_by tells you how the credential was obtained
}
```

### Apple

```ts
import type { AppleUser, AppleSignInSuccessResponse } from '@social-auth/react'

function handleAppleSuccess(user: AppleUser, raw: AppleSignInSuccessResponse) {
  // user.email may be null after first sign-in
  // raw.authorization.code is the auth code for server exchange
}
```

### Combined callback (SocialAuthButtons)

```ts
import type { GoogleUser, AppleUser } from '@social-auth/react'

function handleSuccess(provider: 'google' | 'apple', user: GoogleUser | AppleUser) {
  if (provider === 'google') {
    const googleUser = user as GoogleUser
    console.log(googleUser.email) // string | null
  } else {
    const appleUser = user as AppleUser
    console.log(appleUser.firstName) // string | null
  }
}
```

Or use a discriminated union via `provider`:

```ts
function handleSuccess(provider: 'google' | 'apple', user: GoogleUser | AppleUser) {
  switch (provider) {
    case 'google': {
      const { email, name, picture } = user as GoogleUser
      break
    }
    case 'apple': {
      const { email, firstName, isPrivateEmail } = user as AppleUser
      break
    }
  }
}
```

## Hook return types

```ts
import { useGoogleAuth, useAppleAuth } from '@social-auth/react'
import type { UseGoogleAuthReturn, UseAppleAuthReturn } from '@social-auth/react'

const google: UseGoogleAuthReturn = useGoogleAuth()
const apple: UseAppleAuthReturn = useAppleAuth()

// Both have: isLoading: boolean, error: Error | null, signOut: () => void
// google has: googleUser: GoogleUser | null
// apple has: appleUser: AppleUser | null, isSDKReady: boolean
```

## Narrowing optional fields

Both `GoogleUser.email` and `AppleUser.email` are typed `string | null`. Narrow them before use:

```tsx
// TypeScript correctly narrows after null check
if (user.email) {
  sendWelcomeEmail(user.email) // string, not string | null
}

// Or with nullish coalescing
const displayEmail = user.email ?? 'Email not available'
```

## The `AuthState` context type

If you need to access the raw context (e.g. to build a wrapper):

```ts
import { useAuthContext } from '@social-auth/react' // not exported — use hooks instead
import type { AuthState } from '@social-auth/react'
```

`AuthState` is the shape of the React context value. The internal `setGoogleUser`, `setAppleUser`, `setIsLoading`, `setError` methods are part of the type but should only be called by the library's own hooks.
