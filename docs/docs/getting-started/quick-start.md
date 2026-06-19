---
id: quick-start
title: Quick Start
---

# Quick Start

This page walks you from zero to a working sign-in flow in under 5 minutes.

## Step 1 — Wrap your app with `<AuthProvider>`

`<AuthProvider>` sets up React Context and internally wraps `GoogleOAuthProvider`. It must be an ancestor of any component that uses Google or Apple sign-in.

```tsx title="src/main.tsx"
import React from 'react'
import ReactDOM from 'react-dom/client'
import { AuthProvider } from '@social-auth/react'
import App from './App'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    // highlight-next-line
    <AuthProvider googleClientId="YOUR_GOOGLE_CLIENT_ID">
      <App />
    </AuthProvider>
  </React.StrictMode>
)
```

:::tip Where to get your Client ID
See the [Google Setup guide →](/docs/guides/google-setup) if you don't have one yet.
:::

## Step 2 — Add the combined button component

The quickest way to add both sign-in buttons is `<SocialAuthButtons>`:

```tsx title="src/components/LoginPage.tsx"
import { SocialAuthButtons } from '@social-auth/react'
import type { GoogleUser, AppleUser } from '@social-auth/react'

export function LoginPage() {
  function handleSuccess(provider: 'google' | 'apple', user: GoogleUser | AppleUser) {
    console.log(`Signed in via ${provider}:`, user)
    // → Send user.id and the identity token to your server for verification
  }

  return (
    <div>
      <h1>Sign in</h1>
      <SocialAuthButtons
        googleClientId="YOUR_GOOGLE_CLIENT_ID"
        appleClientId="com.example.yourapp"
        appleRedirectURI="https://yourapp.com/auth/apple/callback"
        onSuccess={handleSuccess}
        onError={(provider, err) => console.error(provider, err)}
      />
    </div>
  )
}
```

## Step 3 — Read the signed-in user

Access auth state anywhere in your tree with `useGoogleAuth()` or `useAppleAuth()`:

```tsx title="src/components/Header.tsx"
import { useGoogleAuth, useAppleAuth } from '@social-auth/react'

export function Header() {
  const { googleUser, signOut: googleSignOut } = useGoogleAuth()
  const { appleUser, signOut: appleSignOut } = useAppleAuth()

  const user = googleUser ?? appleUser
  if (!user) return null

  return (
    <header>
      <span>Welcome, {googleUser?.name ?? appleUser?.firstName ?? 'User'}</span>
      <button onClick={googleUser ? googleSignOut : appleSignOut}>Sign out</button>
    </header>
  )
}
```

## Step 4 — Verify the token on your server

:::danger Never skip server-side verification
The client-side library decodes JWTs for display purposes only, without verifying signatures. Before trusting sign-in claims, always verify the token on your server.
:::

```ts title="server/auth.ts (example — Node.js)"
// Google: use the official google-auth-library package
import { OAuth2Client } from 'google-auth-library'

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)

async function verifyGoogleToken(credential: string) {
  const ticket = await client.verifyIdToken({
    idToken: credential,
    audience: process.env.GOOGLE_CLIENT_ID,
  })
  return ticket.getPayload() // verified claims
}

// Apple: verify with Apple's public keys (use apple-signin-auth or similar)
import appleSignin from 'apple-signin-auth'

async function verifyAppleToken(identityToken: string) {
  return appleSignin.verifyIdToken(identityToken, {
    audience: 'com.example.yourapp',
    ignoreExpiration: false,
  })
}
```

## Complete example

```tsx
import React from 'react'
import {
  AuthProvider,
  SocialAuthButtons,
  useGoogleAuth,
  useAppleAuth,
} from '@social-auth/react'
import type { GoogleUser, AppleUser } from '@social-auth/react'

function UserBadge() {
  const { googleUser, signOut: gSignOut } = useGoogleAuth()
  const { appleUser, signOut: aSignOut } = useAppleAuth()

  const user = googleUser ?? appleUser
  if (!user) return null

  return (
    <div>
      {googleUser?.picture && <img src={googleUser.picture} alt="" width={40} />}
      <p>{googleUser?.name ?? `${appleUser?.firstName} ${appleUser?.lastName}`}</p>
      <button onClick={googleUser ? gSignOut : aSignOut}>Sign out</button>
    </div>
  )
}

function App() {
  return (
    <AuthProvider googleClientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <UserBadge />
      <SocialAuthButtons
        googleClientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}
        appleClientId={import.meta.env.VITE_APPLE_CLIENT_ID}
        appleRedirectURI={import.meta.env.VITE_APPLE_REDIRECT_URI}
        onSuccess={(provider, user) => {
          // send to server for verification
        }}
      />
    </AuthProvider>
  )
}
```

## Next steps

- [Configure your Google project →](/docs/guides/google-setup)
- [Configure your Apple developer account →](/docs/guides/apple-setup)
- [Customise button appearance →](/docs/components/google-sign-in-button)
- [Build custom buttons →](/docs/guides/custom-buttons)
