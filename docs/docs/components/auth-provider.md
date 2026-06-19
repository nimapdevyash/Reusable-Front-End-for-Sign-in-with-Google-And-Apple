---
id: auth-provider
title: AuthProvider
---

# `<AuthProvider>`

The root context provider. Must wrap any component tree that uses Google or Apple sign-in.

## Import

```tsx
import { AuthProvider } from '@social-auth/react'
```

## Usage

```tsx
import { AuthProvider } from '@social-auth/react'

function Root() {
  return (
    <AuthProvider googleClientId="YOUR_GOOGLE_CLIENT_ID">
      <App />
    </AuthProvider>
  )
}
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `googleClientId` | `string` | Yes | — | Google OAuth 2.0 Client ID. Pass `''` to disable Google setup |
| `children` | `ReactNode` | Yes | — | Your component tree |

## What it does

Internally, `<AuthProvider>` does two things:

1. **Wraps `<GoogleOAuthProvider>`** from `@react-oauth/google` with your `googleClientId`, which loads the Google Identity Services script.
2. **Creates a shared React Context** (`AuthContext`) that stores `googleUser`, `appleUser`, `isLoading`, `error`, and provides `signOut`.

Any component inside `<AuthProvider>` can call `useGoogleAuth()` or `useAppleAuth()` to read from or write to this context.

## Placement

Place `<AuthProvider>` as high in the tree as you need shared auth state. Typically at or near the root:

```tsx title="main.tsx"
ReactDOM.createRoot(document.getElementById('root')!).render(
  <AuthProvider googleClientId={GOOGLE_CLIENT_ID}>
    <App />
  </AuthProvider>
)
```

For Next.js App Router, place it in a `'use client'` layout component:

```tsx title="app/layout.tsx"
'use client'
import { AuthProvider } from '@social-auth/react'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        <AuthProvider googleClientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!}>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
```

## Context shape

The context value (accessible via `useGoogleAuth()` / `useAppleAuth()`) has this shape:

```ts
interface AuthState {
  googleUser: GoogleUser | null
  appleUser: AppleUser | null
  isLoading: boolean
  error: Error | null
  activeProvider: 'google' | 'apple' | null
  signOut: () => void
}
```

`signOut()` clears both `googleUser` and `appleUser` and resets `error` to null.
