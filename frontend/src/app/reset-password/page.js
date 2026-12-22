import { AuthForm } from '@/components/AuthForm';
export default function ResetPasswordPage() { return <section className="container py-24"><p className="eyebrow text-center">New password</p><h1 className="page-title mx-auto text-center text-4xl">Choose a fresh key.</h1><div className="mt-8"><AuthForm mode="reset" /></div></section>; }
