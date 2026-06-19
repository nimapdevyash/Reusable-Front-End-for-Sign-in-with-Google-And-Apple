---
id: apple-setup
title: Apple Developer Console Setup
---

# Apple Developer Console Setup

Apple Sign-In requires an Apple Developer account ($99/year). This guide walks through the full setup.

## Prerequisites

- An active [Apple Developer Program](https://developer.apple.com/programs/) membership
- Your app's bundle ID registered (App ID)
- A domain you control served over HTTPS

## Step 1 — Enable Sign in with Apple for your App ID

1. Log into [Apple Developer Console](https://developer.apple.com/account/)
2. Go to **Certificates, Identifiers & Profiles → Identifiers**
3. Find your App ID (or create one) and click on it
4. Scroll to **Sign In with Apple** and check the box
5. Click **Save**

## Step 2 — Create a Services ID

The Services ID is your `clientId` for web-based Sign in with Apple. It is separate from your App ID.

1. In Identifiers, click the **+** button
2. Select **Services IDs** and click **Continue**
3. Enter a description (e.g. "My App Web Service")
4. Enter an Identifier — use reverse domain notation: `com.example.yourapp.web`
5. Click **Continue** then **Register**

## Step 3 — Configure the Services ID

1. Click on the Services ID you just created
2. Check **Sign In with Apple**
3. Click **Configure** next to Sign In with Apple
4. Set the **Primary App ID** to your App ID from Step 1
5. Under **Domains and Subdomains**, add your domain: `yourapp.com`
6. Under **Return URLs**, add your callback URL: `https://yourapp.com/auth/apple/callback`
   - For local development, Apple does not allow `localhost` return URLs in the Services ID config. Use a tunnel like [ngrok](https://ngrok.com/) or handle the callback in production only.
7. Click **Next** then **Done**, then **Continue** and **Save**

## Step 4 — Configure your environment

```bash title=".env"
VITE_APPLE_CLIENT_ID=com.example.yourapp.web
VITE_APPLE_REDIRECT_URI=https://yourapp.com/auth/apple/callback
```

## Step 5 — Create a private key (for server-side verification)

You need a private key to generate a client secret for server-side token verification.

1. In **Certificates, Identifiers & Profiles → Keys**, click **+**
2. Enter a name, check **Sign In with Apple**
3. Click **Configure**, select your Primary App ID
4. Click **Save** then **Continue** then **Register**
5. Download the `.p8` file — **you can only download it once**
6. Note the **Key ID** shown on screen

Store this key securely on your server. See [Server-Side Verification →](/docs/guides/server-side-verification)

## Local development

Apple's JS SDK can render the button on localhost and will open the sign-in popup. However:
- The redirect after sign-in cannot go to `localhost`
- Use `usePopup: true` (which is the default in this library) — this keeps the entire flow in a popup and never redirects the main window

With `usePopup: true`, you don't need a real return URL for local development. You can pass any placeholder HTTPS URL:

```tsx
// Works locally with usePopup: true (the library's default)
<AppleSignInButton
  clientId="com.example.yourapp.web"
  redirectURI="https://yourapp.com/auth/apple/callback"  // not hit in popup mode
  onSuccess={(user) => console.log(user)}
/>
```

## Common issues

### Button not rendering
- The Apple JS SDK was blocked by an ad blocker or failed to load. Check the network tab.
- Your Services ID is not configured or not saved correctly.

### "invalid_client"
- The `clientId` doesn't match a registered Services ID.
- The domain you're on is not in the Services ID's Domains list.

### No email/name in response
- This is expected on second and subsequent sign-ins. Apple only sends user info once.
- Check that you're requesting `scope: 'name email'`.

### "invalid_grant" on server-side token exchange
- The client secret has expired. Apple client secrets expire after 6 months. Regenerate and redeploy.

## Production checklist

- [ ] Services ID registered and configured with your production domain
- [ ] Return URL registered and matches `appleRedirectURI` prop exactly
- [ ] Private key stored securely (not in source control)
- [ ] Key ID and Team ID noted for client secret generation
- [ ] App ID has Sign In with Apple capability enabled
