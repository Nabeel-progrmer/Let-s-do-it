/* eslint-disable react/no-unescaped-entities */
import Link from 'next/link';
import { LanguageCompanion } from '@/components/LanguageCompanion';

export const metadata = { title: "Language Companion — Let's Do It" };
export default function LanguagePage() { return <><section className="container py-10"><Link href="/" className="text-sm text-ocean">← Back to Let's Do It</Link><LanguageCompanion /></section></>; }
