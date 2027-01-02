import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import rehypeAccessibleDocs from './scripts/rehype-accessible-docs.mjs';

const generatedSection = (label, directory) => ({
  label,
  collapsed: true,
  items: [{ autogenerate: { directory } }],
});

export default defineConfig({
  site: 'https://morebc2.com',
  markdown: { rehypePlugins: [rehypeAccessibleDocs] },
  integrations: [
    starlight({
      title: 'MoreBC2',
      description: 'Independent, source-backed BitcoinII (BC2) documentation for the current Core v31.1.0 ecosystem.',
      disable404Route: true,
      lastUpdated: true,
      pagination: true,
      components: { SiteTitle: './src/components/ArchiveSiteTitle.astro', Search: './src/components/ArchiveSearch.astro' },
      customCss: ['./src/styles/morebc2.css'],
      sidebar: [
        {
          label: 'Start here',
          items: [
            { label: 'MoreBC2', link: '/' },
            { label: 'What is BitcoinII?', link: '/documentation/what-is-bitcoinii/' },
            { label: 'Hardware-wallet integration', link: '/wallets/hardware-wallet-integration-notes/' },
            { label: 'Project status', link: '/project/project-status/' },
          ],
        },
        {
          label: 'Ecosystem',
          items: [
            { label: 'Explore the ecosystem', link: '/ecosystem/' },
            { label: 'Community & projects', link: '/ecosystem/community-projects/' },
            { label: 'Mining pools', link: '/ecosystem/mining-pools/' },
            { label: 'Wallets', link: '/ecosystem/wallets/' },
            { label: 'Block explorers', link: '/ecosystem/explorers/' },
            { label: 'Exchanges', link: '/ecosystem/exchanges/' },
            { label: 'Mining & market analytics', link: '/ecosystem/market-data/' },
            { label: 'APIs', link: '/ecosystem/apis/' },
            { label: 'Resources', link: '/ecosystem/resources/' },
            { label: 'Directory maintenance', link: '/ecosystem/directory-maintenance/' },
          ],
        },
        generatedSection('Documentation', 'documentation'),
        generatedSection('Architecture', 'architecture'),
        generatedSection('Configuration', 'configuration'),
        generatedSection('Encyclopedia', 'encyclopedia'),
        generatedSection('Wallets', 'wallets'),
        generatedSection('Nodes', 'nodes'),
        generatedSection('Mining', 'mining'),
        generatedSection('Developers', 'developers'),
        generatedSection('API', 'api'),
        generatedSection('Infrastructure', 'infrastructure'),
        generatedSection('Releases', 'releases'),
        generatedSection('Compatibility', 'compatibility'),
        generatedSection('Exchange integration', 'exchange'),
        generatedSection('Research', 'research'),
        generatedSection('History', 'history'),
        generatedSection('Verification', 'verification'),
        generatedSection('Contribute & project', 'project'),
      ],
    }),
  ],
});
