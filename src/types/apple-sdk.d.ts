// Type declarations for the Apple Sign-In JS SDK
// Loaded from https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js

interface AppleIDAuthInitConfig {
  clientId: string
  scope?: string
  redirectURI: string
  state?: string
  nonce?: string
  responseType?: string
  responseMode?: string
  usePopup?: boolean
}

interface AppleIDSignInResponse {
  authorization: {
    code: string
    id_token: string
    state?: string
  }
  user?: {
    email: string
    name?: {
      firstName?: string
      lastName?: string
    }
  }
}

interface AppleIDAuth {
  init(config: AppleIDAuthInitConfig): void
  signIn(): Promise<AppleIDSignInResponse>
}

interface AppleIDNamespace {
  auth: AppleIDAuth
}

// Augment the Window interface — this file is a script (no imports/exports),
// so the declaration applies globally without needing `declare global {}`.
interface Window {
  AppleID?: AppleIDNamespace
}
