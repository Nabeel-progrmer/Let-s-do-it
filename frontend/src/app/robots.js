export default function robots() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/dashboard', '/companion', '/trips', '/groups', '/passport', '/memory', '/profile', '/settings', '/saved', '/subscription', '/admin', '/offline/settings', '/onboarding', '/login', '/register', '/forgot-password', '/reset-password', '/verify-email'] }], sitemap: `${base.replace(/\/$/, '')}/sitemap.xml` };
}
