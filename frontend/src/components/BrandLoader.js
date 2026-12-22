'use client';
import Image from 'next/image';
import { useLocale } from '@/components/LocaleProvider';

export function BrandLoader({ label, compact = false }) {
  const { t } = useLocale();
  return <div className={`brand-loader ${compact ? 'brand-loader-compact' : ''}`} role="status" aria-live="polite"><Image src="/icon.svg" alt="" aria-hidden="true" width={36} height={36} /><span>{label || t('loading')}</span></div>;
}
