// scripts/generate-sitemap.mjs
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const locales = ['en', 'es'];
// Public pages only: /connect (noindex) and /coming-soon stay out.
const staticSections = [
    '',
    '/luxor',
    '/whitepaper',
    '/transparency',
    '/private-sale',
    '/airdrop',
    '/roadmap',
    '/community',
    '/team',
    '/careers',
    '/sterling-pay',
    '/intelligent-glasses',
    '/integrations',
    '/integrations/sterling-pay-pos',
    '/integrations/intelligent-glasses-v1',
    '/stablecoin',
    '/excelsior',
    '/lux-origin',
    '/risks',
    '/terms',
    '/privacy',
    '/disclaimer'
];

async function generate() {
    console.log('--- Generating Static Sitemap ---');

    const sitemapEntries = [];
    const baseUrl = 'https://www.luxorstandard.com';

    // 1. Static Routes
    for (const locale of locales) {
        for (const section of staticSections) {
            sitemapEntries.push({
                loc: `${baseUrl}/${locale}${section}`,
                lastmod: new Date().toISOString().split('T')[0],
                priority: section === '' ? '1.0' : '0.8',
                alternates: locales.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${baseUrl}/${l}${section}"/>`).join('\n'),
            });
        }
    }

    // 3. Construct XML
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries.map(entry => `  <url>
    <loc>${entry.loc}</loc>
${entry.alternates}
    <lastmod>${entry.lastmod}</lastmod>
    <priority>${entry.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

    fs.writeFileSync('./public/sitemap.xml', xml);
    console.log(`✅ sitemap.xml saved with ${sitemapEntries.length} items`);
}

generate().catch(console.error);
