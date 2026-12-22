import { OfflineCompanion } from '@/components/OfflineCompanion';
import { OfflinePrivatePacks } from '@/components/OfflinePrivatePacks';
export const metadata = { title: "Offline Travel Companion — Let's Do It" };
export default function OfflinePage() { return <><OfflineCompanion /><div className="container pb-10"><OfflinePrivatePacks /></div></>; }
