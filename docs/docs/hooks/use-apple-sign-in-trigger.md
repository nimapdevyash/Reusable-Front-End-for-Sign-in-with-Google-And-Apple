---
id: use-apple-sign-in-trigger
title: useAppleSignInTrigger
---

# `useAppleSignInTrigger()`

Returns an async function that programmatically triggers the Apple Sign-In popup. Use this when you want a fully custom-styled button that calls Apple auth on click.

## Import

```tsx
import { useAppleSignInTrigger } from '@social-auth/react'
```

## Usage

```tsx
import { AuthProvider, useAppleSignInTrigger } from '@social-auth/react'
import type { AppleUser } from '@social-auth/react'

function CustomAppleButton() {
  const triggerAppleSignIn = useAppleSignInTrigger(
    {
      clientId: 'com.example.yourapp',
      redirectURI: 'https://yourapp.com/auth/apple/callback',
      scope: 'name email',
      responseType: 'code',
      responseMode: 'query',
    },
    (user: AppleUser) => {
      console.log('Signed in with Apple:', user)
    },
    (err) => {
      console.error('Apple sign-in error:', err)
    }
  )

  return (
    <button
      onClick={triggerAppleSignIn}
      style={{
        background: '#000',
        color: '#fff',
        padding: '12px 24px',
        borderRadius: 8,
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}
    >
      {/* Custom SVG apple logo */}
      <svg viewBox="0 0 24 24" width={20} fill="currentColor">
        <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
      </svg>
      Sign in with Apple
    </button>
  )
}
```

## Parameters

```ts
function useAppleSignInTrigger(
  config: AppleSignInConfig,
  onSuccess: (user: AppleUser, raw: AppleSignInSuccessResponse) => void,
  onError?: (error: AppleSignInError) => void
): () => Promise<void>
```

### `config`

```ts
interface AppleSignInConfig {
  clientId: string
  redirectURI: string
  scope?: string        // default: 'name email'
  responseType?: string // default: 'code'
  responseMode?: string // default: 'query'
  state?: string        // optional CSRF token
  nonce?: string        // optional nonce for replay protection
}
```

### `onSuccess`
Called with the decoded `AppleUser` and raw response when sign-in succeeds.

### `onError`
Called with an `AppleSignInError` when the popup is closed or an error occurs.

## Return value

A stable async function (memoised with `useCallback`) that triggers the Apple Sign-In popup when called. Throws `Error('Apple SDK is not ready yet.')` if called before `isSDKReady` is `true`.

## Checking SDK readiness

```tsx
function CustomAppleButton() {
  const { isSDKReady } = useAppleAuth()

  const triggerAppleSignIn = useAppleSignInTrigger(config, onSuccess, onError)

  return (
    <button onClick={triggerAppleSignIn} disabled={!isSDKReady}>
      {isSDKReady ? 'Sign in with Apple' : 'Loading...'}
    </button>
  )
}
```

## When to use this vs `<AppleSignInButton>`

| Use case | Recommendation |
|---|---|
| Want Apple's official button appearance | `<AppleSignInButton>` |
| Need a fully custom button UI | `useAppleSignInTrigger()` |
| Need to pass custom `state` or `nonce` per click | `useAppleSignInTrigger()` |
| Integrating with an existing button component system | `useAppleSignInTrigger()` |

:::caution Apple HIG guidelines
Apple's Human Interface Guidelines require that Sign in with Apple buttons follow their [button appearance guidelines](https://developer.apple.com/design/human-interface-guidelines/sign-in-with-apple). Using the official `<AppleSignInButton>` is the safest way to stay compliant.
:::
