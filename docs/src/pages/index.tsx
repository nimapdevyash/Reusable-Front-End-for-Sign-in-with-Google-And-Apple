import React from 'react'
import clsx from 'clsx'
import Link from '@docusaurus/Link'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import Layout from '@theme/Layout'
import Heading from '@theme/Heading'
import styles from './index.module.css'

type FeatureItem = {
  title: string
  description: React.ReactNode
}

const features: FeatureItem[] = [
  {
    title: 'Google & Apple in one package',
    description: (
      <>
        One unified API for both Google Identity Services and Apple Sign-In. Drop in{' '}
        <code>&lt;SocialAuthButtons&gt;</code> or use the individual components independently.
      </>
    ),
  },
  {
    title: 'Fully typed with TypeScript',
    description: (
      <>
        Every prop, return value, and callback is typed. Rich IntelliSense for credentials,
        user profiles, error shapes, and configuration options.
      </>
    ),
  },
  {
    title: 'Hooks-first architecture',
    description: (
      <>
        Access auth state anywhere with <code>useGoogleAuth()</code> and{' '}
        <code>useAppleAuth()</code>. React Context keeps sign-in state consistent across your
        component tree.
      </>
    ),
  },
  {
    title: 'Zero CSS opinion',
    description: (
      <>
        Components render official SDK buttons inside a wrapper div. Pass{' '}
        <code>className</code> and <code>style</code> to control layout — no opinionated
        stylesheets to fight.
      </>
    ),
  },
  {
    title: 'Google One Tap support',
    description: (
      <>
        Activate the One Tap prompt anywhere in your app with the{' '}
        <code>useGoogleOneTap()</code> hook. Users sign in with a single click on the floating
        overlay.
      </>
    ),
  },
  {
    title: 'Server-side ready',
    description: (
      <>
        Includes a guide and utilities for verifying Google and Apple identity tokens on your
        server. The client-side library decodes JWTs for display — never trusts unverified
        claims for auth decisions.
      </>
    ),
  },
]

function Feature({ title, description }: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center padding-horiz--md" style={{ paddingBottom: '2rem' }}>
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  )
}

function HomepageHero() {
  const { siteConfig } = useDocusaurusContext()
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/docs/getting-started/installation">
            Get Started →
          </Link>
          <Link
            className="button button--outline button--secondary button--lg"
            to="/docs/examples/basic"
            style={{ marginLeft: 12 }}
          >
            See Examples
          </Link>
        </div>
        <div style={{ marginTop: 32, fontFamily: 'monospace', background: 'rgba(255,255,255,0.1)', padding: '12px 24px', borderRadius: 8, display: 'inline-block' }}>
          npm install @social-auth/react
        </div>
      </div>
    </header>
  )
}

export default function Home(): React.ReactNode {
  const { siteConfig } = useDocusaurusContext()
  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <HomepageHero />
      <main>
        <section style={{ padding: '4rem 0' }}>
          <div className="container">
            <div className="row">
              {features.map((props, idx) => (
                <Feature key={idx} {...props} />
              ))}
            </div>
          </div>
        </section>

        <section style={{ background: 'var(--ifm-color-emphasis-100)', padding: '4rem 0' }}>
          <div className="container" style={{ maxWidth: 800 }}>
            <Heading as="h2" style={{ textAlign: 'center', marginBottom: 32 }}>
              30-second setup
            </Heading>
            <pre style={{ background: '#0f172a', color: '#e2e8f0', padding: '24px', borderRadius: 12, overflow: 'auto' }}>
{`import { AuthProvider, SocialAuthButtons } from '@social-auth/react'

function App() {
  return (
    <AuthProvider googleClientId="YOUR_GOOGLE_CLIENT_ID">
      <SocialAuthButtons
        googleClientId="YOUR_GOOGLE_CLIENT_ID"
        appleClientId="com.your.app"
        appleRedirectURI="https://yourapp.com/auth/apple"
        onSuccess={(provider, user) =>
          console.log(\`Signed in via \${provider}:\`, user)
        }
      />
    </AuthProvider>
  )
}`}
            </pre>
          </div>
        </section>
      </main>
    </Layout>
  )
}
