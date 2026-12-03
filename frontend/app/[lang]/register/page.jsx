'use client';

import { useState } from 'react';
import Link from 'next/link';
import SmartImage from '@/components/ui/SmartImage';
import { slot } from '@/lib/data/images';

const TEXT = {
  fa: {
    dir: 'rtl',
    title: 'ثبت‌نام',
    subtitle: 'برای استفاده از خدمات، فرم زیر را تکمیل کنید',
    name: 'نام و نام خانوادگی',
    email: 'ایمیل',
    phone: 'شماره تماس',
    password: 'رمز عبور',
    confirmPassword: 'تکرار رمز عبور',
    submit: 'ثبت‌نام',
    submitting: 'در حال ارسال...',
    backHome: 'بازگشت به صفحه اصلی',
    success: 'ثبت‌نام با موفقیت انجام شد.',
    errorGeneric: 'مشکلی پیش آمد. لطفاً دوباره تلاش کنید.',
    errorPasswordMatch: 'رمز عبور و تکرار آن یکسان نیستند.',
  },
  en: {
    dir: 'ltr',
    title: 'Register',
    subtitle: 'Fill out the form below to create an account',
    name: 'Full Name',
    email: 'Email',
    phone: 'Phone Number',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    submit: 'Register',
    submitting: 'Submitting...',
    backHome: 'Back to Home',
    success: 'Registration successful.',
    errorGeneric: 'Something went wrong. Please try again.',
    errorPasswordMatch: 'Passwords do not match.',
  },
  ar: {
    dir: 'rtl',
    title: 'التسجيل',
    subtitle: 'املأ النموذج أدناه لإنشاء حساب',
    name: 'الاسم الكامل',
    email: 'البريد الإلكتروني',
    phone: 'رقم الهاتف',
    password: 'كلمة المرور',
    confirmPassword: 'تأكيد كلمة المرور',
    submit: 'تسجيل',
    submitting: 'جاري الإرسال...',
    backHome: 'العودة إلى الصفحة الرئيسية',
    success: 'تم التسجيل بنجاح.',
    errorGeneric: 'حدث خطأ ما. يرجى المحاولة مرة أخرى.',
    errorPasswordMatch: 'كلمتا المرور غير متطابقتين.',
  },
  tr: {
    dir: 'ltr',
    title: 'Kayıt Ol',
    subtitle: 'Hesap oluşturmak için aşağıdaki formu doldurun',
    name: 'Ad Soyad',
    email: 'E-posta',
    phone: 'Telefon Numarası',
    password: 'Şifre',
    confirmPassword: 'Şifreyi Onayla',
    submit: 'Kayıt Ol',
    submitting: 'Gönderiliyor...',
    backHome: 'Ana Sayfaya Dön',
    success: 'Kayıt başarılı.',
    errorGeneric: 'Bir şeyler yanlış gitti. Lütfen tekrar deneyin.',
    errorPasswordMatch: 'Şifreler eşleşmiyor.',
  },
};

export default function RegisterPage({ params }) {
  const lang = params?.lang && TEXT[params.lang] ? params.lang : 'fa';
  const t = TEXT[lang];

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (form.password !== form.confirmPassword) {
      setErrorMsg(t.errorPasswordMatch);
      return;
    }

    setStatus('submitting');

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      const res = await fetch(`${apiUrl}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          password: form.password,
        }),
      });

      if (!res.ok) {
        throw new Error('Register failed');
      }

      setStatus('success');
    } catch (err) {
      setStatus('idle');
      setErrorMsg(t.errorGeneric);
    }
  };

  return (
    <div dir={t.dir} className="relative isolate min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="absolute inset-0 -z-10 overflow-hidden"><SmartImage src={slot('pageRegister')} alt="" className="ken-burns" /><div className="absolute inset-0 bg-black/70" /></div>
      <div className="w-full max-w-md bg-white dark:bg-navy-light rounded-2xl shadow-lg border border-brown-100 dark:border-navy-dark p-8">
        <h1 className="text-2xl font-bold text-brown-800 dark:text-cream-100 mb-2">
          {t.title}
        </h1>
        <p className="text-sm text-brown-500 dark:text-cream-300 mb-6">
          {t.subtitle}
        </p>

        {status === 'success' ? (
          <div className="text-center py-6">
            <p className="text-green-600 dark:text-gold-400 font-medium mb-4">
              {t.success}
            </p>
            <Link
              href={`/${lang}`}
              className="inline-block bg-gold-gradient text-navy font-semibold px-5 py-2 rounded-lg"
            >
              {t.backHome}
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-brown-600 dark:text-cream-200 mb-1">
                {t.name}
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-brown-200 dark:border-navy-dark bg-cream-50 dark:bg-navy px-3 py-2 text-brown-800 dark:text-cream-100 focus:outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>

            <div>
              <label className="block text-sm text-brown-600 dark:text-cream-200 mb-1">
                {t.email}
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-brown-200 dark:border-navy-dark bg-cream-50 dark:bg-navy px-3 py-2 text-brown-800 dark:text-cream-100 focus:outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>

            <div>
              <label className="block text-sm text-brown-600 dark:text-cream-200 mb-1">
                {t.phone}
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-brown-200 dark:border-navy-dark bg-cream-50 dark:bg-navy px-3 py-2 text-brown-800 dark:text-cream-100 focus:outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>

            <div>
              <label className="block text-sm text-brown-600 dark:text-cream-200 mb-1">
                {t.password}
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                minLength={6}
                className="w-full rounded-lg border border-brown-200 dark:border-navy-dark bg-cream-50 dark:bg-navy px-3 py-2 text-brown-800 dark:text-cream-100 focus:outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>

            <div>
              <label className="block text-sm text-brown-600 dark:text-cream-200 mb-1">
                {t.confirmPassword}
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                required
                minLength={6}
                className="w-full rounded-lg border border-brown-200 dark:border-navy-dark bg-cream-50 dark:bg-navy px-3 py-2 text-brown-800 dark:text-cream-100 focus:outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>

            {errorMsg && (
              <p className="text-sm text-red-500">{errorMsg}</p>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full bg-gold-gradient text-navy font-semibold py-2.5 rounded-lg shadow-gold-glow disabled:opacity-60"
            >
              {status === 'submitting' ? t.submitting : t.submit}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
