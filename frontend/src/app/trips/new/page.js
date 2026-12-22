import { AccountShell } from '@/components/AccountShell';
import { TripPlanner } from '@/components/TripPlanner';
export default function NewTripPage() { return <AccountShell title="Shape the journey before you take it."><p className="prose-copy mt-0">Create a plan you control. Optional Travel DNA preferences can help explain suggestions, but they never replace your choices.</p><div className="mt-10"><TripPlanner /></div></AccountShell>; }
