import { Suspense } from 'react';
import { VerifyEmail } from '@/components/VerifyEmail';
export default function VerifyEmailPage() { return <section className="container py-24"><p className="eyebrow text-center">Email verification</p><h1 className="page-title mx-auto text-center text-4xl">One small step, then you’re in.</h1><Suspense fallback={<div className="empty-state mx-auto mt-8">Loading…</div>}><VerifyEmail /></Suspense></section>; }
