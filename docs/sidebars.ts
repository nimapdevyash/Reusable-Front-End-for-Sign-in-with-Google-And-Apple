import type { SidebarsConfig } from '@docusaurus/plugin-content-docs'

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Introduction',
      collapsed: false,
      items: ['intro'],
    },
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        'getting-started/installation',
        'getting-started/quick-start',
        'getting-started/configuration',
      ],
    },
    {
      type: 'category',
      label: 'Components',
      collapsed: false,
      items: [
        'components/google-sign-in-button',
        'components/apple-sign-in-button',
        'components/social-auth-buttons',
        'components/auth-provider',
      ],
    },
    {
      type: 'category',
      label: 'Hooks',
      collapsed: false,
      items: [
        'hooks/use-google-auth',
        'hooks/use-apple-auth',
        'hooks/use-google-one-tap',
        'hooks/use-apple-sign-in-trigger',
      ],
    },
    {
      type: 'category',
      label: 'Guides',
      collapsed: false,
      items: [
        'guides/google-setup',
        'guides/apple-setup',
        'guides/server-side-verification',
        'guides/custom-buttons',
        'guides/typescript',
      ],
    },
    {
      type: 'category',
      label: 'API Reference',
      collapsed: true,
      items: [
        'api/google-types',
        'api/apple-types',
        'api/utilities',
      ],
    },
    {
      type: 'category',
      label: 'Examples',
      collapsed: true,
      items: [
        'examples/basic',
        'examples/with-next-js',
        'examples/with-remix',
      ],
    },
  ],
}

export default sidebars
