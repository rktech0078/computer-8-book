import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Computer Science - Class 8 📚',
  tagline: 'A Complete Textbook for Learning Computer Fundamentals',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://your-docusaurus-site.example.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'facebook', // Usually your GitHub org/user name.
  projectName: 'docusaurus', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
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
          routeBasePath: 'docs',
        },
        blog: false, // Disable blog for a book
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        hideable: true,
      },
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
    navbar: {
      title: 'Computer Science Book 📚',
      logo: {
        alt: 'Al-Ghazali Logo',
        src: 'img/logo.webp',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: '📖 Table of Contents',
        },
      ],
    },
    footer: {
      style: 'dark',
      logo: {
        alt: 'Al-Ghazali High School Logo',
        src: 'img/logo.webp',
        width: 80,
        height: 80,
      },
      links: [
        {
          title: '📚 Content',
          items: [
            {
              label: 'Introduction',
              to: '/docs/intro',
            },
            {
              label: 'Lesson 1 - Computers',
              to: '/docs/lesson-1',
            },
            {
              label: 'Lesson 2 - MS Word',
              to: '/docs/lesson-2',
            },
            {
              label: 'Lesson 3 - MS Excel',
              to: '/docs/lesson-3',
            },
            {
              label: 'Lesson 4 - MS Excel',
              to: '/docs/lesson-4',
            },
          ],
        },
        {
          title: '🎓 Supervision',
          items: [
            {
              label: 'AL-GHAZALI HIGH SCHOOL',
              href: 'https://alghazali.vercel.app',
            },
            {
              label: 'MAHAD USMAN BIN AFFAN',
              href: 'https://mahadusman.com',
            },
          ],
        },
        {
          title: '✍️ Credits',
          items: [
            {
              label: 'Author & Creator',
              to: 'https://abdulrafay.online',
            },
            {
              label: 'Hafiz Abdul Rafay Naeem',
              href: 'https://abdulrafay.online',
            },
            {
              label: 'Class 8 Computer Science',
              to: '/docs/intro',
            },
          ],
        },
      ],
      copyright: `
        <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,0.1);">
          <p style="margin: 8px 0;"><strong>📖 Author & Creator:</strong> Hafiz Abdul Rafay Naeem</p>
          <p style="margin: 8px 0;"><strong>🎓 Under Supervision of:</strong> AL-GHAZALI HIGH SCHOOL & MAHAD USMAN BIN AFFAN</p>
          <p style="margin: 16px 0 8px 0;">Copyright © ${new Date().getFullYear()} Computer Science Textbook - Class 8. All rights reserved.</p>
          <p style="margin: 8px 0; font-size: 0.9em; opacity: 0.8;">Built with ❤️ by <a href="https://abdulrafay.online" target="_blank">Hafiz Abdul Rafay Naeem</a></p>
        </div>
      `,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
