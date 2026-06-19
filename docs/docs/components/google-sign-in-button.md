---
id: google-sign-in-button
title: GoogleSignInButton
---

# `<GoogleSignInButton>`

Renders the official Google Identity Services sign-in button. The button appearance is governed by Google's brand guidelines and controlled through props.

## Import

```tsx
import { GoogleSignInButton } from '@social-auth/react'
```

## Basic usage

```tsx
import { AuthProvider, GoogleSignInButton } from '@social-auth/react'
import type { GoogleUser } from '@social-auth/react'

function LoginPage() {
  function handleSuccess(user: GoogleUser) {
    console.log('Signed in:', user.email)
    // Send user.credential to your server for verification
  }

  return (
    <AuthProvider googleClientId="YOUR_GOOGLE_CLIENT_ID">
      <GoogleSignInButton
        clientId="YOUR_GOOGLE_CLIENT_ID"
        onSuccess={handleSuccess}
        onError={() => console.error('Sign-in failed')}
      />
    </AuthProvider>
  )
}
```

## Props

<div className="prop-table">

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `clientId` | `string` | Yes | — | Your Google OAuth 2.0 Client ID |
| `onSuccess` | `(user: GoogleUser, raw: GoogleCredentialResponse) => void` | Yes | — | Called with the decoded user on success |
| `onError` | `() => void` | No | — | Called when sign-in fails or is cancelled |
| `text` | `'signin_with' \| 'signup_with' \| 'continue_with' \| 'signin'` | No | `'signin_with'` | Text shown in the button |
| `theme` | `'outline' \| 'filled_blue' \| 'filled_black'` | No | `'outline'` | Visual theme |
| `size` | `'large' \| 'medium' \| 'small'` | No | `'large'` | Button size |
| `shape` | `'rectangular' \| 'pill' \| 'circle' \| 'square'` | No | `'rectangular'` | Button shape |
| `width` | `number` | No | — | Button width in pixels (200–400) |
| `locale` | `string` | No | — | BCP 47 locale (e.g. `'fr'`, `'de'`) |
| `useOneTap` | `boolean` | No | `false` | Also show the One Tap prompt |
| `className` | `string` | No | — | CSS class applied to wrapper `<div>` |
| `style` | `React.CSSProperties` | No | — | Inline styles on wrapper `<div>` |

</div>

## The `GoogleUser` object

Your `onSuccess` callback receives a decoded `GoogleUser`:

```ts
interface GoogleUser {
  id: string             // Google user ID (stable, use as primary key)
  name: string | null    // Full display name
  givenName: string | null
  familyName: string | null
  email: string | null   // Email address
  emailVerified: boolean // Always true for Google accounts
  picture: string | null // Profile picture URL
  credential: string     // Raw JWT — send to your server to verify
}
```

## Themes

```tsx
// Default — white background with border
<GoogleSignInButton clientId={...} onSuccess={...} theme="outline" />

// Blue background (Google brand blue)
<GoogleSignInButton clientId={...} onSuccess={...} theme="filled_blue" />

// Black background
<GoogleSignInButton clientId={...} onSuccess={...} theme="filled_black" />
```

## Shapes

```tsx
// Standard (default)
<GoogleSignInButton shape="rectangular" ... />

// Pill (rounded ends)
<GoogleSignInButton shape="pill" ... />

// Icon-only circle
<GoogleSignInButton shape="circle" size="medium" ... />

// Icon-only square
<GoogleSignInButton shape="square" size="medium" ... />
```

:::note Icon-only shapes
`circle` and `square` show only the Google logo. Use `size="medium"` or `size="small"` with these shapes.
:::

## Sizes

| `size` | Approximate height |
|---|---|
| `large` | 40px |
| `medium` | 32px |
| `small` | 20px |

## Custom width

```tsx
<GoogleSignInButton
  clientId={...}
  onSuccess={...}
  width={320}  // pixels, 200–400
/>
```

## Locale

```tsx
<GoogleSignInButton
  clientId={...}
  onSuccess={...}
  locale="fr"  // renders in French
/>
```

## One Tap

Enable the Google One Tap floating prompt alongside the button:

```tsx
<GoogleSignInButton
  clientId={...}
  onSuccess={handleSuccess}
  useOneTap={true}
/>
```

For more control over One Tap, use [`useGoogleOneTap()`](/docs/hooks/use-google-one-tap) directly.

## Layout example

```tsx
// Centred button at a fixed width
<GoogleSignInButton
  clientId={...}
  onSuccess={...}
  style={{ display: 'flex', justifyContent: 'center' }}
  width={280}
/>
```

## Server-side verification

The `credential` field of `GoogleUser` is the raw JWT. Send it to your server:

```ts
// Client — send credential to server
onSuccess={(user) => {
  await fetch('/api/auth/google', {
    method: 'POST',
    body: JSON.stringify({ credential: user.credential }),
  })
}}
```

```ts
// Server — verify with google-auth-library
import { OAuth2Client } from 'google-auth-library'

const client = new OAuth2Client(GOOGLE_CLIENT_ID)
const ticket = await client.verifyIdToken({ idToken: credential, audience: GOOGLE_CLIENT_ID })
const payload = ticket.getPayload() // verified claims
```

See the full [Server-Side Verification guide →](/docs/guides/server-side-verification)
