import { ThemeProvider } from '@/components/common/ThemeProvider';
import '@/styles/globals.css';
import localFont from 'next/font/local';

// فونت وزیرمتن روی خود سایت (بدون درخواست به گوگل و بدون بلاک‌شدن رندر)
// سه زیرمجموعه: فارسی/عربی، لاتین، و لاتین-گسترده (برای حروف ترکی مثل ş ğ İ ı)
const vArabic = localFont({ src: './fonts/vazirmatn-arabic-wght-normal.woff2', variable: '--font-v-arabic', weight: '100 900', style: 'normal', display: 'swap', adjustFontFallback: 'Arial' });
const vLatin = localFont({ src: './fonts/vazirmatn-latin-wght-normal.woff2', variable: '--font-v-latin', weight: '100 900', style: 'normal', display: 'swap', adjustFontFallback: 'Arial' });
const vLatinExt = localFont({ src: './fonts/vazirmatn-latin-ext-wght-normal.woff2', variable: '--font-v-latinext', preload: false, weight: '100 900', style: 'normal', display: 'swap', adjustFontFallback: 'Arial' });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://construction-website-eosin.vercel.app';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'بنیان سازه کوروش کبیر شیراز',
  description: 'شرکت ساختمانی بنیان سازه کوروش کبیر شیراز؛ طراحی، مهندسی و اجرای پروژه‌های مسکونی و تجاری',
  applicationName: 'Bonyan Sazeh',
  manifest: '/manifest.webmanifest',
  authors: [{ name: 'Bonyan Sazeh Kourosh Kabir Shiraz', url: SITE_URL }],
  creator: 'Bonyan Sazeh Kourosh Kabir Shiraz',
  publisher: 'Bonyan Sazeh Kourosh Kabir Shiraz',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B0A09',
};

export default function RootLayout({ children }) {
  return (
    <html suppressHydrationWarning>
      <body className={`${vArabic.variable} ${vLatin.variable} ${vLatinExt.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
