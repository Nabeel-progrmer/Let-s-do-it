'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { apiRequest } from '@/services/api';

export default function PakistanDestinationPage({ params }) {
  const [destination, setDestination] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { apiRequest(`/destinations?country=Pakistan&pageSize=20`).then((result) => { const match = (result.data.items || []).find((item) => item.slug === params.slug); if (!match) throw new Error('Destination profile not found.'); setDestination(match); }).catch((requestError) => setError(requestError.message)); }, [params.slug]);
  if (error) return <section className="container py-16"><p className="form-error">{error}</p><Link className="button button-secondary mt-6" href="/pakistan">Back to Pakistan</Link></section>;
  if (!destination) return <section className="container py-16"><div className="empty-state">Loading sourced destination profile...</div></section>;
  return <section className="container py-16 sm:py-24"><p className="eyebrow">{destination.region} · Pakistan</p><h1 className="page-title text-4xl sm:text-6xl">{destination.name}</h1><p className="prose-copy max-w-3xl">{destination.description}</p><div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"><article className="surface-card"><p className="eyebrow">Source</p><p className="mt-2 text-sm leading-7">{destination.sourceLabel || 'Curated destination profile'}</p></article><article className="surface-card"><p className="eyebrow">Currency and timezone</p><p className="mt-2 text-sm leading-7">{destination.currency || 'Verify current details'} · {destination.timezone || 'Verify current details'}</p></article><article className="surface-card"><p className="eyebrow">Information boundary</p><p className="mt-2 text-sm leading-7">Access, weather, safety and availability require current official verification.</p></article></div><div className="mt-8 flex flex-wrap gap-3"><Link className="button button-primary" href="/trips/new">Plan a trip</Link><Link className="button button-secondary" href="/pakistan">Back to Pakistan</Link></div></section>;
}
