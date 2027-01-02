// Shared navigation for the home and ecosystem portals. Entries point to
// canonical directory pages rather than implying that external services work.
export const directoryEntries = [
  { title: 'Community & projects', route: '/ecosystem/community-projects/', description: 'Radio, independent software, network tools and community experiments.', featured: true },
  { title: 'Mining pools', route: '/ecosystem/mining-pools/', description: 'Pool listings, supported approaches and dated operational evidence.' },
  { title: 'Wallets', route: '/ecosystem/wallets/', description: 'Find wallet resources and understand compatibility and custody limitations.' },
  { title: 'Block explorers', route: '/ecosystem/explorers/', description: 'Browse tools for inspecting blocks, transactions and network activity.' },
  { title: 'Exchanges', route: '/ecosystem/exchanges/', description: 'Market listings, historical services and what has actually been checked.' },
  { title: 'Mining & market analytics', route: '/ecosystem/market-data/', description: 'Mining calculators, coin data and market observation tools.' },
  { title: 'APIs', route: '/ecosystem/apis/', description: 'Public interfaces, Electrum endpoints and dated service observations.' },
  { title: 'Resources', route: '/ecosystem/resources/', description: 'Project sites, repositories and other useful ecosystem links.' },
];

function escape(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

export function renderDirectoryGrid() {
  const cards = directoryEntries.map(({ title, route, description, featured }) =>
    `<a class="archive-directory-card${featured ? ' archive-directory-card--featured' : ''}" href="${route}"><span class="archive-card-title">${escape(title)}<span class="archive-arrow" aria-hidden="true">→</span></span><span class="archive-card-description">${escape(description)}</span></a>`
  );
  return `<div class="archive-directory-grid">${cards.join('')}</div>`;
}

export function renderCommunitySpotlight() {
  return '<aside class="archive-spotlight" aria-label="From the community"><div><p class="archive-kicker">From the community</p><h3>BC2 Radio</h3><p>Blockchain-driven music and network activity visualization, as described in the BitcoinII project directory.</p><p class="archive-evidence">Project-listed · functionality not independently verified</p></div><a class="archive-text-action" href="/ecosystem/community-projects/">Discover community creations <span aria-hidden="true">→</span></a></aside>';
}

export function renderStartingPaths() {
  return [
    '<div class="archive-paths">',
    '<section><h3>Learn Bitcoin II</h3><p>Start with the fundamentals and network specifications.</p><a href="/documentation/what-is-bitcoinii/">What is BitcoinII?</a><a href="/documentation/network-specifications/">Network specifications</a></section>',
    '<section><h3>Use the network</h3><p>Understand wallets, mining and operating a node.</p><a href="/wallets/wallet-guide/">Wallet guide</a><a href="/mining/mining-overview/">Mining guide</a><a href="/nodes/node-guide/">Node &amp; RPC guide</a></section>',
    '<section><h3>Build with BC2</h3><p>Explore the source, interfaces and integration notes.</p><a href="/developers/">Developer documentation</a><a href="/developers/rpc-overview/">RPC overview</a><a href="/exchange/">Exchange integration</a></section>',
    '</div>',
  ].join('');
}

// Retain the canonical section anchor and surrounding audit exactly; the grid
// replaces only the navigation link list in the generated presentation.
export function renderEcosystemPortal(markdown) {
  const end = '## Ecosystem audit —';
  const start = markdown.indexOf('## Current pages\n');
  const finish = markdown.indexOf(end, start);
  if (start < 0 || finish < 0) throw new Error('Ecosystem directory section changed; review the portal adapter.');
  const links = markdown.slice(start, finish);
  for (const { route } of directoryEntries) {
    if (!links.includes(`](${route})`)) throw new Error(`Canonical directory link missing: ${route}`);
  }
  return 'Discover independent software, services and community creations. Listings are not endorsements or guarantees of safety or availability.\n\n'
    + '## Current pages\n\n' + renderDirectoryGrid() + '\n\n'
    + renderCommunitySpotlight() + '\n\n'
    + 'Building something for BC2? [Submit or correct an ecosystem resource](https://github.com/MoreBC2/morebc2/issues/new?template=ecosystem-resource.yml).\n\n'
    + markdown.slice(0, start)
    + markdown.slice(finish);
}
