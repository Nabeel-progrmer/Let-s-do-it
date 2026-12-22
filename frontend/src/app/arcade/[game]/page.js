import { Arcade } from '@/components/Arcade';
export default async function GamePage({ params }) { const { game } = await params; return <section className="container py-12"><Arcade game={game} /></section>; }
