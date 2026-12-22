'use client';
import Link from 'next/link';
import { createContext, useContext, useEffect, useState } from 'react';
import { apiRequest } from '@/services/api';
import { offlineClear } from '@/lib/offlineStore';
import { BrandLoader } from '@/components/BrandLoader';
const AccountContext = createContext(null);
const PlanContext = createContext(null);
export function useAccount() { return useContext(AccountContext); }
export function usePlan() { return useContext(PlanContext); }
function PlanOverview({ account }) { if (!account) return null; const renewal = account.credits?.renewalAt ? new Date(account.credits.renewalAt).toLocaleDateString() : 'next month'; const paid = account.tier && account.tier !== 'free'; const label = account.tier === 'plus' ? 'Travel Plus' : account.tier === 'pro' ? 'Travel Pro' : account.tier === 'premium' ? 'Premium' : 'Free Explorer'; return <div className="mb-8 rounded-2xl border border-ink/10 bg-surface/75 p-5"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="eyebrow">Your plan</p><h2 className="mt-1 text-xl font-semibold">{label}{account.ownerComplimentary && <span className="ml-2 rounded-full bg-ocean/10 px-2 py-1 text-xs font-semibold text-ocean">Complimentary</span>}</h2><p className="mt-1 text-sm text-ink/60">{paid ? 'Your plan limits and AI allowance are enforced by the server.' : 'Core travel planning is available at no cost.'}</p></div><div className="text-left sm:text-right"><p className="text-sm font-semibold">{account.credits?.balance ?? 0} / {account.credits?.allowance ?? 0} AI credits</p><p className="mt-1 text-xs text-ink/55">Renews {renewal}</p></div></div>{!paid && <Link className="button button-secondary button-small mt-4" href="/pricing">View plans</Link>}</div>; }
export function AccountShell({ title, children }) {
  const [user, setUser] = useState(null); const [account, setAccount] = useState(null); const [loading, setLoading] = useState(true);
  useEffect(() => { apiRequest('/auth/me').then((result) => { setUser(result.data.user); return apiRequest('/billing/account'); }).then((result) => setAccount(result.data)).catch(() => { window.location.href = '/login'; }).finally(() => setLoading(false)); }, []);
  async function logout() { try { await apiRequest('/auth/logout', { method: 'POST', body: '{}' }); } finally { await offlineClear(user?.id ? String(user.id) : '', false).catch(() => {}); window.location.href = '/'; } }
  if (loading) return <section className="container py-24"><BrandLoader label="Loading your account" /></section>;
  if (!user) return null;
  return <AccountContext.Provider value={user}><PlanContext.Provider value={account}><section className="container py-16"><div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Your account</p><h1 className="page-title text-4xl">{title}</h1></div><nav className="flex flex-wrap items-center gap-4 text-sm text-ocean" aria-label="Account navigation"><Link href="/dashboard">Dashboard</Link><Link href="/companion">Companion</Link><Link href="/trips">Trips</Link><Link href="/passport">Passport</Link><Link href="/memory">Memory</Link><Link href="/profile">Profile</Link><Link href="/settings">Settings</Link><Link href="/saved">Saved</Link><button type="button" className="text-ink/55" onClick={logout}>Log out</button></nav></div><PlanOverview account={account} />{children}</section></PlanContext.Provider></AccountContext.Provider>;
}
