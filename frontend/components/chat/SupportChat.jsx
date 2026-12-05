'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLocale } from 'next-intl';
import { MessageCircle, X, Send, Instagram, Linkedin, Github, Mail, Phone, Bot } from 'lucide-react';
import { respond } from '@/lib/chat/respond';
import { SUGGESTIONS, COPY } from '@/lib/chat/knowledge';
import { CONTACT, WHATSAPP_NUMBER } from '@/lib/contact';

const BaleIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <rect x="5" y="5" width="54" height="54" rx="16" fill="#1DA1F2" />
    <path d="M21 34C21 25.5 27.2 19 35.4 19C43.3 19 49 24.7 49 32.3C49 40.3 42.9 46 34.7 46H23" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
    <circle cx="33" cy="32" r="4" fill="#fff" />
  </svg>
);
const RubikaIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <path d="M4 8C4 5.8 5.8 4 8 4H35C49.4 4 61 15.6 61 30V34C61 48.4 49.4 60 35 60H8C5.8 60 4 58.2 4 56V8Z" fill="#12C7A3" />
    <path d="M20 32.5L29 41.5L46 23.5" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);
const WhatsAppIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#25D366" aria-hidden="true">
    <path d="M20.5 3.5A11 11 0 0 0 3.2 17.4L2 22l4.7-1.2A11 11 0 1 0 20.5 3.5Zm-8.5 17a9 9 0 0 1-4.6-1.3l-.3-.2-2.8.7.8-2.7-.2-.3A9 9 0 1 1 12 20.5Zm5-6.7c-.3-.1-1.6-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1a7.4 7.4 0 0 1-3.7-3.2c-.3-.5.3-.5.8-1.500.1-.2 0-.4 0-.5l-.9-2.100c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.400s1 2.800 1.200 3c.1.2 2 3.100 4.900 4.300 1.800.8 2.500.9 3.400.7.600-.1 1.600-.7 1.900-1.300.2-.6.2-1.200.2-1.300-.1-.2-.3-.2-.6-.4Z" />
  </svg>
);
const TelegramIcon = ({ size = 18 }) => <Send size={size} className="text-sky-500" />;

const SOCIALS = [
  { name: 'WhatsApp', url: CONTACT.whatsapp, icon: <WhatsAppIcon /> },
  { name: 'Telegram', url: CONTACT.telegram, icon: <TelegramIcon /> },
  { name: 'Instagram', url: CONTACT.instagram, icon: <Instagram size={18} className="text-pink-500" /> },
  { name: 'Bale', url: CONTACT.bale, icon: <BaleIcon /> },
  { name: 'Rubika', url: CONTACT.rubika, icon: <RubikaIcon /> },
  { name: 'Email', url: `mailto:${CONTACT.email}`, icon: <Mail size={18} className="text-red-500" /> },
  { name: 'Phone', url: `tel:${CONTACT.phone.replace(/\s/g, '')}`, icon: <Phone size={17} className="text-purple-500" /> },
  { name: 'LinkedIn', url: CONTACT.linkedin, icon: <Linkedin size={18} className="text-blue-600" /> },
  { name: 'GitHub', url: CONTACT.github, icon: <Github size={18} className="text-silver-400" /> },
];

const UI = {
  fa: { title: 'دستیار ساختمانی', sub: 'پاسخ به سؤالات ساخت‌وساز', ph: 'سؤال خود را بنویسید…', send: 'ارسال', open: 'باز کردن چت', close: 'بستن', wa: 'ادامه در واتساپ', social: 'ارتباط با ما', welcome: 'سلام! درباره‌ی ساخت‌وساز بپرسید: مراحل ساخت، فونداسیون، بتن، اسکلت، مجوزها، بازسازی، هزینه و زمان‌بندی.' },
  en: { title: 'Construction assistant', sub: 'Answers to building questions', ph: 'Type your question…', send: 'Send', open: 'Open chat', close: 'Close', wa: 'Continue on WhatsApp', social: 'Contact us', welcome: 'Hi! Ask me about construction: stages, foundations, concrete, structure, permits, renovation, cost and timing.' },
};

export default function SupportChat() {
  const locale = useLocale();
  // پاسخ‌ها فعلاً فارسی و انگلیسی هستند؛ عربی و ترکی نسخه‌ی انگلیسی را می‌بینند
  const lang = locale === 'fa' ? 'fa' : 'en';
  const fa = lang === 'fa';
  const t = UI[lang];

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([{ role: 'bot', text: UI[lang].welcome }]);
  const [busy, setBusy] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const timer = useRef(null);

  // پیام خوش‌آمد با زبان عوض شود (فقط اگر هنوز گفتگویی شروع نشده)
  useEffect(() => {
    setMessages((m) => (m.length === 1 && m[0].role === 'bot' ? [{ role: 'bot', text: UI[lang].welcome }] : m));
  }, [lang]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 150);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, busy]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const ask = useCallback(
    (raw) => {
      const q = raw.trim().slice(0, 300);
      if (!q || busy) return;
      setInput('');
      setMessages((m) => [...m, { role: 'user', text: q }]);
      setBusy(true);
      const r = respond(q, lang);
      timer.current = setTimeout(() => {
        setMessages((m) => [...m, { role: 'bot', ...r, question: q }]);
        setBusy(false);
      }, 450);
    },
    [busy, lang]
  );

  const waLink = (q) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(q || (fa ? 'سلام، یک سؤال درباره‌ی ساخت‌وساز دارم.' : 'Hello, I have a construction question.'))}`;

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={t.open}
          className="fixed z-50 bottom-20 right-4 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gold-gradient text-navy shadow-gold-glow flex items-center justify-center hover:scale-110 transition-transform"
          style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
        >
          <MessageCircle size={24} />
          <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-navy animate-pulse" aria-hidden="true" />
        </button>
      )}

      {open && (
        <section
          role="dialog"
          aria-label={t.title}
          dir={fa ? 'rtl' : 'ltr'}
          className="fixed z-50 bottom-3 right-3 left-3 sm:left-auto sm:bottom-4 sm:right-4 sm:w-[23rem] max-h-[82vh] flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-navy border border-gold-500/40 shadow-2xl text-brown-700 dark:text-silver-300"
        >
          <header className="bg-gold-gradient text-navy px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-black/15 flex items-center justify-center"><Bot size={18} /></span>
              <div>
                <h2 className="font-black text-sm leading-tight">{t.title}</h2>
                <p className="text-[11px] opacity-80">{t.sub}</p>
              </div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label={t.close} className="w-9 h-9 rounded-full bg-black/15 hover:bg-black/25 flex items-center justify-center">
              <X size={16} />
            </button>
          </header>

          <div ref={listRef} role="log" aria-live="polite" className="flex-1 overflow-y-auto px-3 py-3 space-y-3 min-h-[13rem]">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-[14px] leading-7 whitespace-pre-line ${m.role === 'user' ? 'bg-gold-400 text-navy font-medium' : 'bg-cream-100 dark:bg-white/10'}`}>
                  {m.text}
                  {m.links?.length > 0 && (
                    <ul className="mt-2 space-y-1">
                      {m.links.map((l) => (
                        <li key={l.href}>
                          <Link href={`/${locale}${l.href}`} onClick={() => setOpen(false)} className="text-[13px] font-bold text-gold-600 dark:text-gold-400 hover:underline">
                            {fa ? '← ' : '→ '}{l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  {m.handoff && (
                    <a href={waLink(m.question)} target="_blank" rel="noopener noreferrer" className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#25D366] text-black text-xs font-bold px-3.5 py-2">
                      <WhatsAppIcon size={15} /> {t.wa}
                    </a>
                  )}
                </div>
              </div>
            ))}
            {busy && <p className="text-xs text-silver-500" aria-hidden="true">…</p>}
            {messages.length <= 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS[lang].map((s) => (
                  <button key={s} type="button" onClick={() => ask(s)} className="text-xs px-3 py-1.5 rounded-full border border-gold-500/50 text-gold-600 dark:text-gold-300 hover:bg-gold-500/10">
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form onSubmit={(e) => { e.preventDefault(); ask(input); }} className="border-t border-gold-500/20 p-2 flex items-center gap-2">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={300}
              placeholder={t.ph}
              aria-label={t.ph}
              className="flex-1 min-w-0 rounded-full bg-cream-100 dark:bg-white/10 px-4 py-2.5 text-[15px] outline-none focus:ring-1 focus:ring-gold-500"
            />
            <button type="submit" aria-label={t.send} disabled={!input.trim() || busy} className="w-10 h-10 shrink-0 rounded-full bg-gold-gradient text-navy flex items-center justify-center disabled:opacity-40">
              <Send size={16} className={fa ? '-scale-x-100' : ''} />
            </button>
          </form>

          <footer className="px-3 pb-2.5 pt-2 border-t border-gold-500/10">
            <p className="text-[10px] text-silver-500 text-center mb-2">{COPY[lang].disclaimer}</p>
            <div className="flex items-center justify-center gap-3.5 flex-wrap" aria-label={t.social}>
              {SOCIALS.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name} className="opacity-90 hover:opacity-100 hover:scale-110 transition">
                  {s.icon}
                </a>
              ))}
            </div>
          </footer>
        </section>
      )}
    </>
  );
}
