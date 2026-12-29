import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {consentHeadTags, isTrackingEnvironment} from './src/analytics/consent';
import llmsTxtPlugin from './src/llms/plugin';
import {brandHeadTag} from './src/seo/brand';

// GA4 and the consent banner, as on mailprism.ai. Off on Vercel previews and in
// development (`npm start`). VERCEL_ENV is set during Vercel builds. A build
// opened on any address but the live one counts nothing (LIVE_HOST).
const TRACKING_ENABLED = isTrackingEnvironment(process.env.VERCEL_ENV, process.env.NODE_ENV);

const config: Config = {
  title: 'MailPrism',
  tagline: 'See your inbox in a new light',
  favicon: 'img/favicon.svg',

  url: 'https://docs.mailprism.ai',
  baseUrl: '/',

  organizationName: 'Chykalophia',
  projectName: 'mailprism-docs',

  onBrokenLinks: 'throw',

  // Keeps the utm tags of the address a visitor landed on, for the waitlist
  // form's attribution (src/components/Waitlist/join.ts).
  clientModules: [require.resolve('./src/components/Waitlist/landing.ts')],

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  headTags: [
    {
      tagName: 'link',
      attributes: {rel: 'apple-touch-icon', href: '/img/apple-touch-icon.png'},
    },
    {
      tagName: 'meta',
      attributes: {name: 'theme-color', content: '#4f46e5'},
    },
    {
      // Applies saved Reading options before first paint, so text never jumps.
      tagName: 'script',
      attributes: {},
      innerHTML: `(function(){try{var o=JSON.parse(localStorage.getItem('mp-reading')||'{}'),d=document.documentElement;var a={size:['s','l','xl'],spacing:['roomy','airy'],font:['lexend','hyperlegible'],links:['underline'],extras:['hide'],motion:['reduce'],contrast:['high']};Object.keys(a).forEach(function(k){if(a[k].indexOf(o[k])>-1)d.setAttribute('data-mp-'+k,o[k]);});}catch(e){}})();`,
    },
    // Who makes MailPrism and what this site is, on every page, so search
    // engines tie "MailPrism" and "Mail Prism" to our sites (src/seo/brand.ts).
    brandHeadTag(),
    ...consentHeadTags(TRACKING_ENABLED),
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/Chykalophia/mailprism-docs/tree/main/',
          showLastUpdateTime: true,
          breadcrumbs: true,
        },
        blog: false,
        theme: {
          customCss: [
            require.resolve('@fontsource-variable/inter/index.css'),
            require.resolve('@fontsource/jetbrains-mono/index.css'),
            require.resolve('@fontsource/instrument-serif/index.css'),
            require.resolve('@fontsource-variable/lexend/index.css'),
            require.resolve('@fontsource-variable/atkinson-hyperlegible-next/index.css'),
            './src/css/tokens.css',
            './src/css/custom.css',
            './src/css/sidebar-icons.css',
            './src/css/reading.css',
          ],
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
          // Each page's last git commit, as on its "Last updated" line. On
          // Vercel, scripts/seo/git-history.mjs fetches the full history first,
          // or these dates would be wrong; scripts/seo/indexnow.mjs compares
          // them with the live sitemap to tell search engines what changed.
          lastmod: 'datetime',
          // These guides name a mailprism.ai guide as their canonical page, so
          // they stay out of this sitemap: one page per topic for search engines.
          // /search is the site's own search box, not a help page; it is
          // marked noindex (src/theme/SearchPage), and named here too.
          ignorePatterns: [
            '/search',
            '/tracking/find-unanswered-emails-gmail',
            '/ai/email-summaries-gmail',
            '/tracking/gmail-follow-up-reminders',
          ],
        },
      } satisfies Preset.Options,
    ],
  ],

  // llms.txt and llms-full.txt at the site's root, for AI assistants
  // (src/llms/build.ts says which pages they name).
  plugins: [llmsTxtPlugin],

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en'],
        highlightSearchTermsOnTargetPage: true,
        docsRouteBasePath: '/',
        indexDocs: true,
        indexBlog: false,
        indexPages: false,
      },
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',
    colorMode: {
      defaultMode: 'light',
      // Light for everyone by default. Dark is an opt-in in Reading options; the
      // navbar toggle is hidden in custom.css. disableSwitch must stay false, or
      // Docusaurus ignores the stored choice and Reading options can't set dark.
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: false,
      },
    },
    navbar: {
      title: 'MailPrism',
      hideOnScroll: false,
      logo: {
        // Empty: the "MailPrism" title text sits right next to the logo, so a
        // matching alt made screen readers say the name twice (DOC-03).
        alt: '',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docs',
          position: 'left',
          label: 'Docs',
        },
        {
          href: 'https://mailprism.ai',
          label: 'Website',
          position: 'right',
        },
        {
          type: 'custom-readingOptions',
          position: 'right',
        },
        {
          href: 'https://app.mailprism.ai',
          label: 'Open MailPrism',
          position: 'right',
          className: 'navbar-app-link',
        },
      ],
    },
    footer: {
      style: 'light',
      logo: {
        alt: 'MailPrism',
        src: 'img/logo.svg',
        href: 'https://mailprism.ai',
        height: 40,
      },
      links: [
        {
          title: 'Documentation',
          items: [
            {label: 'MailPrism at a glance', to: '/about'},
            {label: 'For founders and freelancers', to: '/founders-and-freelancers'},
            {label: 'Getting Started', to: '/getting-started/quick-start'},
            {label: 'Rules & Automation', to: '/rules/overview'},
            {label: 'AI Features', to: '/ai/overview'},
            {label: 'Free Gmail filter builder', to: '/recipes/gmail-filter-builder'},
            {label: 'FAQ', to: '/help/faq'},
          ],
        },
        {
          title: 'Product',
          items: [
            {label: 'Website', href: 'https://mailprism.ai'},
            {label: 'Open MailPrism', href: 'https://app.mailprism.ai'},
            {label: 'Pricing', href: 'https://mailprism.ai/pricing'},
          ],
        },
        {
          title: 'Legal',
          items: [
            {label: 'Privacy Policy', href: 'https://mailprism.ai/privacy'},
            {label: 'Terms of Service', href: 'https://mailprism.ai/terms'},
            {label: 'Cookie Policy', href: 'https://mailprism.ai/cookie-policy'},
            // Plain links with the classes iubenda binds to, as on mailprism.ai,
            // so its click handler opens the banner's preferences.
            {
              html: '<a class="footer__link-item iubenda-cs-preferences-link" href="https://mailprism.ai/cookie-policy">Cookie preferences</a>',
            },
            {
              html: '<a class="footer__link-item iubenda-cs-uspr-link" href="https://mailprism.ai/cookie-policy">Your Privacy Choices</a>',
            },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} MailPrism by Chykalophia. See your inbox in a new light.`,
    },
    prism: {
      theme: prismThemes.oneLight,
      darkTheme: prismThemes.oneDark,
      additionalLanguages: ['bash', 'json', 'regex'],
    },
    metadata: [
      {name: 'keywords', content: 'mailprism, email automation, gmail, ai email, inbox management, email rules, response tracking'},
      {name: 'twitter:card', content: 'summary_large_image'},
      {property: 'og:type', content: 'website'},
    ],
  } satisfies Preset.ThemeConfig,
};

export default config;
