---
id: apple-sign-in-button
title: AppleSignInButton
---

# `<AppleSignInButton>`

Renders the official Apple Sign-In button using the Apple JS SDK. The button is rendered by Apple's script tag loaded from `appleid.cdn-apple.com`.

## Import

```tsx
import { AppleSignInButton } from '@social-auth/react'
```

## Basic usage

```tsx
import { AuthProvider, AppleSignInButton } from '@social-auth/react'
import type { AppleUser } from '@social-auth/react'

function LoginPage() {
  function handleSuccess(user: AppleUser) {
    console.log('Signed in:', user.email)
    // Send user.identityToken to your server for verification
    // Store user.email and user.firstName NOW — Apple won't send them again
  }

  return (
    <AuthProvider googleClientId="">
      <AppleSignInButton
        clientId="com.example.yourapp"
        redirectURI="https://yourapp.com/auth/apple/callback"
        onSuccess={handleSuccess}
        onError={(err) => console.error(err)}
      />
    </AuthProvider>
  )
}
```

## Props

<div className="prop-table">

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `clientId` | `string` | Yes | — | Your Apple Services ID (not App ID) |
| `redirectURI` | `string` | Yes | — | Return URL registered in Apple Developer Console |
| `onSuccess` | `(user: AppleUser, raw: AppleSignInSuccessResponse) => void` | Yes | — | Called with decoded user on success |
| `onError` | `(error: AppleSignInError) => void` | No | — | Called on failure |
| `scope` | `'name email' \| 'email' \| 'name'` | No | `'name email'` | Scopes to request |
| `responseType` | `'code' \| 'id_token' \| 'code id_token'` | No | `'code'` | OAuth response type |
| `responseMode` | `'query' \| 'fragment' \| 'form_post'` | No | `'query'` | How response is delivered |
| `type` | `'sign-in' \| 'continue' \| 'sign-up'` | No | `'sign-in'` | Button label |
| `color` | `'black' \| 'white'` | No | `'black'` | Button color scheme |
| `border` | `boolean` | No | `false` | Show border (useful for white button) |
| `borderRadius` | `number` | No | `15` | Border radius in px (0–50) |
| `width` | `number` | No | `200` | Button width in px |
| `height` | `number` | No | `44` | Button height in px |
| `className` | `string` | No | — | CSS class on wrapper `<div>` |
| `style` | `React.CSSProperties` | No | — | Inline styles on wrapper `<div>` |

</div>

## The `AppleUser` object

```ts
interface AppleUser {
  id: string               // Stable Apple user ID (sub claim)
  email: string | null     // ⚠️ Only on first sign-in
  firstName: string | null // ⚠️ Only on first sign-in
  lastName: string | null  // ⚠️ Only on first sign-in
  identityToken: string    // JWT — send to server for verification
  authorizationCode: string // For server-side token exchange
  isPrivateEmail: boolean  // True if Apple's private relay is used
}
```

:::warning Email and name are only sent once
Apple only sends `email`, `firstName`, and `lastName` on the **first authorization**. On all subsequent sign-ins, these fields are `null`. Store them in your database immediately on first sign-in.
:::

## Button types

```tsx
// Standard (default)
<AppleSignInButton type="sign-in" ... />

// "Continue with Apple"
<AppleSignInButton type="continue" ... />

// "Sign up with Apple"
<AppleSignInButton type="sign-up" ... />
```

## Color schemes

```tsx
// Black (default — recommended on light backgrounds)
<AppleSignInButton color="black" ... />

// White (recommended on dark backgrounds)
<AppleSignInButton color="white" border={true} ... />
```

## Sizing

```tsx
<AppleSignInButton
  width={240}
  height={44}
  borderRadius={22}  // pill shape
  ...
/>
```

## HTTPS requirement

Apple Sign-In only works from HTTPS origins. During development, `localhost` is exempt, but any deployed URL must be HTTPS and must be registered as a return URL in your Apple Developer account.

## SDK loading

The Apple JS SDK is loaded lazily the first time `<AppleSignInButton>` mounts. Subsequent mounts reuse the same script tag. You can track SDK readiness with `useAppleAuth()`:

```tsx
function LoginPage() {
  const { isSDKReady } = useAppleAuth()

  return (
    <div>
      {!isSDKReady && <p>Loading Apple Sign-In...</p>}
      <AppleSignInButton ... />
    </div>
  )
}
```

## Server-side verification

```ts
// Client — send identityToken to server
onSuccess={(user) => {
  await fetch('/api/auth/apple', {
    method: 'POST',
    body: JSON.stringify({ identityToken: user.identityToken }),
  })
}}
```

```ts
// Server (Node.js) — verify with apple-signin-auth
import appleSignin from 'apple-signin-auth'

const claims = await appleSignin.verifyIdToken(identityToken, {
  audience: 'com.example.yourapp',
  ignoreExpiration: false,
})
```

See the full [Server-Side Verification guide →](/docs/guides/server-side-verification)
