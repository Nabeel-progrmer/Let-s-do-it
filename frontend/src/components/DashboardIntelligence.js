'use client';

import { useEffect, useState } from 'react';
import { apiRequest } from '@/services/api';

export function DashboardIntelligence({ tripId }) {
  const [data, setData] = useState(null);
  useEffect(() => { let active = true; const load = async () => { try { const id = tripId || (await apiRequest('/trips')).data.trips?.slice().sort((a, b) => String(a.startDate).localeCompare(String(b.startDate))).find((trip) => String(trip.endDate) >= new Date().toISOString().slice(0, 10))?._id; if (id) apiRequest(`/intelligence/trips/${id}`).then((result) => active && setData(result.data)).catch(() => active && setData({ error: true })); } catch { if (active) setData({ error: true }); } }; load(); return () => { active = false; }; }, [tripId]);
  if (!data || data.error) return null;
  const first = data.destinations?.[0];
  return <section className="mt-8 rounded-2xl border border-ink/10 bg-white/60 p-6"><p className="eyebrow">Live travel snapshot</p><h2 className="text-xl font-semibold">{first?.name || 'Your next destination'}</h2><p className="mt-3 text-sm text-ink/65">{first?.weather?.available ? `Current temperature ${first.weather.current?.temperature_2m ?? 'Unavailable'}° · feels like ${first.weather.current?.apparent_temperature ?? 'Unavailable'}°` : 'Live weather is unavailable right now.'}</p><p className="mt-2 text-xs text-ink/50">Values include provider freshness and are never used to overwrite your trip.</p></section>;
}
