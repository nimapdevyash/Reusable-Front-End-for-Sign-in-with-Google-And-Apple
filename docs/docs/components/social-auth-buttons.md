---
id: social-auth-buttons
title: SocialAuthButtons
---

# `<SocialAuthButtons>`

A convenience component that renders both `<GoogleSignInButton>` and `<AppleSignInButton>` in a single layout-managed container. Use this when you want both buttons with minimal wiring.

## Import

```tsx
import { SocialAuthButtons } from '@social-auth/react'
```

## Basic usage

```tsx
import { AuthProvider, SocialAuthButtons } from '@social-auth/react'
import type { GoogleUser, AppleUser } from '@social-auth/react'

function LoginPage() {
  return (
    <AuthProvider googleClientId="YOUR_GOOGLE_CLIENT_ID">
      <SocialAuthButtons
        googleClientId="YOUR_GOOGLE_CLIENT_ID"
        appleClientId="com.example.yourapp"
        appleRedirectURI="https://yourapp.com/auth/apple/callback"
        onSuccess={(provider, user) => {
          if (provider === 'google') {
            const googleUser = user as GoogleUser
            // handle google user
          } else {
            const appleUser = user as AppleUser
            // handle apple user
          }
        }}
        onError={(provider, err) => console.error(provider, err)}
      />
    </AuthProvider>
  )
}
```

## Props

<div className="prop-table">

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `googleClientId` | `string` | Yes | — | Google OAuth 2.0 Client ID |
| `appleClientId` | `string` | Yes | — | Apple Services ID |
| `appleRedirectURI` | `string` | Yes | — | Apple return URL |
| `onSuccess` | `(provider: 'google' \| 'apple', user: GoogleUser \| AppleUser) => void` | Yes | — | Unified success callback |
| `onError` | `(provider: 'google' \| 'apple', error?: Error) => void` | No | — | Unified error callback |
| `layout` | `'vertical' \| 'horizontal'` | No | `'vertical'` | Button stack direction |
| `gap` | `number` | No | `12` | Gap between buttons in px |
| `className` | `string` | No | — | CSS class on container `<div>` |
| `style` | `React.CSSProperties` | No | — | Inline styles on container `<div>` |

</div>

## Layouts

```tsx
// Vertical stack (default)
<SocialAuthButtons layout="vertical" gap={16} ... />

// Side by side
<SocialAuthButtons layout="horizontal" gap={12} ... />
```

## When to use individual components instead

Use `<GoogleSignInButton>` and `<AppleSignInButton>` directly when you need:
- Different button widths per provider
- A divider element between them
- Custom error handling per provider
- One provider conditionally shown

```tsx
// Custom layout with a divider
<div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
  <GoogleSignInButton clientId={...} onSuccess={...} width={300} />
  <div style={{ textAlign: 'center', color: '#999' }}>or</div>
  <AppleSignInButton clientId={...} redirectURI={...} onSuccess={...} width={300} />
</div>
```
