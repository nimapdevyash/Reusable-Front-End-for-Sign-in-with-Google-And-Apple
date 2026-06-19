---
id: with-next-js
title: Next.js Example
---

# Next.js Example

## App Router (Next.js 13+)

Social auth components use browser APIs and must be client components.

```tsx title="app/providers.tsx"
'use client'

import { AuthProvider } from '@social-auth/react'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider googleClientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!}>
      {children}
    </AuthProvider>
  )
}
```

```tsx title="app/layout.tsx"
import { Providers } from './providers'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
```

```tsx title="app/login/page.tsx"
'use client'

import { useRouter } from 'next/navigation'
import { SocialAuthButtons } from '@social-auth/react'
import type { GoogleUser, AppleUser } from '@social-auth/react'

export default function LoginPage() {
  const router = useRouter()

  async function handleSuccess(provider: string, user: GoogleUser | AppleUser) {
    const token = provider === 'google'
      ? (user as GoogleUser).credential
      : (user as AppleUser).identityToken

    const res = await fetch(`/api/auth/${provider}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    })

    if (res.ok) router.push('/dashboard')
  }

  return (
    <main style={{ maxWidth: 400, margin: '80px auto' }}>
      <h1>Sign in</h1>
      <SocialAuthButtons
        googleClientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!}
        appleClientId={process.env.NEXT_PUBLIC_APPLE_CLIENT_ID!}
        appleRedirectURI={process.env.NEXT_PUBLIC_APPLE_REDIRECT_URI!}
        onSuccess={handleSuccess}
      />
    </main>
  )
}
```

## API route handlers

```ts title="app/api/auth/google/route.ts"
import { NextRequest, NextResponse } from 'next/server'
import { OAuth2Client } from 'google-auth-library'

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)

export async function POST(req: NextRequest) {
  const { token } = await req.json()

  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    })
    const payload = ticket.getPayload()!

    // Create/update user in database
    // Set session/cookie

    return NextResponse.json({ success: true, userId: payload.sub })
  } catch {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
  }
}
```

```ts title="app/api/auth/apple/route.ts"
import { NextRequest, NextResponse } from 'next/server'
import appleSignin from 'apple-signin-auth'

export async function POST(req: NextRequest) {
  const { token } = await req.json()

  try {
    const claims = await appleSignin.verifyIdToken(token, {
      audience: process.env.APPLE_CLIENT_ID,
    })

    return NextResponse.json({ success: true, userId: claims.sub })
  } catch {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
  }
}
```

## Environment variables

```bash title=".env.local"
# Public — safe to expose to browser
NEXT_PUBLIC_GOOGLE_CLIENT_ID=...
NEXT_PUBLIC_APPLE_CLIENT_ID=com.example.yourapp
NEXT_PUBLIC_APPLE_REDIRECT_URI=https://yourapp.com/api/auth/apple/callback

# Private — server only
GOOGLE_CLIENT_ID=...
APPLE_CLIENT_ID=com.example.yourapp
APPLE_TEAM_ID=XXXXXXXXXX
APPLE_KEY_ID=XXXXXXXXXX
# APPLE_PRIVATE_KEY path or inline value
```
