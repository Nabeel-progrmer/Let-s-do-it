import '../styles/globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PwaRegistration } from '@/components/PwaRegistration';
import { GlobalTravelAgent } from '@/components/GlobalTravelAgent';
import { LocaleProvider } from '@/components/LocaleProvider';

export const metadata = { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'), title: "Let's Do It — Your world, better planned", description: 'A thoughtful AI travel companion.', manifest: '/manifest.webmanifest', icons: { icon: '/icon.svg' }, openGraph: { title: "Let's Do It", description: 'A global AI travel companion.', images: ['/brand-social.svg'] } };
export default function RootLayout({ children }) { return <html lang="en" dir="ltr" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('lets-do-it-theme');if(t==='day')t='light';if(t==='night')t='dark';if(!['light','dark'].includes(t))t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t;var l=localStorage.getItem('lets-do-it-locale');if(l==='ur'){document.documentElement.lang='ur';document.documentElement.dir='rtl'}}catch(e){}" }} /></head><body className="bg-sand text-ink"><LocaleProvider><Header /><PwaRegistration /><GlobalTravelAgent /><main>{children}</main><Footer /></LocaleProvider></body></html>; }
