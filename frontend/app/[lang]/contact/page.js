'use client';
const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle, AlertCircle, MessageCircle, Clock } from 'lucide-react';
import HeroSlider from '@/components/ui/HeroSlider';
import { isRtl } from '@/lib/content/i18n-helper';
import { CONTACT } from '@/lib/contact';
import { ui } from '@/lib/content/ui';
import { slot, isWide } from '@/lib/data/images';

const TRANSLATIONS = {
  fa: {
    title: 'تماس با ما',
    subtitle: 'برای هرگونه سوال یا درخواست همکاری با ما در تماس باشید',
    phone: 'تلفن',
    email: 'ایمیل',
    address: 'آدرس',
    addressValue: '',
    formTitle: 'فرم تماس',
    fullName: 'نام و نام خانوادگی',
    subject: 'موضوع',
    message: 'پیام',
    send: 'ارسال پیام',
    successMessage: 'پیام شما با موفقیت ارسال شد. به زودی با شما تماس خواهیم گرفت.',
    errorMessage: 'خطا در ارسال پیام. لطفاً دوباره تلاش کنید.',
    required: 'اجباری'
  },
  en: {
    title: 'Contact Us',
    subtitle: 'Get in touch for any questions or collaboration requests',
    phone: 'Phone',
    email: 'Email',
    address: 'Address',
    addressValue: '',
    formTitle: 'Contact Form',
    fullName: 'Full Name',
    subject: 'Subject',
    message: 'Message',
    send: 'Send Message',
    successMessage: 'Your message has been sent successfully.',
    errorMessage: 'Error sending message. Please try again.',
    required: 'Required'
  },
  ar: {
    title: 'اتصل بنا',
    subtitle: 'تواصل معنا لأي استفسار أو طلب تعاون',
    phone: 'هاتف',
    email: 'بريد إلكتروني',
    address: 'عنوان',
    addressValue: '',
    formTitle: 'نموذج الاتصال',
    fullName: 'الاسم الكامل',
    subject: 'الموضوع',
    message: 'الرسالة',
    send: 'إرسال الرسالة',
    successMessage: 'تم إرسال رسالتك بنجاح.',
    errorMessage: 'خطأ في إرسال الرسالة. يرجى المحاولة مرة أخرى.',
    required: 'مطلوب'
  },
  tr: {
    title: 'Bize Ulaşın',
    subtitle: 'Sorularınız veya işbirliği talepleriniz için bize ulaşın',
    phone: 'Telefon',
    email: 'E-posta',
    address: 'Adres',
    addressValue: '',
    formTitle: 'İletişim Formu',
    fullName: 'Ad Soyad',
    subject: 'Konu',
    message: 'Mesaj',
    send: 'Mesaj Gönder',
    successMessage: 'Mesajınız başarıyla gönderildi.',
    errorMessage: 'Mesaj gönderilirken hata oluştu. Lütfen tekrar deneyin.',
    required: 'Gerekli'
  }
};

const field = 'w-full p-3 rounded-lg border border-gold-400/30 bg-white/80 dark:bg-navy-light/80 text-brown-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-gold-400';

export default function ContactPage() {
  const { lang } = useParams();
  const t = TRANSLATIONS[lang] || TRANSLATIONS.fa;
  const u = ui(lang);
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const handleChange = (e) => { setForm((prev) => ({ ...prev, [e.target.name]: e.target.value })); if (status) setStatus(null); };
  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true); setStatus(null);
    try {
      const res = await fetch(`${API}/api/contacts`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      setStatus(res.ok ? 'success' : 'error');
      if (res.ok) setForm({ fullName: '', email: '', phone: '', subject: '', message: '' });
    } catch { setStatus('error'); }
    setLoading(false);
  };
  const cards = [
    { icon: Phone, title: t.phone, text: CONTACT.phone, href: `tel:${CONTACT.phoneTel}`, ltr: true },
    { icon: Mail, title: t.email, text: CONTACT.email, href: `mailto:${CONTACT.email}`, ltr: true },
    { icon: MessageCircle, title: u.whatsappChat, text: CONTACT.phone, href: CONTACT.whatsapp, ltr: true },
    { icon: MapPin, title: t.address, text: u.addressValue },
    { icon: Clock, title: '', text: u.workHours },
  ];
  const slides = [
    { image: slot('pageContact'), wide: isWide(slot('pageContact')), eyebrow: t.title, title: u.callUs, text: `${CONTACT.phone} — ${t.subtitle}`, cta: { label: CONTACT.phone, href: `tel:${CONTACT.phoneTel}` }, cta2: { label: t.formTitle, href: '#contact-form' } },
    { image: slot('pageAbout'), wide: isWide(slot('pageAbout')), eyebrow: t.title, title: u.whatsappChat, text: CONTACT.phone, cta: { label: u.whatsappChat, href: CONTACT.whatsapp, external: true } },
    { image: slot('svcCommercial'), wide: isWide(slot('svcCommercial')), eyebrow: t.title, title: u.addressValue, text: u.workHours, cta: { label: CONTACT.email, href: `mailto:${CONTACT.email}` } },
  ];
  return (
    <div>
      <HeroSlider slides={slides} rtl={isRtl(lang)} prevLabel={u.prevSlide} nextLabel={u.nextSlide} />
      <section className="surface py-12 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            <h2 className="text-xl font-black text-brown-700 dark:text-gold-300">{u.contactCardsTitle}</h2>
            {cards.map((c, i) => (
              <a key={i} href={c.href} target={c.href?.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="photo-card flex items-center gap-4 p-4 bg-white dark:bg-navy-light">
                <span className="w-12 h-12 rounded-xl bg-gold-gradient text-navy flex items-center justify-center shrink-0"><c.icon size={22} /></span>
                <span className="min-w-0">{c.title && <span className="block font-black text-brown-700 dark:text-gold-300 text-sm">{c.title}</span>}<span dir={c.ltr ? 'ltr' : undefined} className="block text-sm text-brown-600 dark:text-silver-300 break-all">{c.text}</span></span>
              </a>
            ))}
          </div>
          <div id="contact-form" className="lg:col-span-2 rounded-2xl border border-gold-400/25 bg-white/80 dark:bg-navy-light/85 p-6 sm:p-8">
            <h2 className="text-xl font-black mb-6 text-brown-700 dark:text-gold-300">{t.formTitle}</h2>
            {status === 'success' && <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-lg flex items-center gap-2"><CheckCircle size={20} /><span>{t.successMessage}</span></div>}
            {status === 'error' && <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-lg flex items-center gap-2"><AlertCircle size={20} /><span>{t.errorMessage}</span></div>}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <label className="block text-sm font-bold text-brown-700 dark:text-silver-300">{t.fullName} *<input name="fullName" value={form.fullName} onChange={handleChange} required className={`${field} mt-1 font-normal`} /></label>
                <label className="block text-sm font-bold text-brown-700 dark:text-silver-300">{t.email} *<input name="email" type="email" dir="ltr" value={form.email} onChange={handleChange} required className={`${field} mt-1 font-normal`} /></label>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <label className="block text-sm font-bold text-brown-700 dark:text-silver-300">{t.phone}<input name="phone" dir="ltr" value={form.phone} onChange={handleChange} className={`${field} mt-1 font-normal`} /></label>
                <label className="block text-sm font-bold text-brown-700 dark:text-silver-300">{t.subject}<input name="subject" value={form.subject} onChange={handleChange} className={`${field} mt-1 font-normal`} /></label>
              </div>
              <label className="block text-sm font-bold text-brown-700 dark:text-silver-300">{t.message} *<textarea name="message" value={form.message} onChange={handleChange} required rows={5} className={`${field} mt-1 font-normal`} /></label>
              <button type="submit" disabled={loading} className="btn-shine px-8 py-3 bg-gold-gradient text-navy font-black rounded-lg hover:brightness-110 transition disabled:opacity-60 flex items-center gap-2">{loading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}{t.send}</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
