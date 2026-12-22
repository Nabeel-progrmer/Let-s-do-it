'use client';

import { useEffect, useState } from 'react';
import { apiRequest } from '@/services/api';

function Weather({ weather }) {
  if (!weather?.available) return <p className="mt-3 text-sm text-ink/60">Live weather is unavailable right now; no substitute values are shown.</p>;
  const current = weather.current || {};
  return <div className="mt-4 text-sm text-ink/70"><p>{weather.stale ? 'Cached weather (possibly outdated).' : 'Live weather'} · {weather.source}</p><p className="mt-2 text-2xl font-semibold text-ink">{current.temperature_2m ?? 'Unavailable'}°</p><p>Feels like {current.apparent_temperature ?? 'Unavailable'}° · humidity {current.relative_humidity_2m ?? 'Unavailable'}% · wind {current.wind_speed_10m ?? 'Unavailable'}</p><p className="mt-2 text-xs text-ink/50">Updated {weather.fetchedAt ? new Date(weather.fetchedAt).toLocaleString() : 'unavailable'}{weather.warning ? ` · ${weather.warning}` : ''}</p></div>;
}

export function BrowserLocationControl() {
  const [state, setState] = useState('idle');
  function locate() {
    if (!navigator.geolocation) return setState('unsupported');
    setState('loading');
    navigator.geolocation.getCurrentPosition(() => setState('ready'), (error) => setState(error.code === error.PERMISSION_DENIED ? 'denied' : error.code === error.TIMEOUT ? 'timeout' : 'unavailable'), { timeout: 8000, maximumAge: 0 });
  }
  return <div className="mt-4"><button type="button" className="button button-secondary" onClick={locate} disabled={state === 'loading'}>{state === 'loading' ? 'Requesting location…' : 'Use my location'}</button>{state === 'ready' && <p className="mt-2 text-xs text-ink/55">Location permission granted for this action only; coordinates were not stored or sent.</p>}{['denied', 'timeout', 'unavailable', 'unsupported'].includes(state) && <p className="mt-2 text-xs text-ink/55">Location unavailable ({state}). Enter a destination manually instead.</p>}</div>;
}

export function LiveIntelligencePanel({ destination }) {
  const [data, setData] = useState(null);
  useEffect(() => { let active = true; apiRequest(`/intelligence/destinations/${destination.id}`).then((result) => active && setData(result.data)).catch(() => active && setData({ error: true })); return () => { active = false; }; }, [destination.id]);
  if (!data) return <section className="mt-5 rounded-2xl border border-ink/10 bg-white/60 p-6 text-sm text-ink/60">Loading live travel context…</section>;
  if (data.error) return <section className="mt-5 rounded-2xl border border-ink/10 bg-white/60 p-6 text-sm text-ink/60">Live travel context is unavailable. Curated destination information remains available.</section>;
  return <section className="mt-5 grid gap-5 md:grid-cols-2"><article className="overflow-hidden rounded-2xl border border-ink/10 bg-white/60"><div className="p-6"><p className="eyebrow">Map</p><h2 className="text-xl font-semibold">{destination.name}</h2></div>{data.map?.embedUrl ? <iframe title={`${destination.name} map`} src={data.map.embedUrl} className="h-64 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /> : <p className="px-6 pb-6 text-sm text-ink/60">Map unavailable; coordinates: {destination.coordinates.latitude}, {destination.coordinates.longitude}.</p>}</article><article className="rounded-2xl border border-ink/10 bg-white/60 p-6"><p className="eyebrow">Live weather</p><h2 className="text-xl font-semibold">Current conditions</h2><Weather weather={data.weather} /><BrowserLocationControl /></article></section>;
}
