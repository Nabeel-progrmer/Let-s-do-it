'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { apiRequest } from '@/services/api';
export function VerifyEmail() { const params = useSearchParams(); const [message, setMessage] = useState('Verifying your email…'); useEffect(() => { const token = params.get('token'); if (!token) { setMessage('Use the verification link from your email.'); return; } apiRequest('/auth/verify-email', { method: 'POST', body: JSON.stringify({ token }) }).then((result) => setMessage(result.data.message)).catch((error) => setMessage(error.message)); }, [params]); return <div className="empty-state mx-auto mt-8"><p>{message}</p></div>; }
