import { AuthForm } from '@/components/AuthForm';
export default function LoginPage() { return <section className="container py-20"><p className="eyebrow text-center">Welcome back</p><h1 className="page-title mx-auto text-center text-4xl">Continue your journey.</h1><div className="mt-8"><AuthForm mode="login" /></div></section>; }
