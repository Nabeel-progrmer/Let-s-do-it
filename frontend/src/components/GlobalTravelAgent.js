'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo, useState } from 'react';
import { apiRequest } from '@/services/api';
import { BrandLoader } from '@/components/BrandLoader';

const pageHints = { '/explore': ['Compare two destinations', 'Find a calmer alternative', 'What should I research first?'], '/trips': ['Review my itinerary', 'Help me prepare for this trip', 'Find gaps in my plan'], '/budget': ['Explain my spending', 'Where might my budget be tight?', 'Help me review expenses'], '/language': ['Teach me useful phrases', 'Help with a travel conversation'], '/safety': ['Show safety preparation steps', 'What should I save offline?'], '/groups': ['Explain group roles', 'Help prepare a shared trip'], '/passport': ['Explain my travel history', 'What achievement can I work toward?'], '/offline': ['What should I download?', 'Explain what works without internet'], '/arcade': ['Explain the four games', 'Give me a layover idea'], '/companion': ['Review my travel priorities', 'Help me prepare a practical next step'] };
function agentError(error) { if (error.code === 'AUTH_NOT_CONFIGURED' || error.status === 401) return 'Sign in to use the personal travel agent. Your page remains usable without it.'; if (error.code === 'AI_DISABLED' || error.code === 'PROVIDER_UNAVAILABLE') return 'The AI service is not configured right now. Your message is saved in this conversation; try again after an approved provider is enabled.'; if (error.code === 'RATE_LIMIT') return 'The AI service is temporarily rate-limited. Please try again shortly.'; if (error.code === 'TIMEOUT' || error.code === 'REQUEST_TIMEOUT') return 'The AI service took too long to respond. Your message was not answered; please retry.'; if (error.code === 'NETWORK_UNAVAILABLE') return 'Travel Agent is temporarily unreachable. Check your connection and try again.'; if (error.code === 'CSRF_FAILED') return 'Your session security token expired. Refresh the page and try again.'; return error.message || 'The AI request could not be completed. Please try again.'; }

export function GlobalTravelAgent() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [messages, setMessages] = useState([]);
  const [conversationId, setConversationId] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const hints = useMemo(() => pageHints[Object.keys(pageHints).find((path) => pathname === path || pathname?.startsWith(`${path}/`))] || ['Help me choose a destination', 'Build a practical packing list', 'Explain my next best step'], [pathname]);
  async function send(value = text) {
    const content = value.trim();
    if (!content || sending) return;
    setError('');
    setMessages((items) => [...items, { role: 'user', content }]);
    setSending(true);
    try {
      let id = conversationId;
      if (!id) {
        const created = await apiRequest('/ai/conversations', { method: 'POST', body: JSON.stringify({ title: `Agent · ${pathname || 'Travel planning'}` }) });
        id = created.data.conversation._id;
        setConversationId(id);
      }
      const result = await apiRequest(`/ai/conversations/${id}/messages`, { method: 'POST', body: JSON.stringify({ content: `[Current page: ${pathname || '/'}] ${content}` }) });
      setText('');
      setMessages((items) => [...items, { role: 'assistant', content: result.data.message.content }]);
    } catch (requestError) {
      setText(content);
      setError(agentError(requestError));
    } finally { setSending(false); }
  }
  return <><button className="agent-launcher" type="button" aria-label={open ? 'Close travel agent' : 'Open travel agent'} aria-expanded={open} onClick={() => setOpen((value) => !value)}><span aria-hidden="true">✦</span><span className="hidden sm:inline">Travel agent</span></button>{open && <aside className="agent-panel" aria-label="Global AI Travel Agent"><div className="flex items-start justify-between gap-3 border-b border-ink/10 pb-3"><div><p className="eyebrow">Global AI agent</p><h2 className="text-lg font-semibold">A useful next step</h2><p className="mt-1 text-xs text-ink/55">Context: {pathname || '/'}</p></div><button className="text-ink/50" type="button" onClick={() => setOpen(false)} aria-label="Close travel agent">×</button></div><div className="agent-messages">{!messages.length && <div className="empty-state p-4"><p>Ask for guidance, planning help, language practice or preparation.</p><div className="mt-3 flex flex-wrap gap-2">{hints.map((hint) => <button type="button" className="button button-secondary button-small" key={hint} onClick={() => send(hint)} disabled={sending}>{hint}</button>)}</div></div>}{messages.map((message, index) => <div className={`agent-message ${message.role}`} key={`${message.role}-${index}`}>{message.content}</div>)}{sending && <div className="agent-message assistant"><BrandLoader label="Travel Agent is thinking" compact /></div>}</div>{error && <p className="form-error mt-3 text-xs" role="alert">{error}</p>}<form className="mt-3 flex gap-2" onSubmit={(event) => { event.preventDefault(); send(); }}><input className="field-input" value={text} onChange={(event) => setText(event.target.value)} placeholder="Ask the agent…" aria-label="Ask the travel agent" maxLength={12000} disabled={sending} /><button className="button button-primary button-small" disabled={!text.trim() || sending}>Send</button></form><Link className="mt-3 block text-center text-xs font-semibold text-ocean" href="/companion">Open full conversation history →</Link></aside>}</>;
}
