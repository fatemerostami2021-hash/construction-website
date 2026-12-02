import { ThemeProvider } from '@/components/common/ThemeProvider';
import '@/styles/globals.css';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://construction-website-eosin.vercel.app';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'بنیان سازه کوروش کبیر شیراز',
  description: 'شرکت ساختمانی بنیان سازه کوروش کبیر شیراز؛ طراحی، مهندسی و اجرای پروژه‌های مسکونی و تجاری',
  applicationName: 'Bonyan Sazeh',
  manifest: '/manifest.webmanifest',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B0A09',
};

export default function RootLayout({ children }) {
  return (
    <html suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@100..900&display=swap" rel="stylesheet" />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
