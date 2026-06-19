---
id: google-setup
title: Google Developer Console Setup
---

# Google Developer Console Setup

This guide walks through creating a Google OAuth 2.0 Client ID from scratch.

## Step 1 — Create or select a project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click the project dropdown at the top
3. Click **New Project** (or select an existing one)
4. Give it a name and click **Create**

## Step 2 — Configure the OAuth consent screen

Before creating credentials, you must configure what users see when authorising.

1. In the left sidebar, go to **APIs & Services → OAuth consent screen**
2. Choose **External** (for apps available to any Google user) or **Internal** (Google Workspace only)
3. Fill in:
   - **App name** — shown on the consent screen
   - **User support email** — your email
   - **Developer contact information** — your email
4. Click **Save and Continue**
5. On the Scopes page, add `openid`, `email`, and `profile`
6. Click **Save and Continue** through the remaining steps

## Step 3 — Create OAuth 2.0 credentials

1. Go to **APIs & Services → Credentials**
2. Click **+ Create Credentials → OAuth client ID**
3. Select **Web application** as the application type
4. Give it a name (e.g. "My App Web Client")
5. Under **Authorized JavaScript origins**, add:
   - `http://localhost:5173` (or your Vite dev port)
   - `http://localhost:3000` (if using CRA or Next.js dev)
   - `https://yourproductiondomain.com`
6. Under **Authorized redirect URIs**, add the same origins (Google Sign-In doesn't use redirect URIs for the button flow, but the field accepts them)
7. Click **Create**

You'll see a dialog with your **Client ID** — it looks like:
```
123456789012-abcdefghijklmnopqrstuvwxyz012345.apps.googleusercontent.com
```

Copy this value.

## Step 4 — Configure your environment

```bash title=".env"
VITE_GOOGLE_CLIENT_ID=123456789012-abcdefghijklmnopqrstuvwxyz012345.apps.googleusercontent.com
```

## Step 5 — Verify it works

```tsx
import { AuthProvider, GoogleSignInButton } from '@social-auth/react'

function App() {
  return (
    <AuthProvider googleClientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <GoogleSignInButton
        clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}
        onSuccess={(user) => console.log(user)}
      />
    </AuthProvider>
  )
}
```

Open your app on `localhost` and click the button. You should see Google's account picker.

## Common issues

### "The OAuth client was not found"
The Client ID is wrong or for the wrong project. Double-check the value in Google Cloud Console.

### "redirect_uri_mismatch"
Your current origin is not in the **Authorized JavaScript origins** list. Add it and wait a few minutes for the change to propagate.

### Button doesn't appear
The Google GIS script may be blocked by an ad blocker or CSP. Check the browser console for errors.

### "idpiframe_initialization_failed"
Third-party cookies may be blocked. Google One Tap requires them; the standard button does not.

## Production checklist

- [ ] Add your production domain to **Authorized JavaScript origins**
- [ ] Set app to **Published** in OAuth consent screen (removes the "unverified app" warning)
- [ ] If scopes beyond `openid email profile` are needed, complete Google's verification process
- [ ] Store the Client ID in environment variables, never commit to source control
