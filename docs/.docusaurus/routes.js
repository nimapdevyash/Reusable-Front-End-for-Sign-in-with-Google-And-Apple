import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/docs',
    component: ComponentCreator('/docs', '755'),
    routes: [
      {
        path: '/docs',
        component: ComponentCreator('/docs', '7dd'),
        routes: [
          {
            path: '/docs',
            component: ComponentCreator('/docs', '2e8'),
            routes: [
              {
                path: '/docs/',
                component: ComponentCreator('/docs/', '698'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/apple-types',
                component: ComponentCreator('/docs/api/apple-types', 'a99'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/google-types',
                component: ComponentCreator('/docs/api/google-types', 'd9d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/api/utilities',
                component: ComponentCreator('/docs/api/utilities', '0de'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/components/apple-sign-in-button',
                component: ComponentCreator('/docs/components/apple-sign-in-button', '64b'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/components/auth-provider',
                component: ComponentCreator('/docs/components/auth-provider', '9ba'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/components/google-sign-in-button',
                component: ComponentCreator('/docs/components/google-sign-in-button', 'e08'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/components/social-auth-buttons',
                component: ComponentCreator('/docs/components/social-auth-buttons', 'e3c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/examples/basic',
                component: ComponentCreator('/docs/examples/basic', 'da9'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/examples/with-next-js',
                component: ComponentCreator('/docs/examples/with-next-js', 'a53'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/examples/with-remix',
                component: ComponentCreator('/docs/examples/with-remix', 'e45'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/getting-started/configuration',
                component: ComponentCreator('/docs/getting-started/configuration', '468'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/getting-started/installation',
                component: ComponentCreator('/docs/getting-started/installation', '267'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/getting-started/quick-start',
                component: ComponentCreator('/docs/getting-started/quick-start', '09c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/guides/apple-setup',
                component: ComponentCreator('/docs/guides/apple-setup', '65c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/guides/custom-buttons',
                component: ComponentCreator('/docs/guides/custom-buttons', '495'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/guides/google-setup',
                component: ComponentCreator('/docs/guides/google-setup', 'bec'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/guides/server-side-verification',
                component: ComponentCreator('/docs/guides/server-side-verification', '5e2'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/guides/typescript',
                component: ComponentCreator('/docs/guides/typescript', 'df5'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/hooks/use-apple-auth',
                component: ComponentCreator('/docs/hooks/use-apple-auth', '8d1'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/hooks/use-apple-sign-in-trigger',
                component: ComponentCreator('/docs/hooks/use-apple-sign-in-trigger', 'f09'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/hooks/use-google-auth',
                component: ComponentCreator('/docs/hooks/use-google-auth', '9f5'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/hooks/use-google-one-tap',
                component: ComponentCreator('/docs/hooks/use-google-one-tap', 'c3b'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/',
    component: ComponentCreator('/', 'e5f'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
