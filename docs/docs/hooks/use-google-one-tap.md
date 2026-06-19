---
id: use-google-one-tap
title: useGoogleOneTap
---

# `useGoogleOneTap()`

Activates the Google One Tap floating sign-in prompt. Users see a card in the upper-right corner of the browser and can sign in with a single click.

## Import

```tsx
import { useGoogleOneTap } from '@social-auth/react'
```

## Usage

Call this hook in any component inside `<AuthProvider>`. The One Tap prompt appears automatically when the hook mounts.

```tsx
import { useGoogleOneTap } from '@social-auth/react'
import type { GoogleUser } from '@social-auth/react'

function HomePage() {
  useGoogleOneTap({
    onSuccess: (user: GoogleUser) => {
      console.log('One Tap sign-in:', user.email)
      // Send user.credential to your server
    },
    onError: () => {
      console.error('One Tap failed or was dismissed')
    },
  })

  return <main>Welcome to our app</main>
}
```

## Options

```ts
interface UseGoogleOneTapOptions {
  onSuccess: (user: GoogleUser, raw: GoogleCredentialResponse) => void
  onError?: () => void
  autoSelect?: boolean     // default: false
  cancelOnTapOutside?: boolean  // default: false
}
```

### `onSuccess`
Called with the decoded `GoogleUser` and the raw response when the user taps "Continue as ...".

### `onError`
Called if the One Tap prompt is dismissed, suppressed, or encounters an error. Google suppresses One Tap after multiple dismissals by the user — this is expected behaviour.

### `autoSelect`
When `true`, signs the user in automatically if they have exactly one Google account that previously consented. No prompt is shown to the user.

```tsx
useGoogleOneTap({
  onSuccess: handleSuccess,
  autoSelect: true,  // silent sign-in if possible
})
```

### `cancelOnTapOutside`
When `true`, closes the One Tap prompt if the user clicks outside it.

## Combining with the button

One Tap and the `<GoogleSignInButton>` can coexist. Use One Tap for returning users and the button for new sign-ins:

```tsx
function LoginPage() {
  const { googleUser } = useGoogleAuth()

  // Activate One Tap only when not already signed in
  useGoogleOneTap({
    onSuccess: handleSuccess,
    // Don't show if already authenticated
  })

  return (
    <div>
      <GoogleSignInButton clientId={...} onSuccess={handleSuccess} />
    </div>
  )
}
```

## Suppression

Google's SDK automatically suppresses One Tap if:
- The user has dismissed it multiple times
- The user is not signed into any Google account
- The page is not served over HTTPS (except localhost)
- A cooldown period is in effect

This is by design — the `onError` callback is called in these cases.

## CSP requirements

If your app uses a Content Security Policy, add:

```
frame-src https://accounts.google.com/;
```
