---
id: basic
title: Basic Example
---

# Basic Example

A complete minimal example with both sign-in buttons and a signed-in user display.

## Full code

```tsx title="src/App.tsx"
import React from 'react'
import {
  AuthProvider,
  GoogleSignInButton,
  AppleSignInButton,
  useGoogleAuth,
  useAppleAuth,
} from '@social-auth/react'

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID
const APPLE_CLIENT_ID = import.meta.env.VITE_APPLE_CLIENT_ID
const APPLE_REDIRECT_URI = import.meta.env.VITE_APPLE_REDIRECT_URI

function UserProfile() {
  const { googleUser, signOut: gSignOut } = useGoogleAuth()
  const { appleUser, signOut: aSignOut } = useAppleAuth()

  const user = googleUser ?? appleUser
  if (!user) return null

  return (
    <div style={{ padding: 20, background: '#f0fdf4', borderRadius: 8 }}>
      {googleUser?.picture && (
        <img
          src={googleUser.picture}
          alt="Profile"
          style={{ width: 48, height: 48, borderRadius: '50%' }}
        />
      )}
      <p><strong>{googleUser?.name ?? `${appleUser?.firstName ?? ''} ${appleUser?.lastName ?? ''}`.trim() || 'Apple User'}</strong></p>
      <p style={{ color: '#555' }}>{googleUser?.email ?? appleUser?.email ?? '—'}</p>
      <button
        onClick={googleUser ? gSignOut : aSignOut}
        style={{ padding: '6px 16px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}
      >
        Sign out
      </button>
    </div>
  )
}

function LoginForm() {
  const { googleUser } = useGoogleAuth()
  const { appleUser } = useAppleAuth()

  if (googleUser ?? appleUser) return null

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <GoogleSignInButton
        clientId={GOOGLE_CLIENT_ID}
        onSuccess={(user) => {
          console.log('Google sign-in:', user)
          // POST user.credential to /api/auth/google
        }}
      />
      <AppleSignInButton
        clientId={APPLE_CLIENT_ID}
        redirectURI={APPLE_REDIRECT_URI}
        onSuccess={(user) => {
          console.log('Apple sign-in:', user)
          // POST user.identityToken to /api/auth/apple
        }}
      />
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider googleClientId={GOOGLE_CLIENT_ID}>
      <div style={{ maxWidth: 400, margin: '80px auto', padding: '0 16px' }}>
        <h1>Sign in</h1>
        <UserProfile />
        <LoginForm />
      </div>
    </AuthProvider>
  )
}
```

## What this demonstrates

- `<AuthProvider>` wrapping the whole app
- Individual `<GoogleSignInButton>` and `<AppleSignInButton>` usage
- Reading auth state with `useGoogleAuth()` and `useAppleAuth()`
- Conditional rendering (show login form vs user profile)
- `signOut()` clearing state

## Environment setup

Create a `.env` file:

```bash
VITE_GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
VITE_APPLE_CLIENT_ID=com.example.yourapp
VITE_APPLE_REDIRECT_URI=https://yourapp.com/auth/apple/callback
```

Then run:

```bash
npm install @social-auth/react
npm run dev
```
