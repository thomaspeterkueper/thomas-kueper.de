import { getCollection, type CollectionEntry } from 'astro:content';

export type ArtloungeTermin = CollectionEntry<'artlounge'>;

export const ARTLOUNGE = {
  name: 'CAMALEO ArtLounge',
  street: 'Mörfelder Landstraße 103',
  postalCode: '60598',
  city: 'Frankfurt am Main',
  email: 't.kueper@camaleo.de',
};

export const artloungeMailto = (subject = 'ArtLounge') =>
  `mailto:${ARTLOUNGE.email}?subject=${encodeURIComponent(subject)}`;

/** Kommende Termine (aufsteigend) und vergangene (absteigend), bezogen auf den Build-Tag. */
export async function getArtloungeTermine() {
  const alle = await getCollection('artlounge', ({ data }) => !data.draft);
  const heute = new Date();
  heute.setHours(0, 0, 0, 0);

  const kommend = alle
    .filter((t) => t.data.datum >= heute)
    .sort((a, b) => a.data.datum.getTime() - b.data.datum.getTime());
  const vergangen = alle
    .filter((t) => t.data.datum < heute)
    .sort((a, b) => b.data.datum.getTime() - a.data.datum.getTime());

  return { kommend, vergangen };
}

export function formatDatum(datum: Date, mitWochentag = true) {
  return new Intl.DateTimeFormat('de-DE', {
    weekday: mitWochentag ? 'long' : undefined,
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Berlin',
  }).format(datum);
}
