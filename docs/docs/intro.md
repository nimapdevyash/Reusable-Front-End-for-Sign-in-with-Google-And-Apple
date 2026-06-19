---
id: intro
title: Introduction
sidebar_label: Introduction
slug: /
---

# @social-auth/react

`@social-auth/react` is a fully-typed React component library that provides drop-in Google and Apple Sign-In buttons with a unified API, shared auth state management, and a hooks-first architecture.

## What it includes

| Export | Description |
|---|---|
| `<AuthProvider>` | Top-level context provider. Wraps your app or sub-tree |
| `<GoogleSignInButton>` | Official Google Identity Services button |
| `<AppleSignInButton>` | Official Apple Sign-In button via the Apple JS SDK |
| `<SocialAuthButtons>` | Convenience component rendering both buttons |
| `useGoogleAuth()` | Hook to access Google auth state and helpers |
| `useAppleAuth()` | Hook to access Apple auth state and helpers |
| `useGoogleOneTap()` | Activate the Google One Tap floating prompt |
| `useAppleSignInTrigger()` | Programmatically trigger Apple Sign-In |

## How it works

```
Your App
  └── <AuthProvider googleClientId="...">          ← wraps GoogleOAuthProvider internally
        ├── <GoogleSignInButton ... />               ← renders Google's official button
        │     └── useGoogleAuth()                   ← decodes JWT, updates context
        ├── <AppleSignInButton ... />                ← renders Apple's SDK button
        │     └── useAppleAuth()                    ← decodes JWT, updates context
        └── Your components
              └── useGoogleAuth() / useAppleAuth()  ← read auth state anywhere
```

The context holds `googleUser`, `appleUser`, `isLoading`, `error`, and `signOut`. Every component and hook reads from the same store, so signing in via Google updates state everywhere.

## Design decisions

**No bundled CSS.** Components wrap the official SDK buttons inside a `<div>`. You control layout via `className` and `style`. This means zero stylesheet conflicts and full control over spacing and alignment.

**Client-side JWT decoding is for display only.** `decodeJwtPayload()` splits the base64url payload without verifying the signature. Your server must verify the token with Google or Apple before trusting any claims for auth decisions. See the [Server-Side Verification guide](/docs/guides/server-side-verification).

**Apple user data is only available on first sign-in.** Apple only sends `name` and `email` on the initial authorization. Store this data immediately in your database — it will not be sent again on subsequent sign-ins.

## Browser support

Any evergreen browser that supports ES2020. Safari 14+, Chrome 88+, Firefox 86+, Edge 88+.

## Next steps

- [Installation →](/docs/getting-started/installation)
- [Quick Start →](/docs/getting-started/quick-start)
- [Google developer console setup →](/docs/guides/google-setup)
- [Apple developer console setup →](/docs/guides/apple-setup)
