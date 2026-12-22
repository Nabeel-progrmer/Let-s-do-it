'use client';
import { useParams } from 'next/navigation';
import { AccountShell } from '@/components/AccountShell';
import { TripPlanner } from '@/components/TripPlanner';
import { BudgetPanelLoader } from '@/components/BudgetPanelLoader';
import { TripIntelligencePanel } from '@/components/TripIntelligencePanel';
import { TripPreparationPanel } from '@/components/TripPreparationPanel';
export default function TripDetailPage() { const params = useParams(); return <AccountShell title="Edit your itinerary."><TripPlanner tripId={params.id} /><TripPreparationPanel tripId={params.id} /><BudgetPanelLoader tripId={params.id} /><TripIntelligencePanel tripId={params.id} /></AccountShell>; }
