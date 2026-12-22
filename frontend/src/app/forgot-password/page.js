import { AuthForm } from '@/components/AuthForm';
export default function ForgotPasswordPage() { return <section className="container py-24"><p className="eyebrow text-center">Account recovery</p><h1 className="page-title mx-auto text-center text-4xl">Find your way back.</h1><div className="mt-8"><AuthForm mode="forgot" /></div></section>; }
