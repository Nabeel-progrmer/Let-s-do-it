import Link from 'next/link';

const experiences = [
  ['Mountain and valley planning', 'Build flexible schedules, check seasonal access and avoid treating travel times as guaranteed.', 'Gilgit-Baltistan and Khyber Pakhtunkhwa'],
  ['Heritage and history', 'Use heritage sources for context, then verify opening details and local access before departure.', 'Punjab and Sindh'],
  ['City and food discovery', 'Keep neighbourhood, transport and timing assumptions explicit in the itinerary.', 'Islamabad, Lahore and Karachi'],
  ['Responsible preparation', 'Plan documents, communications, health needs and contingency time without inventing live conditions.', 'All regions']
];

export const metadata = { title: 'Pakistan experiences | Let\'s Do It', description: 'Verification-first experience lenses for researching travel in Pakistan.' };

export default function PakistanExperiencesPage() {
  return <section className="container py-16 sm:py-24"><p className="eyebrow">Pakistan planning lenses</p><h1 className="page-title text-4xl sm:text-6xl">Shape the trip around the experience.</h1><p className="prose-copy max-w-3xl">These categories help structure research. They do not represent live tours, inventory, bookings or safety guarantees.</p><div className="mt-10 grid gap-5 sm:grid-cols-2">{experiences.map(([title, description, regions]) => <article className="surface-card" key={title}><p className="eyebrow">{regions}</p><h2 className="mt-2 text-2xl font-semibold">{title}</h2><p className="mt-3 text-sm leading-7 text-ink/65">{description}</p></article>)}</div><div className="mt-8 flex flex-wrap gap-3"><Link className="button button-primary" href="/pakistan/travel-guide">Open travel guide</Link><Link className="button button-secondary" href="/pakistan">Back to Pakistan</Link></div></section>;
}
