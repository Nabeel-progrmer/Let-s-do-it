import { FeatureCard } from '@/components/FeatureCard';
import { WallpaperExperience } from '@/components/WallpaperExperience';

export default function HomePage() {
  return <>
    <section className="container pt-5 sm:pt-8"><WallpaperExperience hero /></section>
    <section className="container py-16 sm:py-24">
      <div className="mb-10 max-w-xl"><p className="eyebrow">A calmer way to go</p><h2 className="section-title">Everything you need for the next somewhere.</h2></div>
      <div className="grid gap-5 md:grid-cols-3">
        <FeatureCard icon="✦" title="Find your somewhere" text="Explore ideas shaped around your pace, curiosity, and the way you like to travel." />
        <FeatureCard icon="◌" title="Shape the details" text="Build a flexible itinerary that leaves space for serendipity, not just checklists." />
        <FeatureCard icon="⌁" title="Travel with confidence" text="Keep the essentials close, from budgets and notes to helpful information on the go." />
      </div>
    </section>
  </>;
}
