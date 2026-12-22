'use client';
import Link from 'next/link';
import { useLocale } from '@/components/LocaleProvider';

export function Footer() { const { t } = useLocale(); return <footer className="border-t border-ink/10"><div className="container flex flex-col gap-5 py-10 text-sm text-ink/60 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} Let&apos;s Do It. {t('footer')}</p><div className="flex flex-wrap gap-5"><Link href="/privacy">{t('privacy')}</Link><Link href="/terms">{t('terms')}</Link><Link href="/language">{t('languageCompanion')}</Link></div></div></footer>; }
