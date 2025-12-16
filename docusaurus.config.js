// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Bilal’s AI Book',
  tagline: 'Spec-Driven AI Book for Hackathon',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://YOUR_USERNAME.github.io',
  baseUrl: '/',
  organizationName: 'YOUR_USERNAME',
  projectName: 'ai-book',
  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/YOUR_USERNAME/ai-book/edit/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig: ({
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "Bilal's Book",
      logo: {
        alt: 'Bilal Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Tutorial',
        },
        {
          href: 'https://github.com/YOUR_USERNAME',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: "Bilal’s Book",
          items: [
            { label: 'Home', to: '/' },
            { label: 'Start Reading', to: '/docs/intro' },
          ],
        },
        {
          title: 'Hackathon',
          items: [
            { label: 'Governor Initiative', href: 'https://www.ned.edu.pk' },
            { label: 'AI Hackathon', href: 'https://www.example.com' },
          ],
        },
        {
          title: 'Contact',
          items: [
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/bilal-waseem-b44006338' },
            { label: 'GitHub', href: 'https://github.com/YOUR_USERNAME' },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Bilal Waseem. All Rights Reserved.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  }),
};

export default config;
