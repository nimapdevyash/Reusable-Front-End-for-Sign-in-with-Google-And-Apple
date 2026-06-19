---
id: configuration
title: Configuration
---

# Configuration

## Environment variables

Store credentials in environment variables — never hardcode them.

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="vite" label="Vite (.env)" default>

```bash title=".env"
VITE_GOOGLE_CLIENT_ID=123456789-abc.apps.googleusercontent.com
VITE_APPLE_CLIENT_ID=com.example.yourapp
VITE_APPLE_REDIRECT_URI=https://yourapp.com/auth/apple/callback
```

```tsx
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID
```

  </TabItem>
  <TabItem value="next" label="Next.js (.env.local)">

```bash title=".env.local"
NEXT_PUBLIC_GOOGLE_CLIENT_ID=123456789-abc.apps.googleusercontent.com
NEXT_PUBLIC_APPLE_CLIENT_ID=com.example.yourapp
NEXT_PUBLIC_APPLE_REDIRECT_URI=https://yourapp.com/auth/apple/callback
```

```tsx
const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!
```

  </TabItem>
  <TabItem value="cra" label="Create React App">

```bash title=".env"
REACT_APP_GOOGLE_CLIENT_ID=123456789-abc.apps.googleusercontent.com
REACT_APP_APPLE_CLIENT_ID=com.example.yourapp
REACT_APP_APPLE_REDIRECT_URI=https://yourapp.com/auth/apple/callback
```

```tsx
const GOOGLE_CLIENT_ID = process.env.REACT_APP_GOOGLE_CLIENT_ID!
```

  </TabItem>
</Tabs>

## `<AuthProvider>` props

| Prop | Type | Required | Description |
|---|---|---|---|
| `googleClientId` | `string` | Yes | Your Google OAuth 2.0 Client ID. Pass `''` to skip Google setup |
| `children` | `ReactNode` | Yes | Your app component tree |

## Using only one provider

If your app only needs Google Sign-In, you can use `<GoogleSignInButton>` and `useGoogleAuth()` without configuring Apple at all. Vice versa for Apple.

```tsx
// Google-only — no Apple configuration needed
<AuthProvider googleClientId={GOOGLE_CLIENT_ID}>
  <GoogleSignInButton
    clientId={GOOGLE_CLIENT_ID}
    onSuccess={(user) => console.log(user)}
  />
</AuthProvider>
```

```tsx
// Apple-only — pass empty string for googleClientId
<AuthProvider googleClientId="">
  <AppleSignInButton
    clientId={APPLE_CLIENT_ID}
    redirectURI={APPLE_REDIRECT_URI}
    onSuccess={(user) => console.log(user)}
  />
</AuthProvider>
```

## Multiple `<AuthProvider>` instances

You can render multiple `<AuthProvider>` instances in your app, but each creates an isolated context. Components inside one provider cannot see the auth state of another.

For a single shared auth state, place one `<AuthProvider>` at or near the root of your component tree.

## TypeScript strict mode

The library is built with `strict: true`. All types are exported. Enable strict mode in your project for the best type-checking experience:

```json title="tsconfig.json"
{
  "compilerOptions": {
    "strict": true
  }
}
```

## Content Security Policy

If your app uses a strict CSP, you need to allow:

**For Google Sign-In:**
```
script-src https://accounts.google.com/gsi/client;
frame-src https://accounts.google.com/;
connect-src https://accounts.google.com/;
```

**For Apple Sign-In:**
```
script-src https://appleid.cdn-apple.com/;
frame-src https://appleid.apple.com/;
```
