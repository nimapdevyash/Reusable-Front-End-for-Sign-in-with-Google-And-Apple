---
id: installation
title: Installation
---

# Installation

## Requirements

| Requirement | Version |
|---|---|
| Node.js | ≥ 18.0.0 |
| React | ≥ 17.0.0 |
| React DOM | ≥ 17.0.0 |
| TypeScript (optional) | ≥ 5.0.0 |

## Install the package

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="npm" label="npm" default>

```bash
npm install @social-auth/react
```

  </TabItem>
  <TabItem value="pnpm" label="pnpm">

```bash
pnpm add @social-auth/react
```

  </TabItem>
  <TabItem value="yarn" label="yarn">

```bash
yarn add @social-auth/react
```

  </TabItem>
</Tabs>

`@react-oauth/google` is a bundled dependency — you do not need to install it separately.

## What gets installed

```
@social-auth/react
├── dist/
│   ├── index.js        (ESM)
│   ├── index.cjs       (CommonJS)
│   └── index.d.ts      (TypeScript declarations)
```

The Apple Sign-In SDK (`appleid.cdn-apple.com`) is loaded at runtime via a dynamically-injected `<script>` tag when the `<AppleSignInButton>` component mounts. No additional npm package is required.

## Before you start

You need two things before any button will work:

1. **Google**: A Google OAuth 2.0 Client ID — [see the Google Setup guide →](/docs/guides/google-setup)
2. **Apple**: An Apple Services ID and a registered return URL — [see the Apple Setup guide →](/docs/guides/apple-setup)

Both are free with a Google or Apple developer account.

## Framework notes

### Next.js

The Apple SDK script tag is injected client-side. In Next.js App Router, mark any component that uses `<AppleSignInButton>` or `useAppleAuth()` with `'use client'`.

```tsx title="app/login/page.tsx"
'use client'

import { AuthProvider, SocialAuthButtons } from '@social-auth/react'

export default function LoginPage() {
  return (
    <AuthProvider googleClientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!}>
      <SocialAuthButtons ... />
    </AuthProvider>
  )
}
```

### Remix

Remix SSR renders components on the server. Wrap auth components in a `<ClientOnly>` boundary, or use the `useEffect` pattern to delay rendering until the client has hydrated.

### Vite / Create React App

Works out of the box with no additional configuration.
