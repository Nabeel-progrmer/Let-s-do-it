import { AccountShell } from '@/components/AccountShell';
import { TravelDnaForm } from '@/components/TravelDnaForm';
export default function OnboardingPage() { return <AccountShell title="A little more about your way."><div><p className="prose-copy mb-8 mt-0">Travel DNA is optional. It helps us shape future ideas around what you explicitly choose.</p><TravelDnaForm compact /></div></AccountShell>; }
