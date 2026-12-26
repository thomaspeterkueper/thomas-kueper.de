// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Mishkenaz-Vertiefung liegt auf mishkenaz.org (ECO-ARC-0009 §3, EXT-ECO-TKD-20260714-002).
// Die früheren Unterseiten leiten dorthin weiter, damit alte Links weiter funktionieren.
const mishkenazSubpages = ['grammatik', 'proto-mishkenaz', 'rueckuebersetzung', 'vektoren', 'woerterbuch'];

export default defineConfig({
  site: 'https://thomas-kueper.de',
  // Nicht gelistete Texte (unlisted: true im Frontmatter) gehören nicht in die Sitemap.
  integrations: [sitemap({ filter: (page) => !page.includes('/texte/israel-im-spiegel-seiner-propheten') })],
  redirects: {
    ...Object.fromEntries(
      mishkenazSubpages.map((page) => [`/mishkenaz/${page}`, `https://mishkenaz.org/${page}/`]),
    ),
    // Zentrale Nutzungsbedingungen: gelten für jede Seite, die auf sie verweist; keine eigene Kopie.
    '/nutzungsbedingungen': 'https://www.kueper.com/nutzungsbedingungen',
  },
});
