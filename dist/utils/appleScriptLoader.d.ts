/**
 * Loads the Apple Sign-In JS SDK as a singleton.
 *
 * Safe to call multiple times — subsequent calls return the same promise
 * and the script tag is only inserted once.
 */
export declare function loadAppleSDK(): Promise<void>;
/** Returns true if the Apple SDK is already loaded and available */
export declare function isAppleSDKLoaded(): boolean;
