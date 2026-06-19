import React, { useState } from 'react'
import {
  AuthProvider,
  GoogleSignInButton,
  AppleSignInButton,
  SocialAuthButtons,
  useGoogleAuth,
  useAppleAuth,
} from '@social-auth/react'
import type { GoogleUser, AppleUser } from '@social-auth/react'

// ---------------------------------------------------------------------------
// Replace these with your real credentials before testing
// ---------------------------------------------------------------------------
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID ?? 'YOUR_GOOGLE_CLIENT_ID'
const APPLE_CLIENT_ID = import.meta.env.VITE_APPLE_CLIENT_ID ?? 'com.example.yourapp'
const APPLE_REDIRECT_URI = import.meta.env.VITE_APPLE_REDIRECT_URI ?? 'https://example.com/auth/apple'

// ---------------------------------------------------------------------------
// Sub-components that demonstrate hook usage
// ---------------------------------------------------------------------------

function AuthStatus() {
  const { googleUser, signOut: googleSignOut } = useGoogleAuth()
  const { appleUser, signOut: appleSignOut } = useAppleAuth()

  if (!googleUser && !appleUser) return null

  const user = googleUser ?? appleUser
  const provider = googleUser ? 'Google' : 'Apple'
  const signOut = googleUser ? googleSignOut : appleSignOut

  return (
    <div style={styles.card}>
      <div style={styles.successBadge}>Signed in via {provider}</div>
      {googleUser?.picture && (
        <img src={googleUser.picture} alt="Avatar" style={styles.avatar} />
      )}
      <p style={styles.name}>{googleUser?.name ?? `${appleUser?.firstName ?? ''} ${appleUser?.lastName ?? ''}`.trim() || 'Apple User'}</p>
      <p style={styles.email}>{googleUser?.email ?? appleUser?.email ?? 'Email not available'}</p>
      <p style={styles.userId}>ID: {user?.id}</p>
      <button onClick={signOut} style={styles.signOutButton}>
        Sign out
      </button>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Demo sections
// ---------------------------------------------------------------------------

function IndividualButtonsDemo() {
  return (
    <section style={styles.section}>
      <h2 style={styles.sectionTitle}>Individual Components</h2>
      <p style={styles.description}>
        Use <code>GoogleSignInButton</code> and <code>AppleSignInButton</code> independently for full layout control.
      </p>
      <div style={styles.buttonGroup}>
        <GoogleSignInButton
          clientId={GOOGLE_CLIENT_ID}
          onSuccess={(user) => console.log('Google user:', user)}
          onError={() => console.error('Google sign-in failed')}
          theme="outline"
          size="large"
          shape="rectangular"
          text="signin_with"
        />
        <AppleSignInButton
          clientId={APPLE_CLIENT_ID}
          redirectURI={APPLE_REDIRECT_URI}
          onSuccess={(user) => console.log('Apple user:', user)}
          onError={(err) => console.error('Apple sign-in failed:', err)}
          color="black"
          width={240}
          height={44}
        />
      </div>
    </section>
  )
}

function CombinedButtonsDemo() {
  return (
    <section style={styles.section}>
      <h2 style={styles.sectionTitle}>Combined Component</h2>
      <p style={styles.description}>
        Use <code>SocialAuthButtons</code> for a single drop-in component that renders both buttons.
      </p>
      <SocialAuthButtons
        googleClientId={GOOGLE_CLIENT_ID}
        appleClientId={APPLE_CLIENT_ID}
        appleRedirectURI={APPLE_REDIRECT_URI}
        layout="vertical"
        gap={12}
        onSuccess={(provider, user) => {
          console.log(`Signed in via ${provider}:`, user)
        }}
        onError={(provider, err) => {
          console.error(`${provider} sign-in failed:`, err)
        }}
      />
    </section>
  )
}

// ---------------------------------------------------------------------------
// Root app with AuthProvider
// ---------------------------------------------------------------------------

export default function App() {
  const [activeTab, setActiveTab] = useState<'individual' | 'combined'>('individual')

  return (
    <AuthProvider googleClientId={GOOGLE_CLIENT_ID}>
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>@social-auth/react</h1>
          <p style={styles.subtitle}>Reusable Google &amp; Apple Sign-In for React</p>
        </header>

        <AuthStatus />

        <nav style={styles.tabs}>
          <button
            onClick={() => setActiveTab('individual')}
            style={activeTab === 'individual' ? styles.activeTab : styles.tab}
          >
            Individual Buttons
          </button>
          <button
            onClick={() => setActiveTab('combined')}
            style={activeTab === 'combined' ? styles.activeTab : styles.tab}
          >
            Combined Component
          </button>
        </nav>

        {activeTab === 'individual' ? <IndividualButtonsDemo /> : <CombinedButtonsDemo />}

        <footer style={styles.footer}>
          <p>
            Open the browser console to see sign-in responses. Replace the credential constants
            at the top of <code>App.tsx</code> with real values.
          </p>
        </footer>
      </div>
    </AuthProvider>
  )
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles: Record<string, React.CSSProperties> = {
  container: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    maxWidth: 640,
    margin: '0 auto',
    padding: '40px 24px',
    color: '#1a1a1a',
  },
  header: { marginBottom: 32, textAlign: 'center' },
  title: { fontSize: 28, fontWeight: 700, margin: 0 },
  subtitle: { color: '#666', marginTop: 8 },
  card: {
    background: '#f0fdf4',
    border: '1px solid #bbf7d0',
    borderRadius: 12,
    padding: 24,
    marginBottom: 24,
    textAlign: 'center',
  },
  successBadge: {
    display: 'inline-block',
    background: '#16a34a',
    color: '#fff',
    padding: '4px 12px',
    borderRadius: 9999,
    fontSize: 13,
    marginBottom: 12,
  },
  avatar: { width: 64, height: 64, borderRadius: '50%', margin: '8px auto', display: 'block' },
  name: { fontSize: 18, fontWeight: 600, margin: '4px 0' },
  email: { color: '#444', margin: '2px 0' },
  userId: { color: '#999', fontSize: 12, fontFamily: 'monospace', margin: '4px 0' },
  signOutButton: {
    marginTop: 12,
    padding: '8px 20px',
    background: '#ef4444',
    color: '#fff',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: 14,
  },
  tabs: { display: 'flex', gap: 8, marginBottom: 24 },
  tab: {
    padding: '8px 20px',
    border: '1px solid #d1d5db',
    borderRadius: 6,
    background: '#fff',
    cursor: 'pointer',
    fontSize: 14,
    color: '#374151',
  },
  activeTab: {
    padding: '8px 20px',
    border: '1px solid #2563eb',
    borderRadius: 6,
    background: '#eff6ff',
    cursor: 'pointer',
    fontSize: 14,
    color: '#2563eb',
    fontWeight: 600,
  },
  section: { marginBottom: 32 },
  sectionTitle: { fontSize: 18, fontWeight: 600, marginBottom: 8 },
  description: { color: '#555', marginBottom: 16, lineHeight: 1.5 },
  buttonGroup: { display: 'flex', flexDirection: 'column', gap: 12 },
  footer: {
    marginTop: 48,
    padding: '16px',
    background: '#f9fafb',
    borderRadius: 8,
    fontSize: 13,
    color: '#666',
    lineHeight: 1.5,
  },
}
