import Link from 'next/link';

const regions = [
  ['Gilgit-Baltistan', 'High mountain landscapes, valleys and heritage sites.', 'https://www.visitgilgitbaltistan.gov.pk/'],
  ['Khyber Pakhtunkhwa', 'Mountain valleys and cultural heritage; check current access before travel.', 'https://tourism.gov.pk/'],
  ['Punjab', 'Historic cities, food culture and archaeological heritage.', 'https://tourism.gov.pk/'],
  ['Sindh', 'Coastal city life and major archaeological sites.', 'https://whc.unesco.org/en/statesparties/pk'],
  ['Balochistan', 'Wide landscapes and distinctive regional culture; verify access before travel.', 'https://tourism.gov.pk/'],
  ['Islamabad Capital Territory', 'The capital context and a practical starting point for research.', 'https://tourism.gov.pk/'],
  ['Azad Jammu and Kashmir', 'Mountain landscapes and local communities; conditions vary by season.', 'https://tourism.gov.pk/']
];

export const metadata = { title: 'Pakistan regions | Let\'s Do It', description: 'Compare Pakistan regional planning contexts with official-source links.' };

export default function PakistanRegionsPage() {
  return <section className="container py-16 sm:py-24"><p className="eyebrow">Pakistan regional contexts</p><h1 className="page-title text-4xl sm:text-6xl">Choose a context before choosing a route.</h1><p className="prose-copy max-w-3xl">These are editorial planning lenses, not live access, safety or availability guarantees. Confirm current conditions with official sources and local authorities.</p><div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{regions.map(([name, description, source]) => <article className="surface-card" key={name}><h2 className="text-2xl font-semibold">{name}</h2><p className="mt-3 text-sm leading-7 text-ink/65">{description}</p><a className="button button-secondary mt-5 w-full" href={source} target="_blank" rel="noreferrer">Open official source</a></article>)}</div><Link className="button button-primary mt-8" href="/pakistan">Back to Pakistan</Link></section>;
}
