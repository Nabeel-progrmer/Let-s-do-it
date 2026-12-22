import Link from 'next/link';

const stories = [
  ['A route is a set of assumptions', 'Every itinerary has unknowns: access, weather, time and energy. Write those assumptions down and leave room to adapt.', 'Planning principle'],
  ['Heritage deserves context', 'Use official heritage references and local guidance to understand a place rather than presenting a destination as a checklist.', 'Research principle'],
  ['Local context comes first', 'A useful travel plan respects local communities, seasonal realities and the difference between editorial information and live verification.', 'Responsibility principle']
];

export const metadata = { title: 'Pakistan stories | Let\'s Do It', description: 'Editorial travel-planning stories for responsible Pakistan research.' };

export default function PakistanStoriesPage() {
  return <section className="container py-16 sm:py-24"><p className="eyebrow">Pakistan editorial context</p><h1 className="page-title text-4xl sm:text-6xl">Stories that make planning more thoughtful.</h1><p className="prose-copy max-w-3xl">Short editorial prompts for better decisions. These are not user reviews, business listings, live advisories or booking recommendations.</p><div className="mt-10 grid gap-5 lg:grid-cols-3">{stories.map(([title, body, label]) => <article className="surface-card" key={title}><p className="eyebrow">{label}</p><h2 className="mt-2 text-2xl font-semibold">{title}</h2><p className="mt-4 text-sm leading-7 text-ink/65">{body}</p></article>)}</div><Link className="button button-primary mt-8" href="/pakistan/travel-guide">Use the preparation guide</Link></section>;
}
