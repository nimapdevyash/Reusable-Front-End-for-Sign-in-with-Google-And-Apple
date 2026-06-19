# @social-auth/react

Reusable, fully-typed React components for **Google Sign-In** and **Apple Sign-In** — drop them in, wire up two callbacks, done.

- Official Google Identity Services button (One Tap support included)
- Official Apple JS SDK button (popup mode, no redirect required)
- Shared auth context so any component can read the signed-in user
- TypeScript-first — every prop, user object, and hook return is fully typed
- Zero bundled CSS — style freely with `className` / `style`
- React 17+ compatible

---

## Table of Contents

1. [Installation](#installation)
2. [Quick Start](#quick-start)
3. [AuthProvider](#authprovider)
4. [Components](#components)
   - [GoogleSignInButton](#googlesigninbutton)
   - [AppleSignInButton](#applesigninbutton)
   - [SocialAuthButtons (combined)](#socialauthbuttons)
5. [Hooks](#hooks)
   - [useAuth](#useauth)
   - [useGoogleAuth](#usegoogleauth)
   - [useAppleAuth](#useappleauth)
   - [useGoogleOneTap](#usegoogleonetap)
   - [useAppleSignInTrigger](#useapplesignintrigger)
6. [User Objects](#user-objects)
7. [Setting Up Google](#setting-up-google)
8. [Setting Up Apple](#setting-up-apple)
9. [Server-Side Verification](#server-side-verification)
10. [Advanced Usage](#advanced-usage)
11. [Framework Examples](#framework-examples)
12. [TypeScript Reference](#typescript-reference)
13. [Troubleshooting](#troubleshooting)

---

## Installation

```bash
# npm
npm install @social-auth/react

# yarn
yarn add @social-auth/react

# pnpm
pnpm add @social-auth/react
```

**Peer dependencies** (install if you haven't already):

```bash
npm install react react-dom
```

---

## Quick Start

The fastest path to working Google + Apple sign-in:

```tsx
import { AuthProvider, SocialAuthButtons } from '@social-auth/react'

export default function App() {
  return (
    <AuthProvider googleClientId="YOUR_GOOGLE_CLIENT_ID">
      <LoginPage />
    </AuthProvider>
  )
}

function LoginPage() {
  return (
    <SocialAuthButtons
      googleClientId="YOUR_GOOGLE_CLIENT_ID"
      appleClientId="com.example.yourapp"
      appleRedirectURI="https://yourapp.com/auth/apple"
      onSuccess={(provider, user) => {
        // provider is 'google' | 'apple'
        // user is GoogleUser | AppleUser
        console.log(`Signed in via ${provider}`, user)
        // send user.credential (Google) or user.identityToken (Apple) to your server
      }}
      onError={(provider, error) => {
        console.error(`${provider} sign-in failed`, error)
      }}
    />
  )
}
```

That's it. Both buttons render, both auth flows work, and the signed-in user is available anywhere inside `<AuthProvider>`.

---

## AuthProvider

Wrap your application (or the subtree that uses authentication) with `<AuthProvider>`. It holds the shared auth state and sets up the Google OAuth provider internally.

```tsx
import { AuthProvider } from '@social-auth/react'

<AuthProvider googleClientId="YOUR_GOOGLE_CLIENT_ID">
  <App />
</AuthProvider>
```

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `googleClientId` | `string` | No | Your Google OAuth 2.0 Client ID. Omit if you only use Apple Sign-In. |
| `children` | `ReactNode` | Yes | Your component tree. |

**Apple-only setup** (no Google):

```tsx
<AuthProvider>
  <App />
</AuthProvider>
```

---

## Components

### GoogleSignInButton

Renders the official Google-branded button via Google Identity Services.

```tsx
import { GoogleSignInButton } from '@social-auth/react'

<GoogleSignInButton
  clientId="YOUR_GOOGLE_CLIENT_ID"
  onSuccess={(user) => {
    console.log(user.email, user.name, user.picture)
    // Send user.credential (JWT) to your server for verification
  }}
  onError={() => console.error('Google sign-in failed')}
/>
```

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `clientId` | `string` | **required** | Your Google OAuth 2.0 Client ID |
| `onSuccess` | `(user: GoogleUser, raw: GoogleCredentialResponse) => void` | **required** | Called with the decoded user on success |
| `onError` | `() => void` | — | Called when sign-in fails or is cancelled |
| `text` | `'signin_with' \| 'signup_with' \| 'continue_with' \| 'signin'` | `'signin_with'` | Button label |
| `theme` | `'outline' \| 'filled_blue' \| 'filled_black'` | `'outline'` | Visual theme |
| `size` | `'large' \| 'medium' \| 'small'` | `'large'` | Button size |
| `shape` | `'rectangular' \| 'pill' \| 'circle' \| 'square'` | `'rectangular'` | Button shape |
| `width` | `number` | — | Width in pixels (200–400) |
| `locale` | `string` | — | BCP 47 locale, e.g. `'fr'`, `'de'` |
| `useOneTap` | `boolean` | `false` | Show the floating One Tap prompt alongside the button |
| `className` | `string` | — | CSS class applied to the wrapper div |
| `style` | `CSSProperties` | — | Inline styles applied to the wrapper div |

---

### AppleSignInButton

Renders the official Apple-branded button via the Apple JS SDK (loads the SDK automatically).

```tsx
import { AppleSignInButton } from '@social-auth/react'

<AppleSignInButton
  clientId="com.example.yourapp"
  redirectURI="https://yourapp.com/auth/apple"
  onSuccess={(user) => {
    console.log(user.email, user.firstName)
    // Send user.identityToken + user.authorizationCode to your server
  }}
  onError={(err) => console.error('Apple sign-in failed', err.error)}
/>
```

> **Note:** Apple only provides the user's name and email on the **first** sign-in. Store them immediately — they won't be returned again.

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `clientId` | `string` | **required** | Your Apple Services ID (e.g. `com.example.app`) |
| `redirectURI` | `string` | **required** | Return URL registered in Apple developer portal |
| `onSuccess` | `(user: AppleUser, raw: AppleSignInSuccessResponse) => void` | **required** | Called with the decoded user on success |
| `onError` | `(error: AppleSignInError) => void` | — | Called when sign-in fails |
| `scope` | `'name email' \| 'email' \| 'name'` | `'name email'` | Data to request from Apple |
| `responseType` | `'code' \| 'id_token' \| 'code id_token'` | `'code'` | OAuth response type |
| `responseMode` | `'query' \| 'fragment' \| 'form_post'` | `'query'` | How the response is returned |
| `type` | `'sign-in' \| 'continue' \| 'sign-up'` | `'sign-in'` | Button label style |
| `color` | `'black' \| 'white'` | `'black'` | Button color |
| `border` | `boolean` | `false` | Show border (useful on the white button) |
| `borderRadius` | `number` | `15` | Border radius in pixels (0–50) |
| `width` | `number` | `200` | Width in pixels |
| `height` | `number` | `44` | Height in pixels |
| `className` | `string` | — | CSS class applied to the wrapper div |
| `style` | `CSSProperties` | — | Inline styles applied to the wrapper div |

---

### SocialAuthButtons

A convenience component that renders both buttons in a single layout-managed container. Best for login pages where you want both providers with minimal wiring.

```tsx
import { SocialAuthButtons } from '@social-auth/react'

<SocialAuthButtons
  googleClientId="YOUR_GOOGLE_CLIENT_ID"
  appleClientId="com.example.yourapp"
  appleRedirectURI="https://yourapp.com/auth/apple"
  layout="vertical"
  gap={12}
  onSuccess={(provider, user) => {
    if (provider === 'google') {
      // user is GoogleUser
    } else {
      // user is AppleUser
    }
  }}
  onError={(provider, error) => {
    console.error(`${provider} error:`, error)
  }}
/>
```

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `googleClientId` | `string` | **required** | Google OAuth Client ID |
| `appleClientId` | `string` | **required** | Apple Services ID |
| `appleRedirectURI` | `string` | **required** | Apple redirect URL |
| `onSuccess` | `(provider: 'google' \| 'apple', user: GoogleUser \| AppleUser) => void` | **required** | Called on success from either provider |
| `onError` | `(provider: 'google' \| 'apple', error?: Error) => void` | — | Called on failure from either provider |
| `layout` | `'vertical' \| 'horizontal'` | `'vertical'` | Button arrangement |
| `gap` | `number` | `12` | Gap between buttons in pixels |
| `googleButtonProps` | `Omit<GoogleSignInButtonProps, 'clientId' \| 'onSuccess' \| 'onError'>` | — | Extra props forwarded to the Google button (theme, size, shape…) |
| `appleButtonProps` | `Omit<AppleSignInButtonProps, 'clientId' \| 'redirectURI' \| 'onSuccess' \| 'onError'>` | — | Extra props forwarded to the Apple button (color, width, height…) |
| `className` | `string` | — | CSS class on the container div |
| `style` | `CSSProperties` | — | Inline styles on the container div |

**Customising individual buttons inside SocialAuthButtons:**

```tsx
<SocialAuthButtons
  googleClientId="..."
  appleClientId="..."
  appleRedirectURI="..."
  onSuccess={handleSuccess}
  googleButtonProps={{ theme: 'filled_blue', shape: 'pill', size: 'large' }}
  appleButtonProps={{ color: 'white', border: true, borderRadius: 22, width: 240 }}
/>
```

---

## Hooks

### useAuth

The simplest way to read auth state from any component inside `<AuthProvider>`. Returns the full shared context.

```tsx
import { useAuth } from '@social-auth/react'

function ProfileButton() {
  const { googleUser, appleUser, activeProvider, signOut, isLoading } = useAuth()

  const user = googleUser ?? appleUser
  if (!user) return <LoginButton />

  return (
    <div>
      <span>Signed in via {activeProvider}</span>
      <button onClick={signOut}>Sign out</button>
    </div>
  )
}
```

#### Returns

| Field | Type | Description |
|-------|------|-------------|
| `googleUser` | `GoogleUser \| null` | Currently signed-in Google user |
| `appleUser` | `AppleUser \| null` | Currently signed-in Apple user |
| `activeProvider` | `'google' \| 'apple' \| null` | Which provider is active |
| `isLoading` | `boolean` | True while a sign-in operation is in progress |
| `error` | `Error \| null` | Last error from any sign-in attempt |
| `signOut` | `() => void` | Signs out both providers |

---

### useGoogleAuth

Focused hook for Google authentication state and the credential response handler.

```tsx
import { useGoogleAuth } from '@social-auth/react'

function MyComponent() {
  const { googleUser, isLoading, error, signOut } = useGoogleAuth()

  if (isLoading) return <Spinner />
  if (error)     return <ErrorMessage message={error.message} />
  if (googleUser) return <p>Hello, {googleUser.name}</p>
  return null
}
```

#### Returns

| Field | Type | Description |
|-------|------|-------------|
| `googleUser` | `GoogleUser \| null` | Currently signed-in Google user |
| `isLoading` | `boolean` | True while sign-in is in progress |
| `error` | `Error \| null` | Last sign-in error |
| `handleCredentialResponse` | `(response: GoogleCredentialResponse) => GoogleUser` | Processes a raw Google response (used internally by buttons) |
| `signOut` | `() => void` | Clears the Google (and Apple) user from state |

---

### useAppleAuth

Focused hook for Apple authentication state.

```tsx
import { useAppleAuth } from '@social-auth/react'

function MyComponent() {
  const { appleUser, isSDKReady, error, signOut } = useAppleAuth()

  if (!isSDKReady) return <p>Loading Apple Sign-In...</p>
  if (appleUser) return <p>Hello, {appleUser.firstName ?? 'Apple User'}</p>
  return null
}
```

#### Returns

| Field | Type | Description |
|-------|------|-------------|
| `appleUser` | `AppleUser \| null` | Currently signed-in Apple user |
| `isLoading` | `boolean` | True while a sign-in operation is in progress |
| `isSDKReady` | `boolean` | True once the Apple JS SDK has loaded |
| `error` | `Error \| null` | Last sign-in error |
| `handleSuccess` | `(response: AppleSignInSuccessResponse) => AppleUser` | Processes a raw Apple response (used internally by buttons) |
| `signOut` | `() => void` | Clears the Apple (and Google) user from state |

---

### useGoogleOneTap

Activates the floating Google One Tap prompt. The user can sign in without clicking any button.

```tsx
import { useGoogleOneTap } from '@social-auth/react'

function App() {
  useGoogleOneTap({
    onSuccess: (user) => {
      console.log('One Tap signed in:', user.email)
    },
    onError: () => console.error('One Tap failed'),
    autoSelect: false,       // auto-sign-in if only one session available
    cancelOnTapOutside: true,
  })

  return <div>...</div>
}
```

#### Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `onSuccess` | `(user: GoogleUser, raw: GoogleCredentialResponse) => void` | **required** | Called on success |
| `onError` | `() => void` | — | Called on failure |
| `autoSelect` | `boolean` | `false` | Auto-sign-in when only one session is available |
| `cancelOnTapOutside` | `boolean` | `false` | Dismiss prompt on outside click |

---

### useAppleSignInTrigger

Programmatically trigger Apple Sign-In — useful when you want a fully custom-styled button.

```tsx
import { useAppleSignInTrigger } from '@social-auth/react'

function CustomAppleButton() {
  const triggerAppleSignIn = useAppleSignInTrigger(
    {
      clientId: 'com.example.yourapp',
      redirectURI: 'https://yourapp.com/auth/apple',
      scope: 'name email',
    },
    (user) => console.log('Apple user:', user),
    (err) => console.error('Apple error:', err.error),
  )

  return (
    <button onClick={triggerAppleSignIn} className="my-custom-button">
      Sign in with Apple
    </button>
  )
}
```

---

## User Objects

### GoogleUser

```ts
interface GoogleUser {
  id: string            // Unique Google user ID (stable)
  name: string | null   // Full display name
  givenName: string | null
  familyName: string | null
  email: string | null
  emailVerified: boolean
  picture: string | null  // Avatar URL
  credential: string      // Raw JWT — send this to your server for verification
}
```

### AppleUser

```ts
interface AppleUser {
  id: string              // Unique Apple user ID (stable per app)
  email: string | null    // Only on FIRST sign-in — store it immediately
  firstName: string | null  // Only on FIRST sign-in
  lastName: string | null   // Only on FIRST sign-in
  identityToken: string     // JWT — send this to your server for verification
  authorizationCode: string // Exchange this on your server for an access token
  isPrivateEmail: boolean   // True if Apple private relay email
}
```

---

## Setting Up Google

### 1. Create an OAuth 2.0 Client ID

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a project (or select an existing one)
3. Navigate to **APIs & Services → Credentials**
4. Click **Create Credentials → OAuth Client ID**
5. Choose **Web application**
6. Add your domain to **Authorised JavaScript origins**:
   - Development: `http://localhost:3000` (or your dev port)
   - Production: `https://yourapp.com`
7. Copy the **Client ID** — it looks like `1234567890-abc.apps.googleusercontent.com`

### 2. Use the Client ID

```tsx
<AuthProvider googleClientId="1234567890-abc.apps.googleusercontent.com">
  <GoogleSignInButton
    clientId="1234567890-abc.apps.googleusercontent.com"
    onSuccess={(user) => { /* ... */ }}
  />
</AuthProvider>
```

> **Tip:** Store the Client ID in an environment variable (`VITE_GOOGLE_CLIENT_ID`, `NEXT_PUBLIC_GOOGLE_CLIENT_ID`, etc.) — it's safe to expose in frontend code.

---

## Setting Up Apple

Apple Sign-In requires an Apple Developer account ($99/year) and a few setup steps.

### 1. Create a Services ID

1. Sign in at [developer.apple.com](https://developer.apple.com/)
2. Go to **Certificates, Identifiers & Profiles → Identifiers**
3. Click **+** → choose **Services IDs** → Continue
4. Enter a description and an identifier (e.g. `com.example.yourapp`)
5. Enable **Sign In with Apple** → Configure
6. Add your domain(s) and return URL(s):
   - Domain: `yourapp.com`
   - Return URL: `https://yourapp.com/auth/apple`
7. Save and register

### 2. Use the Services ID

```tsx
<AppleSignInButton
  clientId="com.example.yourapp"
  redirectURI="https://yourapp.com/auth/apple"
  onSuccess={(user) => { /* ... */ }}
/>
```

### Development notes

- Apple requires HTTPS for the redirect URL (localhost is exempt for development)
- The Apple button will not render on `http://` in production
- Popup mode is used by default — no page redirect occurs

---

## Server-Side Verification

> **Important:** The JWTs decoded client-side (in `user.credential` / `user.identityToken`) must be **verified on your server** before trusting any claims. Never use client-decoded data for authorization decisions.

### Google

Send `user.credential` (the raw JWT) to your backend:

```ts
// Frontend
const { googleUser } = useGoogleAuth()
await fetch('/api/auth/google', {
  method: 'POST',
  body: JSON.stringify({ credential: googleUser.credential }),
})

// Backend (Node.js example using google-auth-library)
import { OAuth2Client } from 'google-auth-library'
const client = new OAuth2Client(GOOGLE_CLIENT_ID)

const ticket = await client.verifyIdToken({
  idToken: credential,
  audience: GOOGLE_CLIENT_ID,
})
const payload = ticket.getPayload()
// payload.sub is the verified user ID
```

### Apple

Send `user.identityToken` and `user.authorizationCode` to your backend:

```ts
// Frontend
const { appleUser } = useAppleAuth()
await fetch('/api/auth/apple', {
  method: 'POST',
  body: JSON.stringify({
    identityToken: appleUser.identityToken,
    authorizationCode: appleUser.authorizationCode,
  }),
})

// Backend — verify the identityToken JWT against Apple's public keys
// Use a library like apple-signin-auth (Node.js):
import appleSignin from 'apple-signin-auth'
const payload = await appleSignin.verifyIdToken(identityToken, {
  audience: 'com.example.yourapp',
  ignoreExpiration: false,
})
// payload.sub is the verified user ID
```

---

## Advanced Usage

### Accessing the signed-in user from anywhere

```tsx
import { useAuth } from '@social-auth/react'

function Header() {
  const { googleUser, appleUser, activeProvider, signOut } = useAuth()
  const user = googleUser ?? appleUser

  if (!user) return <a href="/login">Sign in</a>

  return (
    <div>
      {googleUser?.picture && <img src={googleUser.picture} alt="" />}
      <span>{googleUser?.name ?? `${appleUser?.firstName ?? ''} ${appleUser?.lastName ?? ''}`.trim() || 'Apple User'}</span>
      <button onClick={signOut}>Sign out</button>
    </div>
  )
}
```

### Google One Tap (floating prompt)

```tsx
function LoginPage() {
  useGoogleOneTap({
    onSuccess: (user) => router.push('/dashboard'),
  })

  return (
    <div>
      <h1>Welcome</h1>
      <GoogleSignInButton clientId="..." onSuccess={handleSuccess} />
    </div>
  )
}
```

### Programmatic Apple Sign-In with a custom button

```tsx
import { useAppleSignInTrigger, useAppleAuth } from '@social-auth/react'

function CustomAppleButton({ onSuccess }) {
  const { isSDKReady } = useAppleAuth()

  const trigger = useAppleSignInTrigger(
    {
      clientId: 'com.example.yourapp',
      redirectURI: 'https://yourapp.com/auth/apple',
    },
    onSuccess,
  )

  return (
    <button
      onClick={trigger}
      disabled={!isSDKReady}
      className="my-apple-button"
    >
      {isSDKReady ? 'Continue with Apple' : 'Loading...'}
    </button>
  )
}
```

### Conditional rendering based on auth state

```tsx
import { useAuth } from '@social-auth/react'

function ProtectedPage() {
  const { googleUser, appleUser, isLoading } = useAuth()
  const isSignedIn = !!(googleUser ?? appleUser)

  if (isLoading) return <Spinner />
  if (!isSignedIn) return <Redirect to="/login" />
  return <Dashboard />
}
```

### Apple-only (no Google)

```tsx
<AuthProvider>  {/* no googleClientId needed */}
  <AppleSignInButton
    clientId="com.example.yourapp"
    redirectURI="https://yourapp.com/auth/apple"
    onSuccess={(user) => console.log(user)}
  />
</AuthProvider>
```

### Google-only (no Apple)

```tsx
<AuthProvider googleClientId="YOUR_GOOGLE_CLIENT_ID">
  <GoogleSignInButton
    clientId="YOUR_GOOGLE_CLIENT_ID"
    onSuccess={(user) => console.log(user)}
  />
</AuthProvider>
```

---

## Framework Examples

### Next.js (App Router)

```tsx
// app/providers.tsx  — mark as client component
'use client'
import { AuthProvider } from '@social-auth/react'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider googleClientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!}>
      {children}
    </AuthProvider>
  )
}

// app/layout.tsx
import { Providers } from './providers'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}

// app/login/page.tsx
'use client'
import { SocialAuthButtons } from '@social-auth/react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()

  return (
    <SocialAuthButtons
      googleClientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!}
      appleClientId={process.env.NEXT_PUBLIC_APPLE_CLIENT_ID!}
      appleRedirectURI={process.env.NEXT_PUBLIC_APPLE_REDIRECT_URI!}
      onSuccess={(provider, user) => {
        // verify the token on your server, then:
        router.push('/dashboard')
      }}
    />
  )
}
```

### Vite + React

```tsx
// main.tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { AuthProvider } from '@social-auth/react'
import App from './App'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider googleClientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <App />
    </AuthProvider>
  </React.StrictMode>
)
```

### Create React App

```tsx
// index.tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { AuthProvider } from '@social-auth/react'
import App from './App'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <AuthProvider googleClientId={process.env.REACT_APP_GOOGLE_CLIENT_ID}>
    <App />
  </AuthProvider>
)
```

---

## TypeScript Reference

All types are exported from the package:

```ts
import type {
  // User objects
  GoogleUser,
  AppleUser,

  // Raw SDK responses (for advanced use)
  GoogleCredentialResponse,
  AppleSignInSuccessResponse,
  AppleSignInError,

  // Component props (for wrapper components)
  GoogleSignInButtonProps,
  AppleSignInButtonProps,
  SocialAuthButtonsProps,
  AuthProviderProps,

  // Hook return types
  UseGoogleAuthReturn,
  UseAppleAuthReturn,
  UseGoogleOneTapOptions,
  AppleSignInConfig,

  // Context / shared state
  AuthState,
  AuthProviderType,   // = 'google' | 'apple'

  // JWT claims (for server-side reference)
  GoogleJwtClaims,
  AppleJwtClaims,
} from '@social-auth/react'
```

**Narrowing the union user type:**

```ts
import type { GoogleUser, AppleUser } from '@social-auth/react'

function handleSuccess(provider: 'google' | 'apple', user: GoogleUser | AppleUser) {
  if (provider === 'google') {
    const googleUser = user as GoogleUser
    console.log(googleUser.picture) // available
  } else {
    const appleUser = user as AppleUser
    console.log(appleUser.isPrivateEmail) // available
  }
}
```

---

## Troubleshooting

### Google button doesn't appear

- Make sure `<AuthProvider googleClientId="...">` is an ancestor of the button.
- Verify the Client ID is correct and the domain is in **Authorised JavaScript origins** in Google Cloud Console.
- Check the browser console for errors from the Google Identity Services SDK.

### Apple button doesn't appear

- The Apple JS SDK is loaded lazily from Apple's CDN — check for network errors in the browser.
- Ensure your `redirectURI` is registered in the Apple developer portal.
- Apple Sign-In requires HTTPS in production (localhost is exempt).
- The button container needs explicit `width` and `height` — the defaults are `200 × 44`.

### `useAuth` / hooks throw "must be used within <AuthProvider>"

All hooks and components must be rendered inside `<AuthProvider>`. Move `<AuthProvider>` higher in your component tree.

### Apple name/email is `null` after sign-in

This is expected behaviour from Apple. Name and email are only provided on the **very first** sign-in. On subsequent sign-ins Apple returns only the `id`. Store the user's name and email in your database on first sign-in.

### "Failed to load Apple Sign-In SDK"

The Apple SDK URL is loaded from Apple's CDN (`appleid.cdn-apple.com`). Check:
1. The user's network has access to Apple's CDN.
2. Your Content Security Policy (CSP) allows `script-src appleid.cdn-apple.com`.

**CSP header to add:**
```
Content-Security-Policy: script-src 'self' appleid.cdn-apple.com accounts.google.com;
```

### Google One Tap doesn't appear

One Tap is suppressed by Google in several cases:
- The user has dismissed it multiple times (exponential backoff).
- Third-party cookies are blocked (common in Safari).
- The user is already signed in to the same account.
- Running on `localhost` without a valid Client ID.

### TypeScript: `Property 'AppleID' does not exist on type 'Window'`

The library ships `apple-sdk.d.ts` which augments `Window`. If you see this error, confirm the library is properly installed and your `tsconfig.json` includes the `node_modules/@social-auth/react` type declarations.

---

## License

MIT © [Nimap Infotech](https://nimapinfotech.com)
# Reusable-Front-End-for-Sign-in-with-Google-And-Apple
