---
id: server-side-verification
title: Server-Side Verification
---

# Server-Side Verification

:::danger This step is mandatory
The client-side library decodes JWTs for display purposes only — it does NOT verify signatures. You must verify tokens on your server before trusting any claims for authentication or access control decisions.
:::

## Google token verification

### Using `google-auth-library` (recommended)

```bash
npm install google-auth-library
```

```ts title="server/auth/google.ts"
import { OAuth2Client } from 'google-auth-library'

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)

export async function verifyGoogleToken(credential: string) {
  const ticket = await client.verifyIdToken({
    idToken: credential,
    audience: process.env.GOOGLE_CLIENT_ID,
  })

  const payload = ticket.getPayload()
  if (!payload) throw new Error('Empty payload')

  return {
    id: payload.sub,             // stable Google user ID
    email: payload.email!,
    emailVerified: payload.email_verified!,
    name: payload.name,
    givenName: payload.given_name,
    familyName: payload.family_name,
    picture: payload.picture,
  }
}
```

### Express.js example

```ts title="server/routes/auth.ts"
import express from 'express'
import { verifyGoogleToken } from './auth/google'

const router = express.Router()

router.post('/auth/google', async (req, res) => {
  const { credential } = req.body

  if (!credential) return res.status(400).json({ error: 'Missing credential' })

  try {
    const user = await verifyGoogleToken(credential)
    
    // Find or create user in your database
    const dbUser = await upsertUser({
      provider: 'google',
      providerId: user.id,
      email: user.email,
      name: user.name,
    })

    // Create a session or JWT
    req.session.userId = dbUser.id

    return res.json({ user: dbUser })
  } catch (err) {
    return res.status(401).json({ error: 'Invalid Google token' })
  }
})
```

## Apple token verification

Apple token verification is more complex because it requires generating a **client secret** (a signed JWT) to exchange tokens.

### Install `apple-signin-auth`

```bash
npm install apple-signin-auth
```

### Generate a client secret

Apple client secrets are short-lived JWTs you generate using your private key. They expire after at most 6 months.

```ts title="server/auth/appleClientSecret.ts"
import jwt from 'jsonwebtoken'
import fs from 'fs'

export function generateAppleClientSecret() {
  const privateKey = fs.readFileSync('./keys/AuthKey_XXXXXXXXXX.p8')

  return jwt.sign({}, privateKey, {
    algorithm: 'ES256',
    expiresIn: '180d',
    audience: 'https://appleid.apple.com',
    issuer: process.env.APPLE_TEAM_ID,        // 10-char team ID
    subject: process.env.APPLE_CLIENT_ID,     // your Services ID
    keyid: process.env.APPLE_KEY_ID,          // 10-char key ID
  })
}
```

### Verify the identity token

```ts title="server/auth/apple.ts"
import appleSignin from 'apple-signin-auth'

export async function verifyAppleToken(identityToken: string) {
  const claims = await appleSignin.verifyIdToken(identityToken, {
    audience: process.env.APPLE_CLIENT_ID,
    ignoreExpiration: false,
  })

  return {
    id: claims.sub,
    email: claims.email ?? null,
    emailVerified: claims.email_verified === true || claims.email_verified === 'true',
    isPrivateEmail: claims.is_private_email === true || claims.is_private_email === 'true',
  }
}
```

### Express.js example

```ts title="server/routes/auth.ts"
router.post('/auth/apple', async (req, res) => {
  const { identityToken, user } = req.body
  // user contains { email, firstName, lastName } — only present on first sign-in

  if (!identityToken) return res.status(400).json({ error: 'Missing identityToken' })

  try {
    const claims = await verifyAppleToken(identityToken)

    // Merge in the user object (only on first sign-in)
    const email = user?.email ?? claims.email
    const firstName = user?.name?.firstName ?? null
    const lastName = user?.name?.lastName ?? null

    // Find or create user
    const dbUser = await upsertUser({
      provider: 'apple',
      providerId: claims.id,
      email,
      firstName,
      lastName,
    })

    req.session.userId = dbUser.id
    return res.json({ user: dbUser })
  } catch (err) {
    return res.status(401).json({ error: 'Invalid Apple token' })
  }
})
```

## Client-side: sending tokens to your server

```tsx title="src/components/LoginPage.tsx"
import { AuthProvider, SocialAuthButtons } from '@social-auth/react'
import type { GoogleUser, AppleUser } from '@social-auth/react'

async function sendToServer(provider: string, token: string, user?: unknown) {
  const response = await fetch(`/api/auth/${provider}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ [provider === 'google' ? 'credential' : 'identityToken']: token, user }),
  })
  return response.json()
}

function LoginPage() {
  return (
    <AuthProvider googleClientId={GOOGLE_CLIENT_ID}>
      <SocialAuthButtons
        googleClientId={GOOGLE_CLIENT_ID}
        appleClientId={APPLE_CLIENT_ID}
        appleRedirectURI={APPLE_REDIRECT_URI}
        onSuccess={async (provider, user) => {
          if (provider === 'google') {
            await sendToServer('google', (user as GoogleUser).credential)
          } else {
            const appleUser = user as AppleUser
            await sendToServer('apple', appleUser.identityToken, {
              email: appleUser.email,
              name: { firstName: appleUser.firstName, lastName: appleUser.lastName },
            })
          }
        }}
      />
    </AuthProvider>
  )
}
```

## Security checklist

- [ ] Google: verify token with `google-auth-library`, not manually
- [ ] Google: check `audience` matches your Client ID
- [ ] Apple: verify token signature with Apple's public keys (via `apple-signin-auth`)
- [ ] Apple: check `audience` matches your Services ID
- [ ] Store the Apple private key in a secrets manager, never in source control
- [ ] Regenerate Apple client secret before it expires (max 6 months)
- [ ] Persist Apple user's `email`, `firstName`, `lastName` on first sign-in — they won't be sent again
- [ ] Handle `isPrivateEmail: true` — configure your mail sender to support Apple's relay addresses
