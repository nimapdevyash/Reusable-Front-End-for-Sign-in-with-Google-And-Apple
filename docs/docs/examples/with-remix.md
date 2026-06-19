---
id: with-remix
title: Remix Example
---

# Remix Example

Remix renders on the server by default. Use `ClientOnly` (from `remix-utils`) or a `useEffect`-gated render to avoid hydration mismatches.

## Setup

```bash
npm install @social-auth/react remix-utils
```

## Root layout provider

```tsx title="app/root.tsx"
import { Links, Meta, Outlet, Scripts } from '@remix-run/react'
import { AuthProvider } from '@social-auth/react'

export default function App() {
  return (
    <html lang="en">
      <head>
        <Meta />
        <Links />
      </head>
      <body>
        <AuthProvider googleClientId={window.ENV.GOOGLE_CLIENT_ID}>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  )
}
```

## Login route

```tsx title="app/routes/login.tsx"
import { ClientOnly } from 'remix-utils/client-only'
import { SocialAuthButtons } from '@social-auth/react'

export default function LoginRoute() {
  return (
    <main style={{ maxWidth: 400, margin: '80px auto' }}>
      <h1>Sign in</h1>
      <ClientOnly fallback={<p>Loading sign-in options...</p>}>
        {() => (
          <SocialAuthButtons
            googleClientId={window.ENV.GOOGLE_CLIENT_ID}
            appleClientId={window.ENV.APPLE_CLIENT_ID}
            appleRedirectURI={window.ENV.APPLE_REDIRECT_URI}
            onSuccess={async (provider, user) => {
              const token = provider === 'google'
                ? (user as any).credential
                : (user as any).identityToken

              await fetch(`/api/auth/${provider}`, {
                method: 'POST',
                body: JSON.stringify({ token }),
              })

              window.location.href = '/dashboard'
            }}
          />
        )}
      </ClientOnly>
    </main>
  )
}
```

## Passing env vars to the browser

```tsx title="app/root.tsx"
import { json } from '@remix-run/node'
import { useLoaderData } from '@remix-run/react'

export function loader() {
  return json({
    ENV: {
      GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID!,
      APPLE_CLIENT_ID: process.env.APPLE_CLIENT_ID!,
      APPLE_REDIRECT_URI: process.env.APPLE_REDIRECT_URI!,
    }
  })
}

export default function App() {
  const { ENV } = useLoaderData<typeof loader>()

  return (
    <html>
      <body>
        <AuthProvider googleClientId={ENV.GOOGLE_CLIENT_ID}>
          <Outlet />
        </AuthProvider>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.ENV = ${JSON.stringify(ENV)}`,
          }}
        />
      </body>
    </html>
  )
}
```

## Action handler

```tsx title="app/routes/api.auth.$provider.ts"
import { json, ActionFunctionArgs } from '@remix-run/node'
import { OAuth2Client } from 'google-auth-library'

export async function action({ request, params }: ActionFunctionArgs) {
  const { token } = await request.json()
  const provider = params.provider

  if (provider === 'google') {
    const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)
    const ticket = await client.verifyIdToken({ idToken: token, audience: process.env.GOOGLE_CLIENT_ID })
    const payload = ticket.getPayload()!
    // set session, create user, etc.
    return json({ userId: payload.sub })
  }

  // Apple verification similar to Next.js example
  return json({ error: 'Unknown provider' }, { status: 400 })
}
```
