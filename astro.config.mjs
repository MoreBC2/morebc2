import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const generatedSection = (label, directory) => ({
  label,
  items: [{ autogenerate: { directory } }],
});

export default defineConfig({
  site: 'https://morebc2.com',
  integrations: [
    starlight({
      title: 'MoreBC2',
      description: 'Independent, source-backed BitcoinII (BC2) documentation for the current Core v31.1.0 ecosystem.',
      disable404Route: true,
      lastUpdated: true,
      pagination: true,
      customCss: ['./src/styles/morebc2.css'],
      sidebar: [
        {
          label: 'Start here',
          items: [
            { label: 'MoreBC2', link: '/' },
            { label: 'What is BitcoinII?', link: '/documentation/what-is-bitcoinii/' },
            { label: 'Hardware-wallet integration', link: '/wallets/hardware-wallet-integration-notes/' },
            { label: 'Project status', link: '/project/project-status/' },
            { label: 'Community & projects', link: '/ecosystem/community-projects/' },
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
        generatedSection('Ecosystem', 'ecosystem'),
        generatedSection('Research', 'research'),
        generatedSection('History', 'history'),
        generatedSection('Verification', 'verification'),
        generatedSection('Contribute & project', 'project'),
      ],
    }),
  ],
});
