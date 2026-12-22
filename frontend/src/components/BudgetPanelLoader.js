'use client';
import { useEffect, useState } from 'react';
import { apiRequest } from '@/services/api';
import { FinancialPanel } from '@/components/FinancialPanel';
export function BudgetPanelLoader({ tripId }) { const [trip, setTrip] = useState(null); const [error, setError] = useState(''); useEffect(() => { apiRequest(`/trips/${tripId}`).then((result) => setTrip(result.data.trip)).catch((requestError) => setError(requestError.message)); }, [tripId]); if (error) return <p className="form-error mt-10">{error}</p>; if (!trip) return <div className="empty-state mt-10">Loading budget…</div>; return <FinancialPanel trip={trip} />; }
