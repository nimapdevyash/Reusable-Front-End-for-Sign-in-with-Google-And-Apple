---
id: utilities
title: Utilities Reference
---

# Utilities Reference

These are low-level utilities exported from `@social-auth/react`. They are used internally by the hooks and components, but are available for advanced use cases.

## `decodeJwtPayload<T>(token)`

Decodes the payload of a JWT without verifying its signature.

```ts
import { decodeJwtPayload } from '@social-auth/react'
import type { GoogleJwtClaims, AppleJwtClaims } from '@social-auth/react'

// Decode a Google identity token
const googleClaims = decodeJwtPayload<GoogleJwtClaims>(credential)
console.log(googleClaims.email, googleClaims.sub)

// Decode an Apple identity token
const appleClaims = decodeJwtPayload<AppleJwtClaims>(identityToken)
console.log(appleClaims.sub, appleClaims.email)
```

**Signature:**
```ts
function decodeJwtPayload<T = Record<string, unknown>>(token: string): T
```

**Throws** `Error` if:
- The token does not have exactly 3 dot-separated parts
- The payload segment is not valid base64url
- The decoded payload is not valid JSON

:::warning Security
This function does NOT verify the JWT signature. It simply base64url-decodes the payload. Never make auth decisions based solely on a client-side decoded token. Always verify on your server.
:::

## `loadAppleSDK()`

Loads the Apple Sign-In JS SDK as a singleton `<script>` tag. Returns a `Promise<void>` that resolves when the SDK is ready. Safe to call multiple times.

```ts
import { loadAppleSDK } from '@social-auth/react'

// In an effect or async context
await loadAppleSDK()
// window.AppleID is now available
```

**Signature:**
```ts
function loadAppleSDK(): Promise<void>
```

- Inserts a `<script>` tag pointing to `appleid.cdn-apple.com` on first call
- Subsequent calls return the same promise (singleton pattern)
- If the script fails to load (network error), the promise rejects and the singleton is cleared so a retry is possible

## `isAppleSDKLoaded()`

Synchronously checks whether the Apple SDK has been loaded.

```ts
import { isAppleSDKLoaded } from '@social-auth/react'

if (isAppleSDKLoaded()) {
  // window.AppleID is available
}
```

**Signature:**
```ts
function isAppleSDKLoaded(): boolean
```

Returns `true` if `window` exists and `'AppleID' in window`. Safe to call during SSR (returns `false` when `window` is undefined).
