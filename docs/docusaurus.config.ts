import { themes as prismThemes } from 'prism-react-renderer'
import type { Config } from '@docusaurus/types'
import type * as Preset from '@docusaurus/preset-classic'

const config: Config = {
  title: '@social-auth/react',
  tagline: 'Reusable Google & Apple Sign-In components for React',
  favicon: 'img/favicon.ico',

  url: 'https://social-auth-react.dev',
  baseUrl: '/',

  organizationName: 'your-org',
  projectName: 'social-auth-react',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/your-org/social-auth-react/tree/main/docs/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: '@social-auth/react',
      logo: {
        alt: 'Social Auth Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          href: 'https://github.com/your-org/social-auth-react',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            { label: 'Getting Started', to: '/docs/getting-started/installation' },
            { label: 'Google Sign-In', to: '/docs/components/google-sign-in-button' },
            { label: 'Apple Sign-In', to: '/docs/components/apple-sign-in-button' },
          ],
        },
        {
          title: 'Resources',
          items: [
            { label: 'Google Identity Services', href: 'https://developers.google.com/identity/gsi/web' },
            { label: 'Sign in with Apple', href: 'https://developer.apple.com/sign-in-with-apple/' },
          ],
        },
        {
          title: 'More',
          items: [
            { label: 'GitHub', href: 'https://github.com/your-org/social-auth-react' },
            { label: 'npm', href: 'https://npmjs.com/package/@social-auth/react' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} @social-auth/react. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'typescript', 'tsx'],
    },
    algolia: undefined,
  } satisfies Preset.ThemeConfig,
}

export default config
