'use client';
import { useEffect, useState } from 'react';
import { apiRequest } from '@/services/api';

function dateValue(value) { return value ? String(value).slice(0, 10) : ''; }
function normalize(trip) {
  return { ...trip, startDate: dateValue(trip.startDate), endDate: dateValue(trip.endDate), packingList: trip.packingList || [], preparationChecklist: trip.preparationChecklist || [], itinerary: (trip.itinerary || []).map((day) => ({ ...day, date: dateValue(day.date), activities: day.activities || [] })) };
}
function PreparationList({ title, items, onChange, placeholder }) {
  const [draft, setDraft] = useState('');
  function add(event) { event.preventDefault(); const label = draft.trim(); if (!label || items.length >= 100) return; onChange([...items, { label, completed: false, notes: '' }]); setDraft(''); }
  return <section className="rounded-2xl border border-ink/10 bg-white/50 p-5"><p className="eyebrow">{title}</p><form onSubmit={add} className="mt-3 flex gap-2"><input className="field-input mt-0" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder={placeholder} maxLength="160" aria-label={placeholder} /><button className="button button-secondary button-small" type="submit">Add</button></form><div className="mt-4 space-y-2">{items.map((item, index) => <div className="flex items-center gap-3 rounded-xl border border-ink/10 bg-white/70 p-3" key={item._id || `${title}-${index}`}><input type="checkbox" checked={item.completed === true} onChange={(event) => onChange(items.map((entry, entryIndex) => entryIndex === index ? { ...entry, completed: event.target.checked } : entry))} aria-label={`Complete ${item.label}`} /><input className={`field-input mt-0 flex-1 ${item.completed ? 'line-through opacity-60' : ''}`} value={item.label} onChange={(event) => onChange(items.map((entry, entryIndex) => entryIndex === index ? { ...entry, label: event.target.value } : entry))} maxLength="160" /><button type="button" className="text-sm text-red-700" onClick={() => onChange(items.filter((_, entryIndex) => entryIndex !== index))}>Remove</button></div>)}{!items.length && <p className="text-sm text-ink/55">Nothing added yet.</p>}</div></section>;
}

export function TripPreparationPanel({ tripId }) {
  const [trip, setTrip] = useState(null); const [error, setError] = useState(''); const [message, setMessage] = useState(''); const [saving, setSaving] = useState(false);
  useEffect(() => { apiRequest(`/trips/${tripId}`).then((result) => setTrip(normalize(result.data.trip))).catch((requestError) => setError(requestError.message)); }, [tripId]);
  function update(field, value) { setTrip((current) => ({ ...current, [field]: value })); }
  async function save() { setSaving(true); setError(''); setMessage(''); try { const result = await apiRequest(`/trips/${tripId}`, { method: 'PUT', body: JSON.stringify({ ...trip, itinerary: trip.itinerary, packingList: trip.packingList, preparationChecklist: trip.preparationChecklist }) }); setTrip(normalize(result.data.trip)); setMessage('Preparation saved.'); } catch (requestError) { setError(requestError.message); } finally { setSaving(false); } }
  if (!trip) return error ? <p className="form-error mt-8" role="alert">{error}</p> : <div className="empty-state mt-8">Loading preparation tools…</div>;
  return <section className="mt-10 space-y-4" aria-label="Trip preparation"><div><p className="eyebrow">Before you go</p><h2 className="section-title text-3xl">Prepare with confidence.</h2><p className="mt-2 text-sm text-ink/60">These lists are saved with this trip and remain separate from the itinerary.</p></div>{error && <p className="form-error" role="alert">{error}</p>}{message && <p className="form-success" role="status">{message}</p>}<div className="grid gap-5 lg:grid-cols-2"><PreparationList title="Packing list" items={trip.packingList} onChange={(value) => update('packingList', value)} placeholder="Passport, adapter, medicine…" /><PreparationList title="Preparation checklist" items={trip.preparationChecklist} onChange={(value) => update('preparationChecklist', value)} placeholder="Check documents, notify bank…" /></div><button type="button" className="button button-primary" disabled={saving} onClick={save}>{saving ? 'Saving…' : 'Save preparation'}</button></section>;
}
