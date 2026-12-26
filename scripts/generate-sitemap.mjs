// scripts/generate-sitemap.mjs
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const locales = ['en', 'es'];
const staticSections = [
    '',
    '/integrations',
    '/coming-soon',
    '/community',
    '/excelsior',
    '/intelligent-glasses',
    '/lux-origin',
    '/airdrop',
    '/luxor',
    '/sterling-pay',
    '/roadmap',
    '/stablecoin',
    '/team',
    '/terms',
    '/privacy',
    '/disclaimer',
    '/risks',
    '/transparency',
    '/whitepaper'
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
            });
        }
    }

    // 3. Construct XML
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.map(entry => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <priority>${entry.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

    fs.writeFileSync('./public/sitemap.xml', xml);
    console.log(`✅ sitemap.xml saved with ${sitemapEntries.length} items`);
}

generate().catch(console.error);
