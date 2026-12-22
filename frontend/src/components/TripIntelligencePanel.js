'use client';

import { useEffect, useState } from 'react';
import { apiRequest } from '@/services/api';

export function TripIntelligencePanel({ tripId }) {
  const [data, setData] = useState(null);
  useEffect(() => { let active = true; apiRequest(`/intelligence/trips/${tripId}`).then((result) => active && setData(result.data)).catch(() => active && setData({ error: true })); return () => { active = false; }; }, [tripId]);
  if (!data) return <section className="mt-6 rounded-2xl border border-ink/10 bg-white/60 p-6 text-sm text-ink/60">Loading destination weather and maps…</section>;
  if (data.error) return <section className="mt-6 rounded-2xl border border-ink/10 bg-white/60 p-6 text-sm text-ink/60">Live trip intelligence is unavailable; itinerary data remains available.</section>;
  return <section className="mt-6 rounded-2xl border border-ink/10 bg-white/60 p-6"><p className="eyebrow">Live trip intelligence</p><div className="mt-4 grid gap-5 md:grid-cols-2">{data.destinations.map((place) => <article className="overflow-hidden rounded-xl border border-ink/10" key={place.id}><div className="p-4"><h3 className="font-semibold">{place.name}</h3><p className="mt-2 text-sm text-ink/65">{place.weather?.available ? `${place.weather.current?.temperature_2m ?? 'Unavailable'}° · ${place.weather.current?.relative_humidity_2m ?? 'Unavailable'}% humidity` : 'Weather unavailable'}</p></div>{place.map?.embedUrl && <iframe title={`${place.name} map`} src={place.map.embedUrl} className="h-44 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />}</article>)}</div></section>;
}
