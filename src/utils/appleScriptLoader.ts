const APPLE_SDK_URL =
  'https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/en_US/appleid.auth.js'
const SCRIPT_ID = 'apple-signin-sdk'

let loadPromise: Promise<void> | null = null

/**
 * Loads the Apple Sign-In JS SDK as a singleton.
 *
 * Safe to call multiple times — subsequent calls return the same promise
 * and the script tag is only inserted once.
 */
export function loadAppleSDK(): Promise<void> {
  if (loadPromise) return loadPromise

  // Script already in DOM (e.g. SSR hydration or HMR)
  if (document.getElementById(SCRIPT_ID)) {
    loadPromise = Promise.resolve()
    return loadPromise
  }

  loadPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.id = SCRIPT_ID
    script.src = APPLE_SDK_URL
    script.async = true
    script.defer = true

    script.addEventListener('load', () => resolve())
    script.addEventListener('error', () => {
      loadPromise = null // allow retry
      reject(new Error('Failed to load Apple Sign-In SDK. Check your network connection.'))
    })

    document.head.appendChild(script)
  })

  return loadPromise
}

/** Returns true if the Apple SDK is already loaded and available */
export function isAppleSDKLoaded(): boolean {
  return typeof window !== 'undefined' && 'AppleID' in window
}
