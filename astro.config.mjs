import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import trailingSlashLinks from './integrations/trailing-slash.mjs';
import sitemapOptions from './integrations/sitemap-options.mjs';

export default defineConfig({
  site: 'https://smarticksolutions.co.uk',
  // Put the CSS in each page, so there is no separate file to wait for before it shows
  build: { inlineStylesheets: 'always' },
  redirects: {
    // Pricing is hidden until prices are ready: the page is kept as src/pages/_pricing.astro.
    // When it comes back, rename that file to pricing.astro, restore the Pricing link in NAV_LINKS (src/config/site.ts) and delete this redirect.
    '/pricing': '/contact',
    '/safecarehub/universal-credit-receipts': '/safecarehub/uc-receipts',
    '/blog/mobile-native-vs-crossplatform': '/blog/mobile-native-vs-cross-platform',
    // Services and portfolio were removed when the business moved to products.
    // Consultancy blog posts are drafts now.
    '/blog/ai-for-uk-businesses': '/blog',
    '/blog/api-integration-guide': '/blog',
    '/blog/automating-with-xero': '/blog',
    '/blog/before-you-build-software-architecture': '/blog',
    '/blog/bespoke-software-2025': '/blog',
    '/blog/build-vs-buy-software': '/blog',
    '/blog/choosing-tech-stack': '/blog',
    '/blog/crm-integration-guide': '/blog',
    '/blog/does-your-business-need-a-mobile-app': '/blog',
    '/blog/headless-cms-vs-traditional': '/blog',
    '/blog/hidden-costs-of-bad-software': '/blog',
    '/blog/mobile-app-post-launch': '/blog',
    '/blog/mobile-native-vs-cross-platform': '/blog',
    '/blog/preparing-technology-for-2026': '/blog',
    '/blog/spreadsheet-to-software': '/blog',
    '/blog/technical-debt-explained': '/blog',
    '/blog/technology-roadmap-2026': '/blog',
    '/blog/when-to-rebuild-your-website': '/blog',
    '/services': '/safecarehub',
    '/services/bespoke-software-development': '/safecarehub',
    '/services/software-architecture-consultation': '/safecarehub',
    '/services/api-integration-services': '/safegate',
    '/services/mobile-app-development': '/safecarehub',
    '/services/website-development': '/safecarehub',
    '/portfolio': '/safecarehub',
    '/portfolio/receiptsauto': '/safecarehub/uc-receipts',
    '/portfolio/fieldops': '/safecarehub',
    '/portfolio/parentconnect': '/safecarehub',
    '/portfolio/shopingrite': '/safecarehub',
  },
  integrations: [
    tailwind(),
    sitemap(sitemapOptions),
    trailingSlashLinks('https://smarticksolutions.co.uk'),
  ],
});
